// The AI activity log: every step an automation takes for a client.
// Shapes shared by the server loaders and the portal components.
// Tables and security: supabase/ai-activity-migration.sql.

export type AiEventKind = 'trigger' | 'message_in' | 'ai_reply' | 'action' | 'handoff' | 'error' | 'note';
export type AiChannel = 'sms' | 'call' | 'email' | 'web_form' | 'google' | 'portal' | 'other';
export type AiOutcome = 'handled' | 'booked' | 'handed_off' | 'no_reply' | 'failed';
export type AiTaskStatus = 'open' | 'done' | 'approved' | 'declined' | 'dismissed';

export interface AiEvent {
  id: string;
  clientSlug: string;
  clientName: string;
  automationSlug: string | null;
  automationName: string | null;
  runId: string;
  occurredAt: string; // ISO timestamp
  kind: AiEventKind;
  channel: AiChannel | null;
  contactName: string | null;
  contactHandle: string | null;
  summary: string;
  /** What came in: the customer's message, the form, the call details. */
  input: string | null;
  /** What the AI said or did. */
  output: string | null;
  outcome: AiOutcome | null;
  needsHuman: boolean;
  /** False for errors, test runs and internal notes. Clients never load these. */
  visibleToClient: boolean;
  /** Team only. */
  model?: string | null;
}

/** One job from start to finish: a missed call and the texts that followed. */
export interface AiRun {
  key: string;
  clientSlug: string;
  clientName: string;
  runId: string;
  automationName: string;
  contactName: string | null;
  contactHandle: string | null;
  channel: AiChannel | null;
  startedAt: string;
  lastAt: string;
  /** The last outcome any step reported. */
  outcome: AiOutcome | null;
  needsHuman: boolean;
  hasError: boolean;
  hasHidden: boolean;
  headline: string;
  /** Oldest first. */
  events: AiEvent[];
}

export interface AiTask {
  id: string;
  clientSlug: string;
  clientName: string;
  automationName: string | null;
  runId: string | null;
  kind: 'callback' | 'approval' | 'review' | 'fix';
  assignee: 'client' | 'vera';
  title: string;
  detail: string | null;
  proposedAction: Record<string, unknown> | null;
  status: AiTaskStatus;
  createdAt: string;
  resolvedAt: string | null;
}

export interface AiAutomationRow {
  id: string;
  clientSlug: string;
  slug: string;
  name: string;
  does: string;
  status: 'live' | 'setting_up' | 'paused';
  minutesPerRun: number;
}

export interface AiKey {
  id: string;
  label: string;
  keyHint: string;
  createdAt: string;
  lastUsedAt: string | null;
  revokedAt: string | null;
}

/** Groups steps into runs, newest run first. Steps inside a run stay oldest first. */
export function groupRuns(events: AiEvent[], limit = 50): AiRun[] {
  const byRun = new Map<string, AiEvent[]>();
  for (const e of events) {
    const key = `${e.clientSlug}:${e.runId}`;
    const list = byRun.get(key);
    if (list) list.push(e);
    else byRun.set(key, [e]);
  }
  const runs: AiRun[] = [];
  byRun.forEach((list, key) => {
    const steps = [...list].sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));
    const first = steps[0];
    const last = steps[steps.length - 1];
    const withContact = steps.find((s) => s.contactName || s.contactHandle);
    const lastOutcome = [...steps].reverse().find((s) => s.outcome)?.outcome ?? null;
    const headline = steps.find((s) => s.kind === 'trigger')?.summary ?? first.summary;
    runs.push({
      key,
      clientSlug: first.clientSlug,
      clientName: first.clientName,
      runId: first.runId,
      automationName: steps.find((s) => s.automationName)?.automationName ?? 'Automation',
      contactName: withContact?.contactName ?? null,
      contactHandle: withContact?.contactHandle ?? null,
      channel: first.channel,
      startedAt: first.occurredAt,
      lastAt: last.occurredAt,
      outcome: lastOutcome,
      needsHuman: steps.some((s) => s.needsHuman || s.kind === 'handoff'),
      hasError: steps.some((s) => s.kind === 'error'),
      hasHidden: steps.some((s) => !s.visibleToClient),
      headline,
      events: steps,
    });
  });
  return runs.sort((a, b) => b.lastAt.localeCompare(a.lastAt)).slice(0, limit);
}

export const OUTCOME_LABELS: Record<AiOutcome, string> = {
  handled: 'Handled',
  booked: 'Booked',
  handed_off: 'Passed to you',
  no_reply: 'No reply',
  failed: 'Failed',
};

export const CHANNEL_LABELS: Record<AiChannel, string> = {
  sms: 'Text',
  call: 'Call',
  email: 'Email',
  web_form: 'Web form',
  google: 'Google',
  portal: 'Portal',
  other: 'Other',
};

/** Portal times read in Eastern time: Vera's clients are in Virginia for now. */
export const PORTAL_TIME_ZONE = 'America/New_York';

export function formatWhen(iso: string, withDate = true) {
  const d = new Date(iso);
  const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: PORTAL_TIME_ZONE });
  if (!withDate) return time;
  const date = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: PORTAL_TIME_ZONE });
  return `${date}, ${time}`;
}
