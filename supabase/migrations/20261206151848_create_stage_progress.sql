/*
# Create stage_progress table for KKA learning game

1. New Tables
- `stage_progress`: stores one row per completed stage so a teacher's progress persists across reloads
  - `stage_id` (text, primary key, e.g. "1-1", "3-4")
  - `stars` (integer, number of stars earned, default 1)
  - `completed_at` (timestamp, when the stage was first completed)
2. Security
- Enable RLS on `stage_progress`.
- Grant SELECT, INSERT, UPDATE to anon + authenticated (single-tenant classroom app, no sign-in; data is intentionally shared).
- Policies: anon + authenticated can read, insert, and update rows.
*/

CREATE TABLE IF NOT EXISTS stage_progress (
  stage_id text PRIMARY KEY,
  stars integer NOT NULL DEFAULT 1,
  completed_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE stage_progress ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON stage_progress TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view stage progress" ON stage_progress;
CREATE POLICY "Anyone can view stage progress"
ON stage_progress FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can save stage progress" ON stage_progress;
CREATE POLICY "Anyone can save stage progress"
ON stage_progress FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can update stage progress" ON stage_progress;
CREATE POLICY "Anyone can update stage progress"
ON stage_progress FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);
