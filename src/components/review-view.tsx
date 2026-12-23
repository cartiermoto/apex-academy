"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/lib/types";
import { t } from "@/lib/i18n";
import { dayKey } from "@/lib/streak";
import { INTERVALS, MAX_BOX, buildCards, daysBetween, extraPractice, nextBox, planReview, type Card } from "@/lib/memory";
import { originLabel, questionBank, reviewCandidates } from "@/content/practice";
import { useProgress, useSettings } from "./providers";
import { QuestionView, isCorrect } from "./quiz";
import { QuizCelebration } from "./quiz-celebration";
import { OtterSays } from "./otter";

/** Questions per round: short enough for a coffee, long enough to count. */
const ROUND = 5;

/** "mañana", "en 3 días", "en 2 semanas"… */
export function whenLabel(days: number, lang: Lang): string {
  const es = lang === "es";
  if (days <= 0) return es ? "hoy" : "today";
  if (days === 1) return es ? "mañana" : "tomorrow";
  if (days < 14) return es ? `en ${days} días` : `in ${days} days`;
  const weeks = Math.round(days / 7);
  return es ? `en ${weeks} semanas` : `in ${weeks} weeks`;
}

/** Five dots: how firmly a question is held (box 1..5). */
export function MemoryDots({ box, lang }: { box: number; lang: Lang }) {
  return (
    <span
      role="img"
      aria-label={lang === "es" ? `Memoria: ${box} de ${MAX_BOX}` : `Memory: ${box} of ${MAX_BOX}`}
      className="inline-flex items-center gap-[3px] rounded-full bg-surface-2 px-2 py-[5px]"
    >
      {Array.from({ length: MAX_BOX }, (_, i) => (
        <span
          key={i}
          className="h-[7px] w-[7px] rounded-full"
          style={{ background: i < box ? "var(--c-brand)" : "var(--c-border-strong)" }}
        />
      ))}
    </span>
  );
}

interface Step {
  qid: string;
  /** a second try at a question failed earlier in this round: not recorded */
  retry: boolean;
}

interface Outcome {
  qid: string;
  ok: boolean;
  /** box after this answer, for "comes back in…" */
  box: number;
}

