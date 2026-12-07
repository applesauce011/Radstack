-- ============================================================
-- RadStack — Study Coach Migration
-- ============================================================
--
-- HOW TO APPLY:
--   Supabase Dashboard → SQL Editor → New Query → paste & run
--
-- RUN THIS BEFORE DEPLOYING the Study Coach release. Until it has
-- run, saving a flashcard as "Partial" or "Missed" fails (the old
-- CHECK constraint only allows 'got_it' and 'flagged') and the coach
-- settings can't be saved.
--
-- SAFETY: This is ADDITIVE. No rows are deleted or rewritten and
--   no column is dropped:
--   1. card_progress.state now also accepts 'partial' and 'missed'.
--      Existing 'flagged' rows stay as they are; the app reads them
--      as Missed.
--   2. card_progress and differential_sprint_progress get the Study
--      Coach memory columns (all nullable or defaulted). Existing
--      rows get NULL/0 and the app seeds their memory from the last
--      rating the first time it needs it.
--   3. user_meta.coach_settings — the user's coach settings (on/off,
--      exam date, intensity, ...). Written only by the app's
--      coachStore, through its own write queue, the same separate-
--      column approach as sprint_daily_activity.
--   Safe to run more than once.
-- ============================================================


-- ── 1. card_progress.state: add 'partial' and 'missed' ────────
-- The original CHECK was declared inline, so Postgres named it
-- automatically (normally card_progress_state_check). Drop whichever
-- CHECK constraint covers `state`, then add the new one by name.

DO $$
DECLARE c record;
BEGIN
  FOR c IN
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'public.card_progress'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) ILIKE '%state%'
  LOOP
    EXECUTE format('ALTER TABLE public.card_progress DROP CONSTRAINT %I', c.conname);
  END LOOP;
END $$;

ALTER TABLE card_progress
  ADD CONSTRAINT card_progress_state_check
  CHECK (state IN ('got_it', 'partial', 'missed', 'flagged'));


-- ── 2. Study Coach memory columns ─────────────────────────────
-- One set per item, updated on every rating (the latest state only,
-- no review history):
--   stability       days until recall drops to 90% (FSRS "S")
--   difficulty      1–10, how hard the item is for this user (FSRS "D")
--   reps            number of ratings
--   lapses          number of Missed ratings after the first (problem cards at 4)
--   streak          Got its in a row (clears a problem card at 3)
--   last_review_at  when it was last rated

ALTER TABLE card_progress ADD COLUMN IF NOT EXISTS stability      DOUBLE PRECISION;
ALTER TABLE card_progress ADD COLUMN IF NOT EXISTS difficulty     DOUBLE PRECISION;
ALTER TABLE card_progress ADD COLUMN IF NOT EXISTS reps           INTEGER NOT NULL DEFAULT 0;
ALTER TABLE card_progress ADD COLUMN IF NOT EXISTS lapses         INTEGER NOT NULL DEFAULT 0;
ALTER TABLE card_progress ADD COLUMN IF NOT EXISTS streak         INTEGER NOT NULL DEFAULT 0;
ALTER TABLE card_progress ADD COLUMN IF NOT EXISTS last_review_at TIMESTAMPTZ;

ALTER TABLE differential_sprint_progress ADD COLUMN IF NOT EXISTS stability      DOUBLE PRECISION;
ALTER TABLE differential_sprint_progress ADD COLUMN IF NOT EXISTS difficulty     DOUBLE PRECISION;
ALTER TABLE differential_sprint_progress ADD COLUMN IF NOT EXISTS reps           INTEGER NOT NULL DEFAULT 0;
ALTER TABLE differential_sprint_progress ADD COLUMN IF NOT EXISTS lapses         INTEGER NOT NULL DEFAULT 0;
ALTER TABLE differential_sprint_progress ADD COLUMN IF NOT EXISTS streak         INTEGER NOT NULL DEFAULT 0;
ALTER TABLE differential_sprint_progress ADD COLUMN IF NOT EXISTS last_review_at TIMESTAMPTZ;


-- ── 3. user_meta.coach_settings ───────────────────────────────
-- Shape (written by src/store/coachStore.js):
--   { flashcards, sprint, examDate, newPerDay, sprintNewPerDay,
--     intensity, repeatMissed, excludedSubspecialties, maintenance,
--     welcomeDone, secondAskDone, examPassedHandled, scheduleResetAt,
--     startedAt, headsUpDay }
-- Empty object = coach never set up (the app fills in defaults).

ALTER TABLE user_meta ADD COLUMN IF NOT EXISTS coach_settings JSONB NOT NULL DEFAULT '{}'::jsonb;


-- ── Expected result ───────────────────────────────────────────
-- card_progress: CHECK allows got_it / partial / missed / flagged,
--   plus 6 new columns (stability … last_review_at).
-- differential_sprint_progress: the same 6 new columns.
-- user_meta: new coach_settings column (existing rows: {}).
