-- ============================================================
-- RadStack — Med-Student Question Bank Migration
-- ============================================================
--
-- HOW TO APPLY:
--   Supabase Dashboard → SQL Editor → New Query → paste & run
--
-- SAFETY: This is ADDITIVE — it does NOT touch card_progress,
--   user_meta, subscriptions, differential_sprint_progress, or any
--   other existing table. All existing user/resident data is
--   preserved. Safe to run on production.
--
-- Two new, fully independent tables for the med-student question bank:
--   medstudent_qb_progress — per-question correct/incorrect state
--   medstudent_qb_access   — time-limited paywall unlock (separate from
--                            the resident `subscriptions` table/plan_type
--                            model on purpose, so a resident pricing/
--                            expiry change can never affect this, and
--                            vice versa — see medstudent_qb_access below
--                            for exactly how to tell a resident account
--                            from a med-student question-bank account).
--
-- NOTE: The update_updated_at() function is assumed to already
--   exist from the initial schema.sql setup.
-- ============================================================

-- ── Table: medstudent_qb_progress ────────────────────────────
-- One row per question the user has answered AND/OR flagged. No row = unseen,
-- unflagged. Mirrors differential_sprint_progress's design: composite
-- PRIMARY KEY (user_id, question_id) is the UPSERT target, only the LATEST
-- attempt is stored (not attempt history).
--
-- `state` is nullable (not NOT NULL) because a question can be flagged
-- before it's ever answered — flagging and answering are independent, so a
-- row can exist with flagged=true and state still NULL. The CHECK
-- constraint already tolerates NULL (Postgres treats a NULL CHECK result as
-- satisfied), so no constraint change was needed beyond dropping NOT NULL.

CREATE TABLE IF NOT EXISTS medstudent_qb_progress (
  user_id     UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  question_id TEXT        NOT NULL,
  state       TEXT        CHECK (state IN ('correct', 'incorrect')),
  flagged     BOOLEAN     NOT NULL DEFAULT false,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, question_id)
);

CREATE INDEX IF NOT EXISTS medstudent_qb_progress_user_idx
  ON medstudent_qb_progress (user_id);

CREATE TRIGGER medstudent_qb_progress_updated_at
  BEFORE UPDATE ON medstudent_qb_progress
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

ALTER TABLE medstudent_qb_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "medstudent_qb_progress_select" ON medstudent_qb_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "medstudent_qb_progress_insert" ON medstudent_qb_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "medstudent_qb_progress_update" ON medstudent_qb_progress
  FOR UPDATE
  USING     (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "medstudent_qb_progress_delete" ON medstudent_qb_progress
  FOR DELETE USING (auth.uid() = user_id);

-- ── Table: medstudent_qb_access ───────────────────────────────
-- Time-limited paywall unlock for the question bank, purchased as a
-- one-time Stripe payment (same `mode: payment` convention the resident
-- side uses — no Stripe subscriptions anywhere in this app). A single
-- row per user; access is active while NOW() < expires_at.
--
-- Deliberately a brand-new table, NOT a column added to `subscriptions`
-- and NOT a new `plan_type` value — so this feature can never be
-- affected by a resident pricing/expiry logic change, and a resident
-- plan_type change can never accidentally touch a med-student row.
--
-- To tell what kind of account a given user has, check BOTH tables
-- independently: a row in `subscriptions` with active status = resident
-- access; a row in `medstudent_qb_access` with expires_at in the future
-- = med-student question-bank access. A user can have either, both
-- (e.g. a med student who later becomes a resident and buys resident
-- access too), or neither. They are never merged into one flag.

CREATE TABLE IF NOT EXISTS medstudent_qb_access (
  user_id                    UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_customer_id         TEXT,
  stripe_checkout_session_id TEXT,
  purchased_at               TIMESTAMPTZ,
  expires_at                 TIMESTAMPTZ,
  updated_at                 TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id)
);

CREATE TRIGGER medstudent_qb_access_updated_at
  BEFORE UPDATE ON medstudent_qb_access
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

ALTER TABLE medstudent_qb_access ENABLE ROW LEVEL SECURITY;

-- Users may read their own row (so the client can check hasQbAccess).
-- All writes happen server-side via the service_role key in
-- api/create-medstudent-checkout.js / api/stripe-webhook.js, which
-- bypasses RLS — no INSERT/UPDATE policy is needed for the client.
CREATE POLICY "medstudent_qb_access_select" ON medstudent_qb_access
  FOR SELECT USING (auth.uid() = user_id);

-- ── Expected result ───────────────────────────────────────────
-- Table Editor should now additionally show:
--   medstudent_qb_progress  (new, RLS enabled, 4 policies)
--   medstudent_qb_access    (new, RLS enabled, 1 policy)