export function ReviewView() {
  const { lang } = useSettings();
  const es = lang === "es";
  const { snapshot, memory, memoryReady, authed, recordPractice } = useProgress();

  // Today is the browser's: nothing is decided before it is known.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const today = mounted ? dayKey() : "";

  const bank = questionBank();
  const candidates = useMemo(() => reviewCandidates(snapshot.lessons), [snapshot.lessons]);
  const cards = useMemo(() => buildCards(memory), [memory]);
  const plan = useMemo(() => (today ? planReview(candidates, cards, today) : null), [candidates, cards, today]);

  // The round is frozen when it starts: answering changes the cards, not the round.
  const [steps, setSteps] = useState<Step[] | null>(null);
  const [startCards, setStartCards] = useState<Map<string, Card>>(new Map());
  const [pos, setPos] = useState(0);
  const [answer, setAnswer] = useState<unknown>(undefined);
  const [answered, setAnswered] = useState(false);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [finished, setFinished] = useState(false);

  function start(ids: string[]) {
    setStartCards(new Map(cards));
    setSteps(ids.map((qid) => ({ qid, retry: false })));
    setPos(0);
    setAnswer(undefined);
    setAnswered(false);
    setOutcomes([]);
    setFinished(false);
    window.scrollTo({ top: 0 });
  }

  const step = steps?.[pos];
  const item = step ? bank.get(step.qid) : undefined;

  function check() {
    if (!step || !item || answered) return;
    const ok = isCorrect(item.q, answer);
    setAnswered(true);
    if (step.retry) return;
    const box = nextBox(startCards.get(step.qid)?.box ?? 0, ok);
    setOutcomes((o) => [...o, { qid: step.qid, ok, box }]);
    recordPractice([{ questionId: step.qid, lessonId: item.lesson.id, moduleId: item.module.id, correct: ok, answer }]);
    // A miss comes back once at the end of the round, while it is fresh.
    if (!ok) setSteps((s) => (s ? [...s, { qid: step.qid, retry: true }] : s));
  }

  function next() {
    if (!steps) return;
    if (pos < steps.length - 1) {
      setPos(pos + 1);
      setAnswer(undefined);
      setAnswered(false);
      return;
    }
    setFinished(true);
    recordPractice([], true);
    window.scrollTo({ top: 0 });
  }

  const shell = "mx-auto w-full max-w-[880px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12";

  /* ------------------------------------------------------------ waiting -- */
  if (!mounted || !plan || (authed === null) || (authed && !memoryReady)) {
    return (
      <main className={shell}>
        <Header lang={lang} />
        <p className="t-small mt-8 text-faint">{es ? "Cargando tu memoria…" : "Loading your memory…"}</p>
      </main>
    );
  }

  /* ------------------------------------------------------------ results -- */
  if (steps && finished) {
    const firstTry = outcomes.filter((o) => o.ok).length;
    const perfect = outcomes.length > 0 && firstTry === outcomes.length;
    const left = plan.due.length;
    return (
      <main className={shell}>
        <Header lang={lang} />
        <div
          className={`fade-in relative mt-8 rounded-[4px] border p-6 sm:p-8${perfect ? " pt-[4.5rem]" : ""}`}
          style={{
            borderColor: perfect ? "var(--c-brand)" : "var(--c-border-strong)",
            background: perfect ? "var(--c-brand-soft)" : "var(--c-surface)",
          }}
        >
          {perfect && <QuizCelebration lang={lang} label={es ? "¡Pleno!" : "Perfect!"} />}
          <p className="t-eyebrow">{es ? "Repaso terminado" : "Review done"}</p>
          <p className="t-display mt-3 tabular-nums">
            {firstTry}
            <span className="text-faint">
              /{outcomes.length} {es ? "a la primera" : "first time"}
            </span>
          </p>
          <OtterSays tone="cheer" lang={lang} className="mt-5" eyebrow={es ? "Hoy sumas" : "Today counts"}>
            {perfect
              ? es
                ? "Todo a la primera. Esas preguntas tardarán más en volver: tu memoria ya las sujeta."
                : "All first time. Those questions will take longer to come back: your memory holds them now."
              : es
                ? "Las que fallaste vuelven mañana. No es un castigo: es justo el momento en que más se fijan."
                : "The ones you missed come back tomorrow. Not a punishment: it is exactly when they stick best."}
          </OtterSays>
          <div className="mt-6 flex flex-wrap gap-2">
            {left > 0 && (
              <button className="btn btn-primary" onClick={() => start(plan.due.slice(0, ROUND))}>
                {es ? `Otra ronda (${left} pendientes)` : `Another round (${left} due)`}
              </button>
            )}
            <Link href="/retos" className={`btn ${left > 0 ? "btn-ghost" : "btn-primary"}`}>
              {es ? "Retos rápidos" : "Quick challenges"} →
            </Link>
            <Link href="/" className="btn btn-ghost">
              {es ? "Volver al inicio" : "Back home"}
            </Link>
          </div>
        </div>

        <ol className="mt-8 space-y-3">
          {outcomes.map((o) => {
            const it = bank.get(o.qid)!;
            return (
              <li key={o.qid} className="card flex items-start gap-3 p-4" style={{ borderColor: o.ok ? "var(--c-border)" : "var(--c-danger)" }}>
                <span
                  className="t-micro mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                  style={{ background: o.ok ? "var(--c-brand)" : "var(--c-danger)", color: "var(--c-bg)" }}
                >
                  {o.ok ? "✓" : "✕"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="t-small text-ink">{t(it.q.prompt, lang)}</p>
                  <p className="t-micro mt-1.5 flex flex-wrap items-center gap-2 text-faint">
                    <span>{originLabel(it)}</span>
                    <MemoryDots box={o.box} lang={lang} />
                    <span>
                      {es ? "Vuelve " : "Back "}
                      {whenLabel(INTERVALS[o.box], lang)}
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </main>
    );
  }

  /* ------------------------------------------------------------ playing -- */
  if (steps && step && item) {
    const card = startCards.get(step.qid);
    const ok = answered && isCorrect(item.q, answer);
    const firsts = steps.filter((s) => !s.retry).length;
    const blocked =
      answer === undefined ||
      (item.q.kind === "multi" && ((answer as number[]) ?? []).length === 0) ||
      (item.q.kind === "text" && !String(answer ?? "").trim());
    return (
      <main className={shell}>
        <Header lang={lang} compact />
        <div className="mt-6 flex items-center gap-3">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-brand transition-[width] duration-300"
              style={{ width: `${((pos + (answered ? 1 : 0)) / steps.length) * 100}%` }}
            />
          </div>
          <span className="t-micro shrink-0 tabular-nums text-faint">
            {Math.min(pos + 1, firsts)} {es ? "de" : "of"} {firsts}
            {step.retry ? (es ? " · repetición" : " · retry") : ""}
          </span>
        </div>

        <div className="fade-in mt-7 max-w-[68ch]" key={`${pos}-${step.qid}`}>
          <QuestionView
            q={item.q}
            lang={lang}
            answer={answer}
            answered={answered}
            onAnswer={setAnswer}
            onSubmitText={check}
            showTags={false}
            chips={
              <>
                <Link
                  href={`/m/${item.module.id}/${item.lesson.slug}`}
                  className="t-micro rounded-full bg-surface-2 px-2 py-0.5 text-muted hover:text-ink"
                  title={t(item.lesson.title, lang)}
                >
                  {originLabel(item)} · {t(item.lesson.title, lang)}
                </Link>
                {step.retry ? (
                  <span className="t-micro rounded-full px-2 py-0.5" style={{ background: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                    {es ? "Segunda oportunidad" : "Second chance"}
                  </span>
                ) : card ? (
                  <MemoryDots box={card.box} lang={lang} />
                ) : (
                  <span className="t-micro rounded-full px-2 py-0.5" style={{ background: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                    {es ? "Primera vez en el repaso" : "First time in review"}
                  </span>
                )}
              </>
            }
          />

          {answered && !step.retry && (
            <p className="t-micro fade-in mt-3 text-faint">
              {ok
                ? es
                  ? `Bien: esta vuelve ${whenLabel(INTERVALS[nextBox(card?.box ?? 0, true)], lang)}.`
                  : `Good: this one comes back ${whenLabel(INTERVALS[nextBox(card?.box ?? 0, true)], lang)}.`
                : es
                  ? "La verás otra vez al final de esta ronda, y mañana."
                  : "You will see it again at the end of this round, and tomorrow."}
            </p>
          )}

          <div className="mt-6 flex justify-end">
            {!answered ? (
              <button className="btn btn-primary" disabled={blocked} onClick={check}>
                {es ? "Comprobar" : "Check"}
              </button>
            ) : (
              <button className="btn btn-primary" onClick={next} autoFocus>
                {pos < steps.length - 1 ? (es ? "Siguiente" : "Next") : es ? "Ver resultado" : "See result"}
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  /* -------------------------------------------------------------- intro -- */
  const held = candidates.filter((q) => (cards.get(q)?.box ?? 0) >= 4).length;
  const due = plan.due.length;
  return (
    <main className={shell}>
      <Header lang={lang} />

      <div className="mt-8 grid grid-cols-3 gap-3">
        <Stat label={es ? "Para hoy" : "Due today"} value={due} strong={due > 0} />
        <Stat label={es ? "En tu memoria" : "In your memory"} value={candidates.length} />
        <Stat label={es ? "Bien sujetas" : "Held firmly"} value={held} />
      </div>

      <div className="mt-8 max-w-[68ch]">
        {candidates.length === 0 ? (
          <OtterSays tone="hint" lang={lang} eyebrow={es ? "Todavía no hay nada que repasar" : "Nothing to review yet"}>
            {es
              ? "Aquí vuelven las preguntas de los quiz que ya superaste, justo cuando empiezas a olvidarlas. Supera el quiz de tu primera lección y mañana te espero con ellas."
              : "The questions of the quizzes you passed come back here, right when you start to forget them. Pass your first lesson's quiz and I will be here with them tomorrow."}
          </OtterSays>
        ) : due > 0 ? (
          <OtterSays tone="admin" lang={lang} eyebrow={due > ROUND ? (es ? `Ronda lista · ${due} en cola` : `Round ready · ${due} queued`) : es ? `Hoy te tocan ${due}` : `${due} due today`}>
            {es
              ? `Rondas de ${ROUND} preguntas de lo que ya estudiaste. Las que aciertas tardan cada vez más en volver; las que fallas vuelven mañana. Como un Scheduled Flow que solo te recuerda lo que se te está olvidando. No hace falta vaciar la cola de golpe: una ronda al día ya suma a tu racha.`
              : `Rounds of ${ROUND} questions from what you studied. The ones you get right take longer and longer to come back; the ones you miss return tomorrow. Like a Scheduled Flow that only reminds you of what you are forgetting. No need to empty the queue at once: one round a day already counts for your streak.`}
          </OtterSays>
        ) : (
          <OtterSays tone="cheer" lang={lang} eyebrow={es ? "¡Estás al día!" : "You are up to date!"}>
            {plan.nextDay
              ? es
                ? `Tu próximo repaso es ${whenLabel(daysBetween(today, plan.nextDay), lang)}: ${plan.nextCount} ${plan.nextCount === 1 ? "pregunta" : "preguntas"}. Si te quedas con ganas, repasa igualmente o prueba los retos rápidos.`
                : `Your next review is ${whenLabel(daysBetween(today, plan.nextDay), lang)}: ${plan.nextCount} ${plan.nextCount === 1 ? "question" : "questions"}. If you want more, review anyway or try the quick challenges.`
              : es
                ? "Nada pendiente. Si te quedas con ganas, repasa igualmente o prueba los retos rápidos."
                : "Nothing due. If you want more, review anyway or try the quick challenges."}
          </OtterSays>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {candidates.length === 0 ? (
            <Link href="/" className="btn btn-primary">
              {es ? "Ir al curso" : "Go to the course"}
            </Link>
          ) : due > 0 ? (
            <button className="btn btn-primary" onClick={() => start(plan.due.slice(0, ROUND))}>
              {es ? `Empezar repaso (${Math.min(ROUND, due)} preguntas)` : `Start review (${Math.min(ROUND, due)} questions)`}
            </button>
          ) : (
            <button className="btn btn-primary" onClick={() => start(extraPractice(candidates, cards, ROUND))}>
              {es ? "Repasar igualmente" : "Review anyway"}
            </button>
          )}
          <Link href="/retos" className="btn btn-ghost">
            {es ? "Retos rápidos" : "Quick challenges"} →
          </Link>
        </div>
      </div>
    </main>
  );
}

function Header({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const es = lang === "es";
  return (
    <header>
      <p className="t-eyebrow text-accent">{es ? "Práctica" : "Practice"}</p>
      <h1 className={compact ? "t-h2 mt-2" : "t-h1 mt-3"}>{es ? "Repaso del día" : "Daily review"}</h1>
      {!compact && (
        <p className="lead mt-3 max-w-[62ch]">
          {es
            ? "Cinco minutos al día con preguntas de lo que ya estudiaste, elegidas justo cuando empiezas a olvidarlas."
            : "Five minutes a day with questions from what you already studied, picked right when you start to forget them."}
        </p>
      )}
    </header>
  );
}

function Stat({ label, value, strong = false }: { label: string; value: number; strong?: boolean }) {
  return (
    <div
      className="rounded-[4px] border px-4 py-3"
      style={{
        borderColor: strong ? "var(--c-brand)" : "var(--c-border)",
        background: strong ? "var(--c-brand-soft)" : "var(--c-surface)",
      }}
    >
      <p className="t-micro text-faint">{label}</p>
      <p className="mt-1 text-[1.6rem] font-bold tabular-nums leading-none" style={strong ? { color: "var(--c-brand)" } : undefined}>
        {value}
      </p>
    </div>
  );
}
