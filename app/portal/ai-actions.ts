'use server';

import { createHash, randomBytes } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getViewer } from '@/lib/portal/data';
import { KEY_PREFIX } from '@/lib/portal/ingest';
import { portalSupabase } from '@/lib/portal/supabase-server';

// Actions for the AI activity log: answering Needs you tasks (clients and team),
// and managing automations and their keys (team only).

export type KeyFormState = { error?: string; ok?: string; key?: string } | undefined;

const STATUSES = ['done', 'approved', 'declined', 'dismissed'] as const;

function safeBack(path: FormDataEntryValue | null) {
  const p = String(path ?? '');
  return p.startsWith('/portal') && !p.startsWith('//') ? p : '/portal';
}

/** Mark a Needs you task done, or approve or decline it. The database checks who may. */
export async function resolveTask(form: FormData) {
  const back = safeBack(form.get('back'));
  const viewer = await getViewer();
  if (!viewer) redirect('/portal/login');
  if (viewer.mode !== 'live') redirect(`${back}${back.includes('?') ? '&' : '?'}notice=demo`);

  const status = String(form.get('status') ?? '');
  const taskId = String(form.get('task') ?? '');
  const note = String(form.get('note') ?? '').trim().slice(0, 2000) || null;
  if (!STATUSES.includes(status as (typeof STATUSES)[number]) || !/^[0-9a-f-]{36}$/.test(taskId)) redirect(back);

  await portalSupabase().rpc('ai_resolve_task', { p_task: taskId, p_status: status, p_note: note });
  revalidatePath(back.split('?')[0]);
  redirect(back);
}

async function requireLiveStaff() {
  const viewer = await getViewer();
  if (!viewer || viewer.role !== 'team') return { error: 'Only the Vera team can do this.' } as const;
  if (viewer.mode !== 'live') return { error: "Demo mode doesn't save anything." } as const;
  return { viewer } as const;
}

async function clientId(slug: string) {
  const { data } = await portalSupabase().from('portal_clients').select('id').eq('slug', slug).maybeSingle();
  return (data?.id as string | undefined) ?? null;
}

/** Makes a new key for a client's automations. The key is shown once and only its fingerprint is saved. */
export async function createIngestKey(_prev: KeyFormState, form: FormData): Promise<KeyFormState> {
  const auth = await requireLiveStaff();
  if ('error' in auth) return { error: auth.error };
  const slug = String(form.get('slug') ?? '');
  const label = String(form.get('label') ?? '').trim().slice(0, 100) || 'Automation key';
  const id = await clientId(slug);
  if (!id) return { error: 'Client not found.' };

  const key = KEY_PREFIX + randomBytes(32).toString('base64url');
  const keyHash = createHash('sha256').update(key, 'utf8').digest('hex');
  const { error } = await portalSupabase()
    .from('ai_ingest_keys')
    .insert({ client_id: id, label, key_hash: keyHash, key_hint: key.slice(0, KEY_PREFIX.length + 4) });
  if (error) return { error: `Couldn't save the key: ${error.message}` };
  revalidatePath(`/portal/team/${slug}`);
  return { ok: 'Copy this key now. It won’t be shown again.', key };
}

export async function revokeIngestKey(form: FormData) {
  const slug = String(form.get('slug') ?? '');
  const auth = await requireLiveStaff();
  if (!('error' in auth)) {
    await portalSupabase().from('ai_ingest_keys').update({ revoked_at: new Date().toISOString() }).eq('id', String(form.get('id') ?? ''));
  }
  revalidatePath(`/portal/team/${slug}`);
  redirect(`/portal/team/${slug}#ai`);
}

/** Adds an automation before it first runs, or changes its name, status or minutes saved per run. */
export async function saveAutomation(_prev: KeyFormState, form: FormData): Promise<KeyFormState> {
  const auth = await requireLiveStaff();
  if ('error' in auth) return { error: auth.error };
  const slug = String(form.get('slug') ?? '');
  const id = await clientId(slug);
  if (!id) return { error: 'Client not found.' };

  const automationId = String(form.get('id') ?? '');
  const name = String(form.get('name') ?? '').trim().slice(0, 120);
  const does = String(form.get('does') ?? '').trim().slice(0, 300);
  const status = String(form.get('status') ?? 'setting_up');
  const minutes = Math.max(0, Math.min(600, Math.round(Number(form.get('minutes') ?? 3) || 0)));
  if (!name) return { error: 'Give it a name.' };
  if (!['live', 'setting_up', 'paused'].includes(status)) return { error: 'Pick a status.' };

  const supabase = portalSupabase();
  if (automationId) {
    const { error } = await supabase.from('ai_automations').update({ name, does, status, minutes_per_run: minutes }).eq('id', automationId).eq('client_id', id);
    if (error) return { error: error.message };
  } else {
    const autoSlug = String(form.get('autoSlug') ?? '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60);
    if (!autoSlug) return { error: 'Add a short id, like missed-call.' };
    const { error } = await supabase.from('ai_automations').insert({ client_id: id, slug: autoSlug, name, does, status, minutes_per_run: minutes });
    if (error) return { error: error.code === '23505' ? 'That id is already used for this client.' : error.message };
  }
  revalidatePath(`/portal/team/${slug}`);
  revalidatePath(`/portal/${slug}`);
  return { ok: 'Saved.' };
}
