-- ============================================================
-- RadStack — Dashboard/Stats Redesign Migration
-- ============================================================
--
-- HOW TO APPLY:
--   Supabase Dashboard → SQL Editor → New Query → paste & run
--
-- SAFETY: This is ADDITIVE — it does NOT touch card_progress,
--   differential_sprint_progress, subscriptions, or any other
--   existing table/column. All existing data is preserved.
--   Safe to run on production.
--
-- Adds two things the new Dashboard/Stats pages need:
--   1. user_meta.sprint_daily_activity — a day-bucketed activity
--      log for Differential Sprint, mirroring the shape of the
--      existing user_meta.last_studied._daily_activity JSONB
--      (flashcards). Kept in its OWN column, written only by
--      differentialSprintProgressStore.js's own write queue —
--      never merged into the flashcard column. Both stores already
--      do a full-column upsert (read current client state, write
--      the whole column back), so two stores sharing one column
--      would race and silently drop whichever wrote second. A
--      separate column has no such risk: Postgres applies each
--      UPDATE's own SET clause independently.
--   2. cheat_sheet_views — new table, tracks the last time a user
--      had a cheat sheet open for a full minute (not just a quick
--      scroll-through — see CheatSheetsPage.jsx's dwell-time gate).
--      Powers the Cheat Sheets recommendation's spaced-repetition
--      staleness check ("haven't reviewed this in N days").
-- ============================================================

-- ── user_meta.sprint_daily_activity ───────────────────────────
-- Shape (written by differentialSprintProgressStore.js):
--   { [date]: { total, bySubspecialty: { [subspecialtyId]: count } } }
-- "date" is the user's LOCAL calendar day (YYYY-MM-DD), same
-- convention as the flashcard side after the local-date-key fix.

ALTER TABLE user_meta ADD COLUMN IF NOT EXISTS sprint_daily_activity JSONB NOT NULL DEFAULT '{}'::jsonb;

-- ── Table: cheat_sheet_views ──────────────────────────────────
-- One row per (user, sheet) the user has actually dwelt on for
-- ≥60s. No row = never meaningfully reviewed. Only last_viewed_at
-- is tracked (no view_count) — recency is the only signal the
-- recommendation logic needs; a counter would need an atomic
-- increment function for no present use.

CREATE TABLE IF NOT EXISTS cheat_sheet_views (
  user_id        UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  sheet_id       TEXT        NOT NULL,
  last_viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, sheet_id)
);

CREATE INDEX IF NOT EXISTS cheat_sheet_views_user_idx ON cheat_sheet_views (user_id);

ALTER TABLE cheat_sheet_views ENABLE ROW LEVEL SECURITY;

-- Four separate policies are required for UPSERT to work with RLS.
CREATE POLICY "cheat_sheet_views_select" ON cheat_sheet_views
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "cheat_sheet_views_insert" ON cheat_sheet_views
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "cheat_sheet_views_update" ON cheat_sheet_views
  FOR UPDATE
  USING     (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "cheat_sheet_views_delete" ON cheat_sheet_views
  FOR DELETE USING (auth.uid() = user_id);

-- ── Expected result ───────────────────────────────────────────
-- user_meta has a new sprint_daily_activity column (existing rows: {}).
-- A new cheat_sheet_views table exists (RLS enabled, 4 policies).
