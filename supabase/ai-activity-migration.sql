-- Vera AI activity log (phase 1)
-- Run once in the Supabase SQL editor, after portal-migration.sql and
-- services-migration.sql. Safe to run again.
--
-- What it adds:
--   ai_automations  one job Vera runs for one client (missed-call text back, ...)
--   ai_events       every step an automation takes: what came in, what the AI
--                   said, what it did, how it ended. This is the audit log.
--   ai_tasks        the "Needs you" queue: handoffs, failures, approvals.
--   ai_ingest_keys  secret keys automations use to post events. Only a SHA-256
--                   fingerprint is stored, never the key.
--
-- Who sees what (row-level security):
--   * Vera staff (portal_staff) read and manage everything.
--   * A client login reads only its own client's automations, the events marked
--     visible_to_client, and tasks assigned to the client. Clients can't write
--     to the log; they answer their tasks through ai_resolve_task().
--   * Automations never log in. They call ai_ingest_event() with their key,
--     which can only write to the key's own client.

-- ---------------------------------------------------------------- tables

create table if not exists ai_automations (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references portal_clients (id) on delete cascade,
  slug text not null check (slug ~ '^[a-z0-9-]{1,60}$'),
  name text not null,
  does text not null default '',
  status text not null default 'setting_up' check (status in ('live', 'setting_up', 'paused')),
  -- What one run would take the owner by hand. Time saved = runs x this.
  minutes_per_run integer not null default 3 check (minutes_per_run between 0 and 600),
  created_at timestamptz not null default now(),
  unique (client_id, slug)
);

