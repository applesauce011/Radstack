-- ============================================================
-- RadStack — Lifecycle Email Log Migration
-- ============================================================
--
-- HOW TO APPLY:
--   Supabase Dashboard → SQL Editor → New Query → paste & run
--
-- SAFETY: This is ADDITIVE — it does NOT touch card_progress,
--   subscriptions, medstudent_qb_progress/access, user_meta's
--   existing columns, or any other table. Safe to run on production.
--
-- Adds what the automated lifecycle emails (api/cron-lifecycle-emails.js,
-- api/send-welcome-email.js, api/admin-broadcast-email.js) need:
--   • email_log          → one row per email actually sent, so the cron
--                          job never sends the same type twice to the
--                          same user (e.g. the day-of-expiry reminder
--                          firing again tomorrow because they didn't
--                          renew).
--   • user_meta.email_opt_out → set by api/email-unsubscribe.js when a
--                          user clicks the unsubscribe link. Missing
--                          row or NULL/false = still subscribed, so an
--                          account that has never written to user_meta
--                          is correctly treated as opted-in.
--   • app_settings       → a one-row-per-key settings table. Right now
--                          holds a single master kill switch for the
--                          cron job (lifecycle_emails_enabled), checked
--                          by api/cron-lifecycle-emails.js and toggled
--                          from a switch in /admin. Ships OFF — flip it
--                          on from /admin once you're ready to go live,
--                          so a deploy during testing never silently
--                          starts emailing real users.
-- ============================================================

CREATE TABLE IF NOT EXISTS email_log (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email_type TEXT        NOT NULL,
  sent_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS email_log_user_type_idx ON email_log (user_id, email_type);

-- Same reasoning as user_last_activity in migration_user_tracking.sql:
-- this table is only ever read/written with the service_role key (the
-- cron job and admin endpoints), never from the browser, so it's locked
-- down rather than given per-user RLS policies.
ALTER TABLE email_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON email_log FROM PUBLIC, anon, authenticated;
GRANT ALL ON email_log TO service_role;

-- ── user_meta.email_opt_out ──────────────────────────────────
ALTER TABLE user_meta ADD COLUMN IF NOT EXISTS email_opt_out BOOLEAN NOT NULL DEFAULT FALSE;

-- ── app_settings (master kill switch for the cron job) ───────
CREATE TABLE IF NOT EXISTS app_settings (
  key   TEXT PRIMARY KEY,
  value JSONB NOT NULL
);

ALTER TABLE app_settings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON app_settings FROM PUBLIC, anon, authenticated;
GRANT ALL ON app_settings TO service_role;

INSERT INTO app_settings (key, value) VALUES ('lifecycle_emails_enabled', 'false'::jsonb)
  ON CONFLICT (key) DO NOTHING;

-- ── Expected result ───────────────────────────────────────────
-- A new email_log table exists (empty). user_meta has a new
-- email_opt_out column (existing rows: false). A new app_settings
-- table exists with one row, lifecycle_emails_enabled = false.
