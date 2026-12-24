/**
 * Question bank for the daily review and the quick challenges: every quiz
 * question of the course, with the module and lesson it belongs to.
 */
import type { Lesson, Module, QuizQuestion } from "@/lib/types";
import { course } from "./course";
import { cardCandidates } from "./concepts";

export interface BankItem {
  q: QuizQuestion;
  module: Module;
  lesson: Lesson;
}

/** Questions that only make sense next to their own lesson's exercise. */
const LESSON_BOUND = new Set(["m06-l06-q5", "m10-l01-q6"]);

let bank: Map<string, BankItem> | null = null;

export function questionBank(): Map<string, BankItem> {
  if (bank) return bank;
  bank = new Map();
  for (const module of course.modules) {
    if (module.status !== "ready") continue;
    for (const lesson of module.lessons) {
      for (const q of lesson.quiz) {
        if (!LESSON_BOUND.has(q.id) && !bank.has(q.id)) bank.set(q.id, { q, module, lesson });
      }
    }
  }
  return bank;
}

/** Lessons whose theory or quiz the student has done: their questions are fair game. */
export function studiedLessonIds(lessons: Record<string, { theoryDone: boolean; quizDone: boolean }>): Set<string> {
  return new Set(
    Object.entries(lessons)
      .filter(([, p]) => p.theoryDone || p.quizDone)
      .map(([id]) => id),
  );
}

/** Review candidates: the questions of the lessons whose quiz is passed. */
export function reviewCandidates(lessons: Record<string, { quizDone: boolean }>): string[] {
  const out: string[] = [];
  for (const [qid, item] of questionBank()) if (lessons[item.lesson.id]?.quizDone) out.push(qid);
  return out;
}

/** Everything the daily review can ask: quiz questions plus concept cards. */
export function reviewDeck(lessons: Record<string, { theoryDone: boolean; quizDone: boolean }>): string[] {
  return [...reviewCandidates(lessons), ...cardCandidates(lessons)];
}

export type GameMode = "predict" | "bug" | "mix";

export function gamePool(mode: GameMode, onlyLessons?: Set<string>): BankItem[] {
  const want = (q: QuizQuestion) => {
    const predict = q.tags?.includes("predict-output") ?? false;
    const bug = q.tags?.includes("find-error") ?? false;
    if (q.kind === "text") return false; // no typing against the clock
    return mode === "predict" ? predict : mode === "bug" ? bug : predict || bug;
  };
  return [...questionBank().values()].filter(
    (it) => want(it.q) && (!onlyLessons || onlyLessons.has(it.lesson.id)),
  );
}

/** "M3 · L2", the short origin chip. */
export function originLabel(it: Pick<BankItem, "module" | "lesson">): string {
  return `M${it.module.n} · L${it.lesson.n}`;
}
