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
