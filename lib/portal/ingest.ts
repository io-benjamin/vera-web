import 'server-only';
import { supabase } from '@/lib/supabase';

// Shared by the automation endpoints under /api/ai. Automations authenticate
// with a per-client key in the Authorization header: "Bearer vera_sk_...".
// The key is checked inside Postgres (ai_ingest_event / ai_task_decisions),
// which only stores its SHA-256 fingerprint.

export function bearerKey(req: Request): string | null {
  const h = req.headers.get('authorization') ?? '';
  const m = /^Bearer\s+(vera_sk_[A-Za-z0-9_-]{20,200})$/.exec(h.trim());
  return m ? m[1] : null;
}

export function ingestClient() {
  return supabase;
}

export const KEY_PREFIX = 'vera_sk_';
