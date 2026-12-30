"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/types";

/**
 * Step-by-step animated diagrams.
 *
 * Plain HTML rather than SVG so the text wraps on a phone. Every one follows
 * the pattern of m06-order: Play / Back / Next buttons, a live note that
 * explains the current step, and movement done with CSS only, so the global
 * prefers-reduced-motion rule turns it into instant jumps.
 */

export const pick = (lang: Lang, es: string, en: string) => (lang === "es" ? es : en);

/* ---------------------------------------------------------------- shared --- */

export function useStepper(count: number, ms = 1700) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = count - 1;

  useEffect(() => {
    if (!playing) return;
    if (i >= last) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setI((n) => Math.min(n + 1, last)), ms);
    return () => clearTimeout(timer);
  }, [playing, i, last, ms]);

  return {
    i: Math.min(i, last),
    last,
    playing,
    go: (n: number) => {
      setPlaying(false);
      setI(Math.max(0, Math.min(last, n)));
    },
    play: () => {
      if (i >= last) setI(0);
      setPlaying(true);
    },
    pause: () => setPlaying(false),
  };
}
export type Stepper = ReturnType<typeof useStepper>;

export function Controls({ lang, s }: { lang: Lang; s: Stepper }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {s.playing ? (
        <button type="button" className="btn btn-primary" onClick={s.pause}>
          {pick(lang, "❚❚ Pausa", "❚❚ Pause")}
        </button>
      ) : (
        <button type="button" className="btn btn-primary" onClick={s.play}>
          {s.i >= s.last ? pick(lang, "↻ Repetir", "↻ Replay") : pick(lang, "▶ Reproducir", "▶ Play")}
        </button>
      )}
      <button type="button" className="btn btn-ghost" disabled={s.i === 0} onClick={() => s.go(s.i - 1)}>
        {pick(lang, "← Anterior", "← Back")}
      </button>
      <button type="button" className="btn btn-ghost" disabled={s.i === s.last} onClick={() => s.go(s.i + 1)}>
        {pick(lang, "Siguiente →", "Next →")}
      </button>
    </div>
  );
}

export function Note({ lang, s, children }: { lang: Lang; s: Stepper; children: React.ReactNode }) {
  return (
    <div className="mt-4 rounded-[4px] p-4" style={{ background: "var(--c-surface-2)" }} aria-live="polite">
      <p className="t-micro text-faint tabular-nums">
        {pick(lang, "Paso", "Step")} {s.i + 1} {pick(lang, "de", "of")} {s.last + 1}
      </p>
      <p className="t-small mt-1 text-ink">{children}</p>
    </div>
  );
}

/** Scenario switch: a row of pressed/unpressed buttons. */
export function Tabs({ items, value, onChange }: { items: string[]; value: number; onChange: (n: number) => void }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {items.map((label, n) => (
        <button
          key={n}
          type="button"
          aria-pressed={n === value}
          onClick={() => onChange(n)}
          className="t-small min-h-[36px] rounded-full border px-3.5 transition-colors"
          style={{
            borderColor: n === value ? "var(--c-brand)" : "var(--c-border)",
            background: n === value ? "var(--c-brand-soft)" : "transparent",
            color: n === value ? "var(--c-brand)" : "var(--c-text)",
            fontWeight: n === value ? 600 : 400,
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export const codeBox: React.CSSProperties = {
  background: "var(--c-code-bg)",
  border: "1px solid var(--c-code-border)",
  color: "var(--c-code-text)",
};

/* --------------------------------------------- a "which tool?" mini-game --- */

/**
 * The reader gets a business need and four tools to pick from; the answer is
 * revealed on click. Distractors come from around the answer in the list, so
 * close relatives (continue/break, IN/subquery) meet each other.
 */
export function ChooserGame({
  lang,
  all,
  needs,
  eyebrow,
  hint,
}: {
  lang: Lang;
  all: string[];
  needs: Array<{ need: string; answer: string }>;
  /** Replaces "THE BUSINESS ASKS…" when the question is not a business need. */
  eyebrow?: string;
  /** Replaces "Pick the structure you would use." */
  hint?: string;
}) {
  const s = useStepper(needs.length, 99999);
  const [chosen, setChosen] = useState<Record<number, string>>({});
  const cur = needs[s.i];
  const picked = chosen[s.i];
  // four options: the answer plus three distractors taken from around it in
  // the list (so neighbours like continue/break meet), in a fixed order per need
  const at = all.indexOf(cur.answer);
  // walk a fixed spread of offsets and keep the first three distinct distractors,
  // so short lists (five layers, say) never repeat an option
  const picks = [cur.answer];
  for (const off of [1, 3, 6, 2, 4, 5, 7]) {
    const o = all[(at + off) % all.length];
    if (!picks.includes(o)) picks.push(o);
    if (picks.length === Math.min(4, all.length)) break;
  }
  const options = picks
    .map((o, k) => ({ o, key: (k * 7 + s.i * 3) % 11 }))
    .sort((a, b) => a.key - b.key)
    .map((x) => x.o);
  const score = Object.entries(chosen).filter(([k, v]) => needs[Number(k)].answer === v).length;

  return (
    <div className="w-full">
      <p className="t-micro mb-2 font-semibold tracking-[0.06em] text-faint">
        {eyebrow ?? pick(lang, "EL NEGOCIO PIDE…", "THE BUSINESS ASKS…")} ·{pick(lang, "aciertos", "correct")} {score}/{Object.keys(chosen).length}
      </p>
      <p key={s.i} className="diag-pop t-body font-semibold text-ink">
        {cur.need}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const isPicked = picked === o;
          const right = picked && o === cur.answer;
          const wrong = isPicked && o !== cur.answer;
          return (
            <button
              key={o}
              type="button"
              disabled={Boolean(picked)}
              onClick={() => setChosen((c) => ({ ...c, [s.i]: o }))}
              className="t-small min-h-[38px] rounded-[4px] border px-3 font-mono transition-colors disabled:cursor-default"
              style={{
                borderColor: right ? "var(--c-brand)" : wrong ? "var(--c-danger)" : "var(--c-border)",
                background: right ? "var(--c-brand-soft)" : wrong ? "var(--c-danger-soft)" : "transparent",
                color: right ? "var(--c-brand)" : wrong ? "var(--c-danger)" : "var(--c-text)",
                fontWeight: right ? 600 : 400,
              }}
            >
              {right ? "✓ " : wrong ? "✗ " : ""}
              {o}
            </button>
          );
        })}
      </div>
      <Note lang={lang} s={s}>
        {picked
          ? picked === cur.answer
            ? pick(lang, "Correcto. Pasa a la siguiente cuando quieras.", "Right. Move to the next one when you like.")
            : pick(lang, `No: lo que encaja es ${cur.answer}. Fíjate en la palabra clave de la frase.`, `No: what fits is ${cur.answer}. Look for the key word in the sentence.`)
          : (hint ?? pick(lang, "Elige la estructura que usarías.", "Pick the structure you would use."))}
      </Note>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" className="btn btn-ghost" disabled={s.i === 0} onClick={() => s.go(s.i - 1)}>
          {pick(lang, "← Anterior", "← Back")}
        </button>
        <button type="button" className="btn btn-primary" disabled={s.i === s.last} onClick={() => s.go(s.i + 1)}>
          {pick(lang, "Siguiente →", "Next →")}
        </button>
      </div>
    </div>
  );
}
