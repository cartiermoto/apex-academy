/**
 * Concept memory for Module 5 (OOP): six questions, the flashcards that train
 * them and the "write it from memory" drills.
 *
 * Every card and drill has an id that starts with its module id, because its
 * answers live in the same history as the quiz answers (see lib/memory.ts) and
 * "reset this module" clears that history by prefix.
 */
import type { Check, L, Lesson, Module } from "@/lib/types";
import { course } from "./course";

export type AreaId = "shape" | "birth" | "access" | "shared" | "family" | "contract";

export interface ConceptArea {
  id: AreaId;
  n: number;
  question: L;
  concept: L;
  /** how the question shows up in the renewal quote the module builds */
  inCase: L;
}

export interface ConceptCard {
  id: string;
  lessonId: string;
  area: AreaId;
  /** the front: a problem to solve, never "define X" */
  question: L;
  answer: L;
  code?: string;
  /** the same idea in an Admin's words */
  admin: L;
}

export interface RecallDrill {
  id: string;
  lessonId: string;
  area: AreaId;
  title: L;
  /**
   * Apex with blanks: {{1|text}} is hidden from level 1, {{2|text}} from level
   * 2. "||" separates equally valid answers; the first one is the model.
   */
  code: string;
  /** level 3: what to write, without showing any of it */
  brief: L[];
  checks: Check[];
}

export const AREAS: ConceptArea[] = [
  {
    id: "shape",
    n: 1,
    question: { es: "¿Qué forma tiene?", en: "What shape does it have?" },
    concept: { es: "Clase, objeto, referencia, enum y clase interna", en: "Class, object, reference, enum and inner class" },
    inCase: {
      es: "WorkTicket define qué es un parte de horas. Cada new crea uno distinto.",
      en: "WorkTicket defines what a work ticket is. Each new creates a different one.",
    },
  },
  {
    id: "birth",
    n: 2,
    question: { es: "¿Con qué datos nace?", en: "What data is it born with?" },
    concept: { es: "Constructor y this", en: "Constructor and this" },
    inCase: {
      es: "Un plan Gold nace ya con sus 40 horas, su fecha de inicio y su lista de contactos.",
      en: "A Gold plan is born with its 40 hours, its start date and its contact list.",
    },
  },
  {
    id: "access",
    n: 3,
    question: { es: "¿Quién puede tocarlo?", en: "Who can touch it?" },
    concept: { es: "private, public y private set", en: "private, public and private set" },
    inCase: {
      es: "Todos leen el subtotal, pero solo cambia al añadir una línea válida.",
      en: "Everyone reads the subtotal, but it only changes when a valid line is added.",
    },
  },
  {
    id: "shared",
    n: 4,
    question: { es: "¿Es de uno o de todos?", en: "Does it belong to one or to all?" },
    concept: { es: "static", en: "static" },
    inCase: {
      es: "El IVA es el mismo para todos los presupuestos: vive en PricingUtils.",
      en: "VAT is the same for every quote: it lives in PricingUtils.",
    },
  },
  {
    id: "family",
    n: 5,
    question: { es: "¿Es una versión especial de otro?", en: "Is it a special version of another?" },
    concept: { es: "Herencia, abstract y override", en: "Inheritance, abstract and override" },
    inCase: {
      es: "El plan Premium es un plan de soporte con gestor propio.",
      en: "The Premium plan is a support plan with its own account manager.",
    },
  },
  {
    id: "contract",
    n: 6,
    question: { es: "¿Qué sabe hacer, sea lo que sea?", en: "What can it do, whatever it is?" },
    concept: { es: "Interfaz y polimorfismo", en: "Interface and polymorphism" },
    inCase: {
      es: "Horas y soporte no se parecen, pero los dos saben decir cuánto cuestan: son Billable.",
      en: "Hours and support are nothing alike, but both can say what they cost: they are Billable.",
    },
  },
];

/* ---------------------------------------------------------------- cards -- */

