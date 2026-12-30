"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Lang, LessonStatus, ProgressSnapshot } from "@/lib/types";
import { authAction } from "@/lib/auth-client";
import { dayKey } from "@/lib/streak";
import { clearLocalLog, joinLogs, readLocalLog, writeLocalLog, type MemoryEntry } from "@/lib/memory";
import { DEFAULT_PALETTE, PALETTES, isPaletteId, type PaletteId } from "@/lib/palettes";

/* -------------------------------------------------------------------------- */
/* Settings: language + theme                                                 */
/* -------------------------------------------------------------------------- */

type Theme = "light" | "dark";

interface Settings {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  palette: PaletteId;
  setPalette: (p: PaletteId) => void;
}

const SettingsCtx = createContext<Settings | null>(null);

export function useSettings(): Settings {
  const ctx = useContext(SettingsCtx);
  if (!ctx) throw new Error("useSettings must be used inside <Providers>");
  return ctx;
}

/** Shortcut used all over the UI: `const { lang } = useSettings()`. */
export function useLang(): Lang {
  return useSettings().lang;
}

/* -------------------------------------------------------------------------- */
/* Progress                                                                   */
/* -------------------------------------------------------------------------- */

interface ProgressApi {
  snapshot: ProgressSnapshot;
  ready: boolean;
  markTheory: (lessonId: string, moduleId: string) => void;
  markQuiz: (
    lessonId: string,
    moduleId: string,
    score: number,
    total: number,
    answers: Array<{ questionId: string; answer: unknown; correct: boolean }>,
  ) => void;
  markExercise: (
    lessonId: string,
    moduleId: string,
    args: {
      code: string;
      passed: boolean;
      hintsUsed: number;
      results: unknown;
      componentId?: string;
    },
  ) => void;
  saveDraft: (key: string, lessonId: string, componentId: string | null, code: string) => void;
  getDraft: (key: string) => string | undefined;
  setChallenge: (
    challengeId: string,
    patch: { status?: LessonStatus; passedComponents?: string[]; hintsUsed?: number },
  ) => void;
  reset: () => void;
  /** wipe one module's progress and saved code, leaving the rest untouched */
  resetModule: (moduleId: string) => Promise<void>;
  saving: boolean;
  /** null while checking; true when signed in (progress syncs to the cloud) */
  authed: boolean | null;
  /** this account opens the challenges regardless of progress */
  isAdmin: boolean;
  logout: () => Promise<void>;
  /** every answer given, joined from this browser and the cloud (daily review) */
  memory: MemoryEntry[];
  /** false until the cloud history has arrived (or there is none to wait for) */
  memoryReady: boolean;
  /**
   * Answers from the daily review or the quick challenges. `finished` marks a
   * round completed: that earns today's streak day.
   */
  recordPractice: (
    answers: Array<{ questionId: string; lessonId: string; moduleId: string; correct: boolean; answer?: unknown }>,
    finished?: boolean,
  ) => void;
}

const ProgressCtx = createContext<ProgressApi | null>(null);

export function useProgress(): ProgressApi {
  const ctx = useContext(ProgressCtx);
  if (!ctx) throw new Error("useProgress must be used inside <Providers>");
  return ctx;
}

const LS_PROGRESS = "apex.progress.v1";
const LS_DRAFT = "apex.draft.";

const EMPTY: ProgressSnapshot = { lessons: {}, drafts: {}, challenges: {}, days: [] };

type LP = ProgressSnapshot["lessons"][string];
type CP = ProgressSnapshot["challenges"][string];

function mergeLesson(a: LP | undefined, b: LP | undefined): LP {
  if (!a) return b!;
  if (!b) return a;
  const bestA = (a.quizScore ?? -1) >= (b.quizScore ?? -1);
  const m: LP = {
    ...a,
    theoryDone: a.theoryDone || b.theoryDone,
    quizDone: a.quizDone || b.quizDone,
    exerciseDone: a.exerciseDone || b.exerciseDone,
    quizScore: bestA ? a.quizScore : b.quizScore,
    quizTotal: bestA ? a.quizTotal : b.quizTotal,
  };
  m.status =
    m.theoryDone && m.quizDone && m.exerciseDone
      ? "completed"
      : m.theoryDone || m.quizDone || m.exerciseDone || m.quizScore != null
        ? "in_progress"
        : "not_started";
  return m;
}

