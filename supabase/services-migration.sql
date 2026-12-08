-- Vera client portal: which services each client pays for.
-- Run once in the Supabase SQL editor (safe to run again).
--
-- 'customers' = More customers (Google, reviews, leads)
-- 'busywork'  = Less busywork (automations Vera runs)
-- 'numbers'   = Clear numbers (weekly business summary)
--
-- Each client's dashboard shows only these sections. Existing clients start
-- with More customers only, which is what the portal showed before.

alter table portal_clients
  add column if not exists services text[] not null default array['customers']::text[];

alter table portal_clients drop constraint if exists portal_clients_services_check;
alter table portal_clients
  add constraint portal_clients_services_check
  check (cardinality(services) > 0 and services <@ array['customers', 'busywork', 'numbers']::text[]);

-- Ask the API to see the new column right away.
notify pgrst, 'reload schema';
