/**
 * Storage layer: Postgres on Neon, one set of rows per account (schema in
 * db/neon/001_academy.sql). Every query goes through asUser, so it runs as the
 * limited academy_app role and Row Level Security has the last word.
 */
import { neon, type NeonQueryFunction, type NeonQueryPromise } from "@neondatabase/serverless";
import type { LessonStatus, ProgressSnapshot } from "./types";

export interface Store {
  userId: string;
}

type Row = Record<string, any>;
type Query = NeonQueryPromise<false, false>;

let client: NeonQueryFunction<false, false> | null = null;

/** Created on first use: `next build` runs without a database. */
export function db() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    client = neon(url);
  }
  return client;
}

/** Runs the queries in one transaction, as that user and nobody else. */
async function asUser({ userId }: Store, queries: Query[]): Promise<Row[][]> {
  const sql = db();
  const results = await sql.transaction([
    sql`SELECT set_config('app.user_id', ${userId}, true)`,
    sql`SET LOCAL ROLE academy_app`,
    ...queries,
  ]);
  return results.slice(2) as Row[][];
}

export async function getSnapshot(store: Store): Promise<ProgressSnapshot> {
  const sql = db();
  const { userId } = store;
  const [lessons, drafts, challenges, days] = await asUser(store, [
    sql`SELECT * FROM academy.lesson_progress WHERE user_id = ${userId}`,
    sql`SELECT draft_key, code FROM academy.code_drafts WHERE user_id = ${userId}`,
    sql`SELECT * FROM academy.challenge_progress WHERE user_id = ${userId}`,
    sql`SELECT day::text AS day FROM academy.study_days WHERE user_id = ${userId} ORDER BY day`,
  ]);

  const snap: ProgressSnapshot = { lessons: {}, drafts: {}, challenges: {}, days: days.map((r) => r.day as string) };
  for (const r of lessons) {
    snap.lessons[r.lesson_id] = {
      lessonId: r.lesson_id,
      moduleId: r.module_id,
      status: r.status as LessonStatus,
      theoryDone: r.theory_done,
      quizDone: r.quiz_done,
      quizScore: r.quiz_score,
      quizTotal: r.quiz_total,
      exerciseDone: r.exercise_done,
      updatedAt: new Date(r.updated_at).toISOString(),
    };
  }
  for (const r of drafts) snap.drafts[r.draft_key] = r.code;
  for (const r of challenges) {
    snap.challenges[r.challenge_id] = {
      status: r.status as LessonStatus,
      passedComponents: r.passed_components ?? [],
      hintsUsed: r.hints_used ?? 0,
    };
  }
  return snap;
}

export interface LessonPatch {
  lessonId: string;
  moduleId: string;
  theoryDone?: boolean;
  quizDone?: boolean;
  quizScore?: number | null;
  quizTotal?: number | null;
  exerciseDone?: boolean;
}

export interface ChallengePatch {
  challengeId: string;
  status?: LessonStatus;
  passedComponents?: string[];
  hintsUsed?: number;
}

export interface Draft {
  key: string;
  lessonId: string;
  componentId: string | null;
  code: string;
}

/* --- one statement each; a missing value keeps what the row already had --- */

function lessonQuery({ userId }: Store, p: LessonPatch): Query {
  const theory = p.theoryDone ?? null;
  const quiz = p.quizDone ?? null;
  const exercise = p.exerciseDone ?? null;
  return db()`
    INSERT INTO academy.lesson_progress AS lp
      (user_id, lesson_id, module_id, status, theory_done, quiz_done, quiz_score, quiz_total, exercise_done)
    VALUES (
      ${userId}, ${p.lessonId}, ${p.moduleId},
      CASE WHEN ${theory}::boolean AND ${quiz}::boolean AND ${exercise}::boolean THEN 'completed' ELSE 'in_progress' END,
      coalesce(${theory}::boolean, false), coalesce(${quiz}::boolean, false),
      ${p.quizScore ?? null}::integer, ${p.quizTotal ?? null}::integer,
      coalesce(${exercise}::boolean, false)
    )
    ON CONFLICT (user_id, lesson_id) DO UPDATE SET
      module_id     = excluded.module_id,
      theory_done   = coalesce(${theory}::boolean, lp.theory_done),
      quiz_done     = coalesce(${quiz}::boolean, lp.quiz_done),
      exercise_done = coalesce(${exercise}::boolean, lp.exercise_done),
      quiz_score    = coalesce(excluded.quiz_score, lp.quiz_score),
      quiz_total    = coalesce(excluded.quiz_total, lp.quiz_total),
      status = CASE
        WHEN coalesce(${theory}::boolean, lp.theory_done)
         AND coalesce(${quiz}::boolean, lp.quiz_done)
         AND coalesce(${exercise}::boolean, lp.exercise_done) THEN 'completed' ELSE 'in_progress' END,
      updated_at = now()`;
}

