"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AREAS, CARDS, DRILLS, areaCards, areaLessons, areaLight, conceptOrigin, type ConceptArea } from "@/content/concepts";
import { t } from "@/lib/i18n";
import { buildCards, daysBetween, type Card } from "@/lib/memory";
import { dayKey } from "@/lib/streak";
import type { Lang } from "@/lib/types";
import { OtterSays } from "./otter";
import { useProgress, useSettings } from "./providers";
import { MemoryDots, whenLabel } from "./review-view";

/** Areas fully lit, for the sidebar and the home card. */
export function useLitAreas(): { lit: number; total: number; started: boolean } {
  const { memory } = useProgress();
  return useMemo(() => {
    const cards = buildCards(memory);
    const light = AREAS.map((a) => areaLight(a.id, cards));
    return { lit: light.filter((x) => x >= 1).length, total: AREAS.length, started: light.some((x) => x > 0) };
  }, [memory]);
}

/** The whole module on one page: six questions that light up as they stick. */
export function ConceptMap() {
  const { lang } = useSettings();
  const es = lang === "es";
  const { snapshot, memory } = useProgress();
  const cards = useMemo(() => buildCards(memory), [memory]);
  const { lit, total } = useLitAreas();

  // Today is the browser's: nothing dated is drawn before it is known.
  const [today, setToday] = useState("");
  useEffect(() => setToday(dayKey()), []);

  return (
    <main className="mx-auto w-full max-w-[1040px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
      <p className="t-eyebrow text-accent">{es ? "Práctica · Módulo 5" : "Practice · Module 5"}</p>
      <h1 className="t-h1 mt-3">{es ? "Mapa de la POO" : "OOP map"}</h1>
      <p className="lead mt-3 max-w-[62ch]">
        {es
          ? "Casi todo lo que verás de POO en Apex responde a estas 6 preguntas. Cuando una clase te abrume, házselas en orden."
          : "Almost everything you will see of OOP in Apex answers these 6 questions. When a class overwhelms you, ask them in order."}
      </p>

      <OtterSays
        tone="admin"
        lang={lang}
        className="mt-7 max-w-[72ch]"
        eyebrow={es ? `${lit} de ${total} preguntas encendidas` : `${lit} of ${total} questions lit`}
      >
        {es
          ? "Cada pregunta se ilumina cuando aciertas sus fichas y escribes su código de memoria. Para encenderla del todo hacen falta tres aciertos seguidos en días distintos: la memoria necesita tiempo, no una maratón. Si fallas, baja un poco de luz y vuelve pronto."
          : "Each question lights up as you get its cards right and write its code from memory. Lighting it fully takes three right answers in a row on different days: memory needs time, not a marathon. If you miss one, it dims a little and comes back soon."}
      </OtterSays>

      <ol className="mt-9 grid gap-4 md:grid-cols-2">
        {AREAS.map((a) => (
          <AreaCard key={a.id} area={a} lang={lang} cards={cards} today={today} toReview={areaCards(a.id, snapshot.lessons).length} lessons={snapshot.lessons} />
        ))}
      </ol>
    </main>
  );
}

