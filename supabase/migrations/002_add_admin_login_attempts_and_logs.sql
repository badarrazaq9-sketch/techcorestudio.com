-- TechCore Studio — migration 002
-- Admin login protection + login history.
--
-- 1. admin_login_attempts: brute-force counters for the admin login
--    (5 failed attempts per IP or per email in 15 minutes locks that key
--    out for 15 minutes). Read by src/lib/admin-login-rate-limit.ts.
-- 2. admin_login_logs: every admin login attempt (success AND failure)
--    with IP address, location and device, shown in the admin as
--    "Recent logins". Written by src/lib/login-activity.ts.
-- 3. GRANTs for the service role on every table: RLS policies alone do
--    not grant access — without these, reads/writes fail with 42501
--    "permission denied for table ..." (the failure DezignLoop hit when
--    its tables were created without grants).
--
-- HOW TO RUN:
--   Supabase Dashboard → SQL Editor → paste this file → Run.
--   (Needs someone with access to the TechCore Supabase project.)
--
-- SAFE TO RE-RUN: every statement is guarded (IF NOT EXISTS), and the
-- app code falls back gracefully if these tables do not exist yet — the
-- rate limiter uses an in-memory store and login logging is skipped —
-- so the site keeps working before AND after this migration is run.
--
-- NOTE: run this in the SAME Supabase project the live site points to
-- (Vercel env vars SUPABASE_URL / SUPABASE_SECRET_KEY on the
-- techcorestudio-com project).

-- 1. Brute-force attempt counters (one row per IP or email key).
create table if not exists public.admin_login_attempts (
  key text primary key,
  attempts integer not null default 0,
  first_attempt_at timestamptz not null default now(),
  last_attempt_at timestamptz not null default now(),
  locked_until timestamptz
);

-- 2. Login history (one row per admin login attempt).
create table if not exists public.admin_login_logs (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email text not null,
  ip_address text not null default 'unknown',
  location text,
  device text not null default 'Unknown device',
  success boolean not null default false
);

-- 3. Index so the admin panel can list recent logins quickly.
create index if not exists admin_login_logs_created_at_idx
  on public.admin_login_logs (created_at desc);

-- 4. Row Level Security on, service key only: no anon policies, so the
--    public (anon) role gets nothing from these tables even though the
--    GRANTs below give the service role full access.
alter table public.admin_login_attempts enable row level security;
alter table public.admin_login_logs enable row level security;

-- 5. Privileges for the service role (used by all server-side admin
--    code). Without these, the tables exist but every query fails.
grant usage on schema public to service_role;

grant select, insert, update, delete on table public.admin_login_attempts
  to service_role;
grant select, insert, update, delete on table public.admin_login_logs
  to service_role;

-- Same service-role privileges on the existing lead/NDA tables, so a
-- missing GRANT there can never break the admin panel or the signing
-- page the way it did on DezignLoop.
grant select, insert, update, delete on table public.website_questionnaires
  to service_role;
grant select, insert, update, delete on table public.contact_messages
  to service_role;
grant select, insert, update, delete on table public.website_ndas
  to service_role;

grant usage, select on all sequences in schema public to service_role;
