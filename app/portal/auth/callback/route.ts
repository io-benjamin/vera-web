import { NextResponse, type NextRequest } from 'next/server';
import { isPortalDemo, isPortalUnavailable, portalSupabase } from '@/lib/portal/supabase-server';

// The sign-in email links here. Exchanges the one-time code for a session cookie.
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const code = url.searchParams.get('code');
  const next = safeNext(url.searchParams.get('next'));
  if (isPortalDemo() || isPortalUnavailable() || !code) return NextResponse.redirect(new URL('/portal', url.origin));

  const { error } = await portalSupabase().auth.exchangeCodeForSession(code);
  if (error) return NextResponse.redirect(new URL('/portal/login?error=link', url.origin));
  return NextResponse.redirect(new URL(next, url.origin));
}

/** Only allow redirects inside the portal. */
function safeNext(next: string | null) {
  return next && next.startsWith('/portal') && !next.startsWith('//') ? next : '/portal';
}
