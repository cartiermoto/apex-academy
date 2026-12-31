/**
 * Apex Academy — content model.
 *
 * Everything the student reads lives as data shaped by these types (see
 * src/content/**). The UI never hardcodes course text, so the course can be
 * edited without touching app code.
 */

export type Lang = "es" | "en";

/** A bilingual string. Every piece of course text is one of these. */
export type L = { es: string; en: string };

/* -------------------------------------------------------------------------- */
/* Glossary                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * A term that gets a tooltip wherever the course text marks it.
 *
 * Mark a term inside any theory string with [[id]] — the tooltip trigger shows
 * the entry's `term` in the active language — or [[id|visible text]] when the
 * sentence needs another form of the word ("transacciones", "compila"…).
 */
export interface GlossaryEntry {
  id: string;
  term: L;
  definition: L;
  /** the Salesforce Admin equivalent, when there is an honest one */
  admin?: L;
  /** where it is taught properly, e.g. "Módulo 4" */
  taughtIn?: L;
}

/* -------------------------------------------------------------------------- */
/* Theory                                                                     */
/* -------------------------------------------------------------------------- */

/** An object as it stands in memory at one step of a "livecode" block. */
export interface LiveObject {
  /** the variable's name, or the type's name when `refs` lists the variables */
  name: string | L;
  /** a record stored in the database, not in memory */
  db?: boolean;
  /** variables that lead to this object; empty when none does yet */
  refs?: string[];
  fields: Array<{
    name: string | L;
    value: L;
    /** set by the lines of this step */
    fresh?: boolean;
    /** shown as «?» until the step's guess is answered */
    secret?: boolean;
  }>;
  /** what a method call on it returns */
  result?: L;
  /** shown instead of the result until the step's guess is answered */
  secret?: L;
}

export interface LiveStep {
  title: L;
  text: L;
  /** lines being explained: [file index, first line, last line], lines from 1 */
  at: [number, number, number];
  objects: LiveObject[];
  guess?: { options: Array<string | L>; answer: number; right: L; wrong: L };
}

/** Code explained step by step, next to the objects it leaves in memory. */
export interface LiveCodeBlock {
  type: "livecode";
  parts: Array<{ file: string | L; code: L }>;
  steps: LiveStep[];
  /** heading over the cards; «En memoria» by default */
  panel?: L;
  /** what the panel says while there is nothing to show */
  empty?: L;
}

export type TheoryBlock =
  | LiveCodeBlock
  | { type: "lead"; text: L }
  | { type: "p"; text: L }
  | { type: "h"; text: L }
  | { type: "list"; ordered?: boolean; items: L[] }
  | { type: "code"; code: L; caption?: L }
  | {
      type: "callout";
      /** admin = the Salesforce-Admin metaphor thread; recall = active recall prompt */
      variant: "admin" | "tip" | "warn" | "recall";
      title: L;
      text: L;
      /** "otter": told by the mascot, in first person, as a speech bubble */
      voice?: "otter";
      /** starts closed: extra reading that must not compete with the lesson */
      fold?: boolean;
    }
  | { type: "table"; head: L[]; rows: L[][] }
  | { type: "diagram"; id: string; caption?: L }
  /** a 3D scene (three.js), registered in src/content/scenes-*.tsx */
  | { type: "scene3d"; id: string; caption?: L }
  | { type: "divider" };

/* -------------------------------------------------------------------------- */
/* Quiz                                                                       */
/* -------------------------------------------------------------------------- */

export type QuizTag =
  /** mixes concepts from more than one topic in a single item */
  | "interleaving"
  /** revisits an earlier lesson/module (spaced repetition) */
  | "spaced"
  /** "what does this print?" */
  | "predict-output"
  /** "this code is wrong — where?" */
  | "find-error"
  /** free recall, no options to recognise */
  | "recall";

interface QuizBase {
  id: string;
  prompt: L;
  /** optional code snippet shown above the options */
  code?: L;
  explain: L;
  tags?: QuizTag[];
  /** shown as a chip on spaced-repetition items, e.g. "Repaso · M1 L3" */
  from?: L;
}

export type QuizQuestion =
  | (QuizBase & { kind: "single"; options: L[]; answer: number })
  | (QuizBase & { kind: "multi"; options: L[]; answers: number[] })
  /** free typing; `accept` holds case-insensitive regex sources */
  | (QuizBase & { kind: "text"; accept: string[]; placeholder?: L });

/* -------------------------------------------------------------------------- */
/* Exercise validation                                                        */
/* -------------------------------------------------------------------------- */

export type Rule =
  | { op: "match"; pattern: string; flags?: string }
  | { op: "absent"; pattern: string; flags?: string }
  | { op: "count"; pattern: string; flags?: string; min?: number; max?: number }
  | { op: "all"; of: Rule[] }
  | { op: "any"; of: Rule[] };

