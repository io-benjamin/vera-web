import { NextResponse } from 'next/server';
import { bearerKey, ingestClient } from '@/lib/portal/ingest';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// GET /api/ai/decisions?since=2026-12-01T00:00:00Z
// An automation waiting on an approval asks here which of its client's tasks a
// person has answered (approved, declined, done or dismissed) since a time.
// Defaults to the last 7 days.

export async function GET(req: Request) {
  const key = bearerKey(req);
  if (!key) return NextResponse.json({ ok: false, error: 'missing_key' }, { status: 401 });
  const db = ingestClient();
  if (!db) return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });

  const since = new URL(req.url).searchParams.get('since');
  const sinceDate = since ? new Date(since) : null;
  if (since && (!sinceDate || Number.isNaN(sinceDate.getTime()))) {
    return NextResponse.json({ ok: false, error: 'since must be an ISO time' }, { status: 400 });
  }
  const { data, error } = await db.rpc('ai_task_decisions', sinceDate ? { p_key: key, p_since: sinceDate.toISOString() } : { p_key: key });
  if (error) {
    if (/invalid_key/.test(error.message)) return NextResponse.json({ ok: false, error: 'invalid_key' }, { status: 401 });
    return NextResponse.json({ ok: false, error: error.message.slice(0, 200) }, { status: 500 });
  }
  return NextResponse.json({ ok: true, decisions: data ?? [] });
}
