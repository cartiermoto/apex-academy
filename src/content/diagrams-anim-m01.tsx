"use client";

import { Fragment, useState } from "react";
import type { Lang } from "@/lib/types";
import { Controls, Note, Tabs, codeBox, pick, useStepper } from "./diagrams-anim";

/**
 * Module 1's step-by-step diagrams.
 *
 * Same contract as diagrams-anim.tsx: plain HTML, Play / Back / Next, one live
 * note per step, movement done in CSS so reduced-motion turns it into jumps.
 */

type P = { lang: Lang };

/* ---------------------------------------------------------------- shared --- */

/** A labelled card whose rows fill in as the walkthrough advances. */
function FieldCard({
  title,
  rows,
}: {
  title: string;
  rows: Array<{ k: string; v: string; filled: boolean; tone?: "brand" | "warn" }>;
}) {
  return (
    <div className="rounded-[4px] border px-3 py-2.5" style={{ borderColor: "var(--c-border)" }}>
      <p className="t-micro mb-2 font-semibold tracking-[0.06em] text-faint">{title}</p>
      <ul className="space-y-1.5">
        {rows.map((r) => (
          <li key={r.k} className="flex items-baseline gap-2 font-mono text-[13px]">
            <span className="w-[92px] shrink-0 text-faint">{r.k}</span>
            <span
              key={`${r.k}-${r.v}`}
              className={r.filled ? "diag-pop font-semibold" : ""}
              style={{
                color: !r.filled
                  ? "var(--c-text-faint)"
                  : r.tone === "warn"
                    ? "var(--c-warn)"
                    : r.tone === "brand"
                      ? "var(--c-brand)"
                      : "var(--c-text)",
              }}
            >
              {r.v}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------- 2. choosing a type ----- */

const NUM_TYPES = ["Integer", "Long", "Decimal", "Double", "Boolean", "Id", "Blob"];

export function NumberTypesPlay({ lang }: P) {
  const cases: Array<{
    label: string;
    value: string;
    steps: Array<{ out: string[]; note: string }>;
  }> = [
    {
      label: pick(lang, "Importe del contrato", "Contract amount"),
      value: "24500.75",
      steps: [
        {
          out: [],
          note: pick(
            lang,
            "El dato es 24500.75: el importe firmado de un contrato. Siete tipos posibles sobre la mesa; vamos descartando con preguntas, igual que eliges el tipo de un campo en Setup.",
            "The value is 24500.75: a signed contract amount. Seven possible types on the table; we rule them out with questions, just as you pick a field type in Setup.",
          ),
        },
        {
          out: ["Integer", "Long", "Boolean", "Id", "Blob"],
          note: pick(
            lang,
            "¿Tiene decimales? Sí. Fuera todo lo que no los admite: Integer y Long cortan la parte decimal, y Boolean, Id y Blob ni siquiera son números.",
            "Does it have decimals? Yes. Out go the ones that do not take them: Integer and Long chop the decimals off, and Boolean, Id and Blob are not numbers at all.",
          ),
        },
        {
          out: ["Integer", "Long", "Boolean", "Id", "Blob", "Double"],
          note: pick(
            lang,
            "¿Hace falta exactitud? Es dinero, así que sí. Double aproxima —0.1 + 0.2 no da exactamente 0.3— y en una factura eso se acaba viendo. Fuera Double.",
            "Does it need to be exact? It is money, so yes. Double approximates — 0.1 + 0.2 is not exactly 0.3 — and on an invoice that eventually shows. Out goes Double.",
          ),
        },
        {
          out: ["Integer", "Long", "Boolean", "Id", "Blob", "Double"],
          note: pick(
            lang,
            "Queda Decimal, y es la respuesta: Decimal contractAmount = 24500.75; La regla corta es «dinero siempre Decimal», la misma que ya aplicas cuando eliges Currency en vez de Number.",
            "Decimal is left, and it is the answer: Decimal contractAmount = 24500.75; The short rule is “money is always Decimal”, the same one you apply when you choose Currency over Number.",
          ),
        },
      ],
    },
    {
      label: pick(lang, "Número de empleados", "Employee count"),
      value: "340",
      steps: [
        {
          out: [],
          note: pick(lang, "El dato es 340: cuántos empleados tiene la cuenta.", "The value is 340: how many employees the account has."),
        },
        {
          out: ["Decimal", "Double", "Boolean", "Id", "Blob"],
          note: pick(
            lang,
            "¿Tiene decimales? No: medio empleado no existe. Fuera Decimal y Double, y fuera lo que no es número.",
            "Does it have decimals? No: half an employee does not exist. Out go Decimal and Double, and out goes anything that is not a number.",
          ),
        },
        {
          out: ["Decimal", "Double", "Boolean", "Id", "Blob", "Long"],
          note: pick(
            lang,
            "¿Se pasa de unos 2.100 millones? Ni de lejos. Long existe para milisegundos o identificadores externos enormes; aquí sobra.",
            "Does it go past about 2.1 billion? Not remotely. Long exists for milliseconds or huge external identifiers; here it is overkill.",
          ),
        },
        {
          out: ["Decimal", "Double", "Boolean", "Id", "Blob", "Long"],
          note: pick(
            lang,
            "Integer: Integer employeeCount = 340; Ojo con una trampa que verás en el quiz: entre Integers, 9 / 4 da 2, no 2.25.",
            "Integer: Integer employeeCount = 340; Mind one trap you will meet in the quiz: between Integers, 9 / 4 gives 2, not 2.25.",
          ),
        },
      ],
    },
    {
      label: pick(lang, "¿Cuenta estratégica?", "Key account?"),
      value: "true",
      steps: [
        {
          out: [],
          note: pick(lang, "El dato responde a una pregunta de sí o no: ¿es una cuenta estratégica?", "The value answers a yes/no question: is this a key account?"),
        },
        {
          out: ["Integer", "Long", "Decimal", "Double", "Id", "Blob"],
          note: pick(
            lang,
            "Solo hay dos respuestas posibles, así que ningún tipo numérico encaja. Es el checkbox de Salesforce: Boolean isKeyAccount = true;",
            "There are only two possible answers, so no numeric type fits. It is the Salesforce checkbox: Boolean isKeyAccount = true;",
          ),
        },
        {
          out: ["Integer", "Long", "Decimal", "Double", "Id", "Blob"],
          note: pick(
            lang,
            "Con un matiz que no tiene el checkbox del formato de página: un Boolean de Apex puede valer true, false… o null, si nadie lo ha rellenado todavía. Eso es la lección 3.",
            "With one wrinkle the page-layout checkbox does not have: an Apex Boolean can be true, false… or null, if nobody has filled it in yet. That is lesson 3.",
          ),
        },
      ],
    },
  ];

  const [c, setC] = useState(0);
  const cfg = cases[c];
  const s = useStepper(cfg.steps.length, 2000);
  const st = cfg.steps[s.i];

  return (
    <div className="w-full">
      <Tabs
        items={cases.map((x) => x.label)}
        value={c}
        onChange={(n) => {
          setC(n);
          s.go(0);
        }}
      />
      <p className="t-small mb-3 text-muted">
        {pick(lang, "El dato: ", "The value: ")}
        <code className="font-mono text-[13px] font-semibold text-ink">{cfg.value}</code>
      </p>

      <ul className="flex flex-wrap gap-2">
        {NUM_TYPES.map((t) => {
          const out = st.out.includes(t);
          const winner = s.i === cfg.steps.length - 1 && !out;
          return (
            <li
              key={t}
              className="rounded-full border px-3 py-1 font-mono text-[13px] transition-all duration-300"
              style={{
                borderColor: out ? "var(--c-border)" : winner ? "var(--c-brand)" : "var(--c-border-strong)",
                background: winner ? "var(--c-brand-soft)" : "transparent",
                color: out ? "var(--c-text-faint)" : winner ? "var(--c-brand)" : "var(--c-text)",
                textDecoration: out ? "line-through" : "none",
                fontWeight: winner ? 600 : 400,
              }}
            >
              {t}
            </li>
          );
        })}
      </ul>

      <Note lang={lang} s={s}>
        {st.note}
      </Note>
      <Controls lang={lang} s={s} />
    </div>
  );
}

/* --------------------------------------------------- 4. date vs datetime -- */

export function DateTimePlay({ lang }: P) {
  const tabs: Array<{
    label: string;
    code: string;
    steps: Array<{ note: string; stored?: string; madrid?: string; london?: string }>;
  }> = [
    {
      label: "Datetime",
      code: "Datetime createdAt = Datetime.now();",
      steps: [
        {
          note: pick(
            lang,
            "Un pedido se crea a las 00:30 del 16 de marzo, hora de Madrid. Datetime guarda un instante exacto: día y hora.",
            "An order is created at 00:30 on 16 March, Madrid time. A Datetime stores an exact instant: day and time.",
          ),
          madrid: "16/03 00:30",
        },
        {
          note: pick(
            lang,
            "Salesforce no guarda «las 00:30 de Madrid»: guarda el instante en GMT, que en marzo son 23:30 del día anterior. El dato es uno solo.",
            "Salesforce does not store “00:30 Madrid”: it stores the instant in GMT, which in March is 23:30 the previous day. There is only one value.",
          ),
          stored: "15/03 23:30 GMT",
          madrid: "16/03 00:30",
        },
        {
          note: pick(
            lang,
            "Tu compañero de Londres abre el mismo registro y ve 15/03 23:30. Nadie se ha equivocado: es el mismo instante con otra etiqueta, la de su zona horaria.",
            "Your colleague in London opens the same record and sees 15/03 23:30. Nobody made a mistake: it is the same instant with a different label, the one for their zone.",
          ),
          stored: "15/03 23:30 GMT",
          madrid: "16/03 00:30",
          london: "15/03 23:30",
        },
        {
          note: pick(
            lang,
            "Y aquí aparece el informe que «estaba mal»: agrupado por día, ese pedido cae en el 15 o en el 16 según quién mire. En Apex lo decides tú: createdAt.date() da el día del usuario y createdAt.dateGMT() el de GMT.",
            "And here is the report that was “wrong”: grouped by day, that order lands on the 15th or the 16th depending on who is looking. In Apex you decide: createdAt.date() gives the user's day and createdAt.dateGMT() the GMT one.",
          ),
          stored: "15/03 23:30 GMT",
          madrid: "16/03 00:30",
          london: "15/03 23:30",
        },
      ],
    },
    {
      label: "Date",
      code: "Date closeDate = Date.newInstance(2026, 3, 15);",
      steps: [
        {
          note: pick(
            lang,
            "Una fecha de cierre no es un instante: es un día. Date no guarda hora, y eso es una ventaja, no una carencia.",
            "A close date is not an instant: it is a day. Date stores no time, and that is a feature, not a gap.",
          ),
          stored: "2026-03-15",
        },
        {
          note: pick(
            lang,
            "Sin hora no hay zona horaria que aplicar, así que el 15 de marzo es el 15 de marzo en Madrid, en Londres y en Sídney. Nadie ve un día distinto.",
            "With no time there is no zone to apply, so 15 March is 15 March in Madrid, in London and in Sydney. Nobody sees a different day.",
          ),
          stored: "2026-03-15",
          madrid: "15/03",
          london: "15/03",
        },
        {
          note: pick(
            lang,
            "Regla práctica: fecha de cierre, cumpleaños o vencimiento → Date. Creación de un registro, marca de tiempo o SLA → Datetime. Usar Datetime donde bastaba Date es importar un problema que no tenías.",
            "Rule of thumb: close date, birthday or due date → Date. Record creation, timestamp or SLA → Datetime. Using Datetime where Date was enough imports a problem you did not have.",
          ),
          stored: "2026-03-15",
          madrid: "15/03",
          london: "15/03",
        },
      ],
    },
  ];

  const [t, setT] = useState(0);
  const cfg = tabs[t];
  const s = useStepper(cfg.steps.length, 2100);
  const st = cfg.steps[s.i];

  return (
    <div className="w-full">
      <Tabs
        items={tabs.map((x) => x.label)}
        value={t}
        onChange={(n) => {
          setT(n);
          s.go(0);
        }}
      />
      <div className="rounded-[4px] px-3 py-2.5 font-mono text-[12.5px]" style={codeBox}>
        {cfg.code}
      </div>

      <div className="mt-4">
        <FieldCard
          title={pick(lang, "EL MISMO DATO, TRES LECTURAS", "ONE VALUE, THREE READINGS")}
          rows={[
            { k: pick(lang, "guardado", "stored"), v: st.stored ?? "—", filled: Boolean(st.stored), tone: "brand" },
            { k: pick(lang, "en Madrid", "in Madrid"), v: st.madrid ?? "—", filled: Boolean(st.madrid) },
            { k: pick(lang, "en Londres", "in London"), v: st.london ?? "—", filled: Boolean(st.london), tone: t === 0 ? "warn" : undefined },
          ]}
        />
      </div>

      <Note lang={lang} s={s}>
        {st.note}
      </Note>
      <Controls lang={lang} s={s} />
    </div>
  );
}

/* --------------------------------------------- 10. checkpoint: the flow --- */

export function CheckpointFlowPlay({ lang }: P) {
  const steps: Array<{ t: string; from: string; code: string; note: string }> = [
    {
      t: pick(lang, "Declarar las variables del caso", "Declare the case variables"),
      from: "L1",
      code: "final Decimal TAX_RATE = 0.21;",
      note: pick(
        lang,
        "Se empieza eligiendo tipos: Decimal para el dinero y final para lo que no debe cambiar. Esa decisión de treinta segundos es la que evita que el impuesto se toque por accidente más abajo.",
        "You start by choosing types: Decimal for money and final for what must not change. That thirty-second decision is what stops the tax rate being touched by accident further down.",
      ),
    },
    {
      t: pick(lang, "Limpiar y normalizar el texto", "Clean and normalise the text"),
      from: "L2",
      code: "String cleanName = opp.Name.trim();",
      note: pick(
        lang,
        "El nombre llega con espacios, así que se limpia con un método antes de usarlo. Si el dato viniera de un formulario, aquí es donde se encadenarían también toLowerCase() o capitalize().",
        "The name arrives with spaces, so a method cleans it before use. If the value came from a form, this is where you would also chain toLowerCase() or capitalize().",
      ),
    },
    {
      t: pick(lang, "Comprobar si falta el dato", "Check whether the value is missing"),
      from: pick(lang, "L3 · L4", "L3 · L4"),
      code: "Decimal safeAmount = opp.Amount == null ? 0 : opp.Amount;",
      note: pick(
        lang,
        "El importe está vacío, y esa es la línea que salva la siguiente: sin el operador condicional, multiplicar null por el impuesto lanzaría NullPointerException y la ficha no se generaría para nadie.",
        "The amount is empty, and this is the line that saves the next one: without the conditional operator, multiplying null by the tax would throw NullPointerException and nobody would get a summary.",
      ),
    },
    {
      t: pick(lang, "Leer campos del registro", "Read fields from the record"),
      from: "L3",
      code: "String displayRegion = String.isBlank(customer.Region__c) ? 'Sin región' : customer.Region__c;",
      note: pick(
        lang,
        "Los datos salen de registros en memoria, no de variables sueltas: customer.Region__c es «el campo Region__c del cliente», con __c porque es personalizado. Y se comprueba con isBlank, que cubre null, vacío y espacios.",
        "The data comes from in-memory records, not loose variables: customer.Region__c is “the customer's Region__c field”, with __c because it is custom. And it is checked with isBlank, which covers null, empty and spaces.",
      ),
    },
    {
      t: pick(lang, "Buscar en una colección", "Look it up in a collection"),
      from: "L5",
      code: "Decimal regionQuota = quotaByRegion.containsKey(displayRegion) ? quotaByRegion.get(displayRegion) : 0;",
      note: pick(
        lang,
        "El Map responde «¿cuál es la cuota de esta región?» sin recorrer nada, como un BUSCARV. Y se pregunta antes con containsKey(), porque get() con una clave que no existe devuelve null y ese null acabaría en una cuenta.",
        "The Map answers “what is this region's quota?” without scanning anything, like a VLOOKUP. And containsKey() asks first, because get() with a missing key returns null and that null would end up in a calculation.",
      ),
    },
    {
      t: pick(lang, "Convertir para mostrar y fechar", "Convert to display and date it"),
      from: pick(lang, "L4 · L2", "L4 · L2"),
      code: "summaryLines.add(String.valueOf(amountWithTax.setScale(2)));",
      note: pick(
        lang,
        "Último paso: el número se redondea a dos decimales y se convierte a texto —anidado, de dentro hacia fuera— para poder mostrarlo. Y los días que faltan salen de Date.today().daysBetween(opp.CloseDate).",
        "Last step: the number is rounded to two decimals and converted to text — nested, inside out — so it can be displayed. And the remaining days come from Date.today().daysBetween(opp.CloseDate).",
      ),
    },
  ];

  const s = useStepper(steps.length, 2400);
  const st = steps[s.i];
  const ROW = 44;

  return (
    <div className="w-full">
      <div className="relative pl-9">
        <div
          aria-hidden
          className="absolute left-[13px] top-[10px] w-[2px] rounded-full"
          style={{ height: (steps.length - 1) * ROW + 18, background: "var(--c-border)" }}
        />
        <div
          aria-hidden
          className="absolute left-0 top-0 grid h-[38px] w-[28px] place-items-center"
          style={{ transform: `translateY(${s.i * ROW}px)`, transition: "transform 0.45s cubic-bezier(.3,.7,.3,1)" }}
        >
          <span
            className="block h-[14px] w-[14px] rounded-full"
            style={{ background: "var(--c-brand)", boxShadow: "0 0 0 5px var(--c-brand-soft)" }}
          />
        </div>

        <ol className="space-y-[6px]">
          {steps.map((x, n) => {
            const state = n === s.i ? "cur" : n < s.i ? "done" : "next";
            return (
              <li key={n} aria-current={state === "cur" ? "step" : undefined}>
                <button
                  type="button"
                  onClick={() => s.go(n)}
                  className="flex h-[38px] w-full items-center gap-2.5 rounded-[4px] border px-3 text-left transition-colors"
                  style={{
                    borderColor: state === "cur" ? "var(--c-brand)" : "var(--c-border)",
                    background: state === "cur" ? "var(--c-brand-soft)" : "transparent",
                    color: state === "next" ? "var(--c-text)" : state === "done" ? "var(--c-text-muted)" : "var(--c-heading)",
                  }}
                >
                  <span className="t-micro w-5 shrink-0 tabular-nums" style={{ color: "var(--c-text-faint)" }}>
                    {state === "done" ? "✓" : n + 1}
                  </span>
                  <span className="t-small min-w-0 flex-1 truncate" style={{ fontWeight: state === "cur" ? 600 : 400 }}>
                    {x.t}
                  </span>
                  <span className="t-micro shrink-0 font-mono" style={{ color: "var(--c-text-faint)" }}>
                    {x.from}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[4px] px-3 py-2.5" style={codeBox}>
        <code key={s.i} className="diag-pop block whitespace-pre font-mono text-[12.5px]">
          {st.code}
        </code>
      </div>

      <Note lang={lang} s={s}>
        {st.note}
      </Note>
      <Controls lang={lang} s={s} />
    </div>
  );
}

/* ------------------------------------ 11. checkpoint: formula vs Apex ----- */

export function FormulaVsApexPlay({ lang }: P) {
  const rows: Array<{ k: string; formula: string; apex: string; note: string }> = [
    {
      k: pick(lang, "Dónde vive", "Where it lives"),
      formula: pick(lang, "En un campo del objeto", "In a field on the object"),
      apex: pick(lang, "En clases y triggers", "In classes and triggers"),
      note: pick(
        lang,
        "Una fórmula pertenece a un objeto y solo existe dentro de él. Apex vive aparte, en archivos que pueden tocar cualquier objeto de la org.",
        "A formula belongs to one object and only exists inside it. Apex lives apart, in files that can touch any object in the org.",
      ),
    },
    {
      k: pick(lang, "Cuándo corre", "When it runs"),
      formula: pick(lang, "Al leer el registro", "When the record is read"),
      apex: pick(lang, "Cuando tú decides", "When you decide"),
      note: pick(
        lang,
        "La fórmula se recalcula sola cada vez que alguien mira el registro. Apex corre cuando tú lo enganchas: al guardar, desde un botón, a una hora fijada. Eso es poder y también responsabilidad.",
        "A formula recalculates by itself every time somebody looks at the record. Apex runs where you hook it: on save, from a button, at a scheduled time. That is power and also responsibility.",
      ),
    },
    {
      k: pick(lang, "Qué guarda", "What it stores"),
      formula: pick(lang, "Nada: se recalcula siempre", "Nothing: always recalculated"),
      apex: pick(lang, "Variables, colecciones, estado", "Variables, collections, state"),
      note: pick(
        lang,
        "La fórmula no tiene memoria: cada lectura empieza de cero. Apex sí: puede acumular en una List, contar en un Map y arrastrar resultados de una línea a la siguiente. Todo el Módulo 1 va de eso.",
        "A formula has no memory: every read starts from scratch. Apex does: it can accumulate in a List, count in a Map and carry results from one line to the next. The whole of Module 1 is about that.",
      ),
    },
    {
      k: pick(lang, "Cuántos registros", "How many records"),
      formula: pick(lang, "Uno, el suyo", "One, its own"),
      apex: pick(lang, "200 de golpe si hace falta", "200 at once if needed"),
      note: pick(
        lang,
        "Una fórmula solo se ve a sí misma. Apex recibe lotes: cuando llegas a triggers, el código se ejecuta con 200 registros a la vez y tu forma de escribirlo decide si la org aguanta.",
        "A formula only sees itself. Apex receives batches: by the time you reach triggers, your code runs with 200 records at once and how you write it decides whether the org holds up.",
      ),
    },
    {
      k: pick(lang, "Puede escribir", "Can it write"),
      formula: pick(lang, "No", "No"),
      apex: pick(lang, "Sí, con DML", "Yes, with DML"),
      note: pick(
        lang,
        "Esta es la frontera de verdad. Una fórmula solo muestra; Apex puede crear, modificar y borrar registros. Por eso en el Módulo 1 todavía no has guardado nada: primero hay que saber manejar los datos en la mano.",
        "This is the real border. A formula only displays; Apex can create, change and delete records. That is why you have saved nothing yet in Module 1: first you learn to handle the data in your hand.",
      ),
    },
  ];

  const s = useStepper(rows.length, 2300);

  return (
    <div className="w-full">
      <div className="grid grid-cols-[1fr_1fr] gap-2 sm:grid-cols-[120px_1fr_1fr]">
        <p className="t-micro hidden font-semibold tracking-[0.06em] text-faint sm:block" />
        <p className="t-micro rounded-[4px] px-2 py-1.5 text-center font-semibold" style={{ background: "var(--c-surface-2)", color: "var(--c-text)" }}>
          {pick(lang, "CAMPO FÓRMULA", "FORMULA FIELD")}
        </p>
        <p className="t-micro rounded-[4px] px-2 py-1.5 text-center font-semibold" style={{ background: "var(--c-brand-soft)", color: "var(--c-brand)" }}>
          APEX
        </p>

        {rows.slice(0, s.i + 1).map((r, n) => (
          <Fragment key={r.k}>
            <p className="t-micro col-span-2 pt-2 text-faint sm:col-span-1 sm:pt-3">{r.k}</p>
            <p
              className="t-small diag-pop rounded-[4px] border px-2.5 py-2"
              style={{ borderColor: "var(--c-border)", opacity: n === s.i ? 1 : 0.75 }}
            >
              {r.formula}
            </p>
            <p
              className="t-small diag-pop rounded-[4px] border px-2.5 py-2"
              style={{
                borderColor: n === s.i ? "var(--c-brand)" : "var(--c-border)",
                background: n === s.i ? "var(--c-brand-soft)" : "transparent",
                opacity: n === s.i ? 1 : 0.75,
              }}
            >
              {r.apex}
            </p>
          </Fragment>
        ))}
      </div>

      <Note lang={lang} s={s}>
        {rows[s.i].note}
      </Note>
      <Controls lang={lang} s={s} />
    </div>
  );
}

/* ------------------------------------- 12. checkpoint: what needs what ---- */

export function ModuleOneDepsPlay({ lang }: P) {
  const layers: Array<{ items: string[]; note: string }> = [
    {
      items: [pick(lang, "1 · Variables", "1 · Variables")],
      note: pick(
        lang,
        "Todo arranca aquí: sin declarar una variable no hay dónde meter nada. Es el «elige el tipo» del asistente de campo, y ninguna de las otras piezas del módulo se sostiene sin esto.",
        "Everything starts here: without declaring a variable there is nowhere to put anything. It is the wizard's “choose the type”, and none of the module's other pieces stands without it.",
      ),
    },
    {
      items: [
        pick(lang, "1 · Números y Boolean", "1 · Numbers & Boolean"),
        pick(lang, "2 · String y métodos", "2 · String & methods"),
        pick(lang, "2 · Fechas", "2 · Dates"),
      ],
      note: pick(
        lang,
        "Los tipos que vas a usar cada día, con sus métodos. Se pueden estudiar en cualquier orden entre ellos: ninguno depende de los otros dos.",
        "The types you will use daily, with their methods. They can be studied in any order among themselves: none depends on the other two.",
      ),
    },
    {
      items: [pick(lang, "3 · sObjects", "3 · sObjects")],
      note: pick(
        lang,
        "Aquí se juntan: un registro es una caja llena de esos tipos. account.Name es un String, account.AnnualRevenue es un Decimal y account.CloseDate es una Date. Por eso sObjects va después y no antes.",
        "This is where they meet: a record is a box full of those types. account.Name is a String, account.AnnualRevenue is a Decimal and account.CloseDate is a Date. That is why sObjects comes after, not before.",
      ),
    },
    {
      items: [pick(lang, "3 · Null", "3 · Null")],
      note: pick(
        lang,
        "Y en cuanto lees campos de un registro aparece el campo vacío. Null tiene que ir justo aquí: antes no tendría sentido y después llegaría tarde, porque todo lo que viene a continuación necesita protegerse de él.",
        "And as soon as you read a record's fields, the empty field turns up. Null has to sit exactly here: earlier it would make no sense and later it would arrive too late, because everything that follows needs protection from it.",
      ),
    },
    {
      items: [
        pick(lang, "4 · Operadores", "4 · Operators"),
        pick(lang, "5 · Colecciones", "5 · Collections"),
        pick(lang, "4 · Casting", "4 · Casting"),
      ],
      note: pick(
        lang,
        "Las tres últimas usan null constantemente: el && que evalúa en corto, el get() de un Map que devuelve null, y la conversión de un texto que podría no existir. Por eso están al final, y por eso el checkpoint las mezcla todas.",
        "The last three use null constantly: the short-circuiting &&, a Map's get() returning null, and converting text that might not be there. That is why they come last, and why the checkpoint mixes all of them.",
      ),
    },
  ];

  const s = useStepper(layers.length, 2300);

  return (
    <div className="w-full">
      <ol className="space-y-2">
        {layers.slice(0, s.i + 1).map((l, n) => (
          <li key={n}>
            {n > 0 && (
              <p aria-hidden className="mb-1 text-center text-faint">
                ↓
              </p>
            )}
            <ul className="flex flex-wrap justify-center gap-2">
              {l.items.map((it) => (
                <li
                  key={it}
                  className="t-small diag-pop rounded-[4px] border px-3 py-2"
                  style={{
                    borderColor: n === s.i ? "var(--c-brand)" : "var(--c-border)",
                    background: n === s.i ? "var(--c-brand-soft)" : "transparent",
                    color: n === s.i ? "var(--c-brand)" : "var(--c-text)",
                    fontWeight: n === s.i ? 600 : 400,
                  }}
                >
                  {it}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <Note lang={lang} s={s}>
        {layers[s.i].note}
      </Note>
      <Controls lang={lang} s={s} />
    </div>
  );
}
