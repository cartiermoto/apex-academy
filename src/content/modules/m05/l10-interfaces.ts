import type { Lesson } from "@/lib/types";

export const l10Interfaces: Lesson = {
  id: "m05-l10",
  slug: "interfaces-y-polimorfismo",
  n: 10,
  kind: "lesson",
  minutes: 26,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 9", en: "Remember? · Review of lesson 9" },
    prompt: { es: "format(Decimal) y format(Decimal, String) en la misma clase son…", en: "format(Decimal) and format(Decimal, String) in the same class are…" },
    options: [
      { es: "Sobrecarga", en: "Overloading" },
      { es: "Sobrescritura", en: "Overriding" },
      { es: "Un error de compilación", en: "A compile error" },
    ],
    answer: 0,
    explain: { es: "Sobrecarga: mismo nombre, distintas entradas, como TEXT() en una fórmula.", en: "Overloading: same name, different inputs, like TEXT() in a formula." },
  },
  title: { es: "Interfaces y polimorfismo", en: "Interfaces and polymorphism" },
  summary: {
    es: "Una interfaz es un contrato: «quien me implemente tendrá estos métodos». El polimorfismo es tratar igual a objetos distintos que cumplen el mismo contrato.",
    en: "An interface is a contract: “whoever implements me will have these methods”. Polymorphism is treating different objects the same way because they meet the same contract.",
  },
  analogy: {
    es: "Schedule Apex en Setup: solo aparecen las clases que implementan Schedulable",
    en: "Schedule Apex in Setup: only classes implementing Schedulable show up",
  },
  objectives: [
    {
      es: "Declarar una interfaz e implementarla en varias clases.",
      en: "Declare an interface and implement it in several classes.",
    },
    {
      es: "Recorrer una lista de objetos distintos que cumplen el mismo contrato y tratarlos igual.",
      en: "Walk a list of different objects that meet the same contract and treat them alike.",
    },
    {
      es: "Elegir entre interfaz y clase abstracta según haya o no código común.",
      en: "Choose between an interface and an abstract class depending on whether there is shared code.",
    },
  ],

  theory: [
    {
      type: "lead",
      text: {
        es: "La herencia dice «es un». Pero muchas veces lo que importa no es qué es un objeto, sino qué sabe hacer: puntuar un lead, ejecutarse de madrugada, ordenarse en una lista. Una [[interfaz]] describe exactamente eso: una capacidad, sin decir cómo se consigue.",
        en: "Inheritance says “is a”. But often what matters is not what an object is, but what it can do: score a lead, run in the middle of the night, sort itself in a list. An [[interfaz|interface]] describes exactly that: a capability, without saying how it is achieved.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Esto me llamó la atención en Setup: en Apex Classes → Schedule Apex, el desplegable no muestra todas las clases de la org, solo las que implementan la interfaz Schedulable. Salesforce no sabe ni le importa qué hace tu clase; solo necesita saber que tiene un método execute() al que llamar a la hora programada. Eso es una interfaz: un contrato que la plataforma puede usar sin conocerte.",
        en: "This caught my attention in Setup: in Apex Classes → Schedule Apex, the drop-down does not show every class in the org, only the ones implementing the Schedulable interface. Salesforce neither knows nor cares what your class does; it only needs to know it has an execute() method to call at the scheduled time. That is an interface: a contract the platform can use without knowing you.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Declarar e implementar", en: "Declaring and implementing" },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "LeadScoringRule",
          code: {
            es: `public interface LeadScoringRule {
    Integer score(Lead candidate);
}`,
            en: `public interface LeadScoringRule {
    Integer score(Lead candidate);
}`,
          },
        },
        {
          file: "IndustryRule",
          code: {
            es: `public class IndustryRule
        implements LeadScoringRule {
    public Integer score(Lead candidate) {
        return candidate.Industry == 'Technology'
            ? 20 : 0;
    }
}`,
            en: `public class IndustryRule
        implements LeadScoringRule {
    public Integer score(Lead candidate) {
        return candidate.Industry == 'Technology'
            ? 20 : 0;
    }
}`,
          },
        },
        {
          file: "SizeRule",
          code: {
            es: `public class SizeRule
        implements LeadScoringRule {
    public Integer score(Lead candidate) {
        Integer employees =
            candidate.NumberOfEmployees ?? 0;
        return employees >= 500 ? 30 : 0;
    }
}`,
            en: `public class SizeRule
        implements LeadScoringRule {
    public Integer score(Lead candidate) {
        Integer employees =
            candidate.NumberOfEmployees ?? 0;
        return employees >= 500 ? 30 : 0;
    }
}`,
          },
        },
      ],
      panel: { es: "Quién promete qué", en: "Who promises what" },
      steps: [
        {
          title: { es: "Solo la promesa", en: "Just the promise" },
          text: {
            es: "Una interfaz dice qué hay que saber hacer: recibir un Lead y devolver un número. No dice cómo.",
            en: "An interface says what you must know how to do: take a Lead and return a number. It does not say how.",
          },
          at: [0, 1, 3],
          objects: [
            {
              name: { es: "El contrato", en: "The contract" },
              fields: [
                { name: "score(Lead)", value: { es: "Integer", en: "Integer" } },
              ],
            },
          ],
        },
        {
          title: { es: "Una clase la firma", en: "A class signs it" },
          text: {
            es: "implements es la firma del contrato. Desde ahora, esta clase tiene que tener un score igual que ese.",
            en: "implements is the signature on the contract. From now on, this class must have a score just like that one.",
          },
          at: [1, 1, 2],
          objects: [
            {
              name: { es: "El contrato", en: "The contract" },
              fields: [
                { name: "score(Lead)", value: { es: "Integer", en: "Integer" } },
              ],
            },
          ],
        },
        {
          title: { es: "Y la cumple a su manera", en: "And keeps it in its own way" },
          text: {
            es: "Mira el sector y da 20 puntos o ninguno.",
            en: "It looks at the industry and gives 20 points or none.",
          },
          at: [1, 3, 6],
          objects: [
            {
              name: { es: "El contrato", en: "The contract" },
              fields: [
                { name: "score(Lead)", value: { es: "Integer", en: "Integer" } },
              ],
            },
            {
              name: "IndustryRule",
              fields: [
                { name: "score(Lead)", value: { es: "por sector", en: "by industry" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Otra clase, otra manera", en: "Another class, another way" },
          text: {
            es: "Esta mira el tamaño. No se parecen en nada, salvo en que las dos saben puntuar.",
            en: "This one looks at size. They have nothing in common except that both can score.",
          },
          at: [2, 4, 6],
          objects: [
            {
              name: "IndustryRule",
              fields: [
                { name: "score(Lead)", value: { es: "por sector", en: "by industry" }, fresh: true },
              ],
            },
            {
              name: "SizeRule",
              fields: [
                { name: "score(Lead)", value: { es: "por tamaño", en: "by size" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: romper la promesa", en: "Your turn: breaking the promise" },
          text: {
            es: "Borras score de SizeRule y dejas el implements. ¿Qué pasa?",
            en: "You delete score from SizeRule and leave the implements. What happens?",
          },
          at: [2, 3, 3],
          guess: {
            options: [{ es: "Puntúa 0", en: "It scores 0" }, { es: "No compila", en: "Does not compile" }],
            answer: 1,
            right: { es: "Eso es: no compila. Quien firma el contrato tiene que cumplirlo entero.", en: "That is it: it does not compile. Whoever signs the contract has to keep all of it." },
            wrong: { es: "No compila. Quien firma el contrato tiene que cumplirlo entero.", en: "It does not compile. Whoever signs the contract has to keep all of it." },
          },
          objects: [
            {
              name: { es: "El contrato", en: "The contract" },
              fields: [
                { name: "score(Lead)", value: { es: "Integer", en: "Integer" } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "list",
      items: [
        {
          es: "La interfaz solo lista firmas: nombre, parámetros y tipo de retorno. No tiene atributos ni cuerpo.",
          en: "The interface only lists signatures: name, parameters and return type. It has no attributes and no body.",
        },
        {
          es: "implements LeadScoringRule obliga a la clase a tener todos esos métodos, públicos. Si falta uno, no compila.",
          en: "implements LeadScoringRule forces the class to have all those methods, public. If one is missing, it does not compile.",
        },
        {
          es: "Una clase puede implementar varias interfaces a la vez (implements A, B) y, además, heredar de una clase.",
          en: "A class can implement several interfaces at once (implements A, B) and also inherit from a class.",
        },
      ],
    },
    {
      type: "h",
      text: { es: "Polimorfismo: tratar igual lo que es distinto", en: "Polymorphism: treating different things alike" },
    },
    {
      type: "p",
      text: {
        es: "Aquí está la recompensa. Una List<LeadScoringRule> puede guardar reglas de clases distintas, y el bucle que las recorre no necesita saber cuál es cuál: llama a score() y cada una responde a su manera. Para añadir una regla nueva mañana, escribes una clase y la metes en la lista; el bucle no se toca.",
        en: "Here is the payoff. A List<LeadScoringRule> can hold rules of different classes, and the loop walking it does not need to know which is which: it calls score() and each one answers its own way. To add a new rule tomorrow, you write a class and put it in the list; the loop is not touched.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: { es: "El bucle", en: "The loop" },
          code: {
            es: `List<LeadScoringRule> rules =
    new List<LeadScoringRule>{
        new IndustryRule(),
        new SizeRule()
    };
Lead candidate = new Lead(
    Industry = 'Technology',
    NumberOfEmployees = 800);

Integer total = 0;
for (LeadScoringRule rule : rules) {
    total += rule.score(candidate);
}`,
            en: `List<LeadScoringRule> rules =
    new List<LeadScoringRule>{
        new IndustryRule(),
        new SizeRule()
    };
Lead candidate = new Lead(
    Industry = 'Technology',
    NumberOfEmployees = 800);

Integer total = 0;
for (LeadScoringRule rule : rules) {
    total += rule.score(candidate);
}`,
          },
        },
        {
          file: "IndustryRule",
          code: {
            es: `public class IndustryRule
        implements LeadScoringRule {
    public Integer score(Lead candidate) {
        return candidate.Industry == 'Technology'
            ? 20 : 0;
    }
}`,
            en: `public class IndustryRule
        implements LeadScoringRule {
    public Integer score(Lead candidate) {
        return candidate.Industry == 'Technology'
            ? 20 : 0;
    }
}`,
          },
        },
        {
          file: "SizeRule",
          code: {
            es: `public class SizeRule
        implements LeadScoringRule {
    public Integer score(Lead candidate) {
        Integer employees =
            candidate.NumberOfEmployees ?? 0;
        return employees >= 500 ? 30 : 0;
    }
}`,
            en: `public class SizeRule
        implements LeadScoringRule {
    public Integer score(Lead candidate) {
        Integer employees =
            candidate.NumberOfEmployees ?? 0;
        return employees >= 500 ? 30 : 0;
    }
}`,
          },
        },
      ],
      steps: [
        {
          title: { es: "Clases distintas, una lista", en: "Different classes, one list" },
          text: {
            es: "Caben juntas porque las dos cumplen el mismo contrato. Es lo único que pide la lista.",
            en: "They fit together because both keep the same contract. It is all the list asks for.",
          },
          at: [0, 1, 5],
          objects: [
            {
              name: "List<LeadScoringRule>",
              refs: ["rules"],
              fields: [
                { name: "[0]", value: { es: "IndustryRule", en: "IndustryRule" }, fresh: true },
                { name: "[1]", value: { es: "SizeRule", en: "SizeRule" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "El lead que hay que puntuar", en: "The lead to score" },
          text: {
            es: "Del sector tecnológico y con 800 empleados. El total empieza en 0.",
            en: "In the technology industry and with 800 employees. The total starts at 0.",
          },
          at: [0, 6, 10],
          objects: [
            {
              name: "Lead",
              refs: ["candidate"],
              fields: [
                { name: "Industry", value: { es: "Technology", en: "Technology" } },
                { name: { es: "empleados", en: "employees" }, value: { es: "800", en: "800" } },
              ],
            },
            {
              name: "total",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
          ],
        },
        {
          title: { es: "Primera vuelta", en: "First lap" },
          text: {
            es: "rule es «alguna regla». El bucle no sabe cuál: solo sabe que tiene score().",
            en: "rule is “some rule”. The loop does not know which: only that it has score().",
          },
          at: [0, 11, 12],
          objects: [
            {
              name: "rule",
              fields: [
                { name: "LeadScoringRule", value: { es: "", en: "" } },
              ],
              result: { es: "IndustryRule", en: "IndustryRule" },
            },
            {
              name: "total",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
          ],
        },
        {
          title: { es: "Contesta la regla del sector", en: "The industry rule answers" },
          text: {
            es: "Se ejecuta el código del objeto que hay en la lista. Technology: 20 puntos.",
            en: "The code that runs is that of the object in the list. Technology: 20 points.",
          },
          at: [1, 3, 6],
          objects: [
            {
              name: "Lead",
              refs: ["candidate"],
              fields: [
                { name: "Industry", value: { es: "Technology", en: "Technology" } },
                { name: { es: "empleados", en: "employees" }, value: { es: "800", en: "800" } },
              ],
            },
            {
              name: "total",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "20", en: "20" },
            },
          ],
        },
        {
          title: { es: "Te toca: segunda vuelta", en: "Your turn: second lap" },
          text: {
            es: "Ahora rule es SizeRule, y el lead tiene 800 empleados. ¿Cuánto vale total al acabar?",
            en: "Now rule is SizeRule, and the lead has 800 employees. What is total at the end?",
          },
          at: [2, 4, 6],
          guess: {
            options: ["20", "30", "50"],
            answer: 2,
            right: { es: "Eso es: vale 50: los 20 que ya había y los 30 de esta regla. La misma línea, otro comportamiento: eso es polimorfismo.", en: "That is it: it is 50: the 20 already there plus this rule's 30. The same line, different behaviour: that is polymorphism." },
            wrong: { es: "Vale 50: los 20 que ya había y los 30 de esta regla. La misma línea, otro comportamiento: eso es polimorfismo.", en: "It is 50: the 20 already there plus this rule's 30. The same line, different behaviour: that is polymorphism." },
          },
          objects: [
            {
              name: "rule",
              fields: [
                { name: "LeadScoringRule", value: { es: "", en: "" } },
              ],
              result: { es: "SizeRule", en: "SizeRule" },
            },
            {
              name: "total",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "50", en: "50" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
        {
          title: { es: "¿Y una regla nueva mañana?", en: "And a new rule tomorrow?" },
          text: {
            es: "Escribes su clase y añades una línea aquí. El bucle no se toca, y lo que ya funcionaba no corre peligro.",
            en: "You write its class and add one line here. The loop is not touched, and what already worked is not at risk.",
          },
          at: [0, 3, 4],
          objects: [
            {
              name: "List<LeadScoringRule>",
              refs: ["rules"],
              fields: [
                { name: "[0]", value: { es: "IndustryRule", en: "IndustryRule" } },
                { name: "[1]", value: { es: "SizeRule", en: "SizeRule" } },
                { name: "[2]", value: { es: "SourceRule", en: "SourceRule" }, fresh: true },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "h",
      text: { es: "Interfaces que ya existen en la plataforma", en: "Interfaces that already exist on the platform" },
    },
    {
      type: "table",
      head: [
        { es: "Interfaz", en: "Interface" },
        { es: "Te obliga a tener…", en: "Requires you to have…" },
        { es: "Para qué", en: "What for" },
      ],
      rows: [
        [
          { es: "Schedulable", en: "Schedulable" },
          { es: "execute(SchedulableContext ctx)", en: "execute(SchedulableContext ctx)" },
          { es: "Programar la clase desde Setup (Módulo 9)", en: "Scheduling the class from Setup (Module 9)" },
        ],
        [
          { es: "Queueable", en: "Queueable" },
          { es: "execute(QueueableContext ctx)", en: "execute(QueueableContext ctx)" },
          { es: "Trabajo asíncrono encadenable (Módulo 9)", en: "Chainable asynchronous work (Module 9)" },
        ],
        [
          { es: "Database.Batchable", en: "Database.Batchable" },
          { es: "start, execute y finish", en: "start, execute and finish" },
          { es: "Procesar millones de registros (Módulo 9)", en: "Processing millions of records (Module 9)" },
        ],
        [
          { es: "Comparable", en: "Comparable" },
          { es: "compareTo(Object other)", en: "compareTo(Object other)" },
          { es: "Que list.sort() sepa ordenar tus objetos", en: "Letting list.sort() order your objects" },
        ],
      ],
    },
    {
      type: "table",
      head: [
        { es: "", en: "" },
        { es: "Interfaz", en: "Interface" },
        { es: "Clase abstracta", en: "Abstract class" },
      ],
      rows: [
        [
          { es: "¿Tiene código común?", en: "Does it hold shared code?" },
          { es: "No, solo firmas", en: "No, signatures only" },
          { es: "Sí, además de métodos abstractos", en: "Yes, as well as abstract methods" },
        ],
        [
          { es: "¿Cuántas por clase?", en: "How many per class?" },
          { es: "Todas las que quieras", en: "As many as you like" },
          { es: "Una sola (extends)", en: "Only one (extends)" },
        ],
        [
          { es: "Úsala cuando…", en: "Use it when…" },
          { es: "compartes una capacidad", en: "you share a capability" },
          { es: "compartes una base y código", en: "you share a base and code" },
        ],
      ],
    },
    {
      type: "h",
      text: { es: "Por qué no un if por cada tipo", en: "Why not an if per type" },
    },
    {
      type: "p",
      text: {
        es: "Podrías escribir el scoring con un bucle y una cadena de if: si es la regla del sector, haz esto; si es la del origen, esto otro. Funciona el primer trimestre. El segundo, Marketing añade dos reglas y alguien tiene que abrir el bucle, añadir ramas y volver a probarlo todo, arriesgando las reglas que ya funcionaban. Con la interfaz, añadir una regla es escribir una clase nueva y meterla en la lista: el bucle que calcula el total no se toca nunca. Es el mismo razonamiento que, en el Módulo 7, llevará las reglas de casos a clases de servicio: lo que cambia a menudo se aísla de lo que no debería cambiar.",
        en: "You could write the scoring with a loop and a chain of ifs: if it is the industry rule, do this; if it is the source rule, that. It works the first quarter. The second, Marketing adds two rules and someone has to open the loop, add branches and retest everything, risking the rules that already worked. With the interface, adding a rule means writing a new class and putting it in the list: the loop that computes the total is never touched. It is the same reasoning that, in Module 7, will move the case rules into service classes: what changes often is isolated from what should not change.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El elemento Subflow solo conoce el contrato", en: "The Subflow element only knows the contract" },
      text: {
        es: "Yo lo entendí con los subflows: cuando un flow llama a un subflow, solo le importa qué variables de entrada acepta y cuáles devuelve. Puedes cambiar por completo lo que hace ese subflow por dentro (o sustituirlo por otro con las mismas variables) y el flow que lo llama ni se entera. Una interfaz es ese contrato de entradas y salidas, escrito en código: el bucle del scoring llama a score() sin saber qué clase hay detrás.",
        en: "Subflows made it click for me: when a flow calls a subflow, all it cares about is which input variables it accepts and which it returns. You can completely change what that subflow does inside — or swap it for another with the same variables — and the calling flow never notices. An interface is that contract of inputs and outputs, written in code: the scoring loop calls score() without knowing which class is behind it.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "¿Y por qué no un Flow? Porque un flow no elige el subflow al ejecutarse", en: "Why not a Flow? Because a flow cannot pick the subflow at run time" },
      text: {
        es: "Con subflows llegué hasta aquí: cada regla de scoring era un subflow. Pero el elemento Subflow apunta a un flow concreto que eliges al diseñar; no puedes recorrer una lista de reglas y llamar a cada una. Cada regla nueva era un elemento más en el flow principal, y quitar una, otro cambio y otro despliegue. Con la interfaz, añadir una regla es añadir una línea a la lista y el cálculo del total no se toca.",
        en: "With subflows I got this far: each scoring rule was a subflow. But the Subflow element points at one specific flow you choose at design time; you cannot loop over a list of rules and call each one. Every new rule meant one more element in the main flow, and removing one meant another change and another deployment. With the interface, adding a rule is adding a line to the list, and the total calculation is not touched.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      fold: true,
      variant: "tip",
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "Los ejemplos de polimorfismo del libro (las piezas de ajedrez que se mueven cada una a su manera, los empleados que cobran de forma distinta) son exactamente este patrón. Y la herencia múltiple que dibuja el libro (una clase con dos padres), que Apex no permite con clases, se resuelve aquí: una clase puede implementar tantas interfaces como necesite.",
        en: "The book's polymorphism examples — chess pieces each moving their own way, employees paid differently — are exactly this pattern. And the multiple inheritance the book draws (a class with two parents), which Apex does not allow with classes, is solved here: a class can implement as many interfaces as it needs.",
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿qué tiene que hacer una clase para aparecer en Schedule Apex? Si mañana añades una tercera regla de scoring, ¿qué líneas del bucle cambian?",
        en: "Without looking up: what must a class do to appear in Schedule Apex? If you add a third scoring rule tomorrow, which lines of the loop change?",
      },
    },
  ],

  quiz: [
    {
      id: "m05-l10-q1",
      kind: "single",
      prompt: {
        es: "¿Por qué no compila esta clase?",
        en: "Why does this class not compile?",
      },
      code: {
        es: `public interface Notifier {
    void send(String message);
    Boolean isAvailable();
}
public class SlackNotifier implements Notifier {
    public void send(String message) { }
}`,
        en: `public interface Notifier {
    void send(String message);
    Boolean isAvailable();
}
public class SlackNotifier implements Notifier {
    public void send(String message) { }
}`,
      },
      options: [
        {
          es: "No implementa isAvailable(): hay que cumplir todo el contrato.",
          en: "It does not implement isAvailable(): the whole contract must be met.",
        },
        { es: "Falta override en send().", en: "override is missing on send()." },
        { es: "Una interfaz no puede tener métodos void.", en: "An interface cannot have void methods." },
      ],
      answer: 0,
      explain: {
        es: "implements es una promesa: todos los métodos de la interfaz, públicos. Con interfaces no se escribe override.",
        en: "implements is a promise: every method of the interface, public. With interfaces you do not write override.",
      },
      tags: ["find-error"],
    },
    {
      id: "m05-l10-q2",
      kind: "text",
      prompt: {
        es: "¿Qué palabra clave usa una clase para comprometerse a cumplir una interfaz?",
        en: "Which keyword does a class use to commit to meeting an interface?",
      },
      accept: ["implements"],
      placeholder: { es: "una palabra", en: "one word" },
      explain: {
        es: "implements. Para heredar de una clase es extends; para cumplir interfaces, implements.",
        en: "implements. To inherit from a class it is extends; to meet interfaces, implements.",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l10-q3",
      kind: "single",
      prompt: {
        es: "Con las reglas de la teoría, ¿qué total da este lead?",
        en: "With the rules from the theory, what total does this lead get?",
      },
      code: {
        es: `Lead l = new Lead(LastName = 'Ruiz', Company = 'Initech', Industry = 'Retail');
Integer total = 0;
for (LeadScoringRule rule : rules) {
    total += rule.score(l);
}`,
        en: `Lead l = new Lead(LastName = 'Ruiz', Company = 'Initech', Industry = 'Retail');
Integer total = 0;
for (LeadScoringRule rule : rules) {
    total += rule.score(l);
}`,
      },
      options: [
        { es: "0", en: "0" },
        { es: "20", en: "20" },
        { es: "Lanza una excepción: NumberOfEmployees está vacío", en: "It throws an exception: NumberOfEmployees is empty" },
      ],
      answer: 0,
      explain: {
        es: "No es Technology (0) y, como SizeRule convierte el vacío en 0 con ??, tampoco llega a 500 (0). Sin ese ??, la comparación sí habría fallado.",
        en: "It is not Technology (0) and, since SizeRule turns the empty value into 0 with ??, it does not reach 500 either (0). Without that ??, the comparison would have failed.",
      },
      tags: ["predict-output", "spaced", "interleaving"],
      from: { es: "Repaso · M1 L6", en: "Review · M1 L6" },
    },
    {
      id: "m05-l10-q4",
      kind: "multi",
      prompt: {
        es: "¿Qué afirmaciones son ciertas?",
        en: "Which statements are true?",
      },
      options: [
        {
          es: "Una clase puede implementar varias interfaces.",
          en: "A class can implement several interfaces.",
        },
        {
          es: "Una clase puede heredar de una clase e implementar interfaces a la vez.",
          en: "A class can inherit from a class and implement interfaces at the same time.",
        },
        {
          es: "Una interfaz puede guardar atributos con valor.",
          en: "An interface can hold attributes with values.",
        },
        {
          es: "Una variable puede ser del tipo de una interfaz.",
          en: "A variable can be of an interface's type.",
        },
      ],
      answers: [0, 1, 3],
      explain: {
        es: "LeadScoringRule rule = new SizeRule(); es válido. Lo que una interfaz no puede tener es estado: solo firmas.",
        en: "LeadScoringRule rule = new SizeRule(); is valid. What an interface cannot have is state: signatures only.",
      },
    },
    {
      id: "m05-l10-q5",
      kind: "single",
      prompt: {
        es: "Quieres que list.sort() ordene tus objetos Deal por importe. ¿Qué haces?",
        en: "You want list.sort() to order your Deal objects by amount. What do you do?",
      },
      options: [
        {
          es: "Implementar la interfaz Comparable y su método compareTo().",
          en: "Implement the Comparable interface and its compareTo() method.",
        },
        { es: "Heredar de List.", en: "Inherit from List." },
        { es: "Declarar Deal como abstract.", en: "Declare Deal as abstract." },
      ],
      answer: 0,
      explain: {
        es: "sort() no sabe nada de Deal, pero sabe llamar a compareTo() de cualquier cosa que sea Comparable. Es el mismo trato que Schedulable con Setup.",
        en: "sort() knows nothing about Deal, but it knows how to call compareTo() on anything Comparable. It is the same deal Schedulable has with Setup.",
      },
      tags: ["interleaving"],
    },
    {
      id: "m05-l10-q6",
      kind: "single",
      prompt: {
        es: "Varias clases de notificación comparten el mismo método para registrar el envío, y cada una envía a su manera. ¿Qué encaja mejor?",
        en: "Several notification classes share the same method for logging the send, and each sends in its own way. What fits best?",
      },
      options: [
        {
          es: "Una clase abstracta con el registro implementado y send() abstracto",
          en: "An abstract class with the logging implemented and send() abstract",
        },
        {
          es: "Una interfaz, copiando el registro en cada clase",
          en: "An interface, copying the logging into each class",
        },
        {
          es: "Una clase normal sin herencia",
          en: "A plain class with no inheritance",
        },
      ],
      answer: 0,
      explain: {
        es: "Hay código común (el registro): eso pide clase abstracta. Si solo compartieran la capacidad de enviar, bastaría una interfaz.",
        en: "There is shared code (the logging): that calls for an abstract class. If they only shared the ability to send, an interface would do.",
      },
      tags: ["spaced"],
      from: { es: "Repaso · M5 L8", en: "Review · M5 L8" },
    },
  ],

  exercise: {
    draftVersion: 2,
    prompt: {
      es: "TAREA 10 DE 12 · El presupuesto cobra cosas muy distintas: horas de implantación (WorkTicket) y planes de soporte (SupportPlan, también los Premium). Finanzas quiere sumarlas en un único bucle que no sepa qué hay detrás, para que mañana se pueda cobrar algo nuevo, como una formación, sin tocarlo. Las dos clases no se parecen en nada salvo en una cosa: las dos saben decir cuánto cuestan a una tarifa por hora.",
      en: "TASK 10 OF 12 · The quote charges for very different things: implementation hours (WorkTicket) and support plans (SupportPlan, Premium ones too). Finance wants them added up in a single loop that does not know what is behind them, so that tomorrow something new, like a training course, can be charged without touching it. The two classes have nothing in common except one thing: both can say what they cost at an hourly rate.",
    },
    brief: [
      {
        es: "Una interfaz Billable con un solo método: Decimal cost(Decimal hourlyRate).",
        en: "An interface Billable with a single method: Decimal cost(Decimal hourlyRate).",
      },
      {
        es: "WorkTicket cumple el contrato: ya tiene ese método, solo le falta declararlo.",
        en: "WorkTicket meets the contract: it already has that method, it only needs to declare it.",
      },
      {
        es: "SupportPlan también lo cumple: su coste son las horas incluidas por la tarifa.",
        en: "SupportPlan meets it too: its cost is the hours included times the rate.",
      },
      {
        es: "Debajo: una List<Billable> con un parte facturable de 8 horas y un plan Premium, y un bucle que acumule en subtotal su coste a 95 la hora.",
        en: "Below: a List<Billable> with a billable 8-hour ticket and a Premium plan, and a loop that adds up their cost at 95 an hour in subtotal.",
      },
    ],
    starter: {
      es: `// CASO: el presupuesto de renovación de Northwind Trading
// Ya resuelto (tareas 1-9): renovación, precios, RenewalQuote, descuentos y MoneyFormatter.
// PremiumSupportPlan (tarea 7) sigue en su archivo, sin cambios.
// Tarea 10 de 12: todo lo que se cobra, sumado en un solo bucle.

// 1. La interfaz Billable.


// 2. El parte de trabajo de la tarea 1 (en su archivo).
public class WorkTicket {
    public String subject;
    public Decimal hoursSpent;
    public Boolean isBillable;

    public Decimal cost(Decimal hourlyRate) {
        if (isBillable != true || hoursSpent == null) {
            return 0;
        }
        return hoursSpent * hourlyRate;
    }
}

// 3. El plan de soporte de la tarea 9 (en su archivo).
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

// 4. Uso: la lista, el bucle y el subtotal.
`,
      en: `// CASE: Northwind Trading's renewal quote
// Already solved (tasks 1-9): renewal, prices, RenewalQuote, discounts and MoneyFormatter.
// PremiumSupportPlan (task 7) stays in its own file, unchanged.
// Task 10 of 12: everything that is charged, added up in a single loop.

// 1. The Billable interface.


// 2. The work ticket from task 1 (in its own file).
public class WorkTicket {
    public String subject;
    public Decimal hoursSpent;
    public Boolean isBillable;

    public Decimal cost(Decimal hourlyRate) {
        if (isBillable != true || hoursSpent == null) {
            return 0;
        }
        return hoursSpent * hourlyRate;
    }
}

// 3. The support plan from task 9 (in its own file).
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

// 4. Usage: the list, the loop and the subtotal.
`,
    },
    hints: [
      {
        es: "Yo pensaría en Schedule Apex: a Salesforce no le importa qué hace tu clase, solo que cumpla el contrato. Aquí el contrato es «sé decir cuánto cuesto a una tarifa por hora», y WorkTicket ya lo sabe hacer.",
        en: "I would think of Schedule Apex: Salesforce does not care what your class does, only that it meets the contract. Here the contract is «I can say what I cost at an hourly rate», and WorkTicket already knows how.",
      },
      {
        es: "Lo que me ayudó: la interfaz solo lleva la firma, sin cuerpo. Cada clase añade implements Billable en su cabecera; a WorkTicket no le falta nada más, y SupportPlan necesita su propio cost(). PremiumSupportPlan no se toca: hereda el contrato de su padre.",
        en: "What helped me: the interface only carries the signature, with no body. Each class adds implements Billable to its header; WorkTicket needs nothing else, and SupportPlan needs its own cost(). PremiumSupportPlan is not touched: it inherits the contract from its parent.",
      },
      {
        es: "Te dejo el esquema: public interface Billable { Decimal cost(Decimal hourlyRate); } … public class WorkTicket implements Billable { … } … public virtual class SupportPlan implements Billable { … public Decimal cost(Decimal hourlyRate) { return hoursIncluded * hourlyRate; } } … for (Billable item : items) { subtotal += item.cost(95); }",
        en: "Here is the outline: public interface Billable { Decimal cost(Decimal hourlyRate); } … public class WorkTicket implements Billable { … } … public virtual class SupportPlan implements Billable { … public Decimal cost(Decimal hourlyRate) { return hoursIncluded * hourlyRate; } } … for (Billable item : items) { subtotal += item.cost(95); }",
      },
    ],
    solution: {
      es: `public interface Billable {
    Decimal cost(Decimal hourlyRate);
}

public class WorkTicket implements Billable {
    public String subject;
    public Decimal hoursSpent;
    public Boolean isBillable;

    public Decimal cost(Decimal hourlyRate) {
        if (isBillable != true || hoursSpent == null) {
            return 0;
        }
        return hoursSpent * hourlyRate;
    }
}

public virtual class SupportPlan implements Billable {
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

    public Decimal cost(Decimal hourlyRate) {
        return hoursIncluded * hourlyRate;
    }
}

// Uso
WorkTicket setup = new WorkTicket();
setup.subject = 'Configuración de CPQ';
setup.hoursSpent = 8;
setup.isBillable = true;

List<Billable> items = new List<Billable>{
    setup,
    new PremiumSupportPlan('Laura Gómez')
};
Decimal subtotal = 0;
for (Billable item : items) {
    subtotal += item.cost(95);
}
System.debug(subtotal);   // 4560: 760 de horas + 3800 del plan Premium`,
      en: `public interface Billable {
    Decimal cost(Decimal hourlyRate);
}

public class WorkTicket implements Billable {
    public String subject;
    public Decimal hoursSpent;
    public Boolean isBillable;

    public Decimal cost(Decimal hourlyRate) {
        if (isBillable != true || hoursSpent == null) {
            return 0;
        }
        return hoursSpent * hourlyRate;
    }
}

public virtual class SupportPlan implements Billable {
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

    public Decimal cost(Decimal hourlyRate) {
        return hoursIncluded * hourlyRate;
    }
}

// Usage
WorkTicket setup = new WorkTicket();
setup.subject = 'CPQ setup';
setup.hoursSpent = 8;
setup.isBillable = true;

List<Billable> items = new List<Billable>{
    setup,
    new PremiumSupportPlan('Laura Gómez')
};
Decimal subtotal = 0;
for (Billable item : items) {
    subtotal += item.cost(95);
}
System.debug(subtotal);   // 4560: 760 for the hours + 3800 for the Premium plan`,
    },
    checks: [
      {
        id: "m05-l10-c1",
        label: {
          es: "La interfaz Billable declara Decimal cost(Decimal …) sin cuerpo",
          en: "The Billable interface declares Decimal cost(Decimal …) with no body",
        },
        rule: {
          op: "match",
          pattern: "public\\s+interface\\s+Billable\\s*\\{\\s*Decimal\\s+cost\\s*\\(\\s*Decimal\\s+\\w+\\s*\\)\\s*;\\s*\\}",
        },
        onFail: {
          es: "public interface Billable { Decimal cost(Decimal hourlyRate); }. Solo la firma, terminada en punto y coma.",
          en: "public interface Billable { Decimal cost(Decimal hourlyRate); }. Just the signature, ending in a semicolon.",
        },
        otter: {
          es: "Es el contrato de entradas y salidas, como las variables de un subflow: public interface Billable { Decimal cost(Decimal hourlyRate); }, sin cuerpo.",
          en: "It is the inputs-and-outputs contract, like a subflow's variables: public interface Billable { Decimal cost(Decimal hourlyRate); }, with no body.",
        },
      },
      {
        id: "m05-l10-c2",
        label: {
          es: "WorkTicket y SupportPlan implementan Billable",
          en: "WorkTicket and SupportPlan implement Billable",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+class\\s+WorkTicket\\s+implements\\s+Billable\\s*\\{" },
            { op: "match", pattern: "public\\s+virtual\\s+class\\s+SupportPlan\\s+implements\\s+Billable\\s*\\{" },
          ],
        },
        onFail: {
          es: "Cada clase lo declara en su cabecera: public class WorkTicket implements Billable y public virtual class SupportPlan implements Billable.",
          en: "Each class declares it in its header: public class WorkTicket implements Billable and public virtual class SupportPlan implements Billable.",
        },
        otter: {
          es: "Cumplir el contrato hay que declararlo, aunque ya tengas el método: public class WorkTicket implements Billable y public virtual class SupportPlan implements Billable.",
          en: "Meeting the contract has to be declared, even if you already have the method: public class WorkTicket implements Billable and public virtual class SupportPlan implements Billable.",
        },
      },
      {
        id: "m05-l10-c3",
        label: {
          es: "SupportPlan calcula su coste: horas incluidas por la tarifa",
          en: "SupportPlan works out its cost: hours included times the rate",
        },
        rule: {
          op: "all",
          of: [
            { op: "count", pattern: "public\\s+Decimal\\s+cost\\s*\\(\\s*Decimal\\s+\\w+\\s*\\)", min: 2 },
            { op: "match", pattern: "return\\s+([\\w.]*hoursIncluded\\s*\\*\\s*[\\w.]+|[\\w.]+\\s*\\*\\s*[\\w.]*hoursIncluded)\\s*;" },
          ],
        },
        onFail: {
          es: "En SupportPlan: public Decimal cost(Decimal hourlyRate) { return hoursIncluded * hourlyRate; }. Y WorkTicket conserva el suyo.",
          en: "In SupportPlan: public Decimal cost(Decimal hourlyRate) { return hoursIncluded * hourlyRate; }. And WorkTicket keeps its own.",
        },
        otter: {
          es: "SupportPlan también tiene que saber cuánto cuesta: public Decimal cost(Decimal hourlyRate) { return hoursIncluded * hourlyRate; }. El de WorkTicket ya estaba hecho.",
          en: "SupportPlan also has to know what it costs: public Decimal cost(Decimal hourlyRate) { return hoursIncluded * hourlyRate; }. WorkTicket's was already done.",
        },
      },
      {
        id: "m05-l10-c4",
        label: {
          es: "Una List<Billable> con un parte de trabajo y un plan Premium",
          en: "A List<Billable> with a work ticket and a Premium plan",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "List<\\s*Billable\\s*>\\s+\\w+\\s*=\\s*new\\s+List<\\s*Billable\\s*>" },
            { op: "match", pattern: "new\\s+WorkTicket\\s*\\(\\s*\\)" },
            { op: "match", pattern: "new\\s+PremiumSupportPlan\\s*\\(" },
          ],
        },
        onFail: {
          es: "List<Billable> items = new List<Billable>{ setup, new PremiumSupportPlan('Laura Gómez') };, con setup, un WorkTicket facturable de 8 horas.",
          en: "List<Billable> items = new List<Billable>{ setup, new PremiumSupportPlan('Laura Gómez') };, with setup being a billable 8-hour WorkTicket.",
        },
        otter: {
          es: "La lista solo conoce el contrato, como el flow que llama a un subflow solo conoce sus variables: List<Billable> items = new List<Billable>{ setup, new PremiumSupportPlan('Laura Gómez') };",
          en: "The list only knows the contract, just as the flow calling a subflow only knows its variables: List<Billable> items = new List<Billable>{ setup, new PremiumSupportPlan('Laura Gómez') };",
        },
      },
      {
        id: "m05-l10-c5",
        label: {
          es: "El bucle solo conoce el contrato y acumula en subtotal",
          en: "The loop only knows the contract and adds up in subtotal",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "for\\s*\\(\\s*Billable\\s+(\\w+)\\s*:\\s*\\w+\\s*\\)\\s*\\{[\\s\\S]*?subtotal\\s*\\+=\\s*\\1\\.cost\\s*\\(\\s*95\\s*\\)" },
            { op: "absent", pattern: "instanceof" },
          ],
        },
        onFail: {
          es: "for (Billable item : items) { subtotal += item.cost(95); }. Sin preguntar qué clase es cada uno.",
          en: "for (Billable item : items) { subtotal += item.cost(95); }. Without asking which class each one is.",
        },
        otter: {
          es: "El bucle no pregunta qué es cada cosa: for (Billable item : items) { subtotal += item.cost(95); }. Cada pieza responde a su manera.",
          en: "The loop does not ask what each thing is: for (Billable item : items) { subtotal += item.cost(95); }. Each piece answers its own way.",
        },
        onPass: {
          es: "El Premium entra en la lista sin escribir implements: lo heredó de SupportPlan. Para cobrar una formación mañana bastan una clase nueva y una línea en la lista.",
          en: "The Premium plan joins the list without writing implements: it inherited it from SupportPlan. To charge for a training course tomorrow, a new class and one line in the list are enough.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Por qué una interfaz y no una clase abstracta Billable? ¿Qué comparten de verdad WorkTicket y SupportPlan?",
        en: "Why an interface and not an abstract Billable class? What do WorkTicket and SupportPlan really share?",
      },
    ],
    outro: {
      es: "Ya haces que clases que no se parecen cumplan un mismo contrato y las tratas igual en un bucle. En la tarea 11 volvemos al presupuesto de la tarea 6: un sí o no para «enviado» ya no basta, y Finanzas quiere ver cada línea.",
      en: "You can now make classes that look nothing alike meet the same contract and treat them the same way in a loop. In task 11 we go back to task 6's quote: a yes or no for «sent» is no longer enough, and Finance wants to see every line.",
    },
    voice: "otter",
  },
};