create table if not exists ai_events (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references portal_clients (id) on delete cascade,
  automation_id uuid references ai_automations (id) on delete set null,
  -- Every step of one job (one missed call and its conversation) shares a run id.
  run_id text not null check (length(run_id) between 1 and 200),
  -- Set by the automation so a retried post isn't logged twice.
  external_id text check (length(external_id) <= 200),
  occurred_at timestamptz not null default now(),
  kind text not null check (kind in ('trigger', 'message_in', 'ai_reply', 'action', 'handoff', 'error', 'note')),
  channel text check (channel in ('sms', 'call', 'email', 'web_form', 'google', 'portal', 'other')),
  contact_name text check (length(contact_name) <= 200),
  contact_handle text check (length(contact_handle) <= 200),
  summary text not null check (length(summary) between 1 and 500),
  input text check (length(input) <= 8000),
  output text check (length(output) <= 8000),
  outcome text check (outcome in ('handled', 'booked', 'handed_off', 'no_reply', 'failed')),
  needs_human boolean not null default false,
  visible_to_client boolean not null default true,
  model text check (length(model) <= 100),
  meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists ai_events_client_time on ai_events (client_id, occurred_at desc);
create index if not exists ai_events_run on ai_events (client_id, run_id, occurred_at);
create index if not exists ai_events_time on ai_events (occurred_at desc);
create unique index if not exists ai_events_external on ai_events (client_id, external_id) where external_id is not null;

create table if not exists ai_tasks (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references portal_clients (id) on delete cascade,
  automation_id uuid references ai_automations (id) on delete set null,
  event_id uuid references ai_events (id) on delete set null,
  run_id text,
  kind text not null default 'callback' check (kind in ('callback', 'approval', 'review', 'fix')),
  assignee text not null default 'client' check (assignee in ('client', 'vera')),
  title text not null check (length(title) between 1 and 300),
  detail text check (length(detail) <= 4000),
  -- For approvals: what the automation wants to do once a person says yes.
  proposed_action jsonb,
  status text not null default 'open' check (status in ('open', 'done', 'approved', 'declined', 'dismissed')),
  resolved_at timestamptz,
  resolved_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists ai_tasks_open on ai_tasks (client_id, status, created_at desc);

create table if not exists ai_ingest_keys (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references portal_clients (id) on delete cascade,
  label text not null check (length(label) between 1 and 100),
  key_hash text not null unique check (key_hash ~ '^[0-9a-f]{64}$'),
  -- First characters of the key, to tell keys apart. Not enough to use it.
  key_hint text not null default '',
  created_at timestamptz not null default now(),
  last_used_at timestamptz,
  revoked_at timestamptz
);

-- ---------------------------------------------------------------- security

alter table ai_automations enable row level security;
alter table ai_events enable row level security;
alter table ai_tasks enable row level security;
alter table ai_ingest_keys enable row level security;

drop policy if exists "staff all automations" on ai_automations;
create policy "staff all automations" on ai_automations for all to authenticated
  using (portal_is_staff()) with check (portal_is_staff());
drop policy if exists "members read own automations" on ai_automations;
create policy "members read own automations" on ai_automations for select to authenticated
  using (portal_is_member(client_id));

drop policy if exists "staff all events" on ai_events;
create policy "staff all events" on ai_events for all to authenticated
  using (portal_is_staff()) with check (portal_is_staff());
drop policy if exists "members read own visible events" on ai_events;
create policy "members read own visible events" on ai_events for select to authenticated
  using (visible_to_client and portal_is_member(client_id));

drop policy if exists "staff all tasks" on ai_tasks;
create policy "staff all tasks" on ai_tasks for all to authenticated
  using (portal_is_staff()) with check (portal_is_staff());
drop policy if exists "members read own tasks" on ai_tasks;
create policy "members read own tasks" on ai_tasks for select to authenticated
  using (assignee = 'client' and portal_is_member(client_id));

drop policy if exists "staff all keys" on ai_ingest_keys;
create policy "staff all keys" on ai_ingest_keys for all to authenticated
  using (portal_is_staff()) with check (portal_is_staff());

-- ---------------------------------------------------------------- ingest

-- Called by automations (through POST /api/ai/events) with their secret key.
-- Logs one step; opens a Needs you task when the event asks for one.
create or replace function ai_ingest_event(p_key text, p_event jsonb)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  k ai_ingest_keys;
  auto_id uuid;
  auto_slug text := lower(coalesce(p_event->>'automation', ''));
  ev_kind text := coalesce(p_event->>'kind', 'note');
  ev_id uuid;
  task_id uuid;
  t jsonb := p_event->'task';
begin
  select * into k from ai_ingest_keys
   where key_hash = encode(sha256(convert_to(coalesce(p_key, ''), 'UTF8')), 'hex') and revoked_at is null;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'invalid_key');
  end if;
  if auto_slug !~ '^[a-z0-9-]{1,60}$' then
    return jsonb_build_object('ok', false, 'error', 'automation must be a slug like missed-call');
  end if;

  update ai_ingest_keys set last_used_at = now() where id = k.id;

  insert into ai_automations (client_id, slug, name, status)
  values (k.client_id, auto_slug, coalesce(nullif(left(p_event->>'automation_name', 120), ''), initcap(replace(auto_slug, '-', ' '))), 'live')
  on conflict (client_id, slug) do nothing;
  select id into auto_id from ai_automations where client_id = k.client_id and slug = auto_slug;

  -- A retried post with the same external_id returns the first event.
  if p_event ? 'external_id' then
    select id into ev_id from ai_events where client_id = k.client_id and external_id = p_event->>'external_id';
    if found then
      return jsonb_build_object('ok', true, 'event_id', ev_id, 'duplicate', true);
    end if;
  end if;

  insert into ai_events (
    client_id, automation_id, run_id, external_id, occurred_at, kind, channel,
    contact_name, contact_handle, summary, input, output, outcome, needs_human,
    visible_to_client, model, meta
  ) values (
    k.client_id, auto_id,
    left(coalesce(nullif(p_event->>'run_id', ''), gen_random_uuid()::text), 200),
    left(p_event->>'external_id', 200),
    least(coalesce((p_event->>'occurred_at')::timestamptz, now()), now() + interval '5 minutes'),
    ev_kind,
    p_event->>'channel',
    left(p_event #>> '{contact,name}', 200),
    left(p_event #>> '{contact,handle}', 200),
    left(coalesce(nullif(p_event->>'summary', ''), ev_kind), 500),
    left(p_event->>'input', 8000),
    left(p_event->>'output', 8000),
    p_event->>'outcome',
    coalesce((p_event->>'needs_human')::boolean, t is not null),
    -- Errors stay internal unless the automation says otherwise.
    coalesce((p_event->>'visible_to_client')::boolean, ev_kind <> 'error'),
    left(p_event->>'model', 100),
    case when jsonb_typeof(p_event->'meta') = 'object' and length((p_event->'meta')::text) <= 8000 then p_event->'meta' else '{}'::jsonb end
  ) returning id into ev_id;

  if jsonb_typeof(t) = 'object' then
    insert into ai_tasks (client_id, automation_id, event_id, run_id, kind, assignee, title, detail, proposed_action)
    values (
      k.client_id, auto_id, ev_id, left(p_event->>'run_id', 200),
      coalesce(t->>'kind', case when t ? 'proposed_action' then 'approval' else 'callback' end),
      coalesce(t->>'assignee', case when ev_kind = 'error' then 'vera' else 'client' end),
      left(coalesce(nullif(t->>'title', ''), p_event->>'summary', 'Needs a person'), 300),
      left(t->>'detail', 4000),
      case when jsonb_typeof(t->'proposed_action') = 'object' then t->'proposed_action' end
    ) returning id into task_id;
  end if;

  return jsonb_build_object('ok', true, 'event_id', ev_id, 'task_id', task_id);
end;
$$;

-- Automations waiting on an approval call this (GET /api/ai/decisions) to
-- learn which of their tasks a person has answered.
create or replace function ai_task_decisions(p_key text, p_since timestamptz default now() - interval '7 days')
returns table (task_id uuid, run_id text, kind text, status text, proposed_action jsonb, resolved_at timestamptz)
language plpgsql security definer set search_path = public as $$
declare
  k ai_ingest_keys;
begin
  select * into k from ai_ingest_keys
   where key_hash = encode(sha256(convert_to(coalesce(p_key, ''), 'UTF8')), 'hex') and revoked_at is null;
  if not found then
    raise exception 'invalid_key' using errcode = '28000';
  end if;
  return query
    select t.id, t.run_id, t.kind, t.status, t.proposed_action, t.resolved_at
      from ai_tasks t
     where t.client_id = k.client_id and t.status <> 'open' and t.resolved_at >= p_since
     order by t.resolved_at;
end;
$$;

-- ---------------------------------------------------------------- people

-- Close or answer a Needs you task. Clients can answer only their own client's
-- tasks assigned to them; staff can answer any. The answer is written to the
-- log too, so the audit trail shows who decided what and when.
create or replace function ai_resolve_task(p_task uuid, p_status text, p_note text default null)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  t ai_tasks;
  who text;
begin
  if p_status not in ('done', 'approved', 'declined', 'dismissed') then
    return jsonb_build_object('ok', false, 'error', 'bad_status');
  end if;
  select * into t from ai_tasks where id = p_task;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'not_found');
  end if;
  if not (portal_is_staff() or (t.assignee = 'client' and portal_is_member(t.client_id))) then
    return jsonb_build_object('ok', false, 'error', 'not_allowed');
  end if;
  if t.status <> 'open' then
    return jsonb_build_object('ok', false, 'error', 'already_closed');
  end if;
  if p_status in ('approved', 'declined') and t.kind <> 'approval' then
    return jsonb_build_object('ok', false, 'error', 'not_an_approval');
  end if;

  update ai_tasks set status = p_status, resolved_at = now(), resolved_by = auth.uid() where id = p_task;
  select coalesce(email, 'someone') into who from auth.users where id = auth.uid();

  insert into ai_events (client_id, automation_id, run_id, kind, channel, summary, input, needs_human, visible_to_client, meta)
  values (
    t.client_id, t.automation_id, coalesce(t.run_id, 'task-' || t.id::text), 'note', 'portal',
    left(initcap(p_status) || ' by ' || who || ': ' || t.title, 500),
    left(p_note, 2000), false, t.assignee = 'client',
    jsonb_build_object('task_id', t.id, 'status', p_status, 'by', auth.uid())
  );
  return jsonb_build_object('ok', true);
end;
$$;

-- Runs per automation in a time window, for the "This month" numbers.
-- Runs as the caller, so clients count only what they can see.
create or replace function ai_automation_stats(p_client uuid, p_from timestamptz, p_to timestamptz)
returns table (automation_id uuid, runs bigint, booked bigint, handed_off bigint)
language sql stable security invoker set search_path = public as $$
  select e.automation_id,
         count(distinct e.run_id),
         count(distinct e.run_id) filter (where e.outcome = 'booked'),
         count(distinct e.run_id) filter (where e.outcome = 'handed_off' or e.kind = 'handoff')
    from ai_events e
   where e.client_id = p_client and e.occurred_at >= p_from and e.occurred_at < p_to
     and e.automation_id is not null and e.kind <> 'note'
   group by e.automation_id;
$$;

-- Deletes log rows older than the retention window (12 months by default).
-- Staff only. To run it nightly, turn on pg_cron in Supabase and add:
--   select cron.schedule('ai-log-retention', '15 7 * * *', $$select ai_purge_old_events(12)$$);
create or replace function ai_purge_old_events(p_months integer default 12)
returns bigint
language plpgsql security definer set search_path = public as $$
declare
  n bigint;
begin
  if auth.uid() is not null and not portal_is_staff() then
    raise exception 'not_allowed';
  end if;
  delete from ai_events where occurred_at < now() - make_interval(months => greatest(p_months, 1));
  get diagnostics n = row_count;
  delete from ai_tasks where status <> 'open' and resolved_at < now() - make_interval(months => greatest(p_months, 1));
  return n;
end;
$$;

revoke all on function ai_ingest_event(text, jsonb) from public;
revoke all on function ai_task_decisions(text, timestamptz) from public;
revoke all on function ai_resolve_task(uuid, text, text) from public;
revoke all on function ai_purge_old_events(integer) from public;
grant execute on function ai_ingest_event(text, jsonb) to anon, authenticated;
grant execute on function ai_task_decisions(text, timestamptz) to anon, authenticated;
grant execute on function ai_resolve_task(uuid, text, text) to authenticated;
grant execute on function ai_automation_stats(uuid, timestamptz, timestamptz) to authenticated;
grant execute on function ai_purge_old_events(integer) to authenticated;

-- Ask the API to see the new tables right away.
notify pgrst, 'reload schema';
