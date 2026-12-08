import { NextResponse } from 'next/server';
import { bearerKey, ingestClient } from '@/lib/portal/ingest';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// POST /api/ai/events
// Automations log each step here. Body: one event, or { "events": [...] } (up to 50).
//
//   {
//     "automation": "missed-call",            // slug; created on first use
//     "automation_name": "Missed-call text back",
//     "run_id": "CA1234",                     // every step of one job shares it
//     "external_id": "SM5678",                // optional; a retry with the same id is ignored
//     "kind": "trigger" | "message_in" | "ai_reply" | "action" | "handoff" | "error" | "note",
//     "channel": "sms" | "call" | "email" | "web_form" | "google" | "portal" | "other",
//     "contact": { "name": "Dana", "handle": "(804) 555-0142" },
//     "summary": "Missed call",               // one line, shown in the portal
//     "input": "What the customer said",      // optional
//     "output": "What the AI said or did",    // optional
//     "outcome": "handled" | "booked" | "handed_off" | "no_reply" | "failed",
//     "visible_to_client": true,              // errors default to false
//     "model": "claude-...",
//     "meta": { ... },                        // optional, team only in practice
//     "task": {                               // optional: opens a "Needs you" item
//       "title": "Call back Dana about a quote",
//       "detail": "...",
//       "assignee": "client" | "vera",
//       "kind": "callback" | "approval" | "review" | "fix",
//       "proposed_action": { ... }            // makes it an approval
//     }
//   }

const MAX_BYTES = 64 * 1024;

export async function POST(req: Request) {
  const key = bearerKey(req);
  if (!key) return NextResponse.json({ ok: false, error: 'missing_key' }, { status: 401 });
  const db = ingestClient();
  if (!db) return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });

  const text = await req.text();
  if (text.length > MAX_BYTES) return NextResponse.json({ ok: false, error: 'too_large' }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const batch = body && typeof body === 'object' && Array.isArray((body as { events?: unknown }).events) ? (body as { events: unknown[] }).events : [body];
  if (batch.length === 0 || batch.length > 50) return NextResponse.json({ ok: false, error: 'send 1 to 50 events' }, { status: 400 });

  const results = [];
  for (const event of batch) {
    if (!event || typeof event !== 'object' || Array.isArray(event)) {
      results.push({ ok: false, error: 'event must be an object' });
      continue;
    }
    const { data, error } = await db.rpc('ai_ingest_event', { p_key: key, p_event: event });
    if (error) {
      // Bad values (unknown kind, bad date) come back as database errors.
      results.push({ ok: false, error: error.message.slice(0, 200) });
      continue;
    }
    if (data?.error === 'invalid_key') return NextResponse.json({ ok: false, error: 'invalid_key' }, { status: 401 });
    results.push(data);
  }

  const allOk = results.every((r) => r && (r as { ok?: boolean }).ok);
  const payload = Array.isArray((body as { events?: unknown }).events) ? { ok: allOk, results } : results[0];
  return NextResponse.json(payload, { status: allOk ? 200 : 400 });
}
