/**
 * Daily review: spaced repetition over the course's own quiz questions.
 *
 * Every answer ever given (lesson quiz, daily review, quick challenges) is one
 * entry: question, local day, right or wrong. Nothing else is stored: each
 * question's "memory card" (a Leitner box and the day it is due again) is
 * rebuilt from that history, so the browser copy and the cloud copy
 * (quiz_attempts) can simply be joined without any conflict to resolve.
 *
 * Box rules, one step per day:
 *   - every answer that day right → one box up (max 5)
 *   - any answer that day wrong   → back to box 0
 * and the card is due again INTERVALS[box] days later.
 */

import { dayKey } from "./streak";

/** [question id, local day YYYY-MM-DD, 1 = right / 0 = wrong] */
export type MemoryEntry = [string, string, 0 | 1];

/** Days until the next review, by box. Box 0 (just failed) comes back tomorrow. */
export const INTERVALS = [1, 1, 3, 7, 16, 35] as const;
export const MAX_BOX = INTERVALS.length - 1;

export interface Card {
  qid: string;
  box: number;
  /** day it should be reviewed again */
  due: string;
  /** last day it was answered */
  last: string;
}

const LS_MEMORY = "apex.memory.v1";
/** Enough for years of daily use; the oldest entries go first. */
const MAX_LOCAL = 8000;

/* ------------------------------------------------------------------ days -- */

function parseDay(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
}

export function addDays(key: string, n: number): string {
  const d = parseDay(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

/** Whole days from a to b (b later → positive). */
export function daysBetween(a: string, b: string): number {
  return Math.round((parseDay(b).getTime() - parseDay(a).getTime()) / 86_400_000);
}

/* ------------------------------------------------------------- the cards -- */

export function entryKey(e: MemoryEntry): string {
  return `${e[0]}|${e[1]}|${e[2]}`;
}

/** Union of several histories, without repeating the same (question, day, result). */
export function joinLogs(...logs: MemoryEntry[][]): MemoryEntry[] {
  const seen = new Map<string, MemoryEntry>();
  for (const log of logs) for (const e of log) seen.set(entryKey(e), e);
  return [...seen.values()];
}

/** One step of the box rules: where a card lands after a day's result. */
export function nextBox(box: number, ok: boolean): number {
  return ok ? Math.min(box + 1, MAX_BOX) : 0;
}

export function buildCards(log: readonly MemoryEntry[]): Map<string, Card> {
  // question → day → right that whole day?
  const byQ = new Map<string, Map<string, boolean>>();
  for (const [qid, day, ok] of log) {
    let days = byQ.get(qid);
    if (!days) byQ.set(qid, (days = new Map()));
    days.set(day, (days.get(day) ?? true) && ok === 1);
  }
  const cards = new Map<string, Card>();
  for (const [qid, days] of byQ) {
    let box = 0;
    let last = "";
    for (const day of [...days.keys()].sort()) {
      box = nextBox(box, days.get(day)!);
      last = day;
    }
    cards.set(qid, { qid, box, last, due: addDays(last, INTERVALS[box]) });
  }
  return cards;
}

/** The box a question lands in once this answer joins its history. */
export function boxAfter(log: readonly MemoryEntry[], qid: string, day: string, ok: boolean): number {
  const mine = log.filter((e) => e[0] === qid);
  return buildCards([...mine, [qid, day, ok ? 1 : 0]]).get(qid)!.box;
}

/* -------------------------------------------------------------- choosing -- */

/** Small deterministic shuffle: the same day gives the same order on every device. */
function seeded(seed: string) {
  let h = 2166136261;
  for (let k = 0; k < seed.length; k++) h = Math.imul(h ^ seed.charCodeAt(k), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export interface ReviewPlan {
  /** due today or earlier, plus studied questions never answered: most urgent first */
  due: string[];
  /** when the next one falls due, if nothing is due now */
  nextDay: string | null;
  /** how many fall due on nextDay */
  nextCount: number;
}

/**
 * What to review today among `candidates` (the questions of the lessons the
 * student has already studied).
 */
export function planReview(
  candidates: readonly string[],
  cards: Map<string, Card>,
  today: string = dayKey(),
): ReviewPlan {
  const rand = seeded(today);
  const scored: Array<{ qid: string; rank: number }> = [];
  let nextDay: string | null = null;
  let nextCount = 0;
  for (const qid of candidates) {
    const c = cards.get(qid);
    if (!c) {
      // Studied but never answered (e.g. the quiz was done before this existed).
      scored.push({ qid, rank: 1000 + rand() });
      continue;
    }
    if (c.due <= today) {
      // Most overdue first, then the weakest boxes; ties broken by the day's shuffle.
      scored.push({ qid, rank: -daysBetween(c.due, today) * 10 + c.box + rand() });
      continue;
    }
    if (nextDay === null || c.due < nextDay) {
      nextDay = c.due;
      nextCount = 1;
    } else if (c.due === nextDay) nextCount += 1;
  }
  scored.sort((a, b) => a.rank - b.rank);
  return { due: scored.map((s) => s.qid), nextDay: scored.length ? null : nextDay, nextCount };
}

/**
 * One round out of a queue: up to `maxCards` flashcards spread among the quiz
 * questions, each kind in queue order. If one kind runs short the other fills in.
 */
export function mixRound(
  queue: readonly string[],
  isCard: (id: string) => boolean,
  size: number,
  maxCards: number,
): string[] {
  const cards = queue.filter(isCard);
  const rest = queue.filter((id) => !isCard(id));
  const nCards = Math.min(cards.length, Math.max(maxCards, size - rest.length), size);
  const c = cards.slice(0, nCards);
  const q = rest.slice(0, size - nCards);
  const out: string[] = [];
  while (q.length || c.length) {
    if (q.length) out.push(q.shift()!);
    if (c.length) out.push(c.shift()!);
  }
  return out;
}

/** Practice anyway, when nothing is due: the weakest and soonest-due first. */
export function extraPractice(candidates: readonly string[], cards: Map<string, Card>, n: number): string[] {
  return [...candidates]
    .sort((a, b) => {
      const ca = cards.get(a);
      const cb = cards.get(b);
      return (ca?.box ?? 0) - (cb?.box ?? 0) || (ca?.due ?? "").localeCompare(cb?.due ?? "");
    })
    .slice(0, n);
}

/* --------------------------------------------------------- local storage -- */

export function readLocalLog(): MemoryEntry[] {
  try {
    const raw = localStorage.getItem(LS_MEMORY);
    const arr = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(arr)) return [];
    return arr.filter(
      (e): e is MemoryEntry =>
        Array.isArray(e) && typeof e[0] === "string" && typeof e[1] === "string" && (e[2] === 0 || e[2] === 1),
    );
  } catch {
    return [];
  }
}

export function writeLocalLog(log: MemoryEntry[]) {
  try {
    localStorage.setItem(LS_MEMORY, JSON.stringify(log.slice(-MAX_LOCAL)));
  } catch {
    /* private mode or full: the review still works for this visit */
  }
}

export function clearLocalLog() {
  try {
    localStorage.removeItem(LS_MEMORY);
  } catch {}
}