export const CARDS: ConceptCard[] = [
  {
    id: "m05-c01",
    lessonId: "m05-l01",
    area: "shape",
    question: {
      es: "Northwind tiene 200 partes de horas. ¿Cuántas clases escribes y cuántos objetos hay?",
      en: "Northwind has 200 work tickets. How many classes do you write, and how many objects are there?",
    },
    answer: {
      es: "Una clase y 200 objetos. La clase es el molde; cada new fabrica un objeto con sus propios valores.",
      en: "One class and 200 objects. The class is the mould; each new makes an object with its own values.",
    },
    code: "WorkTicket setup = new WorkTicket();\nWorkTicket training = new WorkTicket();",
    admin: {
      es: "La clase es la definición en Object Manager. Cada objeto es un registro.",
      en: "The class is the definition in Object Manager. Each object is a record.",
    },
  },
  {
    id: "m05-c02",
    lessonId: "m05-l01",
    area: "shape",
    question: {
      es: "Quieres un método que calcule un coste. ¿Qué tres cosas declara su primera línea, además de public?",
      en: "You want a method that works out a cost. Which three things does its first line declare, besides public?",
    },
    answer: {
      es: "Lo que devuelve (Decimal), su nombre (cost) y lo que necesita recibir entre paréntesis. Si no devuelve nada, se escribe void.",
      en: "What it returns (Decimal), its name (cost) and what it needs to receive in brackets. If it returns nothing, you write void.",
    },
    code: "public Decimal cost(Decimal hourlyRate) {\n    return hoursSpent * hourlyRate;\n}",
    admin: {
      es: "Es como un subflow: tiene nombre, variables de entrada y una variable de salida.",
      en: "It is like a subflow: a name, input variables and an output variable.",
    },
  },
  {
    id: "m05-c03",
    lessonId: "m05-l02",
    area: "shape",
    question: {
      es: "Escribes renewal = won; y después cambias renewal.StageName. ¿Qué le pasa a won?",
      en: "You write renewal = won; and then change renewal.StageName. What happens to won?",
    },
    answer: {
      es: "También cambia. No hay dos oportunidades: hay dos variables que apuntan al mismo objeto. Cuenta los new y sabrás cuántos objetos hay.",
      en: "It changes too. There are not two opportunities: there are two variables pointing at the same object. Count the new keywords and you know how many objects there are.",
    },
    code: "Opportunity renewal = won;\nrenewal.StageName = 'Prospecting';\nSystem.debug(won.StageName); // Prospecting",
    admin: {
      es: "Es el mismo registro abierto en dos pestañas del navegador.",
      en: "It is the same record open in two browser tabs.",
    },
  },
  {
    id: "m05-c04",
    lessonId: "m05-l02",
    area: "shape",
    question: {
      es: "¿Cómo preparas la renovación a partir de la oportunidad ganada sin tocar la original?",
      en: "How do you prepare the renewal from the won opportunity without touching the original?",
    },
    answer: {
      es: "Con clone(): fabrica otro objeto con los mismos valores. A partir de ahí, cambiar uno no toca el otro.",
      en: "With clone(): it makes another object with the same values. From then on, changing one leaves the other alone.",
    },
    code: "Opportunity renewal = won.clone();\nrenewal.StageName = 'Prospecting';",
    admin: {
      es: "Es el botón Clonar de un registro.",
      en: "It is the Clone button on a record.",
    },
  },
  {
    id: "m05-c05",
    lessonId: "m05-l11",
    area: "shape",
    question: {
      es: "El estado solo puede ser borrador, enviado o aceptado. ¿Cómo consigues que una errata ni siquiera se pueda guardar?",
      en: "The status can only be draft, sent or accepted. How do you make sure a typo cannot even be saved?",
    },
    answer: {
      es: "Con un enum: una lista cerrada de valores. Si escribes uno que no existe, la clase no compila. Con un String, la errata sería un fallo silencioso.",
      en: "With an enum: a closed list of values. If you write one that does not exist, the class does not compile. With a String, the typo would be a silent bug.",
    },
    code: "public enum QuoteStatus { DRAFT, SENT, ACCEPTED }\n\nstatus = QuoteStatus.SENT;",
    admin: {
      es: "Es un picklist restringido, vigilado por el compilador.",
      en: "It is a restricted picklist, watched by the compiler.",
    },
  },
  {
    id: "m05-c06",
    lessonId: "m05-l11",
    area: "shape",
    question: {
      es: "Una línea solo tiene sentido dentro de su presupuesto. ¿Dónde declaras su clase y cómo la nombras desde fuera?",
      en: "A line only makes sense inside its quote. Where do you declare its class, and how do you name it from outside?",
    },
    answer: {
      es: "Dentro de las llaves de RenewalQuote, como clase interna. Desde fuera se escribe RenewalQuote.Line.",
      en: "Inside the braces of RenewalQuote, as an inner class. From outside you write RenewalQuote.Line.",
    },
    code: "public class RenewalQuote {\n    public class Line {\n        public String label;\n    }\n}\n\nRenewalQuote.Line first = new RenewalQuote.Line();",
    admin: {
      es: "Se parece a un detalle en una relación principal-detalle: no existe por su cuenta.",
      en: "It resembles the detail side of a master-detail relationship: it does not exist on its own.",
    },
  },
  {
    id: "m05-c07",
    lessonId: "m05-l11",
    area: "shape",
    question: {
      es: "Una pantalla necesita una casilla «seleccionada» junto a cada cuenta, pero Account no tiene ese campo. ¿Qué haces?",
      en: "A screen needs a “selected” checkbox next to each account, but Account has no such field. What do you do?",
    },
    answer: {
      es: "Un wrapper: una clase pequeña que junta el registro y la casilla. Así no ensucias el objeto Account con un campo que solo usa una pantalla.",
      en: "A wrapper: a small class that holds the record and the checkbox together. That way you do not clutter Account with a field only one screen uses.",
    },
    code: "public class Row {\n    public Boolean selected = false;\n    public Account record;\n}",
    admin: {
      es: "Es una fila de informe con columnas que vienen de sitios distintos.",
      en: "It is a report row whose columns come from different places.",
    },
  },
  {
    id: "m05-c08",
    lessonId: "m05-l03",
    area: "birth",
    question: {
      es: "¿Qué código se ejecuta solo al hacer new, y cómo lo reconoces dentro de una clase?",
      en: "Which code runs by itself when you use new, and how do you spot it inside a class?",
    },
    answer: {
      es: "El constructor. Se llama igual que la clase y no lleva tipo de retorno, ni siquiera void.",
      en: "The constructor. It has the same name as the class and no return type, not even void.",
    },
    code: "public SupportPlan(String level) {\n    this.level = level;\n}",
    admin: {
      es: "Es el momento de pulsar Nuevo, cuando algunos campos ya aparecen rellenos.",
      en: "It is the moment you click New and some fields are already filled in.",
    },
  },
  {
    id: "m05-c09",
    lessonId: "m05-l03",
    area: "birth",
    question: {
      es: "Escribes un constructor con parámetros y, de pronto, new SupportPlan() ya no compila. ¿Por qué?",
      en: "You write a constructor with parameters and suddenly new SupportPlan() no longer compiles. Why?",
    },
    answer: {
      es: "Apex solo regala el constructor vacío si no escribes ninguno. Al escribir el tuyo, el vacío desaparece; si lo quieres, lo añades tú.",
      en: "Apex only gives you the empty constructor if you write none. Once you write yours, the empty one is gone; if you want it, you add it yourself.",
    },
    code: "public SupportPlan(String level) { /* … */ }\n\n// también hace falta este para new SupportPlan()\npublic SupportPlan() { /* … */ }",
    admin: {
      es: "Es como marcar un campo como obligatorio: ya no se puede crear el registro sin él.",
      en: "It is like making a field required: you can no longer create the record without it.",
    },
  },
  {
    id: "m05-c10",
    lessonId: "m05-l03",
    area: "birth",
    question: {
      es: "Creas un plan y plan.contacts.add('ana@acme.com') falla con un NullPointerException. ¿Qué olvidó el constructor?",
      en: "You create a plan and plan.contacts.add('ana@acme.com') fails with a NullPointerException. What did the constructor forget?",
    },
    answer: {
      es: "Crear la lista. Declararla no basta: hasta que alguien hace new List<String>(), vale null.",
      en: "Creating the list. Declaring it is not enough: until someone does new List<String>(), it is null.",
    },
    code: "this.contacts = new List<String>();",
    admin: {
      es: "Tener la carpeta apuntada en un papel no es tener la carpeta: primero hay que crearla.",
      en: "Having a folder's name on a sticky note is not having the folder: it has to be created first.",
    },
  },
  {
    id: "m05-c11",
    lessonId: "m05-l04",
    area: "birth",
    question: {
      es: "En el constructor escribes level = level; Compila, pero el atributo sigue en null. ¿Qué falta?",
      en: "In the constructor you write level = level; It compiles, but the attribute is still null. What is missing?",
    },
    answer: {
      es: "this. Sin él, las dos veces hablas del parámetro. this.level es el atributo del objeto que se está creando.",
      en: "this. Without it, both sides mean the parameter. this.level is the attribute of the object being created.",
    },
    code: "public SupportPlan(String level) {\n    this.level = level;\n}",
    admin: {
      es: "this es el $Record de un Flow: el registro actual, sea cual sea.",
      en: "this is the $Record of a Flow: the current record, whichever it is.",
    },
  },
  {
    id: "m05-c12",
    lessonId: "m05-l04",
    area: "birth",
    question: {
      es: "Dos constructores repiten las mismas tres líneas. ¿Cómo haces que uno use al otro?",
      en: "Two constructors repeat the same three lines. How do you make one use the other?",
    },
    answer: {
      es: "Con this(…) en la primera línea. Llama a otro constructor de la misma clase y la lógica queda en un solo sitio.",
      en: "With this(…) on the first line. It calls another constructor of the same class, so the logic lives in one place.",
    },
    code: "public SupportPlan() {\n    this('Basic');\n}",
    admin: {
      es: "Es una acción rápida que abre el mismo formulario con un valor ya puesto.",
      en: "It is a quick action that opens the same form with one value already set.",
    },
  },
  {
    id: "m05-c13",
    lessonId: "m05-l06",
    area: "access",
    question: {
      es: "public Decimal subtotal { get; private set; } ¿Quién puede leerlo y quién puede cambiarlo?",
      en: "public Decimal subtotal { get; private set; } Who can read it and who can change it?",
    },
    answer: {
      es: "Lo lee todo el código de la org. Solo lo cambia la propia clase.",
      en: "All the code in the org can read it. Only the class itself can change it.",
    },
    code: "System.debug(quote.subtotal);   // sí\nquote.subtotal = 0;             // no compila",
    admin: {
      es: "Es un campo de solo lectura para los usuarios, que sí actualiza la automatización.",
      en: "It is a field that is read-only for users but updated by automation.",
    },
  },
  {
    id: "m05-c14",
    lessonId: "m05-l06",
    area: "access",
    question: {
      es: "Nadie debe poder sumar un importe negativo al presupuesto. ¿Qué escribes, además de proteger el subtotal?",
      en: "Nobody should be able to add a negative amount to the quote. What do you write, besides protecting the subtotal?",
    },
    answer: {
      es: "Un método público que comprueba antes de cambiar: la única puerta de entrada. Si el importe no vale, devuelve false y no toca nada.",
      en: "A public method that checks before changing: the only way in. If the amount is not valid, it returns false and touches nothing.",
    },
    code: "public Boolean addLine(Decimal amount) {\n    if (amount == null || amount <= 0) {\n        return false;\n    }\n    subtotal += amount;\n    return true;\n}",
    admin: {
      es: "Es una regla de validación: deja pasar lo correcto y frena lo demás.",
      en: "It is a validation rule: it lets the right values through and stops the rest.",
    },
  },
  {
    id: "m05-c15",
    lessonId: "m05-l06",
    area: "access",
    question: {
      es: "Escribes Decimal hourlyRate; en tu clase, sin nada delante. ¿Quién puede usarlo?",
      en: "You write Decimal hourlyRate; in your class with nothing in front. Who can use it?",
    },
    answer: {
      es: "Solo esa clase: sin modificador, Apex lo trata como private. Lo más cerrado es lo que tienes por defecto.",
      en: "Only that class: with no modifier, Apex treats it as private. You get the most closed option by default.",
    },
    code: "Decimal hourlyRate;           // private\nprivate Decimal hourlyRate;   // lo mismo, más claro",
    admin: {
      es: "Es un campo que nadie ve hasta que le das permiso en Field-Level Security.",
      en: "It is a field nobody sees until you grant it in Field-Level Security.",
    },
  },
  {
    id: "m05-c16",
    lessonId: "m05-l05",
    area: "shared",
    question: {
      es: "El IVA es igual para todos los presupuestos y no debe cambiar. ¿Cómo lo declaras y cómo lo usas desde otra clase?",
      en: "VAT is the same for every quote and must not change. How do you declare it, and how do you use it from another class?",
    },
    answer: {
      es: "Con static final: un solo valor para toda la clase, que no se puede cambiar. Se usa con el nombre de la clase, sin new.",
      en: "With static final: a single value for the whole class that cannot be changed. You use it through the class name, without new.",
    },
    code: "public static final Decimal VAT_RATE = 0.21;\n\nDecimal rate = PricingUtils.VAT_RATE;",
    admin: {
      es: "Es un valor en Custom Metadata: uno para toda la org, no uno por registro.",
      en: "It is a value in Custom Metadata: one for the whole org, not one per record.",
    },
  },
  {
    id: "m05-c17",
    lessonId: "m05-l05",
    area: "shared",
    question: {
      es: "¿Por qué dentro de un método static no puedes usar this?",
      en: "Why can you not use this inside a static method?",
    },
    answer: {
      es: "Porque pertenece a la clase y no a un objeto: no hay ningún «objeto actual». Todo lo que necesita le llega por parámetro.",
      en: "Because it belongs to the class, not to an object: there is no “current object”. Everything it needs arrives as a parameter.",
    },
    code: "public static Decimal withVat(Decimal amount) {\n    return amount * (1 + VAT_RATE);\n}",
    admin: {
      es: "Es un Flow que no parte de un registro: ahí tampoco existe $Record.",
      en: "It is a Flow that does not start from a record: there is no $Record there either.",
    },
  },
  {
    id: "m05-c18",
    lessonId: "m05-l05",
    area: "shared",
    question: {
      es: "Guardas un valor en una variable static. ¿Lo encontrará el siguiente usuario que guarde un registro?",
      en: "You store a value in a static variable. Will the next user who saves a record find it?",
    },
    answer: {
      es: "No. En Apex, una variable static vive lo que dura la transacción. El siguiente guardado empieza de cero.",
      en: "No. In Apex, a static variable lives as long as the transaction. The next save starts from scratch.",
    },
    admin: {
      es: "Es una variable de Flow: se pierde al terminar la ejecución. Para que dure, hay que guardarlo en un registro.",
      en: "It is a Flow variable: it is gone when the run ends. To make it last, you store it in a record.",
    },
  },
  {
    id: "m05-c19",
    lessonId: "m05-l07",
    area: "family",
    question: {
      es: "El plan Premium es un plan de soporte con extras. ¿Qué palabra pones en el padre y cuál en la hija?",
      en: "The Premium plan is a support plan with extras. Which word goes in the parent and which in the child?",
    },
    answer: {
      es: "virtual en el padre, para permitir que lo amplíen, y extends en la hija. Sin virtual, no compila.",
      en: "virtual in the parent, to allow it to be extended, and extends in the child. Without virtual, it does not compile.",
    },
    code: "public virtual class SupportPlan { /* … */ }\n\npublic class PremiumSupportPlan extends SupportPlan { /* … */ }",
    admin: {
      es: "Un objeto personalizado ya trae Name, OwnerId y CreatedDate; tú solo añades lo que lo hace distinto.",
      en: "A custom object already comes with Name, OwnerId and CreatedDate; you only add what makes it different.",
    },
  },
  {
    id: "m05-c20",
    lessonId: "m05-l07",
    area: "family",
    question: {
      es: "El constructor de SupportPlan pide un nivel. ¿Cómo se lo da PremiumSupportPlan al nacer?",
      en: "The SupportPlan constructor asks for a level. How does PremiumSupportPlan provide it when it is born?",
    },
    answer: {
      es: "Con super('Gold') en la primera línea de su constructor. Los constructores no se heredan: la hija escribe el suyo y llama al del padre.",
      en: "With super('Gold') on the first line of its constructor. Constructors are not inherited: the child writes its own and calls the parent's.",
    },
    code: "public PremiumSupportPlan(String accountManager) {\n    super('Gold');\n    this.accountManager = accountManager;\n}",
    admin: {
      es: "Primero se rellenan los campos comunes y después los que solo tiene el Premium.",
      en: "First the common fields are filled in, then the ones only Premium has.",
    },
  },
  {
    id: "m05-c21",
    lessonId: "m05-l07",
    area: "family",
    question: {
      es: "Un presupuesto tiene líneas. ¿Debe RenewalQuote heredar de Line? ¿Cómo lo decides?",
      en: "A quote has lines. Should RenewalQuote inherit from Line? How do you decide?",
    },
    answer: {
      es: "No. Se hereda solo si puedes decir «es un»: un Premium es un plan. Un presupuesto no es una línea, tiene líneas: eso es un atributo.",
      en: "No. You inherit only if you can say “is a”: a Premium is a plan. A quote is not a line, it has lines: that is an attribute.",
    },
    code: "private List<Line> lines;",
    admin: {
      es: "«Tiene» es una related list. «Es un» es compartir la misma definición.",
      en: "“Has” is a related list. “Is a” is sharing the same definition.",
    },
  },
  {
    id: "m05-c22",
    lessonId: "m05-l08",
    area: "family",
    question: {
      es: "Cada descuento se calcula a su manera, y nadie debe poder crear un «descuento» a secas. ¿Qué escribes en el padre?",
      en: "Each discount is worked out in its own way, and nobody should be able to create a plain “discount”. What do you write in the parent?",
    },
    answer: {
      es: "Una clase abstract con un método abstract sin cuerpo. new Discount() no compila y cada hija está obligada a escribir su apply().",
      en: "An abstract class with an abstract method that has no body. new Discount() does not compile, and each child must write its own apply().",
    },
    code: "public abstract class Discount {\n    public abstract Decimal apply(Decimal amount);\n}",
    admin: {
      es: "Es Activity: nunca creas una Activity a secas, creas una Task o un Event.",
      en: "It is Activity: you never create a plain Activity, you create a Task or an Event.",
    },
  },
  {
    id: "m05-c23",
    lessonId: "m05-l08",
    area: "family",
    question: {
      es: "¿Qué le dice a la hija un método virtual, y qué le dice uno abstract?",
      en: "What does a virtual method tell the child, and what does an abstract one tell it?",
    },
    answer: {
      es: "virtual: «aquí tienes una versión, cámbiala si quieres». abstract: «no hay versión, tienes que escribirla tú». En los dos casos, la hija pone override.",
      en: "virtual: “here is a version, change it if you like”. abstract: “there is no version, you must write it”. In both cases the child writes override.",
    },
    code: "public virtual String describe() { return label; }\npublic abstract Decimal apply(Decimal amount);",
    admin: {
      es: "virtual es un valor por defecto que puedes cambiar; abstract es un campo obligatorio y vacío.",
      en: "virtual is a default value you can change; abstract is a required field left blank.",
    },
  },
  {
    id: "m05-c24",
    lessonId: "m05-l09",
    area: "family",
    question: {
      es: "Sobrecargar y sobrescribir suenan igual. ¿Dónde vive cada una y qué cambia?",
      en: "Overloading and overriding sound alike. Where does each one live, and what changes?",
    },
    answer: {
      es: "Sobrecarga: mismo nombre y distintos parámetros, normalmente en la misma clase. Sobrescritura: mismos parámetros, en una clase hija y con override.",
      en: "Overloading: same name, different parameters, usually in the same class. Overriding: same parameters, in a child class, with override.",
    },
    code: "// sobrecarga\nformat(amount)\nformat(amount, 'USD')\n\n// sobrescritura\npublic override String describe() { /* … */ }",
    admin: {
      es: "Sobrecarga: «Nuevo contacto» desde la pestaña o desde una cuenta. Sobrescritura: un Record Type que cambia el page layout por defecto.",
      en: "Overloading: “New Contact” from the tab or from an account. Overriding: a Record Type that replaces the default page layout.",
    },
  },
  {
    id: "m05-c25",
    lessonId: "m05-l09",
    area: "family",
    question: {
      es: "SupportPlan plan = new PremiumSupportPlan('Laura Gómez'); Al llamar a plan.describe(), ¿qué versión se ejecuta?",
      en: "SupportPlan plan = new PremiumSupportPlan('Laura Gómez'); When you call plan.describe(), which version runs?",
    },
    answer: {
      es: "La del Premium. Manda el objeto que creó el new, no el tipo de la variable.",
      en: "The Premium one. What counts is the object that new created, not the type of the variable.",
    },
    code: "SupportPlan plan = new PremiumSupportPlan('Laura Gómez');\nplan.describe();   // la versión de PremiumSupportPlan",
    admin: {
      es: "En la lista de Activities, cada fila se abre como lo que es de verdad: una Task o un Event.",
      en: "In the Activities list, each row opens as what it really is: a Task or an Event.",
    },
  },
  {
    id: "m05-c26",
    lessonId: "m05-l10",
    area: "contract",
    question: {
      es: "Horas y planes no se parecen en nada, pero los dos saben decir cuánto cuestan. ¿Cómo los metes en la misma lista?",
      en: "Hours and plans are nothing alike, but both can say what they cost. How do you put them in the same list?",
    },
    answer: {
      es: "Con una interfaz: declara el método que los dos cumplen, y la lista es de ese tipo. Cada clase promete tenerlo con implements.",
      en: "With an interface: it declares the method both provide, and the list is of that type. Each class promises to have it with implements.",
    },
    code: "public interface Billable {\n    Decimal cost(Decimal hourlyRate);\n}\n\nList<Billable> items = new List<Billable>{ setup, plan };",
    admin: {
      es: "Es el desplegable de Schedule Apex: solo muestra las clases que cumplen el contrato Schedulable.",
      en: "It is the Schedule Apex picker: it only shows the classes that meet the Schedulable contract.",
    },
  },
  {
    id: "m05-c27",
    lessonId: "m05-l10",
    area: "contract",
    question: {
      es: "Varias clases tienen que hacer lo mismo. ¿Cuándo eliges una interfaz y cuándo una clase abstracta?",
      en: "Several classes have to do the same thing. When do you choose an interface and when an abstract class?",
    },
    answer: {
      es: "Interfaz si solo comparten lo que saben hacer. Clase abstracta si además comparten código o atributos. Una clase puede cumplir varias interfaces, pero solo tiene un padre.",
      en: "An interface if they only share what they can do. An abstract class if they also share code or attributes. A class can meet several interfaces, but it has only one parent.",
    },
    code: "public class WorkTicket implements Billable { /* … */ }\npublic class FixedDiscount extends Discount { /* … */ }",
    admin: {
      es: "Una interfaz es una certificación que puede tener cualquiera. Una clase abstracta es la familia de la que vienes.",
      en: "An interface is a certification anyone can hold. An abstract class is the family you come from.",
    },
  },
  {
    id: "m05-c28",
    lessonId: "m05-l10",
    area: "contract",
    question: {
      es: "Mañana Northwind también quiere cobrar formaciones. ¿Qué cambias en el bucle que suma el presupuesto?",
      en: "Tomorrow Northwind also wants to bill training courses. What do you change in the loop that adds up the quote?",
    },
    answer: {
      es: "Nada. Escribes una clase nueva que implementa Billable y la metes en la lista. El bucle solo pide cost() y cada objeto responde a su manera.",
      en: "Nothing. You write a new class that implements Billable and put it in the list. The loop only asks for cost(), and each object answers in its own way.",
    },
    code: "for (Billable item : items) {\n    subtotal += item.cost(95);\n}",
    admin: {
      es: "Es un enchufe: da igual qué aparato conectes, la pared no cambia.",
      en: "It is a socket: whatever you plug in, the wall stays the same.",
    },
  },
];

