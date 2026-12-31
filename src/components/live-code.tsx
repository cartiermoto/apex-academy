"use client";

import { useEffect, useRef, useState } from "react";
import type { L, Lang, LiveCodeBlock, LiveObject } from "@/lib/types";
import { t } from "@/lib/i18n";
import { HighlightedCode } from "./code-block";
import { useSettings } from "./providers";
import { RichText } from "./term";

/** Paper colours of the objects in memory: the same in every palette and theme. */
const PAPER = ["#ffcf87", "#a9d3f2", "#f7b3a4"];
/** Records in the database, so they are never mistaken for a copy in memory. */
const STORED = "#cfe3c2";
const INK = "#2b2118";

const plain = (x: string | L, lang: Lang) => (typeof x === "string" ? x : t(x, lang));

/** Long type names may only break after a bracket: List< / AggregateResult> */
const breakable = (x: string) => x.replace(/</g, "<\u200b");

/**
 * Code that explains itself: the steps on one side, the code on the other with
 * the lines being explained lit up, and below it the objects those lines leave
 * in memory. On a narrow screen the step comes first and only the current one
 * is shown, so the code stays in view while reading.
 */
export function LiveCode({ block, lang }: { block: LiveCodeBlock; lang: Lang }) {
  const es = lang === "es";
  const { palette } = useSettings();
  const { parts, steps } = block;
  const [at, setAt] = useState(0);
  /** a file opened by hand; moving to another step goes back to that step's file */
  const [peek, setPeek] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);

  const step = steps[at];
  const [stepPart, from, to] = step.at;
  const part = peek ?? stepPart;
  const lines = t(parts[part].code, lang).split("\n");
  const last = at === steps.length - 1;

  // On a narrow screen the code is a short window: bring the lit lines into it.
  // Only the window scrolls, never the page.
  const view = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = view.current;
    if (!el) return;
    const lit = el.querySelectorAll<HTMLElement>("[data-lit]");
    if (!lit.length) {
      el.scrollTop = 0;
      return;
    }
    const first = lit[0].getBoundingClientRect();
    const height = lit[lit.length - 1].getBoundingClientRect().bottom - first.top;
    // a little context above, unless the lit lines need the whole window
    const above = Math.min(24, Math.max(0, (el.clientHeight - height) / 2));
    el.scrollTop += first.top - el.getBoundingClientRect().top - above;
  }, [at, part, lang]);

  function go(n: number) {
    setAt(n);
    setPeek(null);
    setPicked(null);
  }

  const body = (
    <>
      <span className="t-small block leading-relaxed text-ink">
        <RichText text={t(step.text, lang)} lang={lang} />
      </span>
      {step.guess && (
        <span className="mt-3 block">
          <span className="flex flex-wrap gap-2">
            {step.guess.options.map((o, i) => {
              const right = picked !== null && i === step.guess!.answer;
              const wrong = picked === i && !right;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => setPicked(i)}
                  className="t-small min-h-11 min-w-14 rounded-[10px] border-2 bg-surface px-4 font-mono font-semibold"
                  style={{
                    borderColor: right ? "var(--c-brand)" : wrong ? "var(--c-danger)" : "var(--c-border-strong)",
                    color: right ? "var(--c-brand)" : wrong ? "var(--c-danger)" : "var(--c-text)",
                  }}
                >
                  {right ? "✓ " : wrong ? "✕ " : ""}
                  {plain(o, lang)}
                </button>
              );
            })}
          </span>
          <span className="t-small mt-3 block text-ink" aria-live="polite">
            {picked !== null && t(picked === step.guess.answer ? step.guess.right : step.guess.wrong, lang)}
          </span>
        </span>
      )}
    </>
  );

  return (
    <div className="live-code @container my-10">
      <div className="grid overflow-hidden rounded-[18px] border border-line @3xl:grid-cols-[minmax(0,21rem)_minmax(0,1fr)]">
        {/* ------------------------------------------------------- steps -- */}
        <div className="flex flex-col bg-surface p-3 @3xl:p-5">
          <ol className="hidden gap-1 @3xl:grid">
            {steps.map((s, i) => (
              <li key={i} className={i === at ? "rounded-[12px] bg-brand-soft px-3.5 pb-3.5" : ""}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === at ? "step" : undefined}
                  className={`flex min-h-11 w-full items-center gap-3 rounded-[12px] py-2 text-left ${i === at ? "" : "px-3.5 hover:bg-surface-2"}`}
                >
                  <span className="w-4 shrink-0 font-mono text-[14px] font-semibold text-brand">{i + 1}</span>
                  <span className={`text-ink ${i === at ? "text-[1.06rem] font-semibold leading-snug" : "t-small"}`}>{t(s.title, lang)}</span>
                </button>
                {i === at && <div className="fade-in pl-7">{body}</div>}
              </li>
            ))}
          </ol>
          <div className="min-h-[11rem] rounded-[12px] bg-brand-soft px-4 py-3 @3xl:hidden">
            <p className="t-micro font-mono font-semibold text-brand">
              {at + 1} {es ? "de" : "of"} {steps.length}
            </p>
            <p className="mb-2 mt-1 text-[1.12rem] font-semibold leading-snug text-ink">{t(step.title, lang)}</p>
            <div key={at} className="fade-in">
              {body}
            </div>
          </div>
          <div className="mt-3 flex gap-2 @3xl:mt-auto @3xl:pt-5">
            <button type="button" className="btn btn-ghost" onClick={() => go(at - 1)} disabled={at === 0}>
              {es ? "Anterior" : "Back"}
            </button>
            <button type="button" className="btn btn-primary flex-1" onClick={() => go(last ? 0 : at + 1)}>
              {last ? (es ? "Verlo otra vez" : "Watch again") : es ? "Siguiente" : "Next"}
            </button>
          </div>
        </div>

        {/* --------------------------------------------- code and memory -- */}
        <div data-theme="dark" data-palette={palette} className="flex min-w-0 flex-col p-3 @3xl:p-5" style={{ background: "var(--c-code-bg)", color: "var(--c-text)" }}>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={es ? "Archivos" : "Files"}>
            {parts.map((p, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === part}
                onClick={() => setPeek(i)}
                className="min-h-10 rounded-[10px] px-2 font-mono text-[11.5px] @3xl:px-3.5 @3xl:text-[13px] font-medium"
                style={{
                  background: i === part ? "var(--c-surface-2)" : "transparent",
                  color: i === part ? "var(--c-text)" : "var(--c-text-faint)",
                }}
              >
                {plain(p.file, lang)}
              </button>
            ))}
          </div>
          <div ref={view} className="thin-scroll mt-2 h-[8.75rem] overflow-auto @3xl:h-auto" tabIndex={0} role="region" aria-label={plain(parts[part].file, lang)}>
            <pre className="whitespace-pre-wrap font-mono text-[12.5px] leading-[1.7] @3xl:w-max @3xl:min-w-full @3xl:whitespace-pre @3xl:leading-[1.9] @4xl:text-[14px]" style={{ minHeight: `${Math.max(...parts.map((p) => t(p.code, lang).split("\n").length)) * 1.9}em` }}>
              <code>
                {lines.map((line, i) => {
                  const lit = part === stepPart && i + 1 >= from && i + 1 <= to;
                  return (
                    <span
                      key={`${part}-${i}`}
                      data-lit={lit || undefined}
                      className="live-line block pl-7 pr-2 -indent-4 @3xl:px-3 @3xl:indent-0"
                    >
                      <HighlightedCode code={line || " "} />
                    </span>
                  );
                })}
              </code>
            </pre>
          </div>

          <div className="mt-auto pt-3 @3xl:pt-5">
            <p className="t-small mb-1.5 font-semibold @3xl:mb-2.5" style={{ color: "var(--c-text-muted)" }}>
              {block.panel ? t(block.panel, lang) : es ? "En memoria" : "In memory"}
            </p>
            <div className="grid min-h-[9.5rem] grid-cols-2 @3xl:min-h-[11.5rem] gap-2.5 @4xl:gap-4">
              {step.objects.length === 0 && (
                <div
                  className="t-small col-span-2 grid place-items-center rounded-[14px] border-2 border-dashed p-5 text-center"
                  style={{ borderColor: "var(--c-border-strong)", color: "var(--c-text-muted)" }}
                >
                  {block.empty ? t(block.empty, lang) : es ? "Todavía nada: solo existe el molde" : "Nothing yet: only the mould exists"}
                </div>
              )}
              {step.objects.map((o, i) => (
                <ObjectCard key={`${i}-${plain(o.name, lang)}`} object={o} paper={o.db ? STORED : PAPER[i % PAPER.length]} hidden={Boolean(step.guess) && picked === null} lang={lang} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ObjectCard({ object, paper, hidden, lang }: { object: LiveObject; paper: string; hidden: boolean; lang: Lang }) {
  return (
    <div className="flex min-w-0 flex-col">
      {object.refs && <Refs names={object.refs} paper={paper} lang={lang} />}
      <div className="diag-pop flex min-w-0 grow flex-col rounded-[14px] px-3 py-2.5 @4xl:p-4" style={{ background: paper, color: INK }}>
        {object.db && <p className="text-[12.5px] font-medium">{lang === "es" ? "Base de datos" : "Database"}</p>}
        <p className="font-mono text-[12px] font-semibold @4xl:text-[14px]">{breakable(plain(object.name, lang))}</p>
        <dl className="mt-1 space-y-0.5 text-[13.5px] @3xl:mt-2 @3xl:space-y-1.5 leading-snug @4xl:text-[14.5px]">
          {object.fields.map((f, i) => (
            // The value drops to its own line before any word is split.
            <div key={i} className="flex flex-wrap gap-x-2">
              <dt className="font-mono">{breakable(plain(f.name, lang))}</dt>
              <dd className={f.fresh ? "font-bold" : "font-medium"}>{hidden && f.secret ? "?" : t(f.value, lang)}</dd>
            </div>
          ))}
        </dl>
        {object.result && (
          <p className="mt-auto pt-1.5 text-[1.05rem] @3xl:pt-3 font-bold leading-tight @4xl:text-[1.35rem]" aria-live="polite">
            {t(hidden && object.secret ? object.secret : object.result, lang)}
          </p>
        )}
      </div>
    </div>
  );
}

/** The variables that lead to an object, each with its arrow down to it. */
function Refs({ names, paper, lang }: { names: string[]; paper: string; lang: Lang }) {
  return (
    <div className="flex min-h-[2.6rem] items-end gap-1.5 pl-2.5">
      {names.length === 0 && (
        <span className="t-small self-center" style={{ color: "var(--c-text-muted)" }}>
          {lang === "es" ? "Sin variable aún" : "No variable yet"}
        </span>
      )}
      {names.map((n) => (
        <span key={n} className="diag-pop flex flex-col items-center" style={{ color: paper }}>
          <span className="rounded-[7px] border-[1.5px] border-current px-1.5 font-mono text-[13px] font-semibold leading-[1.6]">{n}</span>
          <svg width="12" height="15" viewBox="0 0 12 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M6 0v12M2 8.5l4 4 4-4" />
          </svg>
        </span>
      ))}
    </div>
  );
}
