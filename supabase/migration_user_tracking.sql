-- ============================================================
-- RadStack — User Tracking Migration
-- ============================================================
--
-- HOW TO APPLY:
--   Supabase Dashboard → SQL Editor → New Query → paste & run
--
-- SAFETY: This is ADDITIVE — it does NOT touch card_progress,
--   subscriptions, medstudent_qb_progress/access, or
--   differential_sprint_progress. All existing data is preserved.
--   Safe to run on production.
--
-- Adds what the admin dashboard needs to show, per user:
--   • last sign-in        → already tracked natively by Supabase Auth
--                            on auth.users.last_sign_in_at. No column
--                            needed here — read it straight from
--                            supabase.auth.admin.listUsers().
--   • last site visit      → new user_meta.last_seen_at column, set by
--                            the client on every genuine new session
--                            (see src/App.jsx), independent of whether
--                            the user studies anything.
--   • last activity         → user_last_activity view below, the most
--                            recent updated_at across every table a
--                            study action (flashcard got-it/flag,
--                            differential sprint rating, question-bank
--                            answer/flag) writes to.
--
-- "Resident vs. med student" self-identification is NOT stored here —
-- it lives in auth.users.user_metadata.account_type (set at signup,
-- alongside `name`, via supabase.auth.signUp's options.data), so it
-- needs no migration and no RLS. See api/admin-analytics.js for how
-- it's read and the one-off default for existing accounts.
-- ============================================================

-- ── user_meta.last_seen_at ────────────────────────────────────
-- Nullable: NULL means "never recorded a visit since this column
-- shipped" (e.g. an account that only ever studied before this
-- migration ran, or signed up but never came back).

ALTER TABLE user_meta ADD COLUMN IF NOT EXISTS last_seen_at TIMESTAMPTZ;

-- ── user_last_activity view ───────────────────────────────────
-- One row per user who has EVER flagged/got-it a flashcard, rated a
-- Differential Sprint question, or answered/flagged a question-bank
-- item. No row = never studied anything. Meant to be queried only
-- with the service_role key (admin dashboard).
--
-- IMPORTANT: a plain view does NOT inherit the underlying tables' RLS.
-- It runs with the privileges of whoever created it — here, the
-- SQL-editor role, which bypasses RLS — so without the REVOKE below,
-- Supabase's default anon/authenticated grants would let ANY signed-in
-- user read every other user's last_active_at over the REST API
-- (GET /rest/v1/user_last_activity), unlike every table in this
-- project, which is RLS-locked to auth.uid() = user_id. The REVOKE is
-- what actually enforces "admin-only" here, not the service_role
-- comment above — same end result as card_progress etc.'s per-user
-- policies, just achieved differently because views can't carry RLS
-- policies of their own.

CREATE OR REPLACE VIEW user_last_activity AS
SELECT user_id, MAX(updated_at) AS last_active_at
FROM (
  SELECT user_id, updated_at FROM card_progress
  UNION ALL
  SELECT user_id, updated_at FROM differential_sprint_progress
  UNION ALL
  SELECT user_id, updated_at FROM medstudent_qb_progress
) activity
GROUP BY user_id;

REVOKE ALL ON user_last_activity FROM PUBLIC, anon, authenticated;
GRANT SELECT ON user_last_activity TO service_role;

-- ── Expected result ───────────────────────────────────────────
-- user_meta now has a last_seen_at column (existing rows: NULL).
-- A new user_last_activity view exists (not a table — nothing to
-- back up or migrate later; it's always derived from live data).