/* --------------------------------------------------------------- drills -- */

const check = (id: string, es: string, en: string, pattern: string): Check => ({
  id,
  label: { es, en },
  rule: { op: "match", pattern },
});

/** Two operands in either order: hoursSpent * hourlyRate or the reverse. */
const HOURS_BY_RATE =
  "return\\s+\\(?\\s*(?:(?:this\\.)?hoursSpent\\s*\\*\\s*hourlyRate|hourlyRate\\s*\\*\\s*(?:this\\.)?hoursSpent)\\s*\\)?\\s*;";

export const DRILLS: RecallDrill[] = [
  {
    id: "m05-w01",
    lessonId: "m05-l01",
    area: "shape",
    title: { es: "Una clase con un método", en: "A class with a method" },
    code: `public {{1|class}} WorkTicket {
    public String subject;
    public {{2|Decimal}} hoursSpent;

    public {{1|Decimal}} cost({{2|Decimal hourlyRate}}) {
        {{1|return}} {{2|hoursSpent * hourlyRate||hourlyRate * hoursSpent||this.hoursSpent * hourlyRate}};
    }
}`,
    brief: [
      { es: "Una clase pública llamada WorkTicket.", en: "A public class called WorkTicket." },
      { es: "Dos atributos públicos: subject (texto) y hoursSpent (número con decimales).", en: "Two public attributes: subject (text) and hoursSpent (number with decimals)." },
      { es: "Un método público cost que recibe hourlyRate y devuelve las horas por la tarifa.", en: "A public method cost that receives hourlyRate and returns the hours times the rate." },
    ],
    checks: [
      check("c1", "La clase pública WorkTicket", "The public class WorkTicket", "public\\s+(?:(?:with|without|inherited)\\s+sharing\\s+)?class\\s+WorkTicket\\s*\\{"),
      check("c2", "Los atributos subject y hoursSpent, con su tipo", "The attributes subject and hoursSpent, with their type", "(?=[\\s\\S]*public\\s+String\\s+subject\\b)(?=[\\s\\S]*public\\s+Decimal\\s+hoursSpent\\b)"),
      check("c3", "El método cost: qué devuelve y qué recibe", "The method cost: what it returns and what it receives", "public\\s+Decimal\\s+cost\\s*\\(\\s*Decimal\\s+hourlyRate\\s*\\)\\s*\\{"),
      check("c4", "Devuelve las horas por la tarifa", "It returns the hours times the rate", HOURS_BY_RATE),
    ],
  },
  {
    id: "m05-w02",
    lessonId: "m05-l04",
    area: "birth",
    title: { es: "Un constructor que llama a otro", en: "A constructor that calls another" },
    code: `public class SupportPlan {
    public String level;
    public List<String> contacts;

    public {{1|SupportPlan}}(String level) {
        {{1|this}}.level = level;
        {{2|this.contacts||contacts}} = {{1|new}} {{2|List<String>()}};
    }

    public {{2|SupportPlan()}} {
        {{2|this('Basic')}};
    }
}`,
    brief: [
      { es: "La clase pública SupportPlan, con los atributos públicos level (texto) y contacts (lista de textos).", en: "The public class SupportPlan, with the public attributes level (text) and contacts (list of texts)." },
      { es: "Un constructor que recibe level, lo guarda en el atributo del mismo nombre y crea la lista vacía.", en: "A constructor that receives level, stores it in the attribute of the same name and creates the empty list." },
      { es: "Un segundo constructor sin parámetros que reutiliza el primero con el nivel 'Basic'.", en: "A second constructor without parameters that reuses the first one with the level 'Basic'." },
    ],
    checks: [
      check("c1", "Los atributos level y contacts", "The attributes level and contacts", "(?=[\\s\\S]*public\\s+String\\s+level\\s*;)(?=[\\s\\S]*public\\s+List\\s*<\\s*String\\s*>\\s+contacts\\b)"),
      check("c2", "El constructor recibe level y lo guarda con this", "The constructor receives level and stores it with this", "public\\s+SupportPlan\\s*\\(\\s*String\\s+level\\s*\\)\\s*\\{[^}]*this\\.level\\s*=\\s*level\\s*;"),
      check("c3", "La lista nace creada, no en null", "The list is born created, not null", "\\{[^}]*(?:this\\.)?contacts\\s*=\\s*new\\s+List\\s*<\\s*String\\s*>\\s*\\(\\s*\\)\\s*;"),
      check("c4", "El constructor vacío llama al otro con 'Basic'", "The empty constructor calls the other with 'Basic'", "public\\s+SupportPlan\\s*\\(\\s*\\)\\s*\\{\\s*this\\s*\\(\\s*'Basic'\\s*\\)\\s*;"),
    ],
  },
  {
    id: "m05-w03",
    lessonId: "m05-l06",
    area: "access",
    title: { es: "Un valor protegido con una sola puerta", en: "A protected value with a single way in" },
    code: `public class RenewalQuote {
    public Decimal subtotal { {{1|get}}; {{1|private set}}; }

    public {{2|RenewalQuote()}} {
        subtotal = 0;
    }

    public {{2|Boolean}} addLine(Decimal amount) {
        if ({{2|amount == null || amount <= 0}}) {
            return {{1|false}};
        }
        {{2|subtotal += amount||subtotal = subtotal + amount||this.subtotal += amount}};
        return true;
    }
}`,
    brief: [
      { es: "La clase pública RenewalQuote, con un subtotal decimal que todos leen y solo la clase cambia.", en: "The public class RenewalQuote, with a decimal subtotal everyone reads and only the class changes." },
      { es: "Un constructor sin parámetros que pone el subtotal a 0.", en: "A constructor without parameters that sets the subtotal to 0." },
      { es: "Un método público addLine que recibe amount: si es null o no es mayor que 0, devuelve false; si vale, lo suma y devuelve true.", en: "A public method addLine that receives amount: if it is null or not greater than 0, it returns false; if it is valid, it adds it and returns true." },
    ],
    checks: [
      check("c1", "subtotal se lee desde fuera y solo se cambia dentro", "subtotal is read from outside and only changed inside", "public\\s+Decimal\\s+subtotal\\s*\\{\\s*get\\s*;\\s*private\\s+set\\s*;\\s*\\}"),
      check("c2", "El constructor pone el subtotal a 0", "The constructor sets the subtotal to 0", "public\\s+RenewalQuote\\s*\\(\\s*\\)\\s*\\{\\s*(?:this\\.)?subtotal\\s*=\\s*0(?:\\.0+)?\\s*;"),
      check("c3", "addLine recibe el importe y responde sí o no", "addLine receives the amount and answers yes or no", "public\\s+Boolean\\s+addLine\\s*\\(\\s*Decimal\\s+amount\\s*\\)\\s*\\{"),
      {
        id: "c4",
        label: { es: "Comprueba null y mayor que 0 antes de sumar", en: "It checks null and greater than 0 before adding" },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "amount\\s*[!=]=\\s*null|null\\s*[!=]=\\s*amount" },
            { op: "match", pattern: "amount\\s*(?:<=|>)\\s*0|0\\s*(?:>=|<)\\s*amount|!\\s*\\(\\s*amount\\s*>\\s*0" },
            { op: "match", pattern: "return\\s+false\\s*;" },
          ],
        },
      },
      check("c5", "Suma el importe y devuelve true", "It adds the amount and returns true", "(?:subtotal\\s*\\+=\\s*amount|subtotal\\s*=\\s*(?:(?:this\\.)?subtotal\\s*\\+\\s*amount|amount\\s*\\+\\s*(?:this\\.)?subtotal))\\s*;\\s*return\\s+true\\s*;"),
    ],
  },
  {
    id: "m05-w04",
    lessonId: "m05-l05",
    area: "shared",
    title: { es: "Una constante y un método de la clase", en: "A constant and a method of the class" },
    code: `public class PricingUtils {
    public {{1|static}} {{2|final}} Decimal VAT_RATE = 0.21;

    public {{1|static}} Decimal withVat({{2|Decimal amount}}) {
        {{1|return}} {{2|amount * (1 + VAT_RATE)||(1 + VAT_RATE) * amount||amount * (1 + PricingUtils.VAT_RATE)||amount + amount * VAT_RATE}};
    }
}`,
    brief: [
      { es: "La clase pública PricingUtils, con la constante pública VAT_RATE (0.21): una para toda la clase y que no se puede cambiar.", en: "The public class PricingUtils, with the public constant VAT_RATE (0.21): one for the whole class, and it cannot be changed." },
      { es: "Un método público withVat que se usa sin new, recibe amount y devuelve el importe con el IVA incluido.", en: "A public method withVat that is used without new, receives amount and returns the amount with VAT included." },
    ],
    checks: [
      check("c1", "VAT_RATE es de la clase y no se puede cambiar", "VAT_RATE belongs to the class and cannot be changed", "public\\s+(?:static\\s+final|final\\s+static)\\s+Decimal\\s+VAT_RATE\\s*=\\s*0?\\.21\\s*;"),
      check("c2", "withVat se puede llamar sin new", "withVat can be called without new", "(?:public\\s+static|static\\s+public)\\s+Decimal\\s+withVat\\s*\\(\\s*Decimal\\s+amount\\s*\\)\\s*\\{"),
      check(
        "c3",
        "Devuelve el importe más su IVA, usando la constante",
        "It returns the amount plus its VAT, using the constant",
        "return\\s+(?:amount\\s*\\*\\s*\\(\\s*(?:1\\s*\\+\\s*(?:PricingUtils\\.)?VAT_RATE|(?:PricingUtils\\.)?VAT_RATE\\s*\\+\\s*1)\\s*\\)|\\(\\s*(?:1\\s*\\+\\s*(?:PricingUtils\\.)?VAT_RATE|(?:PricingUtils\\.)?VAT_RATE\\s*\\+\\s*1)\\s*\\)\\s*\\*\\s*amount|amount\\s*\\+\\s*\\(?\\s*(?:amount\\s*\\*\\s*(?:PricingUtils\\.)?VAT_RATE|(?:PricingUtils\\.)?VAT_RATE\\s*\\*\\s*amount)\\s*\\)?)\\s*;",
      ),
    ],
  },
  {
    id: "m05-w05",
    lessonId: "m05-l07",
    area: "family",
    title: { es: "Una clase hija y su padre", en: "A child class and its parent" },
    code: `public {{1|virtual}} class SupportPlan {
    public String level;

    public SupportPlan(String level) {
        this.level = level;
    }
}

public class PremiumSupportPlan {{1|extends}} {{2|SupportPlan}} {
    public String accountManager;

    public {{2|PremiumSupportPlan}}(String accountManager) {
        {{1|super}}({{2|'Gold'}});
        {{2|this.accountManager = accountManager}};
    }
}`,
    brief: [
      { es: "SupportPlan: clase pública que se deja heredar, con el atributo público level (texto) y un constructor que lo recibe.", en: "SupportPlan: a public class that allows inheritance, with the public attribute level (text) and a constructor that receives it." },
      { es: "PremiumSupportPlan: hija de SupportPlan, con el atributo público accountManager (texto).", en: "PremiumSupportPlan: a child of SupportPlan, with the public attribute accountManager (text)." },
      { es: "Su constructor recibe accountManager, le pide al padre un plan 'Gold' y guarda el gestor.", en: "Its constructor receives accountManager, asks the parent for a 'Gold' plan and stores the manager." },
    ],
    checks: [
      check("c1", "El padre permite que lo hereden", "The parent allows inheritance", "(?:public\\s+virtual|virtual\\s+public)\\s+(?:(?:with|without|inherited)\\s+sharing\\s+)?class\\s+SupportPlan\\s*\\{"),
      check("c2", "El constructor del padre guarda el nivel", "The parent's constructor stores the level", "public\\s+SupportPlan\\s*\\(\\s*String\\s+(\\w+)\\s*\\)\\s*\\{\\s*(?:this\\.level\\s*=\\s*\\1|level\\s*=\\s*(?!level\\b)\\1)\\s*;"),
      check("c3", "La hija amplía al padre", "The child extends the parent", "class\\s+PremiumSupportPlan\\s+extends\\s+SupportPlan\\s*\\{"),
      check("c4", "Primero construye el padre, con 'Gold'", "It builds the parent first, with 'Gold'", "public\\s+PremiumSupportPlan\\s*\\(\\s*String\\s+\\w+\\s*\\)\\s*\\{\\s*super\\s*\\(\\s*'Gold'\\s*\\)\\s*;"),
      check("c5", "Y después guarda su gestor", "And then it stores its manager", "super\\s*\\([^)]*\\)\\s*;\\s*(?:this\\.accountManager\\s*=\\s*\\w+|accountManager\\s*=\\s*(?!accountManager\\b)\\w+)\\s*;"),
    ],
  },
  {
    id: "m05-w06",
    lessonId: "m05-l08",
    area: "family",
    title: { es: "Un padre que obliga y una hija que cumple", en: "A parent that demands and a child that delivers" },
    code: `public {{1|abstract}} class Discount {
    public {{2|abstract}} Decimal apply(Decimal amount);
}

public class TenPercentDiscount {{1|extends Discount}} {
    public {{1|override}} {{2|Decimal apply(Decimal amount)}} {
        return {{2|amount * 0.9||0.9 * amount||amount * 0.90}};
    }
}`,
    brief: [
      { es: "Discount: clase pública que nadie puede crear con new. Declara apply, que recibe amount y devuelve un Decimal, sin cuerpo.", en: "Discount: a public class nobody can create with new. It declares apply, which receives amount and returns a Decimal, with no body." },
      { es: "TenPercentDiscount: hija de Discount que escribe su propio apply y devuelve el importe por 0.9.", en: "TenPercentDiscount: a child of Discount that writes its own apply and returns the amount times 0.9." },
    ],
    checks: [
      check("c1", "Discount no se puede crear con new", "Discount cannot be created with new", "(?:public\\s+abstract|abstract\\s+public)\\s+(?:(?:with|without|inherited)\\s+sharing\\s+)?class\\s+Discount\\s*\\{"),
      check("c2", "apply queda pendiente: sin cuerpo", "apply is left pending: no body", "(?:public\\s+abstract|abstract\\s+public)\\s+Decimal\\s+apply\\s*\\(\\s*Decimal\\s+\\w+\\s*\\)\\s*;"),
      check("c3", "La hija amplía a Discount", "The child extends Discount", "class\\s+TenPercentDiscount\\s+extends\\s+Discount\\s*\\{"),
      check("c4", "La hija escribe su versión con override", "The child writes its version with override", "(?:public\\s+override|override\\s+public)\\s+Decimal\\s+apply\\s*\\(\\s*Decimal\\s+(\\w+)\\s*\\)\\s*\\{\\s*return\\s+(?:\\1\\s*\\*\\s*0?\\.90?|0?\\.90?\\s*\\*\\s*\\1)\\s*;"),
    ],
  },
  {
    id: "m05-w07",
    lessonId: "m05-l10",
    area: "contract",
    title: { es: "Un contrato y una clase que lo cumple", en: "A contract and a class that meets it" },
    code: `public {{1|interface}} Billable {
    {{2|Decimal cost(Decimal hourlyRate)}};
}

public class WorkTicket {{1|implements}} {{2|Billable}} {
    public Decimal hoursSpent;

    {{1|public}} Decimal cost(Decimal hourlyRate) {
        return {{2|hoursSpent * hourlyRate||hourlyRate * hoursSpent||this.hoursSpent * hourlyRate}};
    }
}`,
    brief: [
      { es: "Billable: un contrato público con un solo método, cost, que recibe hourlyRate y devuelve un Decimal.", en: "Billable: a public contract with a single method, cost, which receives hourlyRate and returns a Decimal." },
      { es: "WorkTicket: clase pública que cumple el contrato, con el atributo público hoursSpent (decimal).", en: "WorkTicket: a public class that meets the contract, with the public attribute hoursSpent (decimal)." },
      { es: "Su cost devuelve las horas por la tarifa.", en: "Its cost returns the hours times the rate." },
    ],
    checks: [
      check("c1", "El contrato Billable con la firma de cost, sin cuerpo", "The Billable contract with the signature of cost, no body", "public\\s+interface\\s+Billable\\s*\\{\\s*Decimal\\s+cost\\s*\\(\\s*Decimal\\s+\\w+\\s*\\)\\s*;\\s*\\}"),
      check("c2", "WorkTicket promete cumplirlo", "WorkTicket promises to meet it", "class\\s+WorkTicket\\s+implements\\s+Billable\\s*\\{"),
      check("c3", "El método que cumple el contrato es público", "The method that meets the contract is public", "public\\s+Decimal\\s+cost\\s*\\(\\s*Decimal\\s+hourlyRate\\s*\\)\\s*\\{"),
      check("c4", "Devuelve las horas por la tarifa", "It returns the hours times the rate", HOURS_BY_RATE),
    ],
  },
  {
    id: "m05-w08",
    lessonId: "m05-l11",
    area: "shape",
    title: { es: "Un estado con valores cerrados", en: "A status with closed values" },
    code: `public class RenewalQuote {
    public {{1|enum}} QuoteStatus { {{2|DRAFT, SENT, ACCEPTED}} }

    public {{1|QuoteStatus}} status { get; {{2|private set}}; }

    public RenewalQuote() {
        status = {{1|QuoteStatus}}.DRAFT;
    }

    public {{2|void}} markSent() {
        {{2|status = QuoteStatus.SENT||this.status = QuoteStatus.SENT}};
    }
}`,
    brief: [
      { es: "La clase pública RenewalQuote y, dentro, la lista cerrada pública QuoteStatus con DRAFT, SENT y ACCEPTED.", en: "The public class RenewalQuote and, inside it, the public closed list QuoteStatus with DRAFT, SENT and ACCEPTED." },
      { es: "Un status de ese tipo que todos leen y solo la clase cambia. Nace como DRAFT en el constructor.", en: "A status of that type everyone reads and only the class changes. It is born as DRAFT in the constructor." },
      { es: "Un método público markSent que no devuelve nada y lo pasa a SENT.", en: "A public method markSent that returns nothing and moves it to SENT." },
    ],
    checks: [
      check("c1", "La lista cerrada QuoteStatus, en su orden", "The closed list QuoteStatus, in order", "public\\s+enum\\s+QuoteStatus\\s*\\{\\s*DRAFT\\s*,\\s*SENT\\s*,\\s*ACCEPTED\\s*\\}"),
      check("c2", "status usa ese tipo y está protegido", "status uses that type and is protected", "public\\s+(?:RenewalQuote\\.)?QuoteStatus\\s+status\\s*\\{\\s*get\\s*;\\s*private\\s+set\\s*;\\s*\\}"),
      check("c3", "Nace como borrador", "It is born as a draft", "public\\s+RenewalQuote\\s*\\(\\s*\\)\\s*\\{\\s*(?:this\\.)?status\\s*=\\s*(?:RenewalQuote\\.)?QuoteStatus\\.DRAFT\\s*;"),
      check("c4", "markSent lo pasa a enviado", "markSent moves it to sent", "public\\s+void\\s+markSent\\s*\\(\\s*\\)\\s*\\{\\s*(?:this\\.)?status\\s*=\\s*(?:RenewalQuote\\.)?QuoteStatus\\.SENT\\s*;"),
    ],
  },
];

