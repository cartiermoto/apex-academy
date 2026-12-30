-- Apex Academy: progress per account, on Neon. Safe to run more than once
-- (Neon → SQL Editor). Accounts live in neon_auth, managed by Neon.
--
-- Two locks keep each student in their own rows: the app filters by user_id,
-- and every query runs as academy_app, a role that Row Level Security limits
-- to the account named in app.user_id (src/lib/db.ts sets both).

CREATE SCHEMA IF NOT EXISTS academy;

CREATE TABLE IF NOT EXISTS academy.lesson_progress (
  user_id       uuid NOT NULL REFERENCES neon_auth."user" (id) ON DELETE CASCADE,
  lesson_id     text NOT NULL,
  module_id     text NOT NULL,
  status        text NOT NULL DEFAULT 'not_started'
                CHECK (status IN ('not_started', 'in_progress', 'completed')),
  theory_done   boolean NOT NULL DEFAULT false,
  quiz_done     boolean NOT NULL DEFAULT false,
  quiz_score    integer,
  quiz_total    integer,
  exercise_done boolean NOT NULL DEFAULT false,
  updated_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, lesson_id)
);

-- Autosaved editor contents. draft_key = lesson_id or lesson_id::component_id.
CREATE TABLE IF NOT EXISTS academy.code_drafts (
  user_id      uuid NOT NULL REFERENCES neon_auth."user" (id) ON DELETE CASCADE,
  draft_key    text NOT NULL,
  lesson_id    text NOT NULL,
  component_id text,
  code         text NOT NULL CHECK (length(code) <= 200000),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, draft_key)
);

CREATE TABLE IF NOT EXISTS academy.challenge_progress (
  user_id           uuid NOT NULL REFERENCES neon_auth."user" (id) ON DELETE CASCADE,
  challenge_id      text NOT NULL,
  status            text NOT NULL DEFAULT 'not_started'
                    CHECK (status IN ('not_started', 'in_progress', 'completed')),
  passed_components text[] NOT NULL DEFAULT '{}',
  hints_used        integer NOT NULL DEFAULT 0,
  updated_at        timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, challenge_id)
);

-- History: every answer, which is what the daily review works from.
CREATE TABLE IF NOT EXISTS academy.quiz_attempts (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     uuid NOT NULL REFERENCES neon_auth."user" (id) ON DELETE CASCADE,
  lesson_id   text NOT NULL,
  module_id   text NOT NULL,
  question_id text NOT NULL,
  answer      jsonb,
  correct     boolean NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS quiz_attempts_user_idx ON academy.quiz_attempts (user_id, module_id);

CREATE TABLE IF NOT EXISTS academy.quiz_results (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    uuid NOT NULL REFERENCES neon_auth."user" (id) ON DELETE CASCADE,
  lesson_id  text NOT NULL,
  module_id  text NOT NULL,
  score      integer NOT NULL,
  total      integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS quiz_results_user_idx ON academy.quiz_results (user_id, module_id);

CREATE TABLE IF NOT EXISTS academy.exercise_attempts (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id      uuid NOT NULL REFERENCES neon_auth."user" (id) ON DELETE CASCADE,
  lesson_id    text NOT NULL,
  module_id    text NOT NULL,
  component_id text,
  code         text NOT NULL CHECK (length(code) <= 200000),
  passed       boolean NOT NULL,
  hints_used   integer NOT NULL DEFAULT 0,
  results      jsonb,
  created_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS exercise_attempts_user_idx ON academy.exercise_attempts (user_id, module_id);

-- Study streak: one row per calendar day with a completed section.
CREATE TABLE IF NOT EXISTS academy.study_days (
  user_id uuid NOT NULL REFERENCES neon_auth."user" (id) ON DELETE CASCADE,
  day     date NOT NULL,
  PRIMARY KEY (user_id, day)
);

DO $$
DECLARE t text;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'academy_app') THEN
    CREATE ROLE academy_app NOLOGIN;
  END IF;
  EXECUTE format('GRANT academy_app TO %I WITH SET TRUE, INHERIT FALSE', current_user);
  GRANT USAGE ON SCHEMA academy TO academy_app;
  FOREACH t IN ARRAY ARRAY['lesson_progress', 'code_drafts', 'challenge_progress', 'quiz_attempts',
                           'quiz_results', 'exercise_attempts', 'study_days']
  LOOP
    EXECUTE format('ALTER TABLE academy.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON academy.%I TO academy_app', t);
    EXECUTE format('DROP POLICY IF EXISTS own_rows ON academy.%I', t);
    EXECUTE format(
      'CREATE POLICY own_rows ON academy.%I FOR ALL TO academy_app
         USING (user_id = (SELECT nullif(current_setting(''app.user_id'', true), '''')::uuid))
         WITH CHECK (user_id = (SELECT nullif(current_setting(''app.user_id'', true), '''')::uuid))', t);
  END LOOP;
END $$;
