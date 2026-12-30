import { NextResponse } from "next/server";
import { currentAccount } from "@/lib/auth";
import {
  type ChallengePatch,
  type Draft,
  type LessonPatch,
  type Store,
  getSnapshot,
  mergeProgress,
  patchChallenge,
  patchLesson,
  recordDays,
  recordExercise,
  recordPractice,
  recordQuiz,
  resetAll,
  resetModule,
  saveDraft,
} from "@/lib/db";

export const dynamic = "force-dynamic";

/** The signed-in user's store, or null: progress is never reachable without a session. */
async function userStore(): Promise<Store | null> {
  const account = await currentAccount();
  return account ? { userId: account.id } : null;
}

/** YYYY-MM-DD, not more than two days ahead of now (time zones reach +14 h). */
function validDay(d: unknown): d is string {
  if (typeof d !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const t = Date.parse(`${d}T12:00:00Z`);
  return Number.isFinite(t) && t <= Date.now() + 2 * 86_400_000;
}

const unauthorized = () => NextResponse.json({ error: "unauthorized" }, { status: 401 });

export async function GET() {
  try {
    const store = await userStore();
    if (!store) return unauthorized();
    return NextResponse.json(await getSnapshot(store));
  } catch (err) {
    // An error, not an empty snapshot: the client must not read it as "no progress".
    console.error("progress GET failed", err);
    return NextResponse.json({ error: "unavailable" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as any;
  if (!body?.action) {
    return NextResponse.json({ error: "missing action" }, { status: 400 });
  }

  try {
    const store = await userStore();
    if (!store) return unauthorized();

    switch (body.action) {
      case "theory":
        await patchLesson(store, {
          lessonId: body.lessonId,
          moduleId: body.moduleId,
          theoryDone: true,
        });
        break;

      case "quiz":
        await recordQuiz(store, {
          lessonId: body.lessonId,
          moduleId: body.moduleId,
          answers: body.answers ?? [],
          score: body.score ?? 0,
          total: body.total ?? 0,
          passed: Boolean(body.passed),
        });
        break;

      case "exercise":
        await recordExercise(store, {
          lessonId: body.lessonId,
          moduleId: body.moduleId,
          componentId: body.componentId ?? null,
          code: body.code ?? "",
          passed: Boolean(body.passed),
          hintsUsed: body.hintsUsed ?? 0,
          results: body.results ?? null,
        });
        break;

      case "day":
        if (!validDay(body.day)) return NextResponse.json({ error: "bad day" }, { status: 400 });
        await recordDays(store, [body.day]);
        break;

      // Daily review and quick challenges: answers only, no lesson progress.
      case "practice": {
        const answers = (Array.isArray(body.answers) ? body.answers : [])
          .filter(
            (a: any) =>
              typeof a?.questionId === "string" &&
              typeof a?.lessonId === "string" &&
              typeof a?.moduleId === "string" &&
              typeof a?.correct === "boolean",
          )
          .slice(0, 50)
          .map((a: any) => ({
            questionId: a.questionId,
            lessonId: a.lessonId,
            moduleId: a.moduleId,
            correct: a.correct,
            answer: a.answer ?? null,
          }));
        await recordPractice(store, answers);
        break;
      }

      case "draft":
        await saveDraft(store, {
          key: body.key,
          lessonId: body.lessonId,
          componentId: body.componentId ?? null,
          code: body.code ?? "",
        });
        break;

      case "challenge":
        await patchChallenge(store, {
          challengeId: body.challengeId,
          status: body.status,
          passedComponents: body.passedComponents,
          hintsUsed: body.hintsUsed,
        });
        break;

      // First sync after signing in on a device: the client sends what it knew
      // that the server did not. Only "done" flags and better scores are sent,
      // so a merge can add progress but never erase it.
      case "merge": {
        const lessons: LessonPatch[] = [];
        const challenges: ChallengePatch[] = [];
        const drafts: Draft[] = [];
        for (const l of (body.lessons ?? []) as Array<Record<string, any>>) {
          if (typeof l?.lessonId !== "string" || typeof l?.moduleId !== "string") continue;
          lessons.push({
            lessonId: l.lessonId,
            moduleId: l.moduleId,
            theoryDone: l.theoryDone ? true : undefined,
            quizDone: l.quizDone ? true : undefined,
            exerciseDone: l.exerciseDone ? true : undefined,
            quizScore: typeof l.quizScore === "number" ? l.quizScore : undefined,
            quizTotal: typeof l.quizTotal === "number" ? l.quizTotal : undefined,
          });
        }
        for (const c of (body.challenges ?? []) as Array<Record<string, any>>) {
          if (typeof c?.challengeId !== "string") continue;
          challenges.push({
            challengeId: c.challengeId,
            status: c.status,
            passedComponents: Array.isArray(c.passedComponents) ? c.passedComponents : undefined,
            hintsUsed: typeof c.hintsUsed === "number" ? c.hintsUsed : undefined,
          });
        }
        for (const [key, code] of Object.entries((body.drafts ?? {}) as Record<string, unknown>)) {
          if (typeof code !== "string") continue;
          const [keyBase, componentId] = key.split("::");
          // a versioned key ("m05-l06@v2") still belongs to lesson m05-l06
          const lessonId = keyBase.split("@")[0];
          drafts.push({ key, lessonId, componentId: componentId ?? null, code });
        }
        const days = Array.isArray(body.days) ? (body.days as unknown[]).filter(validDay).slice(0, 3650) : [];
        await mergeProgress(store, { lessons, challenges, drafts, days });
        break;
      }

      case "reset":
        await resetAll(store);
        break;

      case "resetModule": {
        if (typeof body.moduleId !== "string") {
          return NextResponse.json({ error: "moduleId required" }, { status: 400 });
        }
        await resetModule(store, body.moduleId);
        break;
      }

      default:
        return NextResponse.json({ error: "unknown action" }, { status: 400 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("progress POST failed", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
