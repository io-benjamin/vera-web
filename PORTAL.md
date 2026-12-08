# Vera client portal (phase 1)

Lives under `/portal`. The marketing site is untouched apart from a Tailwind
color group and the `/portal`-only middleware.

## Routes

| Route | Who | What |
|---|---|---|
| `/portal/login` | anyone | Email sign-in link (invited users only) |
| `/portal` | signed in | Sends team to `/portal/team`, clients to their dashboard |
| `/portal/[client]` | the client, team | Client dashboard: Vera Score and trend, Google numbers, map rankings, reviews, this month's work, next steps, connections |
| `/portal/team` | team | All clients with score, change and top fix |
| `/portal/team/[client]` | team | Score by area, fixes ranked by score points per hour, rankings, competitors, every check, Search Console queries, notes |

## Service areas

The client dashboard has three sections, matching the site: **More customers**
(score, Google numbers, rankings, reviews), **Less busywork** (`automations`:
jobs Vera runs, times run, time saved) and **Clear numbers** (`weekly`: a
plain-English weekly summary plus `businessTools` it is built from).

Each client sees only what they pay for: `portal_clients.services`
(`customers`, `busywork`, `numbers`), set under "What they pay for" on the
team page. Run `supabase/services-migration.sql` once to add the column;
until then everyone sees More customers only. A section with no data yet
shows a calm "on the way" state. Automations and weekly numbers are entered
by hand in the snapshot for now; POS and accounting connections come later.

## Demo mode

With no `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`, or with
`PORTAL_DEMO=1`, the portal skips login and shows the Tacontigo sample in
`lib/portal/sample/tacontigo.ts`. Numbers tagged `source: 'sample'` show a
SAMPLE label; they are placeholders until Google is connected.

## Going live

1. Run `supabase/portal-migration.sql` in the Supabase SQL editor.
2. In Supabase Auth, set the Site URL to `https://tryvera.dev` and add
   `https://tryvera.dev/portal/auth/callback` to the redirect URLs.
3. Invite yourself (Authentication > Users > Invite) and add your user id to `portal_staff`.
4. Add a row to `portal_clients`, a snapshot in `portal_snapshots.data`
   (the `ClientView` shape) and staff-only fields in `portal_client_internal.data`.
5. Invite the client's email and add them to `portal_client_members`.

## The Vera Score

`lib/portal/score.ts`. Each check has a weight; pass earns all of it, partial
half, fail none. Score = earned / total × 100. A fix's impact is the points
it would add; the team list sorts by impact per estimated hour.

## Restyling

All portal colors and fonts are CSS variables in `app/portal/portal.css`
(design direction D, "The Climb", in the Forest & Cream palette), exposed to Tailwind as `portal-*`.

## AI activity log (Less busywork)

Every step a Vera automation takes for a client is logged in Supabase, and the
portal reads only from that log. Plan: https://claude.ai/artifact/LMwSQrnUJoVMVcdqoj1HZd

- **Setup:** run `supabase/ai-activity-migration.sql` once in the Supabase SQL editor.
- **Tables:** `ai_automations`, `ai_events` (the audit log), `ai_tasks` (Needs you), `ai_ingest_keys`. Row-level security: staff see everything; client logins see their own automations, the events marked `visible_to_client`, and tasks assigned to the client. Clients can't write to the log; they answer tasks through `ai_resolve_task()`, which also logs who decided what.
- **Posting events:** make a key on the client's team page (shown once; only its SHA-256 is stored), then `POST /api/ai/events` with `Authorization: Bearer vera_sk_...`. The body format is documented in `app/api/ai/events/route.ts`. Automations are created on their first event. `external_id` makes retries safe.
- **Approvals:** send a `task` with `proposed_action` to open an approval. Poll `GET /api/ai/decisions?since=...` with the same key to see what a person approved or declined.
- **Pages:** client dashboard → Less busywork shows Needs you, this month's runs and time saved (runs × minutes per run), and Recent activity. Team → AI activity (`/portal/team/activity`) is the cross-client audit log with filters. Team client page → AI automations card edits automations and keys.
- **Retention:** `ai_purge_old_events(12)` deletes steps older than 12 months; schedule it with pg_cron (see the SQL file).

Try it after making a key:

```bash
curl -X POST https://tryvera.dev/api/ai/events \
  -H "Authorization: Bearer $VERA_KEY" -H "Content-Type: application/json" \
  -d '{"automation":"missed-call","automation_name":"Missed-call text back","run_id":"test-1","kind":"trigger","channel":"call","summary":"Test: missed call","visible_to_client":false}'
```