function mergeChallenge(a: CP | undefined, b: CP | undefined): CP {
  if (!a) return b!;
  if (!b) return a;
  return {
    status:
      a.status === "completed" || b.status === "completed"
        ? "completed"
        : a.status === "in_progress" || b.status === "in_progress"
          ? "in_progress"
          : "not_started",
    passedComponents: Array.from(new Set([...a.passedComponents, ...b.passedComponents])),
    hintsUsed: Math.max(a.hintsUsed, b.hintsUsed),
  };
}

/** Union of this device and the cloud: nothing done anywhere is lost. */
export function mergeSnapshots(local: ProgressSnapshot, server: ProgressSnapshot): ProgressSnapshot {
  const lessons: ProgressSnapshot["lessons"] = {};
  for (const id of new Set([...Object.keys(local.lessons), ...Object.keys(server.lessons)])) {
    lessons[id] = mergeLesson(local.lessons[id], server.lessons[id]);
  }
  const challenges: ProgressSnapshot["challenges"] = {};
  for (const id of new Set([...Object.keys(local.challenges), ...Object.keys(server.challenges)])) {
    challenges[id] = mergeChallenge(local.challenges[id], server.challenges[id]);
  }
  const days = Array.from(new Set([...(local.days ?? []), ...(server.days ?? [])])).sort();
  // Drafts: this device wins — it autosaves on every keystroke.
  return { lessons, challenges, days, drafts: { ...server.drafts, ...local.drafts } };
}

/** What the merged snapshot knows that the server does not yet. */
function diffForServer(merged: ProgressSnapshot, server: ProgressSnapshot) {
  const same = (x: unknown, y: unknown) => JSON.stringify(x) === JSON.stringify(y);
  const lessons = Object.values(merged.lessons).filter((l) => {
    const s = server.lessons[l.lessonId];
    return !s || s.theoryDone !== l.theoryDone || s.quizDone !== l.quizDone ||
      s.exerciseDone !== l.exerciseDone || s.quizScore !== l.quizScore;
  });
  const challenges = Object.entries(merged.challenges)
    .filter(([id, c]) => !same(server.challenges[id], c))
    .map(([challengeId, c]) => ({ challengeId, ...c }));
  const drafts = Object.fromEntries(
    Object.entries(merged.drafts).filter(([k, v]) => server.drafts[k] !== v),
  );
  const serverDays = new Set(server.days ?? []);
  const days = (merged.days ?? []).filter((d) => !serverDays.has(d));
  if (!lessons.length && !challenges.length && !Object.keys(drafts).length && !days.length) return null;
  return { lessons, challenges, drafts, days };
}

/* -------------------------------------------------------------------------- */

