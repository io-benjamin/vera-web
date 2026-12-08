import 'server-only';
import { normalizeServices, type ClientSnapshot } from './types';
import { tacontigo } from './sample/tacontigo';
import { isPortalDemo, isPortalUnavailable, portalSupabase } from './supabase-server';

export type Viewer =
  | { mode: 'demo'; role: 'team'; email: null; clientSlugs: string[] }
  | { mode: 'live'; role: 'team' | 'client'; email: string | null; userId: string; clientSlugs: string[] };

const SAMPLE_CLIENTS: ClientSnapshot[] = [tacontigo];

/** Fields only the Vera team sees. They are stored apart from the client-visible snapshot. */
export const INTERNAL_FIELDS = ['notes', 'searchQueries', 'competitors'] as const;
type InternalField = (typeof INTERNAL_FIELDS)[number];
export type ClientView = Omit<ClientSnapshot, InternalField>;

/** Who is looking, or null when nobody is signed in (live mode only). */
export async function getViewer(): Promise<Viewer | null> {
  if (isPortalUnavailable()) return null;
  if (isPortalDemo()) {
    return { mode: 'demo', role: 'team', email: null, clientSlugs: SAMPLE_CLIENTS.map((c) => c.slug) };
  }
  const supabase = portalSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [{ data: staff }, { data: memberships }] = await Promise.all([
    supabase.from('portal_staff').select('user_id').eq('user_id', user.id).maybeSingle(),
    supabase.from('portal_client_members').select('portal_clients(slug)').eq('user_id', user.id),
  ]);

  const clientSlugs = (memberships ?? [])
    .map((m) => (m.portal_clients as unknown as { slug: string } | null)?.slug)
    .filter((s): s is string => Boolean(s));

  return { mode: 'live', role: staff ? 'team' : 'client', email: user.email ?? null, userId: user.id, clientSlugs };
}

export function canSeeClient(viewer: Viewer, slug: string) {
  return viewer.role === 'team' || viewer.clientSlugs.includes(slug);
}

/** Full snapshot for the team view. Returns null if missing or not allowed. */
export async function getTeamSnapshot(viewer: Viewer, slug: string): Promise<ClientSnapshot | null> {
  if (viewer.role !== 'team') return null;
  if (viewer.mode === 'demo') return SAMPLE_CLIENTS.find((c) => c.slug === slug) ?? null;

  const supabase = portalSupabase();
  const client = await loadClientRow(slug);
  if (!client) return null;
  const [snapshot, { data: internal }] = await Promise.all([
    loadLatestSnapshot(client.id),
    supabase.from('portal_client_internal').select('data').eq('client_id', client.id).maybeSingle(),
  ]);
  if (!snapshot) return null;
  return {
    notes: [],
    searchQueries: null,
    competitors: [],
    ...snapshot,
    ...((internal?.data as Partial<ClientSnapshot>) ?? {}),
    slug,
    services: normalizeServices(client.services ?? snapshot.services),
  } as ClientSnapshot;
}

/** Client-safe snapshot: internal fields are never loaded. */
export async function getClientView(viewer: Viewer, slug: string): Promise<ClientView | null> {
  if (!canSeeClient(viewer, slug)) return null;
  if (viewer.mode === 'demo') {
    const full = SAMPLE_CLIENTS.find((c) => c.slug === slug);
    if (!full) return null;
    return stripInternal(full);
  }
  const client = await loadClientRow(slug);
  if (!client) return null;
  const snapshot = await loadLatestSnapshot(client.id);
  return snapshot ? stripInternal({ ...snapshot, slug, services: normalizeServices(client.services ?? snapshot.services) } as ClientSnapshot) : null;
}

/** Every client the viewer can see, with its latest snapshot. */
export async function listClients(viewer: Viewer): Promise<ClientView[]> {
  if (viewer.mode === 'demo') return SAMPLE_CLIENTS.map(stripInternal);
  // Row-level security limits this to the viewer's own clients unless they are staff.
  const clients = await selectClients((q) => q.order('name'));
  const views = await Promise.all(
    clients.map(async (c) => {
      const s = await loadLatestSnapshot(c.id);
      return s ? stripInternal({ ...s, slug: c.slug, services: normalizeServices(c.services ?? s.services) } as ClientSnapshot) : null;
    }),
  );
  return views.filter((v): v is ClientView => v !== null);
}

function stripInternal(s: ClientSnapshot): ClientView {
  const copy: Partial<ClientSnapshot> = { ...s };
  for (const f of INTERNAL_FIELDS) delete copy[f];
  return copy as ClientView;
}

type ClientRow = { id: string; slug: string; services?: string[] | null };

/**
 * Reads portal_clients rows with their services. If the services column
 * isn't there yet (supabase/services-migration.sql not run), falls back to
 * the snapshot's services so the portal keeps working.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function selectClients(refine: (q: any) => any): Promise<ClientRow[]> {
  const table = () => portalSupabase().from('portal_clients');
  const withServices = await refine(table().select('id, slug, services'));
  if (!withServices.error) return (withServices.data ?? []) as ClientRow[];
  const plain = await refine(table().select('id, slug'));
  return (plain.data ?? []) as ClientRow[];
}

async function loadClientRow(slug: string): Promise<ClientRow | null> {
  const rows = await selectClients((q) => q.eq('slug', slug).limit(1));
  return rows[0] ?? null;
}

async function loadLatestSnapshot(clientId: string): Promise<ClientView | null> {
  const { data } = await portalSupabase()
    .from('portal_snapshots')
    .select('data')
    .eq('client_id', clientId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  return (data?.data as ClientView) ?? null;
}

/** User ids with a login for this client (team only, live mode). */
export async function getClientMemberIds(viewer: Viewer, slug: string): Promise<string[]> {
  if (viewer.role !== 'team' || viewer.mode !== 'live') return [];
  const client = await loadClientRow(slug);
  if (!client) return [];
  const { data } = await portalSupabase().from('portal_client_members').select('user_id').eq('client_id', client.id);
  return (data ?? []).map((r) => r.user_id as string);
}
