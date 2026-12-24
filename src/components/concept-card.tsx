"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/types";
import { t } from "@/lib/i18n";
import { AREAS, conceptOrigin, type ConceptCard } from "@/content/concepts";
import { CodeBlock } from "./code-block";
import { OtterSays } from "./otter";

/**
 * A flashcard: a problem on the front, the idea that solves it on the back.
 *
 * Recalling is what fixes an idea, so the answer stays hidden until the student
 * has tried. What they type is only for them, to compare on the back: it is not
 * graded, saved or sent anywhere.
 */
export function ConceptCardView({
  card,
  lang,
  chip,
  onRate,
}: {
  card: ConceptCard;
  lang: Lang;
  /** memory dots, "second chance"… */
  chip?: React.ReactNode;
  onRate: (ok: boolean) => void;
}) {
  const es = lang === "es";
  const [turned, setTurned] = useState(false);
  const [mine, setMine] = useState("");
  const backRef = useRef<HTMLDivElement>(null);
  const area = AREAS.find((a) => a.id === card.area)!;
  const { module, lesson } = conceptOrigin(card);

  useEffect(() => {
    if (turned) backRef.current?.focus({ preventScroll: true });
  }, [turned]);

  return (
    <div className="flip-stage">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="t-micro rounded-full px-2 py-0.5" style={{ background: "var(--c-brand-soft)", color: "var(--c-brand)" }}>
          {es ? "Ficha" : "Card"} · {t(area.question, lang)}
        </span>
        <Link
          href={`/m/${module.id}/${lesson.slug}`}
          className="t-micro rounded-full bg-surface-2 px-2 py-0.5 text-muted hover:text-ink"
        >
          M{module.n} · L{lesson.n} · {t(lesson.title, lang)}
        </Link>
        {chip}
      </div>

      {!turned ? (
        <div key="front" className="card p-5 sm:p-7">
          <p className="t-h2 [overflow-wrap:anywhere]">{t(card.question, lang)}</p>
          <label className="mt-6 block">
            <span className="t-small text-muted">
              {es ? "Dilo en voz alta o escríbelo con tus palabras" : "Say it out loud or write it in your own words"}
            </span>
            <textarea
              value={mine}
              onChange={(e) => setMine(e.target.value)}
              rows={3}
              placeholder={es ? "Opcional: nadie lo corrige ni se guarda" : "Optional: nobody grades it and it is not saved"}
              className="mt-2 block w-full resize-y rounded-[4px] border border-line-strong bg-bg px-3 py-2 text-[16px] text-ink outline-none focus-visible:border-brand"
            />
          </label>
          <div className="mt-5 flex justify-end">
            <button className="btn btn-primary" onClick={() => setTurned(true)}>
              {es ? "Girar la ficha" : "Turn the card"}
            </button>
          </div>
        </div>
      ) : (
        <div
          key="back"
          ref={backRef}
          tabIndex={-1}
          className="flip-in rounded-[4px] border p-5 outline-none sm:p-7"
          style={{ borderColor: "var(--c-brand)", background: "var(--c-surface)" }}
        >
          <p className="t-small text-muted [overflow-wrap:anywhere]">{t(card.question, lang)}</p>
          <p className="mt-3 text-[1.08rem] font-medium leading-relaxed text-ink [overflow-wrap:anywhere]">{t(card.answer, lang)}</p>
          {mine.trim() && (
            <div className="mt-4 rounded-[4px] bg-surface-2 px-4 py-3">
              <p className="t-micro text-faint">{es ? "Lo que escribiste" : "What you wrote"}</p>
              <p className="t-small mt-1 whitespace-pre-wrap text-ink [overflow-wrap:anywhere]">{mine.trim()}</p>
            </div>
          )}
          {card.code && <CodeBlock code={card.code} />}
          <OtterSays tone="admin" lang={lang} eyebrow={es ? "En tu mundo de Admin" : "In your Admin world"} className={card.code ? "" : "mt-6"}>
            {t(card.admin, lang)}
          </OtterSays>

          <p className="t-small mt-6 font-semibold text-ink">
            {es ? "¿Te salió la idea antes de girarla?" : "Did you have the idea before turning it?"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="btn btn-ghost" onClick={() => onRate(false)}>
              {es ? "No me salió" : "Not yet"}
            </button>
            <button className="btn btn-primary" onClick={() => onRate(true)}>
              {es ? "Me salió" : "I had it"}
            </button>
          </div>
          <p className="t-micro mt-3 text-faint">
            {es
              ? "Cuenta la idea, no las palabras exactas. Si no te salió, vuelve antes: así se aprende."
              : "The idea counts, not the exact words. If you did not have it, it comes back sooner: that is how it sticks."}
          </p>
        </div>
      )}
    </div>
  );
}
