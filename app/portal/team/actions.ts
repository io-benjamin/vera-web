'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { hasAdminKey, inviteOrFindUser } from '@/lib/portal/admin';
import { blankSnapshot, RESERVED_SLUGS, slugify, type NewClientInput } from '@/lib/portal/blank';
import { getViewer, INTERNAL_FIELDS } from '@/lib/portal/data';
import { tacontigo } from '@/lib/portal/sample/tacontigo';
import { portalSupabase } from '@/lib/portal/supabase-server';
import { normalizeServices, SERVICE_AREAS, type ClientSnapshot, type ClientStatus, type ServiceArea } from '@/lib/portal/types';

export type FormState = { error?: string; ok?: string } | undefined;

async function requireLiveStaff() {
  const viewer = await getViewer();
  if (!viewer || viewer.role !== 'team') return { error: 'Only the Vera team can do this.' } as const;
  if (viewer.mode !== 'live') return { error: "Demo mode doesn't save anything. Sign in on tryvera.dev to add real clients." } as const;
  return { viewer } as const;
}

/** Saves a client row, its first snapshot and its internal fields. */
async function saveClient(snapshot: ClientSnapshot): Promise<string | null> {
  const supabase = portalSupabase();
  const base = { slug: snapshot.slug, name: snapshot.name };
  let { data: row, error } = await supabase
    .from('portal_clients')
    .insert({ ...base, services: normalizeServices(snapshot.services) })
    .select('id')
    .single();
  if (error && isMissingServicesColumn(error)) {
    // services-migration.sql not run yet: the snapshot still carries the services.
    ({ data: row, error } = await supabase.from('portal_clients').insert(base).select('id').single());
  }
  if (error || !row) {
    if (error?.code === '23505') return 'A client with that portal address already exists. Pick another.';
    return `Couldn't save the client: ${error?.message ?? 'unknown error'}`;
  }
  const internal: Record<string, unknown> = {};
  const visible: Record<string, unknown> = { ...snapshot };
  for (const f of INTERNAL_FIELDS) {
    internal[f] = snapshot[f];
    delete visible[f];
  }
  const [{ error: snapErr }, { error: intErr }] = await Promise.all([
    supabase.from('portal_snapshots').insert({ client_id: row.id, period: snapshot.period, data: visible }),
    supabase.from('portal_client_internal').insert({ client_id: row.id, data: internal }),
  ]);
  if (snapErr || intErr) {
    await supabase.from('portal_clients').delete().eq('id', row.id);
    return `Couldn't save the client's dashboard: ${(snapErr ?? intErr)?.message}`;
  }
  return null;
}

function isMissingServicesColumn(error: { code?: string; message?: string }) {
  return error.code === 'PGRST204' || error.code === '42703' || /column .*services|services.*column/i.test(error.message ?? '');
}

function readServices(form: FormData): ServiceArea[] {
  return normalizeServices(form.getAll('services').map(String));
}

export async function addClient(_prev: FormState, form: FormData): Promise<FormState> {
  const auth = await requireLiveStaff();
  if ('error' in auth) return { error: auth.error };

  const text = (k: string) => String(form.get(k) ?? '').trim();
  const name = text('name');
  if (!name) return { error: 'Add the business name.' };
  const slug = slugify(text('slug') || name);
  if (!slug || RESERVED_SLUGS.includes(slug)) return { error: 'Pick a different portal address.' };
  let website = text('website');
  if (website && !/^https?:\/\//i.test(website)) website = `https://${website}`;
  const status = (['onboarding', 'active', 'paused'].includes(text('status')) ? text('status') : 'onboarding') as ClientStatus;

  const input: NewClientInput = {
    name,
    slug,
    businessType: text('businessType') || 'Local business',
    location: text('location'),
    website,
    phone: text('phone'),
    plan: text('plan') || 'Not set',
    status,
    contactName: text('contactName'),
    contactEmail: text('contactEmail').toLowerCase(),
  };
  const today = new Date().toISOString().slice(0, 10);
  const err = await saveClient({ ...blankSnapshot(input, today), services: readServices(form) });
  if (err) return { error: err };
  revalidatePath('/portal/team');
  redirect(`/portal/team/${slug}?added=1`);
}

/** One click: Tacontigo with this week's audit and work. Made-up sample traffic numbers are left out. */
export async function importTacontigo(): Promise<void> {
  const auth = await requireLiveStaff();
  if ('error' in auth) redirect('/portal/team');
  const snapshot: ClientSnapshot = {
    ...tacontigo,
    metrics: tacontigo.metrics.filter((m) => m.source !== 'sample'),
    services: ['customers'],
    automations: [],
    weekly: null,
    businessTools: [],
  };
  const err = await saveClient(snapshot);
  revalidatePath('/portal/team');
  redirect(err ? `/portal/team?error=${encodeURIComponent(err)}` : '/portal/team');
}

/** Invites the client's owner (or adds an existing login) so they can see their own dashboard. */
export async function inviteOwner(_prev: FormState, form: FormData): Promise<FormState> {
  const auth = await requireLiveStaff();
  if ('error' in auth) return { error: auth.error };
  if (!hasAdminKey()) return { error: 'Invites need SUPABASE_SERVICE_ROLE_KEY in Vercel. Ask Claude how to add it.' };

  const slug = String(form.get('slug') ?? '');
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid email.' };

  const supabase = portalSupabase();
  const { data: client } = await supabase.from('portal_clients').select('id').eq('slug', slug).maybeSingle();
  if (!client) return { error: 'Client not found.' };

  const host = headers().get('host');
  const proto = host?.startsWith('localhost') ? 'http' : 'https';
  const redirectTo = `${proto}://${host}/portal/auth/confirm?next=/portal/set-password`;
  const result = await inviteOrFindUser(email, redirectTo);
  if ('error' in result) return { error: result.error };

  const { error } = await supabase.from('portal_client_members').upsert({ client_id: client.id, user_id: result.userId });
  if (error) return { error: `Invite sent, but linking it to the client failed: ${error.message}` };
  revalidatePath(`/portal/team/${slug}`);
  return {
    ok: result.invited
      ? `Invite sent to ${email}. They click the link, choose a password, and land on their dashboard.`
      : `${email} already had a login, so they can see this dashboard now. No email sent.`,
  };
}

/** Sets which areas a client pays for, and so which sections of the portal they see. */
export async function updateServices(_prev: FormState, form: FormData): Promise<FormState> {
  const auth = await requireLiveStaff();
  if ('error' in auth) return { error: auth.error };
  const slug = String(form.get('slug') ?? '');
  const picked = form.getAll('services').map(String);
  if (!picked.length) return { error: 'Pick at least one.' };
  const services = readServices(form);

  const supabase = portalSupabase();
  const { data: client, error } = await supabase.from('portal_clients').update({ services }).eq('slug', slug).select('id').maybeSingle();
  if (error) {
    if (isMissingServicesColumn(error)) return { error: 'Run supabase/services-migration.sql in Supabase first, then save again.' };
    return { error: `Couldn't save: ${error.message}` };
  }
  if (!client) return { error: 'Client not found.' };
  revalidatePath(`/portal/team/${slug}`);
  revalidatePath(`/portal/${slug}`);
  revalidatePath('/portal/team');
  const labels = SERVICE_AREAS.filter((a) => services.includes(a.id)).map((a) => a.label);
  return { ok: `Saved. ${labels.join(', ')} ${labels.length > 1 ? 'are' : 'is'} on their dashboard.` };
}
