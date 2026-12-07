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
  if (!email) return NextResponse.json({ error: 'Enter your email so we can send you the full report.' }, { status: 400 });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const result = await runAudit(url.toString(), { signal: controller.signal });
    const counts = { critical: 0, warning: 0, info: 0 };
    for (const i of result.issues) counts[i.severity] += 1;
    let saved = false;
    if (supabase) {
      // The full findings stay with Vera; visitors only see the score and counts.
      // Falls back to the basic lead row if the score/details columns haven't been added yet.
      const lead = { email, website: url.toString() };
      const details = { ...lead, score: result.score, issue_count: result.issues.length, details: result };
      const first = await supabase.from('audit_requests').insert([details]).then((r) => r, () => ({ error: true }));
      if (!first.error) saved = true;
      else {
        const second = await supabase.from('audit_requests').insert([lead]).then((r) => r, () => ({ error: true }));
        saved = !second.error;
      }
    }
    // Deliberately no issue titles or fixes here: the detailed report is something Vera walks clients through.
    return NextResponse.json({
      url: result.url,
      score: result.score,
      issueCount: result.issues.length,
      counts,
      saved,
    });
  } finally {
    clearTimeout(timer);
  }
}
