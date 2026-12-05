-- TechCore Studio — migration 001
-- Service questionnaires: record which service each questionnaire is for.
--
-- HOW TO RUN:
--   Supabase Dashboard → SQL Editor → paste this file → Run.
--   (Needs someone with access to the TechCore Supabase project.)
--
-- SAFE TO RE-RUN: every statement is guarded (IF NOT EXISTS), and old
-- rows keep working — they get service = 'website' (the original
-- Website Workbook) and NULL service_details. The app code also falls
-- back gracefully if these columns do not exist yet, so the form keeps
-- working before AND after this migration is run.
--
-- NOTE: run this in the SAME Supabase project the live site points to
-- (Vercel env vars SUPABASE_URL / SUPABASE_SECRET_KEY on the
-- techcorestudio-com project).

-- 1. Which service the questionnaire is for.
--    Values: website, branding, logo, app, custom-dev, ecommerce,
--    seo, social-media, video, lead-gen, ebook.
alter table public.website_questionnaires
  add column if not exists service text not null default 'website';

-- 2. The per-service answers, as a JSON string
--    (keys are the question keys in src/lib/questionnaire-services.ts).
alter table public.website_questionnaires
  add column if not exists service_details text;

-- 3. Index so the admin panel can filter by service quickly.
create index if not exists website_questionnaires_service_idx
  on public.website_questionnaires (service);