function challengeQuery({ userId }: Store, p: ChallengePatch): Query {
  const status = p.status ?? null;
  const passed = p.passedComponents ?? null;
  return db()`
    INSERT INTO academy.challenge_progress AS cp (user_id, challenge_id, status, passed_components, hints_used)
    VALUES (
      ${userId}, ${p.challengeId}, coalesce(${status}::text, 'in_progress'),
      coalesce(${passed}::text[], '{}'), ${p.hintsUsed ?? 0}
    )
    ON CONFLICT (user_id, challenge_id) DO UPDATE SET
      status            = coalesce(${status}::text, cp.status),
      passed_components = coalesce(${passed}::text[], cp.passed_components),
      hints_used        = greatest(cp.hints_used, excluded.hints_used),
      updated_at        = now()`;
}

function draftQuery({ userId }: Store, d: Draft): Query {
  return db()`
    INSERT INTO academy.code_drafts (user_id, draft_key, lesson_id, component_id, code)
    VALUES (${userId}, ${d.key}, ${d.lessonId}, ${d.componentId}, ${d.code})
    ON CONFLICT (user_id, draft_key) DO UPDATE SET
      lesson_id = excluded.lesson_id, component_id = excluded.component_id, code = excluded.code, updated_at = now()`;
}

function answersQuery(
  { userId }: Store,
  answers: Array<{ questionId: string; lessonId: string; moduleId: string; correct: boolean; answer?: unknown }>,
): Query {
  const rows = answers.map((a) => ({
    lesson_id: a.lessonId,
    module_id: a.moduleId,
    question_id: a.questionId,
    answer: a.answer ?? null,
    correct: a.correct,
  }));
  return db()`
    INSERT INTO academy.quiz_attempts (user_id, lesson_id, module_id, question_id, answer, correct)
    SELECT ${userId}::uuid, lesson_id, module_id, question_id, answer, correct
    FROM jsonb_to_recordset(${JSON.stringify(rows)}::jsonb)
      AS x (lesson_id text, module_id text, question_id text, answer jsonb, correct boolean)`;
}

function daysQuery({ userId }: Store, days: string[]): Query {
  return db()`
    INSERT INTO academy.study_days (user_id, day)
    SELECT ${userId}::uuid, d::date FROM unnest(${days}::text[]) AS d
    ON CONFLICT DO NOTHING`;
}

/* --------------------------------------------------------------- actions --- */

/** Records study days; days already recorded are left alone. */
export async function recordDays(store: Store, days: string[]) {
  if (days.length) await asUser(store, [daysQuery(store, days)]);
}

export async function patchLesson(store: Store, p: LessonPatch) {
  await asUser(store, [lessonQuery(store, p)]);
}

export async function saveDraft(store: Store, d: Draft) {
  await asUser(store, [draftQuery(store, d)]);
}

export async function patchChallenge(store: Store, p: ChallengePatch) {
  await asUser(store, [challengeQuery(store, p)]);
}

/** A finished quiz: its answers, its score and the lesson's progress, together. */
export async function recordQuiz(
  store: Store,
  q: {
    lessonId: string;
    moduleId: string;
    answers: Array<{ questionId: string; answer: unknown; correct: boolean }>;
    score: number;
    total: number;
    passed: boolean;
  },
) {
  const { lessonId, moduleId, score, total } = q;
  const answers = q.answers.map((a) => ({ ...a, lessonId, moduleId }));
  await asUser(store, [
    ...(answers.length ? [answersQuery(store, answers)] : []),
    db()`
      INSERT INTO academy.quiz_results (user_id, lesson_id, module_id, score, total)
      VALUES (${store.userId}, ${lessonId}, ${moduleId}, ${score}, ${total})`,
    lessonQuery(store, { lessonId, moduleId, quizDone: q.passed, quizScore: score, quizTotal: total }),
  ]);
}

