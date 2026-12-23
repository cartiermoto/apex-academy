"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "@/lib/types";
import { t } from "@/lib/i18n";
import { gamePool, originLabel, questionBank, studiedLessonIds, type BankItem, type GameMode } from "@/content/practice";
import { useProgress, useSettings } from "./providers";
import { QuestionView, displayOrder, isCorrect } from "./quiz";
import { QuizCelebration } from "./quiz-celebration";
import { OtterSays } from "./otter";
import { RichText } from "./term";
import { CodeBlock } from "./code-block";

/** Questions per game. */
const ROUND = 8;
/** Seconds per question: multiple choice needs a little longer. */
const LIMIT = { single: 30, multi: 40 } as const;
const LS_BEST = "apex.game.best.v1";

type Scope = "studied" | "all";

interface Turn {
  qid: string;
  ok: boolean;
  timedOut: boolean;
  points: number;
  /** seconds taken */
  secs: number;
}

const MODES: Array<{ id: GameMode; es: [string, string]; en: [string, string] }> = [
  {
    id: "predict",
    es: ["¿Qué imprime?", "Lee el código y adivina qué sale en el debug log."],
    en: ["What does it print?", "Read the code and guess what reaches the debug log."],
  },
  {
    id: "bug",
    es: ["Caza el bug", "Encuentra lo que rompe: compilación, límites, nulos."],
    en: ["Bug hunt", "Find what breaks: compile errors, limits, nulls."],
  },
  {
    id: "mix",
    es: ["Mezcla", "Un poco de todo, como en el examen."],
    en: ["Mix", "A bit of everything, as in the exam."],
  },
];

