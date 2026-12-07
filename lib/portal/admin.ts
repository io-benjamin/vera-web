import 'server-only';
import { createClient } from '@supabase/supabase-js';

// Admin client for inviting client logins. Needs SUPABASE_SERVICE_ROLE_KEY,
// which the Vercel Supabase integration adds. Server-only; never sent to a browser.
export function hasAdminKey() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function admin() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

/** Emails an invite. If the person already has a login, returns their id instead. */
export async function inviteOrFindUser(email: string, redirectTo: string): Promise<{ userId: string; invited: boolean } | { error: string }> {
  const a = admin().auth.admin;
  const { data, error } = await a.inviteUserByEmail(email, { redirectTo });
  if (data?.user) return { userId: data.user.id, invited: true };
  if (error && /already|registered|exists/i.test(error.message)) {
    const existing = await findUserByEmail(email);
    if (existing) return { userId: existing, invited: false };
  }
  if (error && /rate limit/i.test(error.message)) {
    return { error: 'Supabase hit its email limit (about 2 an hour). Try again in an hour, or set up email sending (SMTP) in Supabase.' };
  }
  return { error: error?.message ?? 'The invite failed.' };
}

async function findUserByEmail(email: string) {
  const target = email.toLowerCase();
  for (let page = 1; page <= 10; page++) {
    const { data } = await admin().auth.admin.listUsers({ page, perPage: 200 });
    const hit = data?.users.find((u) => u.email?.toLowerCase() === target);
    if (hit) return hit.id;
    if (!data || data.users.length < 200) return null;
  }
  return null;
}

/** Emails and last sign-in for a list of user ids. */
export async function describeUsers(ids: string[]) {
  const a = admin().auth.admin;
  const rows = await Promise.all(ids.map((id) => a.getUserById(id)));
  return rows
    .map((r) => r.data.user)
    .filter((u): u is NonNullable<typeof u> => Boolean(u))
    .map((u) => ({ id: u.id, email: u.email ?? '', lastSignIn: u.last_sign_in_at ?? null, invitedAt: u.invited_at ?? null }));
}
