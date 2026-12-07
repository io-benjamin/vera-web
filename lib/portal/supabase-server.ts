import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

/**
 * The portal runs in demo mode (sample data, no login) until Supabase is
 * configured, or when PORTAL_DEMO=1 is set for previews.
 */
export function isPortalDemo(): boolean {
  return (
    process.env.PORTAL_DEMO === '1' ||
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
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
