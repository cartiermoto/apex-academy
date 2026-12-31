"use client";

import { useState } from "react";
import type { Lang } from "@/lib/types";
import { ChooserGame, Tabs, pick } from "./diagrams-anim";

/**
 * Module 5's interactive diagrams: object-oriented ideas you can poke at.
 * Every one reuses the lesson's own example, so what moves on screen is the
 * code the reader has just read.
 */

type P = { lang: Lang };

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className="t-small min-h-[36px] rounded-full border px-3 font-mono transition-colors"
      style={{
        borderColor: on ? "var(--c-brand)" : "var(--c-border)",
        background: on ? "var(--c-brand-soft)" : "transparent",
        color: on ? "var(--c-brand)" : "var(--c-text)",
        fontWeight: on ? 600 : 400,
      }}
    >
      {children}
    </button>
  );
}

/* ---------------------------------------------------- 6. access rings ---- */

export function AccessPlay({ lang }: P) {
  const callers = [
    pick(lang, "La propia clase", "The class itself"),
    pick(lang, "Una clase hija", "A child class"),
    pick(lang, "Otra clase de tu org", "Another class in your org"),
    pick(lang, "Código fuera del paquete", "Code outside the package"),
  ];
  const members: Array<{ code: string; level: number; note: string }> = [
    { code: "private Boolean canAfford(…)", level: 0, note: "private" },
    { code: "protected Decimal reserve", level: 1, note: "protected" },
    { code: "public Decimal spent { get; }", level: 2, note: pick(lang, "leer: public", "read: public") },
    { code: "spent { private set; }", level: 0, note: pick(lang, "escribir: private", "write: private") },
    { code: "public Boolean spend(…)", level: 2, note: "public" },
    { code: "global Decimal remaining()", level: 3, note: "global" },
  ];
  const [c, setC] = useState(2);

  return (
    <div className="w-full">
      <p className="t-micro mb-2 font-semibold tracking-[0.06em] text-faint">{pick(lang, "¿QUIÉN PREGUNTA?", "WHO IS ASKING?")}</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {callers.map((x, n) => (
          <Chip key={x} on={c === n} onClick={() => setC(n)}>
            {x}
          </Chip>
        ))}
      </div>
      <ul className="space-y-1.5">
        {members.map((m) => {
          const ok = m.level >= c;
          return (
            <li
              key={m.code}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[4px] border px-3 py-1.5 transition-colors"
              style={{ borderColor: ok ? "var(--c-brand)" : "var(--c-border)", borderStyle: ok ? "solid" : "dashed" }}
            >
              <code className="min-w-0 flex-1 font-mono text-[12.5px]" style={{ color: ok ? "var(--c-text)" : "var(--c-text-faint)" }}>
                {m.code}
              </code>
              <span className="t-micro font-mono text-faint">{m.note}</span>
              <span
                key={`${m.code}-${c}`}
                className="diag-pop t-micro rounded-full px-2 py-0.5 font-mono font-semibold"
                style={ok ? { color: "var(--c-brand)", background: "var(--c-brand-soft)" } : { color: "var(--c-text-faint)" }}
              >
                {ok ? pick(lang, "✓ lo ve", "✓ sees it") : pick(lang, "✗ invisible", "✗ invisible")}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="t-small mt-3 text-muted" aria-live="polite">
        {[
          pick(lang, "Desde dentro se ve todo, incluido lo private: es la propia clase la que hace cumplir sus reglas.", "From inside everything is visible, private included: the class itself enforces its rules."),
          pick(lang, "Una hija ve lo protected además de lo público, pero no lo private del padre.", "A child sees protected as well as public, but not the parent's private members."),
          pick(
            lang,
            "Cualquier otra clase solo ve lo public: puede LEER spent, pero para cambiarlo tiene que pasar por spend(), que comprueba el presupuesto. Es el Field-Level Security de «solo lectura».",
            "Any other class sees only public: it can READ spent, but to change it has to go through spend(), which checks the budget. It is read-only field-level security.",
          ),
          pick(lang, "Desde fuera de un paquete gestionado solo se ve lo global: por eso casi nunca lo escribirás en tu propio código.", "From outside a managed package only global is visible: which is why you will almost never write it in your own code."),
        ][c]}
      </p>
    </div>
  );
}

/* ---------------------------------------------- 9. overload vs override --- */

export function OverloadOverridePlay({ lang }: P) {
  const [tab, setTab] = useState(0);
  const [call, setCall] = useState(0);
  const [obj, setObj] = useState(0);

  return (
    <div className="w-full">
      <Tabs items={[pick(lang, "Sobrecarga", "Overloading"), pick(lang, "Sobrescritura", "Overriding")]} value={tab} onChange={setTab} />
      {tab === 0 ? (
        <>
          <div className="mb-3 flex flex-wrap gap-2">
            <Chip on={call === 0} onClick={() => setCall(0)}>
              MoneyFormatter.format(1500)
            </Chip>
            <Chip on={call === 1} onClick={() => setCall(1)}>
              MoneyFormatter.format(1500, &apos;USD&apos;)
            </Chip>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { sig: "format(Decimal amount)", body: "return format(amount, 'EUR');" },
              { sig: "format(Decimal amount, String currencyCode)", body: "return currencyCode + ' ' + amount;" },
            ].map((v, n) => {
              const on = call === n || (call === 0 && n === 1);
              return (
                <div
                  key={v.sig}
                  className="min-w-0 rounded-[4px] border px-3 py-2 transition-colors"
                  style={{ borderColor: on ? "var(--c-brand)" : "var(--c-border)", background: call === n ? "var(--c-brand-soft)" : "transparent" }}
                >
                  <code className="block font-mono text-[12px] text-ink [overflow-wrap:anywhere]">{v.sig}</code>
                  <code className="t-micro block font-mono text-faint">{v.body}</code>
                </div>
              );
            })}
          </div>
          <p className="t-small mt-3 text-muted" aria-live="polite">
            {call === 0
              ? pick(
                  lang,
                  "Con un solo argumento, Apex elige la versión de un parámetro, que a su vez llama a la de dos con 'EUR'. Resultado: 'EUR 1500'. Versiones una AL LADO de otra, en la misma clase.",
                  "With one argument, Apex picks the one-parameter version, which in turn calls the two-parameter one with 'EUR'. Result: 'EUR 1500'. Versions SIDE BY SIDE, in the same class.",
                )
              : pick(lang, "Con dos argumentos va directa a la versión de dos parámetros: 'USD 1500'. Como TEXT() en una fórmula, que acepta un número, una fecha o un picklist.", "With two arguments it goes straight to the two-parameter version: 'USD 1500'. Like TEXT() in a formula, which takes a number, a date or a picklist.")}
          </p>
        </>
      ) : (
        <>
          <div className="mb-3 flex flex-wrap gap-2">
            <Chip on={obj === 0} onClick={() => setObj(0)}>
              Report r = new Report();
            </Chip>
            <Chip on={obj === 1} onClick={() => setObj(1)}>
              Report r = new SalesReport();
            </Chip>
          </div>
          <div className="space-y-2">
            {[
              { cls: "Report", sig: "public virtual String title()", ret: "'Informe'" },
              { cls: "SalesReport extends Report", sig: "public override String title()", ret: "'Informe de ventas'" },
            ].map((v, n) => (
              <div
                key={v.cls}
                className="rounded-[4px] border px-3 py-2 transition-colors"
                style={{
                  marginLeft: n * 18,
                  borderColor: obj === n ? "var(--c-brand)" : "var(--c-border)",
                  background: obj === n ? "var(--c-brand-soft)" : "transparent",
                }}
              >
                <p className="t-micro font-mono text-faint">{v.cls}</p>
                <code className="block font-mono text-[12px] text-ink">
                  {v.sig} → {v.ret}
                </code>
              </div>
            ))}
          </div>
          <p className="t-small mt-3 text-muted" aria-live="polite">
            {obj === 0
              ? pick(lang, "El objeto es un Report: se ejecuta la versión del padre, 'Informe'.", "The object is a Report: the parent's version runs, 'Informe'.")
              : pick(
                  lang,
                  "La variable dice Report, pero el objeto es un SalesReport: gana la versión de la hija, 'Informe de ventas'. Versiones una ENCIMA de otra, en la jerarquía. Lo que decide es el objeto, no la variable.",
                  "The variable says Report, but the object is a SalesReport: the child's version wins, 'Informe de ventas'. Versions ONE ON TOP of another, in the hierarchy. The object decides, not the variable.",
                )}
          </p>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------ 12. which OOP tool? ----- */

export function OopChooserPlay({ lang }: P) {
  const all = [
    pick(lang, "Constructor", "Constructor"),
    "static",
    pick(lang, "private + un método", "private + a method"),
    pick(lang, "Herencia (extends)", "Inheritance (extends)"),
    "abstract",
    pick(lang, "Interfaz", "Interface"),
    "enum",
    pick(lang, "Wrapper (clase interna)", "Wrapper (inner class)"),
  ];
  const needs = [
    { need: pick(lang, "Que ningún plan de soporte pueda existir sin su fecha de inicio.", "No support plan may exist without its start date."), answer: all[0] },
    { need: pick(lang, "Un IVA que todo el motor calcule igual, sin crear objetos.", "A VAT the whole engine computes the same way, with no objects."), answer: all[1] },
    { need: pick(lang, "Que nadie pueda gastar más del presupuesto de la campaña.", "Nobody may spend beyond the campaign budget."), answer: all[2] },
    { need: pick(lang, "Un recordatorio que es un aviso más, con fecha de vencimiento.", "A reminder that is a notice plus a due date."), answer: all[3] },
    { need: pick(lang, "Descuentos que comparten etiqueta pero se aplican cada uno a su manera.", "Discounts sharing a label but each applying its own way."), answer: all[4] },
    { need: pick(lang, "Reglas de puntuación de clases distintas en una sola lista.", "Scoring rules from different classes in a single list."), answer: all[5] },
    { need: pick(lang, "Niveles de servicio que una errata no pueda romper.", "Service tiers a typo cannot break."), answer: all[6] },
    { need: pick(lang, "Una fila de pantalla con la cuenta y una casilla de selección.", "A screen row with the account and a selection checkbox."), answer: all[7] },
  ];
  return <ChooserGame lang={lang} all={all} needs={needs} />;
}
