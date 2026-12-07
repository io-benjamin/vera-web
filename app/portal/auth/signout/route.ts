import { NextResponse, type NextRequest } from 'next/server';
import { isPortalDemo, isPortalUnavailable, portalSupabase } from '@/lib/portal/supabase-server';

export async function POST(request: NextRequest) {
  if (!isPortalDemo() && !isPortalUnavailable()) await portalSupabase().auth.signOut();
  return NextResponse.redirect(new URL('/portal/login', request.nextUrl.origin), { status: 303 });
}
