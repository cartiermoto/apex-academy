"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { buildCards, planReview } from "@/lib/memory";
import { reviewDeck } from "@/content/practice";
import { useLitAreas } from "./concept-map";
import { useProgress, useSettings } from "./providers";

/** Review questions and cards due today, out of all those the student has unlocked. */
export function useReviewDue(): { due: number; total: number } {
  const { snapshot, memory } = useProgress();
  return useMemo(() => {
    const candidates = reviewDeck(snapshot.lessons);
    if (!candidates.length) return { due: 0, total: 0 };
    return { due: planReview(candidates, buildCards(memory)).due.length, total: candidates.length };
  }, [snapshot.lessons, memory]);
}

function ReviewIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13.4 8A5.4 5.4 0 1 1 11.8 4.2" />
      <path d="M13.6 2.4v2.9h-2.9" />
      <path d="M8 5.2V8l1.9 1.3" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M9.2 1.5 3.4 9.1h4.2l-.8 5.4 5.8-7.6H8.4z" />
    </svg>
  );
}

/** Six dots joined into a path: the OOP map. */
function MapIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="3.4" cy="12.4" r="1.7" />
      <circle cx="8" cy="3.6" r="1.7" />
      <circle cx="12.6" cy="12.4" r="1.7" />
      <path d="M4.2 10.9 7.2 5.1M8.8 5.1l3 5.8M5.1 12.4h5.8" />
    </svg>
  );
}

/** Sidebar block: the daily review (with today's count), the quick challenges and the OOP map. */
export function PracticeLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const { lang } = useSettings();
  const es = lang === "es";
  const { due, total } = useReviewDue();
  const map = useLitAreas();
  const links = [
    {
      href: "/repaso",
      icon: <ReviewIcon />,
      title: es ? "Repaso del día" : "Daily review",
      sub: due > 0 ? (es ? `Ronda lista · ${due} en cola` : `Round ready · ${due} queued`) : total ? (es ? "Al día" : "Up to date") : es ? "Tras tu primer quiz" : "After your first quiz",
      badge: due,
    },
    {
      href: "/retos",
      icon: <BoltIcon />,
      title: es ? "Retos rápidos" : "Quick challenges",
      sub: es ? "¿Qué imprime? · Caza el bug" : "What prints? · Bug hunt",
      badge: 0,
    },
    {
      href: "/poo",
      icon: <MapIcon />,
      title: es ? "Mapa de la POO" : "OOP map",
      sub: map.started
        ? es
          ? `${map.lit} de ${map.total} encendidas`
          : `${map.lit} of ${map.total} lit`
        : es
          ? "6 preguntas, fichas y código"
          : "6 questions, cards and code",
      badge: 0,
    },
  ];
  return (
    <>
      <p className="t-eyebrow px-2 pt-2 pb-2">{es ? "Práctica" : "Practice"}</p>
      <ul className="mb-4 space-y-0.5">
        {links.map((l) => {
          const active = pathname === l.href || pathname.startsWith(l.href + "/");
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={onNavigate}
                className={`flex items-start gap-2.5 rounded-[4px] px-2 py-2 transition ${active ? "bg-brand-soft" : "hover:bg-surface-2"}`}
              >
                <span className="mt-[2px] shrink-0 text-brand">{l.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="t-small font-medium leading-snug text-ink">{l.title}</p>
                  <p className="t-micro mt-0.5 line-clamp-1 text-faint">{l.sub}</p>
                </div>
                {l.badge > 0 && (
                  <span
                    className="t-micro mt-[2px] shrink-0 rounded-full px-1.5 py-px font-semibold tabular-nums"
                    style={{ background: "var(--c-brand)", color: "var(--c-on-brand)" }}
                  >
                    {l.badge > 99 ? "99+" : l.badge}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/**
 * Home card under the streak: what the daily review holds today and the best
 * quick-challenge score, each one tap away.
 */
export function PracticeCard() {
  const { lang } = useSettings();
  const es = lang === "es";
  const { due, total } = useReviewDue();
  const map = useLitAreas();
  const [best, setBest] = useState<number | null>(null);
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem("apex.game.best.v1") ?? "{}") as Record<string, number>;
      setBest(Math.max(0, ...Object.values(v).map(Number).filter(Number.isFinite)));
    } catch {
      setBest(0);
    }
  }, []);

  const row = "flex items-center gap-3.5 rounded-[14px] px-3 py-3 transition hover:bg-[var(--e-track-bg)]";
  const dot = "grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full";
  return (
    <section
      className="rounded-[20px] border p-2"
      style={{ background: "var(--c-surface)", borderColor: "var(--e-divider)", color: "var(--e-ink)" }}
      aria-label={es ? "Práctica" : "Practice"}
    >
      <Link href="/repaso" className={row}>
        <span className={dot} style={{ background: due > 0 ? "var(--e-accent)" : "var(--e-track-bg)", color: due > 0 ? "var(--e-on-accent)" : "var(--e-ink)" }}>
          <ReviewIcon />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[16px] font-semibold leading-tight">{es ? "Repaso del día" : "Daily review"}</span>
          <span className="block text-[14px] leading-snug opacity-80">
            {due > 0
              ? es
                ? due > 5
                  ? `Ronda de 5 lista · ${due} en cola`
                  : `${due} ${due === 1 ? "tarjeta te espera" : "tarjetas te esperan"}`
                : due > 5
                  ? `Round of 5 ready · ${due} queued`
                  : `${due} ${due === 1 ? "item is" : "items are"} waiting`
              : total
                ? es
                  ? "Al día. Vuelve mañana"
                  : "Up to date. Back tomorrow"
                : es
                  ? "Se llena con los quiz que superes"
                  : "It fills up with the quizzes you pass"}
          </span>
        </span>
        <span aria-hidden className="text-[18px]">→</span>
      </Link>
      <div className="mx-3 h-px" style={{ background: "var(--e-divider)" }} />
      <Link href="/retos" className={row}>
        <span className={dot} style={{ background: "var(--e-track-bg)" }}>
          <BoltIcon />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[16px] font-semibold leading-tight">{es ? "Retos rápidos" : "Quick challenges"}</span>
          <span className="block text-[14px] leading-snug opacity-80">
            {best
              ? es
                ? `Tu récord: ${best.toLocaleString("es-ES")} pts. ¿Lo superas?`
                : `Your record: ${best.toLocaleString("en-US")} pts. Can you beat it?`
              : es
                ? "¿Qué imprime? y Caza el bug, contra el reloj"
                : "What prints? and Bug hunt, against the clock"}
          </span>
        </span>
        <span aria-hidden className="text-[18px]">→</span>
      </Link>
      <div className="mx-3 h-px" style={{ background: "var(--e-divider)" }} />
      <Link href="/poo" className={row}>
        <span className={dot} style={{ background: "var(--e-track-bg)" }}>
          <MapIcon />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[16px] font-semibold leading-tight">{es ? "Mapa de la POO" : "OOP map"}</span>
          <span className="block text-[14px] leading-snug opacity-80">
            {map.started
              ? es
                ? `${map.lit} de ${map.total} preguntas encendidas`
                : `${map.lit} of ${map.total} questions lit`
              : es
                ? "6 preguntas para no perderte entre clases"
                : "6 questions to find your way around classes"}
          </span>
        </span>
        <span aria-hidden className="text-[18px]">→</span>
      </Link>
    </section>
  );
}