export interface Check {
  id: string;
  /** what this check verifies, shown in the results list */
  label: L;
  rule: Rule;
  /** qualitative note when the check fails */
  onFail?: L;
  /** qualitative note when it passes — used by the feedback engine */
  onPass?: L;
  /** what the otter says, in Admin terms, when this is the first failing check */
  otter?: L;
  /** a check that is nice-to-have rather than required */
  optional?: boolean;
}

export interface Exercise {
  prompt: L;
  /** concrete requirements; the student must make decisions, not transcribe */
  brief: L[];
  starter: L;
  /** exactly three, escalating: area → concept → partial pseudocode */
  hints: [L, L, L];
  solution: L;
  checks: Check[];
  /** extra qualitative angles for the feedback engine */
  rubric?: L[];
  /** "otter": the hints and the check feedback are voiced by the mascot */
  voice?: "otter";
  /** the otter's close once solved: what you can do now and what the next task brings */
  outro?: L;
  /**
   * Raise it when the starter changes so much that a saved draft no longer fits
   * the task. Opening the exercise saves the starter as a draft, so without this
   * a returning student would keep seeing the old code. Old drafts stay stored
   * under their old key. Unset means version 1.
   */
  draftVersion?: number;
}

/** The otter's opening question: a quick recall of the previous lesson. */
export interface Warmup {
  /** bubble title, e.g. "¿Te acuerdas? · Lección 3" */
  title: L;
  prompt: L;
  options: L[];
  answer: number;
  explain: L;
}

/* -------------------------------------------------------------------------- */
/* Lessons & modules                                                          */
/* -------------------------------------------------------------------------- */

export interface Lesson {
  /** stable id, e.g. "m01-l03" */
  id: string;
  slug: string;
  n: number;
  kind: "lesson" | "checkpoint";
  /** extra practice: shown in the module, but never required to complete it */
  optional?: boolean;
  title: L;
  summary: L;
  /** one-line Salesforce Admin equivalent, shown on the lesson's spec card */
  analogy?: L;
  objectives: L[];
  /** rough minutes */
  minutes: number;
  /** the otter's opening question, shown above the theory */
  warmup?: Warmup;
  theory: TheoryBlock[];
  quiz: QuizQuestion[];
  exercise: Exercise;
}

/** Visual grouping of modules on the home ("Editorial por categorías"). */
export type ModuleCategory = "fund" | "logic" | "obj" | "robust" | "scope";

export interface Module {
  id: string;
  n: number;
  category: ModuleCategory;
  title: L;
  subtitle: L;
  status: "ready" | "planned";
  lessons: Lesson[];
  /** titles of the lessons still to be authored (shown on planned modules) */
  outline?: L[];
}

/* -------------------------------------------------------------------------- */
/* Challenges                                                                 */
/* -------------------------------------------------------------------------- */

export interface ChallengeComponent {
  id: string;
  name: L;
  /** e.g. "LeadAssignmentTrigger.trigger" */
  fileName: string;
  brief: L[];
  starter: L;
  hints: [L, L, L];
  checks: Check[];
  /** "otter": hints and check feedback voiced by the mascot */
  voice?: "otter";
  /** the otter's words once this component passes: what comes next */
  outro?: L;
}

export interface Challenge {
  id: string;
  n: number;
  title: L;
  subtitle: L;
  /** module id that must be complete to unlock, e.g. "m07" */
  requires: string;
  status: "ready" | "planned";
  /** the otter's opening question, above the scenario */
  warmup?: Warmup;
  scenario: TheoryBlock[];
  components: ChallengeComponent[];
  rubric: L[];
  minutes: number;
}

export interface Course {
  modules: Module[];
  challenges: Challenge[];
}

/* -------------------------------------------------------------------------- */
/* Progress (mirrors the Postgres schema)                                      */
/* -------------------------------------------------------------------------- */

export type LessonStatus = "not_started" | "in_progress" | "completed";

export interface LessonProgress {
  lessonId: string;
  moduleId: string;
  status: LessonStatus;
  theoryDone: boolean;
  quizDone: boolean;
  quizScore: number | null;
  quizTotal: number | null;
  exerciseDone: boolean;
  updatedAt?: string;
}

export interface ExerciseAttempt {
  lessonId: string;
  componentId?: string;
  code: string;
  passed: boolean;
  hintsUsed: number;
  results?: unknown;
  createdAt?: string;
}

export interface ProgressSnapshot {
  lessons: Record<string, LessonProgress>;
  /** local calendar days (YYYY-MM-DD) with at least one section completed */
  days: string[];
  drafts: Record<string, string>;
  challenges: Record<
    string,
    { status: LessonStatus; passedComponents: string[]; hintsUsed: number }
  >;
}