/* -------------------------------------------------------------- lookups -- */

export interface ConceptOrigin {
  module: Module;
  lesson: Lesson;
}

const origins = new Map<string, ConceptOrigin>();
for (const module of course.modules) for (const lesson of module.lessons) origins.set(lesson.id, { module, lesson });

/** The module and lesson a card or drill comes from. */
export function conceptOrigin(item: { lessonId: string }): ConceptOrigin {
  return origins.get(item.lessonId)!;
}

const cardById = new Map(CARDS.map((c) => [c.id, c]));
const drillById = new Map(DRILLS.map((d) => [d.id, d]));

export const getCard = (id: string) => cardById.get(id);
export const getDrill = (id: string) => drillById.get(id);
export const isAreaId = (v: unknown): v is AreaId => AREAS.some((a) => a.id === v);

type Studied = Record<string, { theoryDone: boolean; quizDone: boolean }>;

const studied = (lessons: Studied, lessonId: string) =>
  Boolean(lessons[lessonId]?.theoryDone || lessons[lessonId]?.quizDone);

/** Cards that join the daily review: those of the lessons already studied. */
export function cardCandidates(lessons: Studied): string[] {
  return CARDS.filter((c) => studied(lessons, c.lessonId)).map((c) => c.id);
}

/** One area's cards: only the studied ones, or all of them if none is studied yet. */
export function areaCards(area: AreaId, lessons: Studied): string[] {
  const all = CARDS.filter((c) => c.area === area);
  const seen = all.filter((c) => studied(lessons, c.lessonId));
  return (seen.length ? seen : all).map((c) => c.id);
}

/** Lessons behind an area, in course order. */
export function areaLessons(area: AreaId): Lesson[] {
  const ids = new Set([...CARDS, ...DRILLS].filter((x) => x.area === area).map((x) => x.lessonId));
  return [...ids].map((id) => origins.get(id)!.lesson).sort((a, b) => a.n - b.n);
}

/** Box from which an idea counts as fixed: three right days in a row. */
export const LIT_BOX = 3;

/** How lit an area is, 0..1: every right day of every card and drill adds up. */
export function areaLight(area: AreaId, cards: Map<string, { box: number }>): number {
  const items = [...CARDS, ...DRILLS].filter((x) => x.area === area);
  const sum = items.reduce((acc, x) => acc + Math.min(cards.get(x.id)?.box ?? 0, LIT_BOX), 0);
  return sum / (items.length * LIT_BOX);
}