/**
 * Answers from the daily review and the quick challenges: same table as the
 * lesson quizzes, so the review sees one history whatever the answer came from.
 */
export async function recordPractice(store: Store, answers: Parameters<typeof answersQuery>[1]) {
  if (answers.length) await asUser(store, [answersQuery(store, answers)]);
}

/** Every answer the user has given, oldest first: [question id, ISO time, right]. */
export async function getAnswerHistory(store: Store): Promise<Array<[string, string, boolean]>> {
  const [rows] = await asUser(store, [
    db()`
      SELECT question_id, correct, created_at FROM academy.quiz_attempts
      WHERE user_id = ${store.userId} ORDER BY id LIMIT 50000`,
  ]);
  return rows.map((r) => [r.question_id, new Date(r.created_at).toISOString(), r.correct]);
}

/** One run of an exercise: the attempt, the saved code and, if it passed, the lesson. */
export async function recordExercise(
  store: Store,
  a: {
    lessonId: string;
    moduleId: string;
    componentId: string | null;
    code: string;
    passed: boolean;
    hintsUsed: number;
    results: unknown;
  },
) {
  const { lessonId, moduleId, componentId, code } = a;
  const results = a.results == null ? null : JSON.stringify(a.results);
  await asUser(store, [
    db()`
      INSERT INTO academy.exercise_attempts
        (user_id, lesson_id, module_id, component_id, code, passed, hints_used, results)
      VALUES (${store.userId}, ${lessonId}, ${moduleId}, ${componentId}, ${code}, ${a.passed}, ${a.hintsUsed}, ${results}::jsonb)`,
    draftQuery(store, { key: componentId ? `${lessonId}::${componentId}` : lessonId, lessonId, componentId, code }),
    ...(a.passed ? [lessonQuery(store, { lessonId, moduleId, exerciseDone: true })] : []),
  ]);
}

/** First sync after signing in on a device: all of it is saved, or none. */
export async function mergeProgress(
  store: Store,
  m: { lessons: LessonPatch[]; challenges: ChallengePatch[]; drafts: Draft[]; days: string[] },
) {
  const queries = [
    ...m.lessons.map((l) => lessonQuery(store, l)),
    ...m.challenges.map((c) => challengeQuery(store, c)),
    ...m.drafts.map((d) => draftQuery(store, d)),
    ...(m.days.length ? [daysQuery(store, m.days)] : []),
  ];
  if (queries.length) await asUser(store, queries);
}

/**
 * Wipe one module's progress and saved code, leaving every other module alone.
 * Used when a module's exercises change and the student wants a clean run.
 */
export async function resetModule(store: Store, moduleId: string) {
  const sql = db();
  const { userId } = store;
  await asUser(store, [
    // code_drafts has no module_id, so its rows are found through the lesson
    // ids the other tables carry themselves. It has to go first.
    sql`
      DELETE FROM academy.code_drafts WHERE user_id = ${userId} AND lesson_id IN (
        SELECT lesson_id FROM academy.lesson_progress WHERE user_id = ${userId} AND module_id = ${moduleId}
        UNION
        SELECT lesson_id FROM academy.exercise_attempts WHERE user_id = ${userId} AND module_id = ${moduleId})`,
    sql`DELETE FROM academy.quiz_attempts WHERE user_id = ${userId} AND module_id = ${moduleId}`,
    sql`DELETE FROM academy.quiz_results WHERE user_id = ${userId} AND module_id = ${moduleId}`,
    sql`DELETE FROM academy.exercise_attempts WHERE user_id = ${userId} AND module_id = ${moduleId}`,
    sql`DELETE FROM academy.lesson_progress WHERE user_id = ${userId} AND module_id = ${moduleId}`,
  ]);
}

export async function resetAll(store: Store) {
  const sql = db();
  const { userId } = store;
  await asUser(store, [
    sql`DELETE FROM academy.lesson_progress WHERE user_id = ${userId}`,
    sql`DELETE FROM academy.code_drafts WHERE user_id = ${userId}`,
    sql`DELETE FROM academy.challenge_progress WHERE user_id = ${userId}`,
    sql`DELETE FROM academy.quiz_attempts WHERE user_id = ${userId}`,
    sql`DELETE FROM academy.quiz_results WHERE user_id = ${userId}`,
    sql`DELETE FROM academy.exercise_attempts WHERE user_id = ${userId}`,
    sql`DELETE FROM academy.study_days WHERE user_id = ${userId}`,
  ]);
}
