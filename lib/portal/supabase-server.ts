import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export function isPortalConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

/**
 * Demo mode (sample data, no login) runs when PORTAL_DEMO=1, or when Supabase
 * isn't configured on a preview deploy or in local dev. The sample includes
 * real client details and internal notes, so it never runs on the production
 * site unless PORTAL_DEMO=1 is set on purpose.
 */
export function isPortalDemo(): boolean {
  if (process.env.PORTAL_DEMO === '1') return true;
  if (isPortalConfigured()) return false;
  return process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development';
}

/** Production without Supabase: the portal shows a "being set up" notice and no data. */
export function isPortalUnavailable(): boolean {
  return !isPortalDemo() && !isPortalConfigured();
}

/** Supabase client bound to the signed-in user's session cookies (server components, route handlers). */
export function portalSupabase() {
  const cookieStore = cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server components can't set cookies; the middleware refreshes the session instead.
        }
      },
    },
  });
}
