import 'server-only';
import { portalSupabase } from './supabase-server';
import type { Viewer } from './data';
import { canSeeClient } from './data';
import type { Automation } from './types';
import {
  groupRuns,
  type AiAutomationRow,
  type AiEvent,
  type AiKey,
  type AiRun,
  type AiTask,
} from './activity-types';
import { tacontigoEvents, tacontigoTasks } from './sample/tacontigo-activity';
import { tacontigo } from './sample/tacontigo';

// Loaders for the AI activity log. Row-level security in Supabase decides what
// each viewer gets; these functions only shape it. A client login never loads
// hidden steps, Vera's own tasks or keys, because the database won't return them.

const SAMPLE_EVENTS = tacontigoEvents;
const SAMPLE_TASKS = tacontigoTasks;

type ClientRef = { id: string; slug: string; name: string };

/** True when supabase/ai-activity-migration.sql hasn't been run yet. */
function isMissingTable(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  return error.code === '42P01' || error.code === 'PGRST205' || error.code === 'PGRST202' || /does not exist|schema cache/i.test(error.message ?? '');
}

async function clientRefs(): Promise<Map<string, ClientRef>> {
  const { data } = await portalSupabase().from('portal_clients').select('id, slug, name');
  return new Map((data ?? []).map((c) => [c.id as string, c as ClientRef]));
}