function AreaCard({
  area,
  lang,
  cards,
  today,
  toReview,
  lessons,
}: {
  area: ConceptArea;
  lang: Lang;
  cards: Map<string, Card>;
  today: string;
  toReview: number;
  lessons: Record<string, { theoryDone: boolean; quizDone: boolean }>;
}) {
  const es = lang === "es";
  const light = areaLight(area.id, cards);
  const pct = Math.round(light * 100);
  const mine = areaLessons(area.id);
  const isStudied = (id: string) => Boolean(lessons[id]?.theoryDone || lessons[id]?.quizDone);
  const anyStudied = mine.some((l) => isStudied(l.id));
  const firstNew = mine.find((l) => !isStudied(l.id));
  const drills = DRILLS.filter((d) => d.area === area.id);
  const total = CARDS.filter((c) => c.area === area.id).length;

  return (
    <li
      className="flex flex-col rounded-[4px] border p-5 transition-colors sm:p-6"
      style={{
        borderColor: light > 0 ? "var(--c-brand)" : "var(--c-border)",
        background: `color-mix(in srgb, var(--c-brand-soft) ${pct}%, var(--c-surface))`,
      }}
    >
      <div className="flex items-start gap-4">
        <Ring value={light} n={area.n} label={es ? `Encendida al ${pct} %` : `${pct}% lit`} />
        <div className="min-w-0">
          <h2 className="t-h2">{t(area.question, lang)}</h2>
          <p className="t-small mt-1 text-muted">{t(area.concept, lang)}</p>
        </div>
      </div>

      <p className="t-small mt-4 text-ink">{t(area.inCase, lang)}</p>

      <p className="t-micro mt-3 flex flex-wrap gap-x-3 gap-y-1 text-muted">
        {mine.map((l) => (
          <Link key={l.id} href={`/m/m05/${l.slug}`} className="inline-flex min-h-6 items-center underline decoration-dotted underline-offset-2 hover:text-ink">
            {isStudied(l.id) ? "✓ " : ""}L{l.n} {t(l.title, lang)}
          </Link>
        ))}
      </p>

      <ul className="mt-5 space-y-2 border-t border-line pt-4">
        {drills.map((d) => {
          const c = cards.get(d.id);
          return (
            <li key={d.id}>
              <Link
                href={`/poo/escribir/${d.id}`}
                className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 rounded-[4px] border border-line bg-surface px-3 py-2 hover:border-line-strong"
              >
                <span className="t-small min-w-0 flex-1 font-medium text-ink">
                  {es ? "Escríbelo de memoria" : "Write it from memory"}: {t(d.title, lang)}
                </span>
                {c && today ? (
                  <span className="t-micro inline-flex items-center gap-2 text-faint">
                    <MemoryDots box={c.box} lang={lang} />
                    {c.due <= today ? (es ? "Toca hoy" : "Due today") : `${es ? "Vuelve" : "Back"} ${whenLabel(daysBetween(today, c.due), lang)}`}
                  </span>
                ) : (
                  <span className="t-micro text-faint">L{conceptOrigin(d).lesson.n}</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {!anyStudied && firstNew && (
          <Link href={`/m/m05/${firstNew.slug}`} className="btn btn-primary">
            {es ? `Ver la lección ${firstNew.n}` : `Go to lesson ${firstNew.n}`}
          </Link>
        )}
        <Link href={`/repaso?area=${area.id}`} className={`btn ${anyStudied ? "btn-primary" : "btn-ghost"}`}>
          {anyStudied
            ? es
              ? `Repasar ${toReview} de ${total} fichas`
              : `Review ${toReview} of ${total} cards`
            : es
              ? "Probar las fichas"
              : "Try the cards"}
        </Link>
      </div>
    </li>
  );
}

/** The question's number inside a ring that fills as it lights up. */
function Ring({ value, n, label }: { value: number; n: number; label: string }) {
  const r = 21;
  const len = 2 * Math.PI * r;
  const full = value >= 1;
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" role="img" aria-label={label} className="shrink-0">
      <circle cx="26" cy="26" r={r} fill={full ? "var(--c-fill)" : "var(--c-surface)"} stroke="var(--c-border-strong)" strokeWidth="4" />
      {value > 0 && (
        <circle
          cx="26"
          cy="26"
          r={r}
          fill="none"
          stroke="var(--c-fill)"
          strokeWidth="4"
          strokeDasharray={`${len * value} ${len}`}
          strokeLinecap={full ? "butt" : "round"}
          transform="rotate(-90 26 26)"
          style={{ transition: "stroke-dasharray 0.6s ease" }}
        />
      )}
      <text
        x="26"
        y="26"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="19"
        fontWeight="700"
        fill={full ? "var(--c-on-fill)" : "var(--c-text)"}
      >
        {n}
      </text>
    </svg>
  );
}
