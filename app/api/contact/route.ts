import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  // Honeypot field: real people never fill it in.
  if (clip(body.company_site, 200)) return NextResponse.json({ ok: true });

  const row = {
    name: clip(body.name, 120),
    email: clip(body.email, 200),
    business: clip(body.business, 200),
    website: clip(body.website, 300),
    interest: clip(body.interest, 40),
    message: clip(body.message, 4000),
  };
  if (!row.name || !EMAIL_RE.test(row.email)) {
    return NextResponse.json({ error: 'Please add your name and a valid email.' }, { status: 400 });
  }
  if (!supabase) {
    return NextResponse.json({ error: 'not_configured' }, { status: 503 });
  }
  const { error } = await supabase.from('contact_requests').insert([row]);
  if (error) return NextResponse.json({ error: 'save_failed' }, { status: 502 });
  return NextResponse.json({ ok: true });
}