function readBest(): Record<GameMode, number> {
  try {
    const v = JSON.parse(localStorage.getItem(LS_BEST) ?? "{}");
    return { predict: Number(v.predict) || 0, bug: Number(v.bug) || 0, mix: Number(v.mix) || 0 };
  } catch {
    return { predict: 0, bug: 0, mix: 0 };
  }
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Points for a right answer: speed bonus, then the combo multiplier. */
function pointsFor(remaining: number, limit: number, combo: number): number {
  const mult = Math.min(1 + 0.25 * (combo - 1), 2);
  return Math.round(((100 + 100 * (remaining / limit)) * mult) / 10) * 10;
}

/** The right option(s), written out, for the "learn from these" list. */
function rightAnswer(it: BankItem, lang: Lang): string | null {
  const q = it.q;
  if (q.kind === "single") return t(q.options[q.answer], lang);
  if (q.kind === "multi") return q.answers.map((i) => t(q.options[i], lang)).join(" · ");
  return null;
}

const fmt = (n: number, lang: Lang) => n.toLocaleString(lang === "es" ? "es-ES" : "en-US");

export function QuickGame() {
  const { lang } = useSettings();
  const es = lang === "es";
  const { snapshot, recordPractice } = useProgress();
  const bank = questionBank();

  const [mounted, setMounted] = useState(false);
  const [best, setBest] = useState<Record<GameMode, number>>({ predict: 0, bug: 0, mix: 0 });
  useEffect(() => {
    setMounted(true);
    setBest(readBest());
  }, []);

  const studied = useMemo(() => studiedLessonIds(snapshot.lessons), [snapshot.lessons]);
  const [mode, setMode] = useState<GameMode>("mix");
  const [scope, setScope] = useState<Scope | null>(null);
  const poolStudied = useMemo(() => gamePool(mode, studied), [mode, studied]);
  const poolAll = useMemo(() => gamePool(mode), [mode]);
  // What you studied, as soon as there is enough of it for a whole game.
  const studiedOk = poolStudied.length >= ROUND;
  const activeScope: Scope = scope ?? (studiedOk ? "studied" : "all");

  /* --- the game ------------------------------------------------------- */
  const [items, setItems] = useState<BankItem[] | null>(null);
  const [pos, setPos] = useState(0);
  const [answer, setAnswer] = useState<unknown>(undefined);
  const [answered, setAnswered] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [combo, setCombo] = useState(0);
  const [over, setOver] = useState(false);
  const [record, setRecord] = useState(false);
  const [deadline, setDeadline] = useState(0);
  const [now, setNow] = useState(0);
  const startedAt = useRef(0);

  const item = items?.[pos];
  const limit = item ? LIMIT[item.q.kind === "multi" ? "multi" : "single"] : 30;
  const remaining = answered ? Math.max(0, limit - (turns.at(-1)?.secs ?? limit)) : Math.max(0, (deadline - now) / 1000);
  const score = turns.reduce((n, x) => n + x.points, 0);

  /** Starts the clock of the question about to be shown. */
  function openTurn(it: BankItem) {
    const t0 = Date.now();
    startedAt.current = t0;
    setNow(t0);
    setDeadline(t0 + LIMIT[it.q.kind === "multi" ? "multi" : "single"] * 1000);
  }

  function play(pool: BankItem[]) {
    const picked = shuffle(pool).slice(0, ROUND);
    setItems(picked);
    openTurn(picked[0]);
    setPos(0);
    setAnswer(undefined);
    setAnswered(false);
    setTurns([]);
    setCombo(0);
    setOver(false);
    setRecord(false);
    window.scrollTo({ top: 0 });
  }

  const settle = useCallback(
    (value: unknown, timedOut: boolean) => {
      if (!item || answered) return;
      const secs = Math.min(limit, (Date.now() - startedAt.current) / 1000);
      const ok = !timedOut && isCorrect(item.q, value);
      const nextCombo = ok ? combo + 1 : 0;
      const points = ok ? pointsFor(Math.max(0, limit - secs), limit, nextCombo) : 0;
      setAnswered(true);
      setCombo(nextCombo);
      setTurns((ts) => [...ts, { qid: item.q.id, ok, timedOut, points, secs }]);
      recordPractice([{ questionId: item.q.id, lessonId: item.lesson.id, moduleId: item.module.id, correct: ok, answer: value ?? null }]);
    },
    [item, answered, limit, combo, recordPractice],
  );

  // The clock ticks while the question is open; at zero, the turn is lost.
  useEffect(() => {
    if (!item || answered || over || !deadline) return;
    const id = setInterval(() => {
      const n = Date.now();
      setNow(n);
      if (n >= deadline) settle(undefined, true);
    }, 100);
    return () => clearInterval(id);
  }, [item, answered, over, deadline, settle]);

  function next() {
    if (!items) return;
    if (pos < items.length - 1) {
      openTurn(items[pos + 1]);
      setPos(pos + 1);
      setAnswer(undefined);
      setAnswered(false);
      return;
    }
    const total = turns.reduce((n, x) => n + x.points, 0);
    const isRecord = total > 0 && total > best[mode];
    if (isRecord) {
      const nb = { ...best, [mode]: total };
      setBest(nb);
      try {
        localStorage.setItem(LS_BEST, JSON.stringify(nb));
      } catch {}
    }
    setRecord(isRecord);
    setOver(true);
    recordPractice([], true);
    window.scrollTo({ top: 0 });
  }

  // Keys: A–D answer a single-choice question; Enter goes on.
  useEffect(() => {
    if (!item || over) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      if (answered && e.key === "Enter") {
        e.preventDefault();
        next();
        return;
      }
      if (answered || item.q.kind !== "single") return;
      const at = "abcd".indexOf(e.key.toLowerCase());
      const order = displayOrder(item.q.id, item.q.options.length);
      if (at >= 0 && at < order.length) {
        setAnswer(order[at]);
        settle(order[at], false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const shell = "mx-auto w-full max-w-[880px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12";

  /* ----------------------------------------------------------- game over -- */
  if (items && over) {
    const right = turns.filter((x) => x.ok).length;
    const bestCombo = turns.reduce(
      (acc, x) => {
        const run = x.ok ? acc.run + 1 : 0;
        return { run, max: Math.max(acc.max, run) };
      },
      { run: 0, max: 0 },
    ).max;
    const avg = turns.length ? turns.reduce((n, x) => n + x.secs, 0) / turns.length : 0;
    const missed = turns.filter((x) => !x.ok);
    return (
      <main className={shell}>
        <Header lang={lang} compact />
        <div
          className={`fade-in relative mt-8 rounded-[4px] border p-6 sm:p-8${record ? " pt-[4.5rem]" : ""}`}
          style={{
            borderColor: record ? "var(--c-brand)" : "var(--c-border-strong)",
            background: record ? "var(--c-brand-soft)" : "var(--c-surface)",
          }}
        >
          {record && <QuizCelebration lang={lang} label={es ? "¡Récord!" : "Record!"} />}
          <p className="t-eyebrow">{es ? "Puntuación" : "Score"}</p>
          <p className="t-display mt-3 tabular-nums">
            {fmt(score, lang)}
            <span className="text-faint"> pts</span>
          </p>
          <div className="mt-5 grid grid-cols-3 gap-3">
            <Stat label={es ? "Aciertos" : "Right"} value={`${right}/${turns.length}`} />
            <Stat label={es ? "Mejor combo" : "Best combo"} value={`×${bestCombo}`} />
            <Stat label={es ? "Tiempo medio" : "Average time"} value={`${avg.toFixed(1)} s`} />
          </div>
          <p className="t-small mt-5 text-muted">
            {record
              ? es
                ? "¡Nuevo récord en este modo!"
                : "New record in this mode!"
              : best[mode] > 0
                ? es
                  ? `Tu récord en este modo: ${fmt(best[mode], lang)} pts.`
                  : `Your record in this mode: ${fmt(best[mode], lang)} pts.`
                : ""}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button className="btn btn-primary" onClick={() => play(activeScope === "studied" ? poolStudied : poolAll)} autoFocus>
              {es ? "Otra partida" : "Play again"}
            </button>
            <button className="btn btn-ghost" onClick={() => setItems(null)}>
              {es ? "Cambiar modo" : "Change mode"}
            </button>
            <Link href="/repaso" className="btn btn-ghost">
              {es ? "Repaso del día" : "Daily review"} →
            </Link>
          </div>
        </div>

        {missed.length > 0 && (
          <section className="mt-10">
            <h2 className="t-h3">{es ? "Para aprender de ellas" : "Learn from these"}</h2>
            <ol className="mt-4 space-y-3">
              {missed.map((x) => {
                const it = bank.get(x.qid)!;
                return (
                  <li key={x.qid} className="card p-4" style={{ borderColor: "var(--c-danger)" }}>
                    <p className="t-small text-ink">{t(it.q.prompt, lang)}</p>
                    {it.q.code && <CodeBlock code={t(it.q.code, lang)} />}
                    {rightAnswer(it, lang) && (
                      <p className="t-small mt-2 text-ink">
                        <span className="font-semibold" style={{ color: "var(--c-brand)" }}>
                          {es ? "Respuesta: " : "Answer: "}
                        </span>
                        {rightAnswer(it, lang)}
                      </p>
                    )}
                    <p className="t-small mt-1.5 text-muted">
                      <RichText text={t(it.q.explain, lang)} lang={lang} />
                    </p>
                    <Link href={`/m/${it.module.id}/${it.lesson.slug}`} className="t-micro mt-2 inline-block text-faint underline hover:text-ink">
                      {originLabel(it)} · {t(it.lesson.title, lang)}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        )}
      </main>
    );
  }

  /* ------------------------------------------------------------- playing -- */
  if (items && item) {
    const last = answered ? turns.at(-1) : undefined;
    const frac = Math.max(0, Math.min(1, remaining / limit));
    const hurry = !answered && remaining <= 5;
    const blocked = answer === undefined || (item.q.kind === "multi" && ((answer as number[]) ?? []).length === 0);
    return (
      <main className={shell}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="t-eyebrow text-accent">{es ? "Retos rápidos" : "Quick challenges"}</p>
            <p className="t-small mt-1 tabular-nums text-faint">
              {pos + 1} {es ? "de" : "of"} {items.length}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {combo >= 2 && (
              <span
                key={combo}
                className="game-bump t-micro rounded-full px-2.5 py-1 font-semibold tabular-nums"
                style={{ background: "var(--c-accent-soft)", color: "var(--c-accent)" }}
              >
                Combo ×{combo}
              </span>
            )}
            <span className="relative text-[1.6rem] font-bold tabular-nums leading-none">
              {fmt(score, lang)}
              {last && last.points > 0 && (
                <span key={turns.length} className="game-pop absolute -top-5 right-0 text-[0.95rem]" style={{ color: "var(--c-brand)" }}>
                  +{last.points}
                </span>
              )}
            </span>
          </div>
        </div>

        {/* the clock */}
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-surface-2"
          role="timer"
          aria-label={es ? `Quedan ${Math.ceil(remaining)} segundos` : `${Math.ceil(remaining)} seconds left`}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${frac * 100}%`,
              background: hurry ? "var(--c-danger)" : "var(--c-brand)",
              transition: "width 100ms linear, background-color 300ms",
            }}
          />
        </div>
        <p className="t-micro mt-1.5 text-right tabular-nums" style={{ color: hurry ? "var(--c-danger)" : "var(--c-text-faint)" }}>
          {answered ? "" : `${Math.ceil(remaining)} s`}
        </p>

        <div className={`mt-4 max-w-[68ch] ${last && !last.ok ? "game-shake" : ""}`} key={`${pos}-${item.q.id}`}>
          <QuestionView
            q={item.q}
            lang={lang}
            answer={answer}
            answered={answered}
            onAnswer={(v) => {
              setAnswer(v);
              // Single choice: the click is the answer, no extra button against the clock.
              if (item.q.kind === "single") settle(v, false);
            }}
            onSubmitText={() => settle(answer, false)}
            showTags={false}
            chips={
              <span className="t-micro rounded-full bg-surface-2 px-2 py-0.5 text-faint">
                {originLabel(item)} · {t(item.lesson.title, lang)}
              </span>
            }
            verdictTitle={
              last
                ? last.timedOut
                  ? es
                    ? "¡Se acabó el tiempo!"
                    : "Time's up!"
                  : last.ok
                    ? `${es ? "¡Correcto!" : "Right!"} +${last.points}`
                    : undefined
                : undefined
            }
          />

          <div className="mt-6 flex items-center justify-between gap-3">
            <span className="t-micro hidden text-faint sm:inline">
              {item.q.kind === "single" && !answered ? (es ? "Atajo: teclas A, B, C, D" : "Shortcut: keys A, B, C, D") : answered ? (es ? "Intro para seguir" : "Enter to go on") : ""}
            </span>
            {!answered ? (
              item.q.kind === "multi" && (
                <button className="btn btn-primary" disabled={blocked} onClick={() => settle(answer, false)}>
                  {es ? "Comprobar" : "Check"}
                </button>
              )
            ) : (
              <button className="btn btn-primary" onClick={next}>
                {pos < items.length - 1 ? (es ? "Siguiente" : "Next") : es ? "Ver puntuación" : "See score"}
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  /* --------------------------------------------------------------- setup -- */
  const pool = activeScope === "studied" ? poolStudied : poolAll;
  return (
    <main className={shell}>
      <Header lang={lang} />

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {MODES.map((m) => {
          const [name, desc] = m[lang];
          const on = m.id === mode;
          return (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              aria-pressed={on}
              className="rounded-[4px] border p-4 text-left transition"
              style={{
                borderColor: on ? "var(--c-brand)" : "var(--c-border)",
                background: on ? "var(--c-brand-soft)" : "var(--c-surface)",
              }}
            >
              <p className="t-small font-semibold text-ink">{name}</p>
              <p className="t-micro mt-1 text-muted">{desc}</p>
              <p className="t-micro mt-3 tabular-nums text-faint">
                {es ? "Récord" : "Record"}: {mounted && best[m.id] > 0 ? `${fmt(best[m.id], lang)} pts` : "–"}
              </p>
            </button>
          );
        })}
      </div>

      <fieldset className="mt-6">
        <legend className="t-micro text-faint">{es ? "Preguntas de" : "Questions from"}</legend>
        <div className="mt-2 inline-flex rounded-[4px] border border-line p-1">
          {(["studied", "all"] as const).map((s) => {
            const on = activeScope === s;
            const disabled = s === "studied" && !studiedOk;
            const n = s === "studied" ? poolStudied.length : poolAll.length;
            return (
              <button
                key={s}
                disabled={disabled}
                onClick={() => setScope(s)}
                aria-pressed={on}
                className="t-small rounded-[3px] px-3 py-1.5 transition disabled:cursor-not-allowed disabled:opacity-50"
                style={on ? { background: "var(--c-brand)", color: "var(--c-on-brand)" } : undefined}
              >
                {s === "studied" ? (es ? "Lo que ya estudiaste" : "What you studied") : es ? "Todo el curso" : "The whole course"}{" "}
                <span className="tabular-nums opacity-75">({n})</span>
              </button>
            );
          })}
        </div>
        {!studiedOk && (
          <p className="t-micro mt-2 text-faint">
            {es
              ? `Cuando hayas estudiado lecciones con al menos ${ROUND} preguntas de este tipo, podrás jugar solo con lo tuyo.`
              : `Once your studied lessons hold at least ${ROUND} questions of this kind, you can play with just those.`}
          </p>
        )}
      </fieldset>

      <OtterSays tone="admin" lang={lang} className="mt-8 max-w-[68ch]" eyebrow={es ? "Cómo se juega" : "How to play"}>
        {es
          ? `${ROUND} fragmentos de Apex, ${LIMIT.single} segundos cada uno. Cuanto antes aciertes, más puntos; y si encadenas aciertos, el combo los multiplica hasta ×2. Con teclado, responde con A, B, C o D.`
          : `${ROUND} Apex snippets, ${LIMIT.single} seconds each. The faster you answer right, the more points; chain right answers and the combo multiplies them up to ×2. On a keyboard, answer with A, B, C or D.`}
      </OtterSays>

      <div className="mt-6">
        <button className="btn btn-primary" disabled={pool.length < ROUND} onClick={() => play(pool)}>
          {es ? "¡A jugar!" : "Let's play!"} →
        </button>
      </div>
    </main>
  );
}

function Header({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const es = lang === "es";
  return (
    <header>
      <p className="t-eyebrow text-accent">{es ? "Práctica" : "Practice"}</p>
      <h1 className={compact ? "t-h2 mt-2" : "t-h1 mt-3"}>{es ? "Retos rápidos" : "Quick challenges"}</h1>
      {!compact && (
        <p className="lead mt-3 max-w-[62ch]">
          {es
            ? "¿Qué imprime este código? ¿Dónde está el fallo? Contra el reloj, como en el examen, pero con combos."
            : "What does this code print? Where is the bug? Against the clock, as in the exam, but with combos."}
        </p>
      )}
    </header>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[4px] border border-line bg-surface px-3 py-2.5">
      <p className="t-micro text-faint">{label}</p>
      <p className="mt-1 text-[1.25rem] font-bold tabular-nums leading-none">{value}</p>
    </div>
  );
}