export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");
  const [theme, setThemeState] = useState<Theme>("light");
  const [palette, setPaletteState] = useState<PaletteId>(DEFAULT_PALETTE);
  const [snapshot, setSnapshot] = useState<ProgressSnapshot>(EMPTY);
  const [ready, setReady] = useState(false);
  const [localLoaded, setLocalLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const pending = useRef(0);
  const snapRef = useRef(snapshot);
  useEffect(() => {
    snapRef.current = snapshot;
  }, [snapshot]);
  const postedDay = useRef<string | null>(null);
  const [memory, setMemory] = useState<MemoryEntry[]>([]);
  const [memoryReady, setMemoryReady] = useState(false);

  /** Adds answers to the history, in this browser at once. */
  const remember = useCallback((answers: Array<{ questionId: string; correct: boolean }>) => {
    if (!answers.length) return;
    const day = dayKey();
    const fresh = answers.map((a): MemoryEntry => [a.questionId, day, a.correct ? 1 : 0]);
    writeLocalLog(joinLogs(readLocalLog(), fresh));
    setMemory((m) => joinLogs(m, fresh));
  }, []);

  /* --- hydrate settings from the browser -------------------------------- */
  useEffect(() => {
    const storedLang = localStorage.getItem("apex.lang") as Lang | null;
    if (storedLang === "es" || storedLang === "en") setLangState(storedLang);
    const storedTheme = (localStorage.getItem("apex.theme") ||
      document.documentElement.dataset.theme) as Theme | undefined;
    if (storedTheme === "light" || storedTheme === "dark") setThemeState(storedTheme);
    const storedPalette = localStorage.getItem("apex.palette");
    if (isPaletteId(storedPalette)) setPaletteState(storedPalette);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("apex.lang", l);
    } catch {}
    document.documentElement.lang = l;
  }, []);

  const setTheme = useCallback((tm: Theme) => {
    setThemeState(tm);
    try {
      localStorage.setItem("apex.theme", tm);
    } catch {}
    document.documentElement.dataset.theme = tm;
    document.documentElement.style.colorScheme = tm;
  }, []);

  /** The phone's address bar takes the page colour of the chosen palette. */
  const syncThemeColor = useCallback((id: PaletteId) => {
    const p = PALETTES.find((x) => x.id === id) ?? PALETTES[0];
    for (const m of Array.from(document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]'))) {
      m.content = m.media.includes("dark") ? p.dark[2] : p.light[2];
    }
  }, []);

  const setPalette = useCallback(
    (id: PaletteId) => {
      setPaletteState(id);
      try {
        localStorage.setItem("apex.palette", id);
      } catch {}
      document.documentElement.dataset.palette = id;
      syncThemeColor(id);
    },
    [syncThemeColor],
  );

  /* --- session -----------------------------------------------------------
     The course is public. Signing in (email and password) is optional and only
     switches on cloud sync: without a session nothing leaves the browser, and
     with one each account reaches only its own rows. */
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const authedRef = useRef(false);

  /* --- hydrate progress: localStorage first, then (if signed in) the cloud --- */
  useEffect(() => {
    let local: ProgressSnapshot = EMPTY;
    try {
      const raw = localStorage.getItem(LS_PROGRESS);
      if (raw) local = { ...EMPTY, ...JSON.parse(raw) };
      // drafts are also stored per key, on every keystroke
      for (const k of Object.keys(localStorage)) {
        if (k.startsWith(LS_DRAFT)) {
          local = {
            ...local,
            drafts: { ...local.drafts, [k.slice(LS_DRAFT.length)]: localStorage.getItem(k) ?? "" },
          };
        }
      }
    } catch {}
    setSnapshot(local);
    setLocalLoaded(true);
    setMemory(readLocalLog());

    let cancelled = false;
    (async () => {
      try {
        const session = await fetch("/api/auth/session").then((r) => {
          // "unavailable" is not "signed out": keep working on this browser's copy
          if (!r.ok) throw new Error("session unavailable");
          return r.json();
        });
        if (cancelled) return;
        const isAuthed = Boolean(session?.authenticated);
        authedRef.current = isAuthed;
        setAuthed(isAuthed);
        setIsAdmin(Boolean(session?.admin));
        if (!isAuthed) {
          setMemoryReady(true);
          return;
        }

        // The answer history, for the daily review. Its own request: if it fails
        // the review works on this browser's copy and nothing else is affected.
        void fetch("/api/memory")
          .then((r) => (r.ok ? r.json() : null))
          .then((data: { items?: Array<[string, string, boolean]> } | null) => {
            if (cancelled || !data?.items) return;
            const server = data.items.map(([q, at, ok]): MemoryEntry => [q, dayKey(new Date(at)), ok ? 1 : 0]);
            setMemory((m) => joinLogs(m, server));
          })
          .catch(() => {})
          .finally(() => {
            if (!cancelled) setMemoryReady(true);
          });

        const res = await fetch("/api/progress");
        if (!res.ok || cancelled) return;
        const server = (await res.json()) as ProgressSnapshot;

        // Union of both sides: nothing done on either device is ever lost.
        // Merge into the *current* state, not the one read at start-up: anything
        // marked while this request was in flight must survive it.
        let merged = mergeSnapshots(local, server);
        setSnapshot((current) => (merged = mergeSnapshots(current, server)));
        await new Promise((r) => setTimeout(r, 0));

        // Push back whatever this device knew that the server did not.
        const upload = diffForServer(merged, server);
        if (upload) {
          await fetch("/api/progress", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ action: "merge", ...upload }),
          });
        }
      } catch {
        /* offline: the local copy is still fully usable */
        if (!cancelled) setMemoryReady(true);
      } finally {
        if (!cancelled) setReady(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const logout = useCallback(async () => {
    try {
      await authAction("sign-out");
    } catch {}
    // This account's progress is safe in the cloud. Off this browser it goes, or
    // the next person to sign in here would inherit it in the first-sync merge.
    try {
      localStorage.removeItem(LS_PROGRESS);
      for (const k of Object.keys(localStorage)) {
        if (k.startsWith(LS_DRAFT)) localStorage.removeItem(k);
      }
    } catch {}
    clearLocalLog();
    window.location.assign("/");
  }, []);

  /* --- persist snapshot to localStorage ---------------------------------- */
  // Starts as soon as the browser copy is loaded — not after the cloud answers —
  // so a step marked on a slow connection is saved even if the tab closes.
  useEffect(() => {
    if (!localLoaded) return;
    try {
      localStorage.setItem(LS_PROGRESS, JSON.stringify(snapshot));
    } catch {}
  }, [snapshot, localLoaded]);

  const post = useCallback(async (body: unknown) => {
    // Signed out: progress lives only in this browser (localStorage).
    if (!authedRef.current) return;
    pending.current += 1;
    setSaving(true);
    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
    } catch {
      /* offline / no DB: localStorage already holds the state */
    } finally {
      pending.current -= 1;
      if (pending.current <= 0) setSaving(false);
    }
  }, []);

  const touch = useCallback(
    (lessonId: string, moduleId: string, patch: Partial<ProgressSnapshot["lessons"][string]>) => {
      setSnapshot((s) => {
        const prev = s.lessons[lessonId] ?? {
          lessonId,
          moduleId,
          status: "not_started" as LessonStatus,
          theoryDone: false,
          quizDone: false,
          quizScore: null,
          quizTotal: null,
          exerciseDone: false,
        };
        const next = { ...prev, ...patch };
        next.status =
          next.theoryDone && next.quizDone && next.exerciseDone
            ? "completed"
            : "in_progress";
        return { ...s, lessons: { ...s.lessons, [lessonId]: next } };
      });
    },
    [],
  );

  /** Completing a section earns today's streak day (once per day per device). */
  const recordDay = useCallback(() => {
    const day = dayKey();
    setSnapshot((s) => (s.days.includes(day) ? s : { ...s, days: [...s.days, day].sort() }));
    if (postedDay.current !== day) {
      postedDay.current = day;
      void post({ action: "day", day });
    }
  }, [post]);

  const markTheory: ProgressApi["markTheory"] = useCallback(
    (lessonId, moduleId) => {
      // The button also appears once the theory is done, only to move on: that
      // is not a new section completed.
      if (!snapRef.current.lessons[lessonId]?.theoryDone) recordDay();
      touch(lessonId, moduleId, { theoryDone: true });
      void post({ action: "theory", lessonId, moduleId });
    },
    [post, touch, recordDay],
  );

  const markQuiz: ProgressApi["markQuiz"] = useCallback(
    (lessonId, moduleId, score, total, answers) => {
      const passed = total > 0 && score / total >= 0.7;
      if (passed) recordDay();
      remember(answers);
      touch(lessonId, moduleId, {
        quizDone: passed,
        quizScore: score,
        quizTotal: total,
      });
      void post({ action: "quiz", lessonId, moduleId, score, total, answers, passed });
    },
    [post, touch, recordDay, remember],
  );

  const recordPractice: ProgressApi["recordPractice"] = useCallback(
    (answers, finished = false) => {
      remember(answers);
      if (finished) recordDay();
      if (answers.length) void post({ action: "practice", answers });
    },
    [post, recordDay, remember],
  );

  const markExercise: ProgressApi["markExercise"] = useCallback(
    (lessonId, moduleId, args) => {
      if (args.passed) recordDay();
      if (args.passed) touch(lessonId, moduleId, { exerciseDone: true });
      else touch(lessonId, moduleId, {});
      void post({ action: "exercise", lessonId, moduleId, ...args });
    },
    [post, touch, recordDay],
  );

  /* --- drafts: localStorage on every change, server on validate ---------- */
  const draftTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const saveDraft: ProgressApi["saveDraft"] = useCallback(
    (key, lessonId, componentId, code) => {
      setSnapshot((s) => ({ ...s, drafts: { ...s.drafts, [key]: code } }));
      try {
        localStorage.setItem(LS_DRAFT + key, code);
      } catch {}
      clearTimeout(draftTimers.current[key]);
      draftTimers.current[key] = setTimeout(() => {
        void post({ action: "draft", key, lessonId, componentId, code });
      }, 2500);
    },
    [post],
  );

  const getDraft: ProgressApi["getDraft"] = useCallback(
    (key) => {
      try {
        const local = localStorage.getItem(LS_DRAFT + key);
        if (local !== null) return local;
      } catch {}
      return snapshot.drafts[key];
    },
    [snapshot.drafts],
  );

  const setChallenge: ProgressApi["setChallenge"] = useCallback(
    (challengeId, patch) => {
      setSnapshot((s) => {
        const prev = s.challenges[challengeId] ?? {
          status: "not_started" as LessonStatus,
          passedComponents: [],
          hintsUsed: 0,
        };
        return {
          ...s,
          challenges: { ...s.challenges, [challengeId]: { ...prev, ...patch } },
        };
      });
      void post({ action: "challenge", challengeId, ...patch });
    },
    [post],
  );

  const reset: ProgressApi["reset"] = useCallback(() => {
    setSnapshot(EMPTY);
    setMemory([]);
    clearLocalLog();
    try {
      localStorage.removeItem(LS_PROGRESS);
      for (const k of Object.keys(localStorage)) {
        if (k.startsWith(LS_DRAFT)) localStorage.removeItem(k);
      }
    } catch {}
    void post({ action: "reset" });
  }, [post]);

  const resetModule: ProgressApi["resetModule"] = useCallback(
    async (moduleId) => {
      setSnapshot((s) => {
        const lessonIds = Object.values(s.lessons)
          .filter((l) => l.moduleId === moduleId)
          .map((l) => l.lessonId);
        const lessons = { ...s.lessons };
        for (const id of lessonIds) delete lessons[id];
        const drafts = { ...s.drafts };
        for (const key of Object.keys(drafts)) {
          if (lessonIds.some((id) => key.startsWith(id))) delete drafts[key];
        }
        const next = { ...s, lessons, drafts };
        // Written here rather than left to the persist effect: the caller
        // reloads the page right after, and the effect may not have run yet.
        try {
          for (const k of Object.keys(localStorage)) {
            if (k.startsWith(LS_DRAFT) && lessonIds.some((id) => k.slice(LS_DRAFT.length).startsWith(id))) {
              localStorage.removeItem(k);
            }
          }
          localStorage.setItem(LS_PROGRESS, JSON.stringify(next));
        } catch {}
        return next;
      });
      // Its answers go too: question ids start with the module id.
      const keep = (e: MemoryEntry) => !e[0].startsWith(`${moduleId}-`);
      writeLocalLog(readLocalLog().filter(keep));
      setMemory((m) => m.filter(keep));
      await post({ action: "resetModule", moduleId });
    },
    [post],
  );

  const settings = useMemo<Settings>(
    () => ({ lang, setLang, theme, setTheme, palette, setPalette }),
    [lang, setLang, theme, setTheme, palette, setPalette],
  );

  const progress = useMemo<ProgressApi>(
    () => ({
      snapshot,
      ready,
      markTheory,
      markQuiz,
      markExercise,
      saveDraft,
      getDraft,
      setChallenge,
      reset,
      resetModule,
      saving,
      authed,
      isAdmin,
      logout,
      memory,
      memoryReady,
      recordPractice,
    }),
    [snapshot, ready, markTheory, markQuiz, markExercise, saveDraft, getDraft, setChallenge, reset, resetModule, saving, authed, isAdmin, logout, memory, memoryReady, recordPractice],
  );

  return (
    <SettingsCtx.Provider value={settings}>
      <ProgressCtx.Provider value={progress}>{children}</ProgressCtx.Provider>
    </SettingsCtx.Provider>
  );
}
