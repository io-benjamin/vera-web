-- Vera client portal (phase 1)
-- Run in the Supabase SQL editor. Not applied yet: review before running.
--
-- Who sees what:
--   * Vera team members are listed in portal_staff and can read and write everything.
--   * Client users are listed in portal_client_members and can read only their
--     own client and its snapshots.
--   * portal_client_internal (notes, raw search queries, competitors) is staff-only.
-- Users are created by inviting them from the Supabase dashboard
-- (Authentication > Users > Invite); the portal login never creates accounts.

create table if not exists portal_clients (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$' and slug <> 'team' and slug <> 'login' and slug <> 'auth'),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists portal_staff (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists portal_client_members (
  client_id uuid not null references portal_clients (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (client_id, user_id)
);

-- One row per report. The portal shows the newest. `data` follows ClientView in lib/portal/data.ts.
create table if not exists portal_snapshots (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references portal_clients (id) on delete cascade,
  period text not null, -- e.g. '2026-12'
  data jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists portal_snapshots_client_created on portal_snapshots (client_id, created_at desc);

-- Staff-only fields: notes, searchQueries, competitors.
create table if not exists portal_client_internal (
  client_id uuid primary key references portal_clients (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Helpers. SECURITY DEFINER so policies can check membership without recursion.
create or replace function portal_is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from portal_staff where user_id = auth.uid());
$$;

create or replace function portal_is_member(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from portal_client_members where client_id = cid and user_id = auth.uid());
$$;

alter table portal_clients enable row level security;
alter table portal_staff enable row level security;
alter table portal_client_members enable row level security;
alter table portal_snapshots enable row level security;
alter table portal_client_internal enable row level security;

create policy "staff all clients" on portal_clients for all to authenticated
  using (portal_is_staff()) with check (portal_is_staff());
create policy "members read own client" on portal_clients for select to authenticated
  using (portal_is_member(id));

create policy "staff read staff" on portal_staff for select to authenticated
  using (portal_is_staff() or user_id = auth.uid());

create policy "staff manage members" on portal_client_members for all to authenticated
  using (portal_is_staff()) with check (portal_is_staff());
create policy "members read own membership" on portal_client_members for select to authenticated
  using (user_id = auth.uid());

create policy "staff all snapshots" on portal_snapshots for all to authenticated
  using (portal_is_staff()) with check (portal_is_staff());
create policy "members read own snapshots" on portal_snapshots for select to authenticated
  using (portal_is_member(client_id));

create policy "staff all internal" on portal_client_internal for all to authenticated
  using (portal_is_staff()) with check (portal_is_staff());

-- After inviting yourself, make yourself staff:
--   insert into portal_staff (user_id) select id from auth.users where email = 'you@example.com';
