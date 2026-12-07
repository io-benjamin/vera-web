import { NextResponse } from 'next/server';
import { runAudit } from '@/lib/auditor';
import { normalizePublicUrl } from '@/lib/server/safe-url';
import { supabase } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: { url?: unknown; email?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Send a website address.' }, { status: 400 });
  }
  const url = typeof body.url === 'string' ? await normalizePublicUrl(body.url) : null;
  if (!url) return NextResponse.json({ error: "That doesn't look like a public website address." }, { status: 400 });
  const email = typeof body.email === 'string' && EMAIL_RE.test(body.email.trim()) ? body.email.trim().slice(0, 200) : null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const result = await runAudit(url.toString(), { signal: controller.signal });
    if (email && supabase) {
      // Saved as a lead; a failure here shouldn't block the visitor's results.
      await supabase.from('audit_requests').insert([{ email, website: url.toString() }]).then(() => undefined, () => undefined);
    }
    return NextResponse.json({
      url: result.url,
      score: result.score,
      loadTimeMs: result.performance.loadTimeMs,
      https: result.security.https,
      mobile: result.mobile.hasViewport,
      title: result.meta.title,
      issues: result.issues.slice(0, 12).map((i) => ({ severity: i.severity, title: i.title, description: i.description, recommendation: i.recommendation })),
      saved: Boolean(email && supabase),
    });
  } finally {
    clearTimeout(timer);
  }
}