const EVENT_COLUMNS =
  'id, client_id, automation_id, run_id, occurred_at, kind, channel, contact_name, contact_handle, summary, input, output, outcome, needs_human, visible_to_client, model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toEvent(r: any, clients: Map<string, ClientRef>, autos: Map<string, { slug: string; name: string }>, team: boolean): AiEvent {
  const c = clients.get(r.client_id);
  const a = r.automation_id ? autos.get(r.automation_id) : undefined;
  return {
    id: r.id,
    clientSlug: c?.slug ?? '',
    clientName: c?.name ?? 'Unknown client',
    automationSlug: a?.slug ?? null,
    automationName: a?.name ?? null,
    runId: r.run_id,
    occurredAt: r.occurred_at,
    kind: r.kind,
    channel: r.channel,
    contactName: r.contact_name,
    contactHandle: r.contact_handle,
    summary: r.summary,
    input: r.input,
    output: r.output,
    outcome: r.outcome,
    needsHuman: r.needs_human,
    visibleToClient: r.visible_to_client,
    model: team ? r.model : undefined,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toTask(r: any, clients: Map<string, ClientRef>, autos: Map<string, { slug: string; name: string }>): AiTask {
  const c = clients.get(r.client_id);
  return {
    id: r.id,
    clientSlug: c?.slug ?? '',
    clientName: c?.name ?? 'Unknown client',
    automationName: r.automation_id ? autos.get(r.automation_id)?.name ?? null : null,
    runId: r.run_id,
    kind: r.kind,
    assignee: r.assignee,
    title: r.title,
    detail: r.detail,
    proposedAction: r.proposed_action,
    status: r.status,
    createdAt: r.created_at,
    resolvedAt: r.resolved_at,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toAutomation(r: any, clients: Map<string, ClientRef>): AiAutomationRow {
  return {
    id: r.id,
    clientSlug: clients.get(r.client_id)?.slug ?? '',
    slug: r.slug,
    name: r.name,
    does: r.does,
    status: r.status,
    minutesPerRun: r.minutes_per_run,
  };
}

function monthStart(d: Date, offset = 0) {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + offset, 1)).toISOString();
}

export interface ClientActivity {
  /** False until the SQL file is run. The portal then falls back to hand-entered numbers. */
  ready: boolean;
  /** Live automations with this month's runs, or null when none are logged yet. */
  automations: Automation[] | null;
  runs: AiRun[];
  /** Open tasks for the client (the Needs you list). */
  tasks: AiTask[];
}

/** What a client's Less busywork section shows. Works for the client and for the team's "client view". */
export async function getClientActivity(viewer: Viewer, slug: string): Promise<ClientActivity> {
  if (!canSeeClient(viewer, slug)) return { ready: false, automations: null, runs: [], tasks: [] };
  if (viewer.mode === 'demo') {
    const events = SAMPLE_EVENTS.filter((e) => e.clientSlug === slug && e.visibleToClient);
    return {
      ready: true,
      automations: null,
      runs: groupRuns(events, 12),
      tasks: SAMPLE_TASKS.filter((t) => t.clientSlug === slug && t.assignee === 'client' && t.status === 'open'),
    };
  }

  const supabase = portalSupabase();
  const { data: client } = await supabase.from('portal_clients').select('id, slug, name').eq('slug', slug).maybeSingle();
  if (!client) return { ready: false, automations: null, runs: [], tasks: [] };
  const clients = new Map([[client.id as string, client as ClientRef]]);

  const autoRes = await supabase.from('ai_automations').select('id, client_id, slug, name, does, status, minutes_per_run').eq('client_id', client.id).order('created_at');
  if (autoRes.error) return { ready: !isMissingTable(autoRes.error), automations: null, runs: [], tasks: [] };
  const autoRows = (autoRes.data ?? []).map((r) => toAutomation(r, clients));
  const autos = new Map(autoRows.map((a) => [a.id, { slug: a.slug, name: a.name }]));

  const now = new Date();
  const [eventsRes, tasksRes, thisMonth, lastMonth] = await Promise.all([
    // The client view shows only client-visible steps, even to the team.
    supabase.from('ai_events').select(EVENT_COLUMNS).eq('client_id', client.id).eq('visible_to_client', true).order('occurred_at', { ascending: false }).limit(200),
    supabase.from('ai_tasks').select('*').eq('client_id', client.id).eq('assignee', 'client').eq('status', 'open').order('created_at', { ascending: false }).limit(50),
    supabase.rpc('ai_automation_stats', { p_client: client.id, p_from: monthStart(now), p_to: now.toISOString() }),
    supabase.rpc('ai_automation_stats', { p_client: client.id, p_from: monthStart(now, -1), p_to: monthStart(now) }),
  ]);

  const events = (eventsRes.data ?? []).map((r) => toEvent(r, clients, autos, false));
  const runsBy = new Map<string, number>((thisMonth.data ?? []).map((s: { automation_id: string; runs: number }) => [s.automation_id, Number(s.runs)]));
  const prevBy = new Map<string, number>((lastMonth.data ?? []).map((s: { automation_id: string; runs: number }) => [s.automation_id, Number(s.runs)]));

  const automations: Automation[] | null = autoRows.length
    ? autoRows.map((a) => {
        const runs = runsBy.get(a.id) ?? 0;
        return {
          id: a.slug,
          name: a.name,
          does: a.does,
          status: a.status,
          runs,
          previousRuns: prevBy.get(a.id) ?? 0,
          minutesSaved: runs * a.minutesPerRun,
          source: 'vera_log',
        };
      })
    : null;

  return {
    ready: true,
    automations,
    runs: groupRuns(events, 12),
    tasks: (tasksRes.data ?? []).map((r) => toTask(r, clients, autos)),
  };
}

export interface AuditFilters {
  client?: string;
  automation?: string;
  needs?: boolean;
  hidden?: boolean;
  before?: string;
}

export interface AuditLog {
  ready: boolean;
  runs: AiRun[];
  tasks: AiTask[];
  automations: AiAutomationRow[];
  clients: { slug: string; name: string }[];
  /** Pass as `before` to load older runs. */
  olderThan: string | null;
}

/** The team's view of every step every automation took, across clients. */
export async function getAuditLog(viewer: Viewer, filters: AuditFilters): Promise<AuditLog> {
  const empty: AuditLog = { ready: true, runs: [], tasks: [], automations: [], clients: [], olderThan: null };
  if (viewer.role !== 'team') return empty;

  if (viewer.mode === 'demo') {
    let events = SAMPLE_EVENTS;
    if (filters.client) events = events.filter((e) => e.clientSlug === filters.client);
    if (filters.automation) events = events.filter((e) => e.automationSlug === filters.automation);
    if (filters.hidden === false) events = events.filter((e) => e.visibleToClient);
    let runs = groupRuns(events, 50);
    if (filters.needs) runs = runs.filter((r) => r.needsHuman || r.hasError);
    const autos: AiAutomationRow[] = (tacontigo.automations ?? []).map((a) => ({
      id: a.id,
      clientSlug: 'tacontigo',
      slug: a.id,
      name: a.name,
      does: a.does,
      status: a.status,
      minutesPerRun: a.runs && a.minutesSaved ? Math.round(a.minutesSaved / a.runs) : 3,
    }));
    return {
      ready: true,
      runs,
      tasks: SAMPLE_TASKS.filter((t) => t.status === 'open' && (!filters.client || t.clientSlug === filters.client)),
      automations: autos,
      clients: [{ slug: 'tacontigo', name: 'Tacontigo' }],
      olderThan: null,
    };
  }

  const supabase = portalSupabase();
  const clients = await clientRefs();
  const clientList = Array.from(clients.values()).map((c) => ({ slug: c.slug, name: c.name })).sort((a, b) => a.name.localeCompare(b.name));
  const clientId = filters.client ? Array.from(clients.values()).find((c) => c.slug === filters.client)?.id : undefined;
  if (filters.client && !clientId) return { ...empty, clients: clientList };

  let autoQuery = supabase.from('ai_automations').select('id, client_id, slug, name, does, status, minutes_per_run').order('name');
  if (clientId) autoQuery = autoQuery.eq('client_id', clientId);
  const autoRes = await autoQuery;
  if (autoRes.error) return { ...empty, ready: !isMissingTable(autoRes.error), clients: clientList };
  const autoRows = (autoRes.data ?? []).map((r) => toAutomation(r, clients));
  const autos = new Map(autoRows.map((a) => [a.id, { slug: a.slug, name: a.name }]));
  const automationIds = filters.automation ? autoRows.filter((a) => a.slug === filters.automation).map((a) => a.id) : null;

  const PAGE = 400;
  let q = supabase.from('ai_events').select(EVENT_COLUMNS).order('occurred_at', { ascending: false }).limit(PAGE);
  if (clientId) q = q.eq('client_id', clientId);
  if (automationIds) q = automationIds.length ? q.in('automation_id', automationIds) : q.eq('automation_id', '00000000-0000-0000-0000-000000000000');
  if (filters.hidden === false) q = q.eq('visible_to_client', true);
  if (filters.before) q = q.lt('occurred_at', filters.before);

  let tq = supabase.from('ai_tasks').select('*').eq('status', 'open').order('created_at', { ascending: false }).limit(100);
  if (clientId) tq = tq.eq('client_id', clientId);

  const [eventsRes, tasksRes] = await Promise.all([q, tq]);
  const rows = eventsRes.data ?? [];
  const events = rows.map((r) => toEvent(r, clients, autos, true));
  let runs = groupRuns(events, 60);
  if (filters.needs) runs = runs.filter((r) => r.needsHuman || r.hasError);

  return {
    ready: true,
    runs,
    tasks: (tasksRes.data ?? []).map((r) => toTask(r, clients, autos)),
    automations: autoRows,
    clients: clientList,
    olderThan: rows.length === PAGE ? (rows[rows.length - 1].occurred_at as string) : null,
  };
}

export interface ClientAiSetup {
  ready: boolean;
  automations: AiAutomationRow[];
  keys: AiKey[];
  openTasks: number;
}

/** Automations and keys for one client, for the team's client page. */
export async function getClientAiSetup(viewer: Viewer, slug: string): Promise<ClientAiSetup> {
  if (viewer.role !== 'team') return { ready: false, automations: [], keys: [], openTasks: 0 };
  if (viewer.mode === 'demo') {
    return { ready: true, automations: (await getAuditLog(viewer, { client: slug })).automations, keys: [], openTasks: SAMPLE_TASKS.filter((t) => t.clientSlug === slug).length };
  }
  const supabase = portalSupabase();
  const { data: client } = await supabase.from('portal_clients').select('id, slug, name').eq('slug', slug).maybeSingle();
  if (!client) return { ready: false, automations: [], keys: [], openTasks: 0 };
  const clients = new Map([[client.id as string, client as ClientRef]]);
  const [autoRes, keyRes, taskRes] = await Promise.all([
    supabase.from('ai_automations').select('id, client_id, slug, name, does, status, minutes_per_run').eq('client_id', client.id).order('created_at'),
    supabase.from('ai_ingest_keys').select('id, label, key_hint, created_at, last_used_at, revoked_at').eq('client_id', client.id).order('created_at', { ascending: false }),
    supabase.from('ai_tasks').select('id', { count: 'exact', head: true }).eq('client_id', client.id).eq('status', 'open'),
  ]);
  if (autoRes.error) return { ready: !isMissingTable(autoRes.error), automations: [], keys: [], openTasks: 0 };
  return {
    ready: true,
    automations: (autoRes.data ?? []).map((r) => toAutomation(r, clients)),
    keys: (keyRes.data ?? []).map((k) => ({ id: k.id, label: k.label, keyHint: k.key_hint, createdAt: k.created_at, lastUsedAt: k.last_used_at, revokedAt: k.revoked_at })),
    openTasks: taskRes.count ?? 0,
  };
}

/** Open task count per client, for the owner dashboard cards. */
export async function getOpenTaskCounts(viewer: Viewer): Promise<Record<string, number>> {
  if (viewer.role !== 'team') return {};
  if (viewer.mode === 'demo') {
    return SAMPLE_TASKS.filter((t) => t.status === 'open').reduce<Record<string, number>>((m, t) => ({ ...m, [t.clientSlug]: (m[t.clientSlug] ?? 0) + 1 }), {});
  }
  const supabase = portalSupabase();
  const [{ data: tasks, error }, clients] = await Promise.all([supabase.from('ai_tasks').select('client_id').eq('status', 'open').limit(1000), clientRefs()]);
  if (error) return {};
  const out: Record<string, number> = {};
  for (const t of tasks ?? []) {
    const slug = clients.get(t.client_id as string)?.slug;
    if (slug) out[slug] = (out[slug] ?? 0) + 1;
  }
  return out;
}
