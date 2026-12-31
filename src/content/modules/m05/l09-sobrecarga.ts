import type { Lesson } from "@/lib/types";

export const l09Sobrecarga: Lesson = {
  id: "m05-l09",
  slug: "sobrecarga-vs-sobrescritura",
  n: 9,
  kind: "lesson",
  minutes: 18,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 8", en: "Remember? · Review of lesson 8" },
    prompt: { es: "Si Discount es abstract, ¿se puede hacer new Discount()?", en: "If Discount is abstract, can you write new Discount()?" },
    options: [
      { es: "Sí", en: "Yes" },
      { es: "No: solo se instancian sus hijas", en: "No: only its children are instantiated" },
      { es: "Solo con super", en: "Only with super" },
    ],
    answer: 1,
    explain: { es: "No compila, igual que no puedes crear una Activity a secas: siempre es una Task o un Event.", en: "It does not compile, just as you cannot create a plain Activity: it is always a Task or an Event." },
  },
  title: { es: "Sobrecarga vs sobrescritura", en: "Overloading vs overriding" },
  summary: {
    es: "Dos palabras parecidas para dos ideas distintas: varios métodos con el mismo nombre y distintos parámetros, frente a una hija que sustituye el método de su padre.",
    en: "Two similar words for two different ideas: several methods with the same name and different parameters, versus a child replacing its parent's method.",
  },
  analogy: {
    es: "«Nuevo contacto» desde la cuenta o desde la pestaña (sobrecarga) · un layout por Record Type (sobrescritura)",
    en: "“New contact” from the account or from the tab (overloading) · a layout per Record Type (overriding)",
  },
  objectives: [
    {
      es: "Escribir métodos sobrecargados y saber cómo elige Apex cuál ejecutar.",
      en: "Write overloaded methods and know how Apex picks which one to run.",
    },
    {
      es: "Distinguir sobrecarga de sobrescritura por dónde viven y cuándo se decide.",
      en: "Tell overloading from overriding by where they live and when the choice is made.",
    },
    {
      es: "Evitar duplicar lógica haciendo que una sobrecarga llame a otra.",
      en: "Avoid duplicating logic by having one overload call another.",
    },
  ],

  theory: [
    {
      type: "lead",
      text: {
        es: "Sobrecargar y sobrescribir suenan casi igual y se confunden en entrevistas, en exámenes y hasta en libros. No se parecen en nada: una va de parámetros dentro de una misma clase; la otra, de herencia entre clases.",
        en: "Overloading and overriding sound almost the same and get mixed up in interviews, in exams and even in books. They are nothing alike: one is about parameters within a single class; the other, about inheritance between classes.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Así los distinguí yo: «Nuevo contacto» existe desde la pestaña Contactos (llegas sin datos) y desde la related list de una cuenta (llegas con la cuenta ya puesta): la misma acción, distintas entradas. Eso es sobrecarga. En cambio, cuando un Record Type sustituye el page layout por defecto por uno propio, el registro «hace lo mismo a su manera». Eso es sobrescritura.",
        en: "This is how I told them apart: «New contact» exists from the Contacts tab (you arrive with no data) and from an account's related list (you arrive with the account already set): the same action, different inputs. That is overloading. When a Record Type replaces the default page layout with its own, on the other hand, the record «does the same thing its own way». That is overriding.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Sobrecarga: mismo nombre, distintos parámetros", en: "Overloading: same name, different parameters" },
    },
    {
      type: "p",
      text: {
        es: "Una clase puede tener varios métodos con el mismo nombre si sus parámetros son distintos en número o en tipo. Apex elige cuál ejecutar mirando los argumentos que pasas, y lo decide al compilar. Ya lo has usado: String.valueOf(42) y String.valueOf(Date.today()) son métodos distintos con el mismo nombre, y también tus dos constructores de SupportPlan.",
        en: "A class can have several methods with the same name if their parameters differ in number or type. Apex chooses which to run by looking at the arguments you pass, and decides at compile time. You have used it already: String.valueOf(42) and String.valueOf(Date.today()) are different methods with the same name, and so are your two SupportPlan constructors.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "MoneyFormatter.cls",
          code: {
            es: `public class MoneyFormatter {
    public static String format(Decimal amount) {
        return format(amount, 'EUR');
    }

    public static String format(
            Decimal amount, String currencyCode) {
        return currencyCode + ' ' + amount;
    }
}`,
            en: `public class MoneyFormatter {
    public static String format(Decimal amount) {
        return format(amount, 'EUR');
    }

    public static String format(
            Decimal amount, String currencyCode) {
        return currencyCode + ' ' + amount;
    }
}`,
          },
        },
        {
          file: "Execute Anonymous",
          code: {
            es: `String a = MoneyFormatter.format(1500);
String b = MoneyFormatter.format(1500, 'USD');`,
            en: `String a = MoneyFormatter.format(1500);
String b = MoneyFormatter.format(1500, 'USD');`,
          },
        },
      ],
      steps: [
        {
          title: { es: "Un nombre, dos versiones", en: "One name, two versions" },
          text: {
            es: "Las dos se llaman format. Lo que las distingue es lo que piden: una, solo el importe; la otra, también la moneda.",
            en: "Both are called format. What tells them apart is what they ask for: one, just the amount; the other, the currency too.",
          },
          at: [0, 6, 7],
          objects: [],
        },
        {
          title: { es: "Un dato: la versión corta", en: "One value: the short version" },
          text: {
            es: "Apex cuenta y mira lo que le pasas. Con un número solo, encaja la primera.",
            en: "Apex counts and looks at what you pass. With just one number, the first one fits.",
          },
          at: [1, 1, 1],
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "1500", en: "1500" },
            },
          ],
        },
        {
          title: { es: "La corta llama a la larga", en: "The short one calls the long one" },
          text: {
            es: "Añade 'EUR' y le pasa el trabajo. Así el formato está escrito una sola vez.",
            en: "It adds 'EUR' and hands over the work. That way the format is written only once.",
          },
          at: [0, 3, 3],
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "1500", en: "1500" },
            },
            {
              name: "currencyCode",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'EUR'", en: "'EUR'" },
            },
          ],
        },
        {
          title: { es: "Y vuelve el resultado", en: "And the result comes back" },
          text: {
            es: "Una junta el texto y la otra lo devuelve tal cual.",
            en: "One builds the text and the other returns it as it is.",
          },
          at: [0, 8, 8],
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "1500", en: "1500" },
            },
            {
              name: "currencyCode",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'EUR'", en: "'EUR'" },
            },
            {
              name: "a",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'EUR 1500'", en: "'EUR 1500'" },
            },
          ],
        },
        {
          title: { es: "Te toca: dos datos", en: "Your turn: two values" },
          text: {
            es: "¿Cuánto vale b?",
            en: "What is b worth?",
          },
          at: [1, 2, 2],
          guess: {
            options: ["'EUR 1500'", "'USD 1500'"],
            answer: 1,
            right: { es: "Eso es: vale 'USD 1500'. Con dos datos encaja la versión larga y la corta ni se ejecuta.", en: "That is it: it is 'USD 1500'. With two values the long version fits and the short one never runs." },
            wrong: { es: "Vale 'USD 1500'. Con dos datos encaja la versión larga y la corta ni se ejecuta.", en: "It is 'USD 1500'. With two values the long version fits and the short one never runs." },
          },
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "1500", en: "1500" },
            },
            {
              name: "currencyCode",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'USD'", en: "'USD'" },
            },
            {
              name: "b",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'USD 1500'", en: "'USD 1500'" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "El tipo de retorno no cuenta", en: "The return type does not count" },
      text: {
        es: "Dos métodos que solo se diferencian en lo que devuelven no son una sobrecarga válida: Apex elige por los argumentos, y con los mismos argumentos no sabría cuál llamar. No compila.",
        en: "Two methods that differ only in what they return are not a valid overload: Apex chooses by the arguments, and with the same arguments it could not tell which to call. It does not compile.",
      },
    },
    {
      type: "h",
      text: { es: "Sobrescritura: la hija lo hace a su manera", en: "Overriding: the child does it its own way" },
    },
    {
      type: "p",
      text: {
        es: "Es lo que hiciste en la lección anterior: el padre ofrece un método virtual o abstract y la hija escribe el mismo método, con los mismos parámetros, marcado override. Aquí la decisión se toma al ejecutar: aunque la variable sea de tipo padre, se ejecuta la versión del objeto real.",
        en: "It is what you did last lesson: the parent offers a virtual or abstract method and the child writes the same method, with the same parameters, marked override. Here the decision is made at runtime: even if the variable is of the parent's type, the real object's version runs.",
      },
    },
    {
      type: "diagram",
      id: "m05-overload-override",
      caption: {
        es: "Sobrecarga: varias versiones una al lado de otra, en la misma clase. Sobrescritura: una versión encima de otra, en la jerarquía.",
        en: "Overloading: several versions side by side, in the same class. Overriding: one version on top of another, down the hierarchy.",
      },
    },
    {
      type: "table",
      head: [
        { es: "", en: "" },
        { es: "Sobrecarga", en: "Overloading" },
        { es: "Sobrescritura", en: "Overriding" },
      ],
      rows: [
        [
          { es: "¿Dónde?", en: "Where?" },
          { es: "En la misma clase", en: "In the same class" },
          { es: "Entre padre e hija", en: "Between parent and child" },
        ],
        [
          { es: "Parámetros", en: "Parameters" },
          { es: "Distintos", en: "Identical" },
          { es: "Idénticos", en: "Identical" },
        ],
        [
          { es: "Palabras clave", en: "Keywords" },
          { es: "Ninguna", en: "None" },
          { es: "virtual/abstract + override", en: "virtual/abstract + override" },
        ],
        [
          { es: "¿Cuándo se decide cuál se ejecuta?", en: "When is it decided which runs?" },
          { es: "Al compilar, por los argumentos", en: "At compile time, by the arguments" },
          { es: "Al ejecutar, por el objeto real", en: "At runtime, by the real object" },
        ],
      ],
    },
    {
      type: "h",
      text: { es: "Sobrecarga en la plataforma: ya la usabas", en: "Overloading on the platform: you already used it" },
    },
    {
      type: "p",
      text: {
        es: "Sin saberlo, llevas todo el curso llamando a métodos sobrecargados. String.valueOf() acepta un Integer, un Decimal, una Date…: el mismo nombre con versiones para cada tipo. Y en el Módulo 4 usaste Database.insert(records) y también Database.insert(records, false): dos versiones del mismo método, una con el parámetro allOrNone y otra sin él. La plataforma decide cuál ejecutar por lo que le pasas, igual que tus propias clases.",
        en: "Without knowing it, you have been calling overloaded methods all course long. String.valueOf() takes an Integer, a Decimal, a Date…: the same name with a version per type. And in Module 4 you used Database.insert(records) and also Database.insert(records, false): two versions of the same method, one with the allOrNone parameter and one without. The platform decides which to run by what you pass, just like your own classes.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "TEXT() en una fórmula es sobrecarga", en: "TEXT() in a formula is overloading" },
      text: {
        es: "Tú ya usas sobrecarga, como yo la usaba sin saberlo: en un campo fórmula escribes TEXT(Amount), TEXT(CloseDate) o TEXT(StageName), y la misma función sabe convertir un número, una fecha o un picklist. No hay una TEXTFROMDATE ni una TEXTFROMPICKLIST: hay un solo nombre que se adapta a lo que recibe. Eso es sobrecarga. La sobrescritura, en cambio, sería que cada Record Type tuviera su propia versión de una misma regla: mismo nombre, mismo uso, distinto comportamiento según quién es.",
        en: "You already use overloading, as I did without knowing it: in a formula field you write TEXT(Amount), TEXT(CloseDate) or TEXT(StageName), and the same function knows how to convert a number, a date or a picklist. There is no TEXTFROMDATE or TEXTFROMPICKLIST: there is one name that adapts to what it receives. That is overloading. Overriding, on the other hand, would be each Record Type having its own version of the same rule: same name, same use, different behaviour depending on who it is.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      fold: true,
      variant: "tip",
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "El libro habla de tres tipos de polimorfismo y usa «sobrecarga» también para el operador + que suma números y une textos. Para Apex quédate con esta versión simple: sobrecarga = mismo nombre y distintos parámetros en una clase; sobrescritura = override en una hija. Además, la sobrecarga de operadores de C++ que menciona el libro no existe en Apex: no puedes redefinir qué hace + con tus clases.",
        en: "The book talks about three kinds of polymorphism and also uses “overloading” for the + operator that adds numbers and joins text. For Apex, keep this simple version: overloading = same name and different parameters in one class; overriding = override in a child. Also, the C++ operator overloading the book mentions does not exist in Apex: you cannot redefine what + does with your classes.",
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: si te dicen «mismos parámetros, distinta clase», ¿de cuál se habla? ¿Y si te dicen «misma clase, distintos parámetros»?",
        en: "Without looking up: if you hear “same parameters, different class”, which one is it? And “same class, different parameters”?",
      },
    },
  ],

  quiz: [
    {
      id: "m05-l09-q1",
      kind: "single",
      prompt: {
        es: "Dentro de la clase Invoice hay total() y total(Decimal taxRate). ¿Qué es?",
        en: "Inside the Invoice class there are total() and total(Decimal taxRate). What is this?",
      },
      options: [
        { es: "Sobrecarga", en: "Overloading" },
        { es: "Sobrescritura", en: "Overriding" },
        { es: "Un error: no compila", en: "An error: it does not compile" },
      ],
      answer: 0,
      explain: {
        es: "Misma clase, mismo nombre, distintos parámetros: sobrecarga. No hace falta ninguna palabra clave.",
        en: "Same class, same name, different parameters: overloading. No keyword is needed.",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l09-q2",
      kind: "single",
      prompt: {
        es: "¿Por qué no compila esta clase?",
        en: "Why does this class not compile?",
      },
      code: {
        es: `public class Converter {
    public Integer parse(String value) { return Integer.valueOf(value); }
    public Decimal parse(String value) { return Decimal.valueOf(value); }
}`,
        en: `public class Converter {
    public Integer parse(String value) { return Integer.valueOf(value); }
    public Decimal parse(String value) { return Decimal.valueOf(value); }
}`,
      },
      options: [
        {
          es: "Solo se diferencian en el tipo de retorno, y Apex elige por los parámetros.",
          en: "They only differ in return type, and Apex chooses by the parameters.",
        },
        {
          es: "Falta override en el segundo método.",
          en: "override is missing on the second method.",
        },
        {
          es: "Los métodos que convierten tipos tienen que ser static.",
          en: "Methods that convert types have to be static.",
        },
      ],
      answer: 0,
      explain: {
        es: "Con parse('42') Apex no sabría cuál llamar. Para una sobrecarga válida, cambia los parámetros o usa nombres distintos, como parseInteger y parseDecimal.",
        en: "With parse('42') Apex could not tell which to call. For a valid overload, change the parameters or use different names, like parseInteger and parseDecimal.",
      },
      tags: ["find-error", "spaced"],
      from: { es: "Repaso · M1 L9", en: "Review · M1 L9" },
    },
    {
      id: "m05-l09-q3",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `public virtual class Report {
    public virtual String title() { return 'Informe'; }
}
public class SalesReport extends Report {
    public override String title() { return 'Informe de ventas'; }
}
Report r = new SalesReport();
System.debug(r.title());`,
        en: `public virtual class Report {
    public virtual String title() { return 'Report'; }
}
public class SalesReport extends Report {
    public override String title() { return 'Sales report'; }
}
Report r = new SalesReport();
System.debug(r.title());`,
      },
      options: [
        { es: "Informe de ventas / Sales report", en: "Sales report" },
        { es: "Informe / Report", en: "Report" },
        { es: "No compila: r es de tipo Report", en: "It does not compile: r is of type Report" },
      ],
      answer: 0,
      explain: {
        es: "En la sobrescritura manda el objeto real, no el tipo de la variable: r apunta a un SalesReport.",
        en: "With overriding, the real object rules, not the variable's type: r points to a SalesReport.",
      },
      tags: ["predict-output", "spaced"],
      from: { es: "Repaso · M5 L8", en: "Review · M5 L8" },
    },
    {
      id: "m05-l09-q4",
      kind: "multi",
      prompt: {
        es: "¿Cuáles de estos métodos de la plataforma son ejemplos de sobrecarga?",
        en: "Which of these platform methods are examples of overloading?",
      },
      options: [
        {
          es: "String.valueOf(Integer) y String.valueOf(Date)",
          en: "String.valueOf(Integer) and String.valueOf(Date)",
        },
        {
          es: "list.add(element) y list.add(index, element)",
          en: "list.add(element) and list.add(index, element)",
        },
        {
          es: "El toString() de una clase hija que sustituye al del padre",
          en: "A child class's toString() replacing the parent's",
        },
      ],
      answers: [0, 1],
      explain: {
        es: "Las dos primeras son el mismo nombre con distintos parámetros. La tercera es sobrescritura.",
        en: "The first two are the same name with different parameters. The third is overriding.",
      },
      tags: ["interleaving"],
    },
    {
      id: "m05-l09-q5",
      kind: "text",
      prompt: {
        es: "En la sobrescritura, ¿qué palabra clave escribe la clase hija?",
        en: "With overriding, which keyword does the child class write?",
      },
      accept: ["override"],
      placeholder: { es: "una palabra", en: "one word" },
      explain: {
        es: "override. La sobrecarga, en cambio, no lleva ninguna palabra clave.",
        en: "override. Overloading, by contrast, takes no keyword at all.",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l09-q6",
      kind: "single",
      prompt: {
        es: "¿Qué muestra MoneyFormatter.format(20) con la clase de la teoría?",
        en: "What does MoneyFormatter.format(20) print with the class from the theory?",
      },
      options: [
        { es: "EUR 20", en: "EUR 20" },
        { es: "20", en: "20" },
        { es: "No compila: falta la divisa", en: "It does not compile: the currency is missing" },
      ],
      answer: 0,
      explain: {
        es: "Con un solo argumento, Apex elige la versión de un parámetro, que llama a la de dos con 'EUR'.",
        en: "With a single argument, Apex picks the one-parameter version, which calls the two-parameter one with 'EUR'.",
      },
      tags: ["predict-output"],
    },
  ],

  exercise: {
    draftVersion: 2,
    prompt: {
      es: "TAREA 9 DE 12 · Finanzas revisa cómo se verá el presupuesto. Quiere dos cosas: una forma única de formatear importes, con la divisa opcional; y que cada plan de soporte se describa en una línea, donde el Premium añade el nombre de su gestor a la descripción general.",
      en: "TASK 9 OF 12 · Finance is reviewing how the quote will look. It wants two things: a single way to format amounts, with an optional currency; and every support plan described in one line, where the Premium one adds its manager's name to the general description.",
    },
    brief: [
      {
        es: "MoneyFormatter con dos métodos estáticos format: uno recibe solo el importe y usa 'EUR'; el otro recibe importe y divisa. La versión corta reutiliza la larga.",
        en: "MoneyFormatter with two static format methods: one takes only the amount and uses 'EUR'; the other takes the amount and the currency. The short version reuses the long one.",
      },
      {
        es: "En SupportPlan, un método describe() que las hijas puedan cambiar y que devuelva 'Soporte ' + level + ' · ' + hoursIncluded + ' h'.",
        en: "In SupportPlan, a describe() method that child classes can change and that returns 'Support ' + level + ' · ' + hoursIncluded + ' h'.",
      },
      {
        es: "En PremiumSupportPlan, describe() sustituye al del padre: reutiliza su texto y añade ' · gestor: ' + accountManager.",
        en: "In PremiumSupportPlan, describe() replaces the parent's: it reuses its text and adds ' · manager: ' + accountManager.",
      },
      {
        es: "Debajo: formatea 1500 con y sin divisa, y describe un plan Premium a través de una variable de tipo SupportPlan.",
        en: "Below: format 1500 with and without a currency, and describe a Premium plan through a variable of type SupportPlan.",
      },
    ],
    starter: {
      es: `// CASO: el presupuesto de renovación de Northwind Trading
// Ya resuelto (tareas 1-8): horas, renovación, precios, RenewalQuote, planes de soporte y descuentos.
// Tarea 9 de 12: un formato único para las cifras y una descripción por plan.

// 1. MoneyFormatter (sobrecarga).


// 2. Los planes de soporte de la tarea 7 (cada uno en su archivo): añade describe().
public virtual class SupportPlan {
    public String level;
    public Integer hoursIncluded;
    protected Date startDate;
    public List<String> contacts;

    public SupportPlan(String level) {
        this.level = level;
        this.startDate = Date.today();
        this.contacts = new List<String>();
        switch on level {
            when 'Gold' {
                this.hoursIncluded = 40;
            }
            when 'Silver' {
                this.hoursIncluded = 20;
            }
            when else {
                this.hoursIncluded = 5;
            }
        }
    }

    public SupportPlan() {
        this('Basic');
    }
}

public class PremiumSupportPlan extends SupportPlan {
    public String accountManager;

    public PremiumSupportPlan(String accountManager) {
        super('Gold');
        this.accountManager = accountManager;
    }

    public Date firstReviewDate() {
        return startDate.addMonths(3);
    }
}

// 3. Uso.
`,
      en: `// CASE: Northwind Trading's renewal quote
// Already solved (tasks 1-8): hours, renewal, prices, RenewalQuote, support plans and discounts.
// Task 9 of 12: a single format for the figures and a description per plan.

// 1. MoneyFormatter (overloading).


// 2. The support plans from task 7 (each in its own file): add describe().
public virtual class SupportPlan {
    public String level;
    public Integer hoursIncluded;
    protected Date startDate;
    public List<String> contacts;

    public SupportPlan(String level) {
        this.level = level;
        this.startDate = Date.today();
        this.contacts = new List<String>();
        switch on level {
            when 'Gold' {
                this.hoursIncluded = 40;
            }
            when 'Silver' {
                this.hoursIncluded = 20;
            }
            when else {
                this.hoursIncluded = 5;
            }
        }
    }

    public SupportPlan() {
        this('Basic');
    }
}

public class PremiumSupportPlan extends SupportPlan {
    public String accountManager;

    public PremiumSupportPlan(String accountManager) {
        super('Gold');
        this.accountManager = accountManager;
    }

    public Date firstReviewDate() {
        return startDate.addMonths(3);
    }
}

// 3. Usage.
`,
    },
    hints: [
      {
        es: "Yo separaría las dos peticiones: el formato vive en una clase nueva con dos métodos del mismo nombre (misma clase, distintos parámetros); la descripción vive en la familia de planes (mismo método, en el padre y en la hija).",
        en: "I would split the two requests: the format lives in a new class with two methods of the same name (same class, different parameters); the description lives in the family of plans (same method, in the parent and in the child).",
      },
      {
        es: "Lo que me ayudó: format(Decimal amount) solo llama a format(amount, 'EUR'). En el padre, describe() lleva virtual; en la hija, override, y super.describe() le da el texto del padre para no copiarlo.",
        en: "What helped me: format(Decimal amount) just calls format(amount, 'EUR'). In the parent, describe() carries virtual; in the child, override, and super.describe() gives it the parent's text so it does not copy it.",
      },
      {
        es: "Te dejo el esquema: public static String format(Decimal amount) { return format(amount, 'EUR'); } public static String format(Decimal amount, String currencyCode) { return currencyCode + ' ' + amount; } … public virtual String describe() { … } … public override String describe() { return super.describe() + ' · gestor: ' + accountManager; }",
        en: "Here is the outline: public static String format(Decimal amount) { return format(amount, 'EUR'); } public static String format(Decimal amount, String currencyCode) { return currencyCode + ' ' + amount; } … public virtual String describe() { … } … public override String describe() { return super.describe() + ' · manager: ' + accountManager; }",
      },
    ],
    solution: {
      es: `public class MoneyFormatter {
    public static String format(Decimal amount) {
        return format(amount, 'EUR');
    }

    public static String format(Decimal amount, String currencyCode) {
        return currencyCode + ' ' + amount;
    }
}

public virtual class SupportPlan {
    public String level;
    public Integer hoursIncluded;
    protected Date startDate;
    public List<String> contacts;

    public SupportPlan(String level) {
        this.level = level;
        this.startDate = Date.today();
        this.contacts = new List<String>();
        switch on level {
            when 'Gold' {
                this.hoursIncluded = 40;
            }
            when 'Silver' {
                this.hoursIncluded = 20;
            }
            when else {
                this.hoursIncluded = 5;
            }
        }
    }

    public SupportPlan() {
        this('Basic');
    }

    public virtual String describe() {
        return 'Soporte ' + level + ' · ' + hoursIncluded + ' h';
    }
}

public class PremiumSupportPlan extends SupportPlan {
    public String accountManager;

    public PremiumSupportPlan(String accountManager) {
        super('Gold');
        this.accountManager = accountManager;
    }

    public Date firstReviewDate() {
        return startDate.addMonths(3);
    }

    public override String describe() {
        return super.describe() + ' · gestor: ' + accountManager;
    }
}

// Uso
String eur = MoneyFormatter.format(1500);          // EUR 1500
String usd = MoneyFormatter.format(1500, 'USD');   // USD 1500
SupportPlan acmePlan = new PremiumSupportPlan('Laura Gómez');
String planLine = acmePlan.describe();             // Soporte Gold · 40 h · gestor: Laura Gómez`,
      en: `public class MoneyFormatter {
    public static String format(Decimal amount) {
        return format(amount, 'EUR');
    }

    public static String format(Decimal amount, String currencyCode) {
        return currencyCode + ' ' + amount;
    }
}

public virtual class SupportPlan {
    public String level;
    public Integer hoursIncluded;
    protected Date startDate;
    public List<String> contacts;

    public SupportPlan(String level) {
        this.level = level;
        this.startDate = Date.today();
        this.contacts = new List<String>();
        switch on level {
            when 'Gold' {
                this.hoursIncluded = 40;
            }
            when 'Silver' {
                this.hoursIncluded = 20;
            }
            when else {
                this.hoursIncluded = 5;
            }
        }
    }

    public SupportPlan() {
        this('Basic');
    }

    public virtual String describe() {
        return 'Support ' + level + ' · ' + hoursIncluded + ' h';
    }
}

public class PremiumSupportPlan extends SupportPlan {
    public String accountManager;

    public PremiumSupportPlan(String accountManager) {
        super('Gold');
        this.accountManager = accountManager;
    }

    public Date firstReviewDate() {
        return startDate.addMonths(3);
    }

    public override String describe() {
        return super.describe() + ' · manager: ' + accountManager;
    }
}

// Usage
String eur = MoneyFormatter.format(1500);          // EUR 1500
String usd = MoneyFormatter.format(1500, 'USD');   // USD 1500
SupportPlan acmePlan = new PremiumSupportPlan('Laura Gómez');
String planLine = acmePlan.describe();             // Support Gold · 40 h · manager: Laura Gómez`,
    },
    checks: [
      {
        id: "m05-l09-c1",
        label: {
          es: "MoneyFormatter tiene dos format estáticos con distintos parámetros",
          en: "MoneyFormatter has two static format methods with different parameters",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+class\\s+MoneyFormatter\\s*\\{" },
            { op: "match", pattern: "public\\s+static\\s+String\\s+format\\s*\\(\\s*Decimal\\s+\\w+\\s*\\)" },
            {
              op: "match",
              pattern: "public\\s+static\\s+String\\s+format\\s*\\(\\s*Decimal\\s+\\w+\\s*,\\s*String\\s+\\w+\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Dos métodos con el mismo nombre: format(Decimal amount) y format(Decimal amount, String currencyCode), los dos public static String.",
          en: "Two methods with the same name: format(Decimal amount) and format(Decimal amount, String currencyCode), both public static String.",
        },
        otter: {
          es: "Es tu TEXT() de fórmulas: un nombre, varias entradas. Dos métodos que se llaman format, format(Decimal amount) y format(Decimal amount, String currencyCode), los dos public static String.",
          en: "It is your formula TEXT(): one name, several inputs. Two methods called format, format(Decimal amount) and format(Decimal amount, String currencyCode), both public static String.",
        },
      },
      {
        id: "m05-l09-c2",
        label: {
          es: "La versión corta reutiliza la larga con 'EUR'",
          en: "The short version reuses the long one with 'EUR'",
        },
        rule: { op: "match", pattern: "return\\s+(MoneyFormatter\\.)?format\\s*\\(\\s*\\w+\\s*,\\s*'EUR'\\s*\\)\\s*;" },
        onFail: {
          es: "Sin duplicar lógica: dentro de format(Decimal amount), return format(amount, 'EUR');",
          en: "No duplicated logic: inside format(Decimal amount), return format(amount, 'EUR');",
        },
        otter: {
          es: "La versión corta no repite lógica: pone el dato que falta y llama a la larga, como un valor por defecto. Dentro de format(Decimal amount), return format(amount, 'EUR');",
          en: "The short version does not repeat logic: it supplies the missing value and calls the long one, like a default. Inside format(Decimal amount), return format(amount, 'EUR');",
        },
        onPass: {
          es: "Si Finanzas cambia el formato, se toca un método y las dos versiones lo recogen.",
          en: "If Finance changes the format, one method is touched and both versions pick it up.",
        },
      },
      {
        id: "m05-l09-c3",
        label: {
          es: "SupportPlan ofrece describe() como método virtual",
          en: "SupportPlan offers describe() as a virtual method",
        },
        rule: {
          op: "match",
          pattern: "public\\s+virtual\\s+String\\s+describe\\s*\\(\\s*\\)\\s*\\{[^}]*level[^}]*hoursIncluded",
        },
        onFail: {
          es: "En el padre: public virtual String describe() { return 'Soporte ' + level + ' · ' + hoursIncluded + ' h'; }. Sin virtual, ninguna hija podría cambiarlo.",
          en: "In the parent: public virtual String describe() { return 'Support ' + level + ' · ' + hoursIncluded + ' h'; }. Without virtual, no child could change it.",
        },
        otter: {
          es: "Es el valor por defecto que cada Record Type puede mantener o cambiar: public virtual String describe() en SupportPlan, con el nivel y las horas.",
          en: "It is the default value each Record Type can keep or change: public virtual String describe() in SupportPlan, with the level and the hours.",
        },
      },
      {
        id: "m05-l09-c4",
        label: {
          es: "PremiumSupportPlan sustituye describe() con override y reutiliza el del padre",
          en: "PremiumSupportPlan replaces describe() with override and reuses the parent's",
        },
        rule: {
          op: "match",
          pattern: "public\\s+override\\s+String\\s+describe\\s*\\(\\s*\\)\\s*\\{[^}]*super\\.describe\\s*\\(\\s*\\)[^}]*accountManager",
        },
        onFail: {
          es: "En la hija: public override String describe() { return super.describe() + ' · gestor: ' + accountManager; }",
          en: "In the child: public override String describe() { return super.describe() + ' · manager: ' + accountManager; }",
        },
        otter: {
          es: "La hija hace lo mismo a su manera, sin copiar al padre: public override String describe() { return super.describe() + ' · gestor: ' + accountManager; }",
          en: "The child does the same thing its own way, without copying the parent: public override String describe() { return super.describe() + ' · manager: ' + accountManager; }",
        },
      },
      {
        id: "m05-l09-c5",
        label: {
          es: "El uso llama a las dos sobrecargas y describe el Premium a través de una variable SupportPlan",
          en: "The usage calls both overloads and describes the Premium plan through a SupportPlan variable",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "MoneyFormatter\\.format\\s*\\(\\s*1500\\s*\\)" },
            { op: "match", pattern: "MoneyFormatter\\.format\\s*\\(\\s*1500\\s*,\\s*'[A-Z]{3}'\\s*\\)" },
            { op: "match", pattern: "\\bSupportPlan\\s+(\\w+)\\s*=\\s*new\\s+PremiumSupportPlan\\s*\\([^)]*\\)\\s*;[\\s\\S]*\\b\\1\\.describe\\s*\\(\\s*\\)" },
          ],
        },
        onFail: {
          es: "Debajo: MoneyFormatter.format(1500); MoneyFormatter.format(1500, 'USD'); y SupportPlan acmePlan = new PremiumSupportPlan('Laura Gómez'); seguido de acmePlan.describe();",
          en: "Below: MoneyFormatter.format(1500); MoneyFormatter.format(1500, 'USD'); and SupportPlan acmePlan = new PremiumSupportPlan('Laura Gómez'); followed by acmePlan.describe();",
        },
        otter: {
          es: "Pruébalo con el tipo general: la variable es SupportPlan, pero el objeto es Premium. SupportPlan acmePlan = new PremiumSupportPlan('Laura Gómez'); y pide acmePlan.describe(). Y llama a MoneyFormatter.format con y sin divisa.",
          en: "Try it with the general type: the variable is SupportPlan, but the object is Premium. SupportPlan acmePlan = new PremiumSupportPlan('Laura Gómez'); and ask for acmePlan.describe(). And call MoneyFormatter.format with and without a currency.",
        },
        onPass: {
          es: "La variable es SupportPlan, pero describe() responde como Premium: la sobrescritura se decide al ejecutar, por el objeto real.",
          en: "The variable is a SupportPlan, but describe() answers as Premium: overriding is decided at run time, by the real object.",
        },
      },
    ],
    rubric: [
      {
        es: "Si mañana Finanzas quiere el símbolo € en vez de 'EUR', ¿cuántos métodos tienes que tocar?",
        en: "If tomorrow Finance wants the € symbol instead of 'EUR', how many methods do you have to touch?",
      },
    ],
    outro: {
      es: "Ya distingues la sobrecarga (misma clase, distintos parámetros, se decide al compilar) de la sobrescritura (padre e hija, se decide al ejecutar). En la tarea 10, el presupuesto cobra cosas muy distintas, horas y planes de soporte, y Finanzas quiere sumarlas en un solo bucle.",
      en: "You can now tell overloading (same class, different parameters, decided at compile time) from overriding (parent and child, decided at run time). In task 10 the quote charges for very different things, hours and support plans, and Finance wants them added up in a single loop.",
    },
    voice: "otter",
  },
};
