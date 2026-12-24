"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { AREAS, DRILLS, conceptOrigin, getDrill } from "@/content/concepts";
import { t } from "@/lib/i18n";
import { INTERVALS, boxAfter } from "@/lib/memory";
import { blankIsRight, fullCode, partsAt } from "@/lib/recall";
import { dayKey } from "@/lib/streak";
import type { Lang } from "@/lib/types";
import { validate, type ValidationResult } from "@/lib/validate";
import { CodeBlock, HighlightedCode } from "./code-block";
import { CodeEditor } from "./code-editor";
import { OtterSays } from "./otter";
import { useProgress, useSettings } from "./providers";
import { whenLabel } from "./review-view";

type Stage = 0 | 1 | 2 | 3;

const STAGES: Array<{ es: string; en: string }> = [
  { es: "Léelo", en: "Read it" },
  { es: "Primeros huecos", en: "First blanks" },
  { es: "Más huecos", en: "More blanks" },
  { es: "En blanco", en: "From scratch" },
];

/**
 * "Write it from memory": the same few lines, read first, then with more and
 * more blanks, and finally from an empty editor. Only the last step is recorded
 * in the student's memory, and only as a success if the code stayed hidden.
 */
export function RecallDrillView({ id }: { id: string }) {
  const { lang } = useSettings();
  const es = lang === "es";
  const { memory, recordPractice } = useProgress();
  const drill = getDrill(id)!;
  const { module, lesson } = conceptOrigin(drill);
  const area = AREAS.find((a) => a.id === drill.area)!;
  const model = useMemo(() => fullCode(drill.code), [drill]);

  const [stage, setStage] = useState<Stage>(0);
  const [code, setCode] = useState("");
  const [report, setReport] = useState<ValidationResult | null>(null);
  const [peeking, setPeeking] = useState(false);
  const [peeked, setPeeked] = useState(false);
  const [done, setDone] = useState<{ clean: boolean; box: number } | null>(null);

  function go(next: Stage) {
    setStage(next);
    setPeeking(false);
    setReport(null);
    setCode("");
    setPeeked(false);
    setDone(null);
    window.scrollTo({ top: 0 });
  }

  function togglePeek() {
    if (!peeking && stage === 3) setPeeked(true);
    setPeeking((p) => !p);
  }

  function checkAll() {
    const r = validate(code, drill.checks);
    setReport(r);
    if (!r.passed) return;
    const clean = !peeked;
    setPeeking(false);
    setDone({ clean, box: boxAfter(memory, drill.id, dayKey(), clean) });
    recordPractice([{ questionId: drill.id, lessonId: lesson.id, moduleId: module.id, correct: clean, answer: null }], true);
  }

  const nextDrill = DRILLS[(DRILLS.indexOf(drill) + 1) % DRILLS.length];

  return (
    <main className="mx-auto w-full max-w-[880px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
      <p className="t-eyebrow text-accent">
        <Link href="/poo" className="hover:underline">
          {es ? "Mapa de la POO" : "OOP map"}
        </Link>{" "}
        · {t(area.question, lang)}
      </p>
      <h1 className="t-h1 mt-3">{t(drill.title, lang)}</h1>
      <p className="lead mt-3 max-w-[62ch]">
        {es
          ? "El mismo código, cada vez con más huecos, hasta que lo escribes tú desde cero."
          : "The same code with more blanks each time, until you write it from scratch."}
      </p>

      <ol className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STAGES.map((s, i) => (
          <li key={i}>
            <button
              onClick={() => go(i as Stage)}
              aria-current={stage === i ? "step" : undefined}
              className="t-small min-h-11 w-full rounded-[4px] border px-3 text-left transition-colors"
              style={{
                borderColor: stage === i ? "var(--c-brand)" : "var(--c-border)",
                background: stage === i ? "var(--c-brand-soft)" : "var(--c-surface)",
                color: stage === i ? "var(--c-brand)" : "var(--c-text-muted)",
                fontWeight: stage === i ? 600 : 400,
              }}
            >
              {i + 1}. {s[lang]}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-7">
        {stage === 0 && (
          <>
            <p className="t-body max-w-[62ch] text-muted">
              {es
                ? "Léelo despacio y fíjate en para qué está cada palabra. No intentes aprendértelo todavía."
                : "Read it slowly and notice what each word is for. Do not try to memorise it yet."}
            </p>
            <CodeBlock code={model} />
            <button className="btn btn-primary" onClick={() => go(1)}>
              {es ? "Taparlo y empezar" : "Cover it and start"}
            </button>
          </>
        )}

        {(stage === 1 || stage === 2) && (
          <Blanks key={stage} source={drill.code} level={stage} lang={lang} onNext={() => go((stage + 1) as Stage)}>
            <button className="btn btn-ghost" onClick={togglePeek} aria-expanded={peeking}>
              {peeking ? (es ? "Taparlo otra vez" : "Cover it again") : es ? "Mirar el código" : "Look at the code"}
            </button>
          </Blanks>
        )}

        {stage === 3 && !done && (
          <>
            <p className="t-small font-semibold text-ink">{es ? "Escribe:" : "Write:"}</p>
            <ul className="t-small mt-2 max-w-[68ch] list-disc space-y-1.5 pl-5 text-ink">
              {drill.brief.map((b, i) => (
                <li key={i}>{t(b, lang)}</li>
              ))}
            </ul>
            <div className="mt-5">
              <CodeEditor value={code} onChange={setCode} filename={es ? "De memoria" : "From memory"} minLines={12} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="btn btn-primary" disabled={!code.trim()} onClick={checkAll}>
                {es ? "Comprobar" : "Check"}
              </button>
              <button className="btn btn-ghost" onClick={togglePeek} aria-expanded={peeking}>
                {peeking ? (es ? "Taparlo otra vez" : "Cover it again") : es ? "Mirar el código" : "Look at the code"}
              </button>
              <button className="btn btn-quiet" onClick={() => go(2)}>
                {es ? "Volver a los huecos" : "Back to the blanks"}
              </button>
            </div>
            <p className="t-micro mt-3 text-faint">
              {peeked
                ? es
                  ? "Has mirado, y no pasa nada: termínalo igualmente. Volverá mañana para intentarlo sin ayuda."
                  : "You looked, and that is fine: finish it anyway. It will come back tomorrow for a try without help."
                : es
                  ? "Puedes mirar si te atascas, pero solo cuenta como «lo sé» si lo escribes sin mirar."
                  : "You can look if you get stuck, but it only counts as known if you write it without looking."}
            </p>
            {report && (
              <div className="card fade-in mt-5 p-5" role="status">
                <p className="t-small font-semibold text-ink">
                  {es
                    ? `${report.requiredPassed} de ${report.required} partes están bien`
                    : `${report.requiredPassed} of ${report.required} parts are right`}
                </p>
                <ul className="mt-3 space-y-2">
                  {drill.checks.map((c, i) => {
                    const ok = report.results[i].passed;
                    return (
                      <li key={c.id} className="t-small flex gap-2.5 text-ink">
                        <span className="font-bold" style={{ color: ok ? "var(--c-brand)" : "var(--c-danger)" }}>
                          {ok ? "✓" : "✕"}
                          <span className="sr-only">{ok ? (es ? " bien" : " right") : es ? " falta" : " missing"}</span>
                        </span>
                        <span>{t(c.label, lang)}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </>
        )}

        {peeking && (
          <div className="fade-in">
            <CodeBlock code={model} />
          </div>
        )}

        {done && (
          <div className="fade-in">
            <OtterSays
              tone="cheer"
              lang={lang}
              eyebrow={done.clean ? (es ? "¡Lo has escrito de memoria!" : "You wrote it from memory!") : es ? "¡Terminado!" : "Finished!"}
            >
              {done.clean
                ? es
                  ? `Entero y sin mirar. Vuelve ${whenLabel(INTERVALS[done.box], lang)}, justo cuando empieces a olvidarlo.`
                  : `All of it, without looking. It comes back ${whenLabel(INTERVALS[done.box], lang)}, right when you start to forget it.`
                : es
                  ? "Esta vez con ayuda. Vuelve mañana: el segundo intento suele salir solo."
                  : "With some help this time. It comes back tomorrow: the second try usually flows."}
            </OtterSays>
            <CodeBlock code={code} tone="good" filename={es ? "Tu código" : "Your code"} />
            <div className="flex flex-wrap gap-2">
              <Link href="/poo" className="btn btn-primary">
                {es ? "Ver el mapa" : "See the map"}
              </Link>
              <Link href={`/poo/escribir/${nextDrill.id}`} className="btn btn-ghost">
                {es ? "Siguiente" : "Next"}: {t(nextDrill.title, lang)}
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function Blanks({
  source,
  level,
  lang,
  onNext,
  children,
}: {
  source: string;
  level: 1 | 2;
  lang: Lang;
  onNext: () => void;
  children: React.ReactNode;
}) {
  const es = lang === "es";
  const parts = useMemo(() => partsAt(source, level), [source, level]);
  const blanks = parts.filter((p) => p.kind === "blank");
  const [typed, setTyped] = useState<string[]>(() => blanks.map(() => ""));
  /** null = not checked since it was last edited */
  const [marks, setMarks] = useState<Array<boolean | null>>(() => blanks.map(() => null));
  const [checked, setChecked] = useState(false);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  const right = marks.filter(Boolean).length;
  const solved = right === blanks.length;

  function check() {
    const m = blanks.map((b, i) => blankIsRight(typed[i], b.answers));
    setMarks(m);
    setChecked(true);
    const firstWrong = m.indexOf(false);
    if (firstWrong >= 0) inputs.current[firstWrong]?.focus();
  }

  return (
    <>
      <p className="t-body max-w-[62ch] text-muted">
        {es
          ? "Completa los huecos sin mirar. Da igual si usas mayúsculas o minúsculas, como en Apex."
          : "Fill in the blanks without looking. Upper or lower case does not matter, just like in Apex."}
      </p>
      <div className="code-surface my-6 overflow-hidden rounded-[4px]">
        <pre className="thin-scroll overflow-x-auto px-4 py-4 leading-[2.1]">
          <code>
            {parts.map((p, k) => {
              if (p.kind === "code") return <HighlightedCode key={k} code={p.text} />;
              const i = p.index;
              const mark = marks[i];
              return (
                <input
                  key={k}
                  ref={(el) => {
                    inputs.current[i] = el;
                  }}
                  value={typed[i]}
                  aria-label={es ? `Hueco ${i + 1} de ${blanks.length}` : `Blank ${i + 1} of ${blanks.length}`}
                  aria-invalid={mark === false}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  autoComplete="off"
                  onChange={(e) => {
                    const v = e.target.value;
                    setTyped((s) => s.map((x, j) => (j === i ? v : x)));
                    setMarks((s) => s.map((x, j) => (j === i ? null : x)));
                  }}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter") return;
                    e.preventDefault();
                    if (i < blanks.length - 1) inputs.current[i + 1]?.focus();
                    else check();
                  }}
                  className="recall-blank"
                  data-mark={mark === null ? undefined : mark ? "ok" : "bad"}
                  style={{ width: `calc(${Math.max(p.answers[0].length, typed[i].length) + 1}ch + 14px)` }}
                />
              );
            })}
          </code>
        </pre>
      </div>
      <p className="t-small min-h-6 text-ink" role="status">
        {solved
          ? es
            ? "¡Todos bien! Vamos a por más huecos."
            : "All right! On to more blanks."
          : checked
            ? es
              ? `${right} de ${blanks.length} bien. Revisa los que están marcados en rojo.`
              : `${right} of ${blanks.length} right. Check the ones marked in red.`
            : ""}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {solved ? (
          <button className="btn btn-primary" onClick={onNext} autoFocus>
            {level === 1 ? (es ? "Más huecos" : "More blanks") : es ? "Escribirlo desde cero" : "Write it from scratch"}
          </button>
        ) : (
          <button className="btn btn-primary" disabled={!typed.some((x) => x.trim())} onClick={check}>
            {es ? "Comprobar" : "Check"}
          </button>
        )}
        {children}
      </div>
    </>
  );
}
