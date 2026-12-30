import type { Lesson } from "@/lib/types";

export const l01IfElse: Lesson = {
  id: "m02-l01",
  slug: "if-else",
  n: 1,
  kind: "lesson",
  minutes: 32,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso del Módulo 1", en: "Remember? · Review of Module 1" },
    prompt: {
      es: "Con String tier = amount >= 100000 ? 'Gold' : 'Standard';, ¿qué vale tier si amount es 50000?",
      en: "With String tier = amount >= 100000 ? 'Gold' : 'Standard';, what is tier if amount is 50000?",
    },
    options: [
      { es: "'Gold'", en: "'Gold'" },
      { es: "'Standard'", en: "'Standard'" },
      { es: "null", en: "null" },
    ],
    answer: 1,
    explain: {
      es: "50000 no llega a 100000, así que gana el valor de después de los dos puntos. Hoy verás la versión larga de esa misma decisión: if / else.",
      en: "50000 does not reach 100000, so the value after the colon wins. Today you will see the long version of that same decision: if / else.",
    },
  },
  title: { es: "Decidir: if, switch y expresiones", en: "Deciding: if, switch and expressions" },
  summary: {
    es: "El nodo Decision de Flow escrito en código: if / else if / else para rangos y condiciones, switch para los valores de un picklist, y cuándo basta una expresión. Más el ámbito: hasta dónde vive cada variable.",
    en: "Flow's Decision node written as code: if / else if / else for ranges and conditions, switch for picklist values, and when an expression is enough. Plus scope: how far each variable lives.",
  },
  analogy: { es: "Un elemento Decision de Flow, con sus salidas y su salida por defecto", en: "A Flow Decision element, with its outcomes and its default outcome" },
  objectives: [
    { es: "Escribir un if con su condición y su bloque, y añadirle else y else if.", en: "Write an if with its condition and block, and add else and else if to it." },
    { es: "Ordenar las ramas de un else if sabiendo que gana la primera que se cumple.", en: "Order the branches of an else if knowing that the first true one wins." },
    {
      es: "Escribir un switch on con varias ramas when, valores agrupados y when else.",
      en: "Write a switch on with several when branches, grouped values and when else.",
    },
    { es: "Distinguir una expresión de una sentencia y saber dónde puede ir cada una.", en: "Tell an expression from a statement and know where each one can go." },
    {
      es: "Declarar cada variable en el ámbito correcto para poder usarla donde la necesitas.",
      en: "Declare each variable in the right scope so you can use it where you need it.",
    },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "Hasta ahora tu código hacía siempre lo mismo, de arriba abajo. Con if aprende a elegir: «si la oportunidad supera 100.000, avisa a dirección; si no, sigue». Es la primera vez que el código decide, y lo hace exactamente como un nodo Decision.",
        en: "Until now your code always did the same thing, top to bottom. With if it learns to choose: “if the opportunity is over 100,000, alert management; otherwise, carry on.” It is the first time the code decides, and it does so exactly like a Decision element.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Cuando yo hacía esto en Flow, arrastraba un Decision, creaba una salida «Gran cuenta» con la condición Amount ≥ 100000 y dejaba la salida por defecto para todo lo demás. En Apex es lo mismo con otra ropa: la salida es if, la condición va entre paréntesis y lo que cuelga de la salida va entre llaves. La salida por defecto se llama else.",
        en: "When I did this in Flow, I dragged in a Decision, created a «Big account» outcome with the condition Amount ≥ 100000 and left the default outcome for everything else. In Apex it is the same thing in different clothes: the outcome is if, the condition goes in brackets and whatever hangs off the outcome goes in braces. The default outcome is called else.",
      },
      voice: "otter",
    },
    {
      type: "livecode",
      parts: [
        {
          file: "if / else",
          code: {
            es: `Decimal amount = 150000;

if (amount >= 100000) {
    System.debug('Avisar a dirección');
}

String approver;
if (amount >= 50000) {
    approver = 'Director';
} else {
    approver = 'Jefe de equipo';
}`,
            en: `Decimal amount = 150000;

if (amount >= 100000) {
    System.debug('Tell management');
}

String approver;
if (amount >= 50000) {
    approver = 'Director';
} else {
    approver = 'Team lead';
}`,
          },
        },
        {
          file: "else if",
          code: {
            es: `Decimal amount = 150000;
String tier;

if (amount >= 10000) {
    tier = 'Bronce';
} else if (amount >= 100000) {
    tier = 'Oro';
}
System.debug(tier);`,
            en: `Decimal amount = 150000;
String tier;

if (amount >= 10000) {
    tier = 'Bronze';
} else if (amount >= 100000) {
    tier = 'Gold';
}
System.debug(tier);`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Una pregunta de sí o no", en: "A yes or no question" },
          text: {
            es: "Entre paréntesis va la condición, y siempre vale true o false. ¿150000 es mayor o igual que 100000? Sí: true.",
            en: "The condition goes in parentheses, and it is always true or false. Is 150000 greater than or equal to 100000? Yes: true.",
          },
          at: [0, 1, 3],
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "150000", en: "150000" },
            },
          ],
        },
        {
          title: { es: "Si es true, entra en las llaves", en: "If true, it goes inside the braces" },
          text: {
            es: "Lo que hay entre { y } es el [[bloque]] que cuelga de la condición. Si fuera false, Apex lo saltaría entero y seguiría debajo.",
            en: "What sits between { and } is the [[bloque|block]] that hangs from the condition. Were it false, Apex would skip it whole and carry on below.",
          },
          at: [0, 4, 5],
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "150000", en: "150000" },
            },
            {
              name: "Debug",
              fields: [
                { name: { es: "en el log", en: "in the log" }, value: { es: "", en: "" } },
              ],
              result: { es: "Avisar a dirección", en: "Tell management" },
            },
          ],
        },
        {
          title: { es: "La variable se declara fuera", en: "The variable is declared outside" },
          text: {
            es: "Está aquí a propósito: lo que se declara dentro de unas llaves desaparece al cerrarlas. Eso es su [[ambito|ámbito]].",
            en: "It is here on purpose: whatever is declared inside braces is gone when they close. That is its [[ambito|scope]].",
          },
          at: [0, 7, 7],
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "150000", en: "150000" },
            },
            {
              name: "approver",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
          ],
        },
        {
          title: { es: "Gana la primera rama", en: "The first branch wins" },
          text: {
            es: "150000 supera los 50000, así que approver recibe 'Director'.",
            en: "150000 is over 50000, so approver gets 'Director'.",
          },
          at: [0, 8, 9],
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "150000", en: "150000" },
            },
            {
              name: "approver",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Director'", en: "'Director'" },
            },
          ],
        },
        {
          title: { es: "else: la salida por defecto", en: "else: the default outcome" },
          text: {
            es: "No lleva condición: recoge todo lo que no entró arriba. De las dos ramas se ejecuta siempre una, nunca las dos. Esta vez, else se salta.",
            en: "It takes no condition: it catches everything that did not get in above. Of the two branches exactly one always runs, never both. This time, else is skipped.",
          },
          at: [0, 10, 12],
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "150000", en: "150000" },
            },
            {
              name: "approver",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Director'", en: "'Director'" },
            },
          ],
        },
        {
          title: { es: "Te toca: ¿Oro o Bronce?", en: "Your turn: Gold or Bronze?" },
          text: {
            es: "Con else if hay varias salidas, y Apex las mira de arriba abajo. ¿Qué nivel sale para 150000?",
            en: "With else if there are several outcomes, and Apex checks them from top to bottom. Which tier comes out for 150000?",
          },
          at: [1, 4, 8],
          guess: {
            options: ["if", "else if", "null"],
            answer: 0,
            right: { es: "Eso es: entra en la primera condición que se cumple, Bronce, y ya no mira más. Con rangos, empieza siempre por el más alto.", en: "That is it: it takes the first condition that holds, Bronze, and looks no further. With ranges, always start with the highest." },
            wrong: { es: "Sale la primera, Bronce: es la primera condición que se cumple y Apex ya no mira más. Con rangos, empieza por el más alto.", en: "The first one, Bronze: it is the first condition that holds and Apex looks no further. With ranges, start with the highest." },
          },
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "150000", en: "150000" },
            },
            {
              name: "tier",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Bronce'", en: "'Bronze'" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "h",
      text: { es: "else if: varias salidas, en orden", en: "else if: several outcomes, in order" },
    },
    {
      type: "diagram",
      id: "m02-if-chain",
      caption: {
        es: "Una cadena de else if es un Decision con salidas ordenadas: la primera condición verdadera gana y el resto se salta. Elige una facturación y reprodúcelo paso a paso.",
        en: "An else if chain is a Decision with ordered outcomes: the first true condition wins and the rest are skipped. Pick a revenue and play it step by step.",
      },
    },
    {
      type: "code",
      code: {
        es: `// ❌ Mal ordenado: 250.000 cumple la primera condición
if (amount >= 10000) {
    tier = 'Bronce';
} else if (amount >= 100000) {
    tier = 'Oro';          // nunca se alcanza
}

// ✅ De la condición más exigente a la menos exigente
if (amount >= 100000) {
    tier = 'Oro';
} else if (amount >= 10000) {
    tier = 'Bronce';
} else {
    tier = 'Estándar';
}`,
        en: `// ❌ Wrong order: 250,000 meets the first condition
if (amount >= 10000) {
    tier = 'Bronze';
} else if (amount >= 100000) {
    tier = 'Gold';         // never reached
}

// ✅ From the strictest condition to the loosest
if (amount >= 100000) {
    tier = 'Gold';
} else if (amount >= 10000) {
    tier = 'Bronze';
} else {
    tier = 'Standard';
}`,
      },
      caption: { es: "Con rangos numéricos, empieza siempre por el más alto.", en: "With numeric ranges, always start with the highest one." },
    },
    {
      type: "h",
      text: { es: "Condiciones que no revientan", en: "Conditions that do not blow up" },
    },
    {
      type: "p",
      text: {
        es: "La condición tiene que ser un Boolean. Y aquí vuelve el [[null]] del Módulo 1: un Boolean declarado sin valor no es false, es null, y un if sobre null lanza una [[excepcion|excepción]]. Lo mismo pasa si comparas un campo vacío con un número. La defensa es la de siempre: comprobar null primero y apoyarte en la evaluación en corto de &&.",
        en: "The condition has to be a Boolean. And here the [[null]] from Module 1 returns: a Boolean declared without a value is not false, it is null, and an if on null throws an [[excepcion|exception]]. The same happens if you compare an empty field with a number. The defence is the usual one: check for null first and lean on the short-circuit evaluation of &&.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "= no es ==", en: "= is not ==" },
      text: {
        es: "if (stage = 'Closed Won') no pregunta nada: intenta asignar. Apex no lo deja compilar porque el resultado no es un Boolean. Dentro de una condición siempre va ==.",
        en: "if (stage = 'Closed Won') asks nothing: it tries to assign. Apex will not compile it because the result is not a Boolean. Inside a condition it is always ==.",
      },
    },
    {
      type: "table",
      head: [
        { es: "En Flow", en: "In Flow" },
        { es: "En Apex", en: "In Apex" },
      ],
      rows: [
        [
          { es: "Elemento Decision", en: "Decision element" },
          { es: "if / else if / else", en: "if / else if / else" },
        ],
        [
          { es: "Condición de una salida", en: "An outcome's condition" },
          { es: "(amount >= 100000)", en: "(amount >= 100000)" },
        ],
        [
          { es: "«All conditions are met»", en: "“All conditions are met”" },
          { es: "&&", en: "&&" },
        ],
        [
          { es: "«Any condition is met»", en: "“Any condition is met”" },
          { es: "||", en: "||" },
        ],
        [
          { es: "Salida por defecto", en: "Default outcome" },
          { es: "else", en: "else" },
        ],
      ],
    },
    {
      type: "p",
      text: {
        es: "En el Módulo 1 preparaste los datos de la renovación de Northwind Trading. Ahora que los datos están, la reunión con Ventas cambia de tono: ya no piden «guárdame esto», piden «que Salesforce DECIDA solo». Y decidir es exactamente de lo que va este módulo. Como en el anterior, los tres talleres son un mismo encargo troceado: cada uno resuelve un grupo de reglas, y el último las junta todas.",
        en: "In Module 1 you prepared the data for Northwind Trading's renewal. Now the data is there, the meeting with Sales changes tone: they no longer ask “store this for me”, they ask “let Salesforce DECIDE on its own”. And deciding is exactly what this module is about. As in the previous one, the three workshops are one assignment cut into pieces: each solves a group of rules, and the last one puts them all together.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Lo que pidieron, regla por regla", en: "What they asked for, rule by rule" },
      text: {
        es: "Vuelvo de la reunión de Northwind y esto es lo que pidieron, regla por regla: «Queremos que el sistema decida solo: el nivel de servicio de cada cuenta según lo que factura; en cuántas horas se responde cada caso según su prioridad; quién aprueba cada renovación y si pasa por Legal; cuántos meses faltan para el objetivo; el resumen del pipeline del lunes; cuál es el primer caso urgente de la cola; qué leads de la feria son de clientes que ya tenemos; y la revisión trimestral con todo eso junto». Yo, como Admin, lo habría intentado con reglas de validación, fórmulas y Flows repartidos por la org. Aquí va todo en código, y las tres primeras reglas son las de hoy.",
        en: "I have just come back from the Northwind meeting and this is what they asked for, rule by rule: “We want the system to decide on its own: each account's service tier from what it bills; how many hours each case gets for a response from its priority; who approves each renewal and whether it goes through Legal; how many months until the target; Monday's pipeline summary; which is the first urgent case in the queue; which trade-show leads come from customers we already have; and the quarterly review with all of that together.” As an Admin I would have tried it with validation rules, formulas and Flows scattered across the org. Here it all goes in code, and the first three rules are today's.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "switch: elegir por valor", en: "switch: picking by value" },
    },
    {
      type: "p",
      text: {
        es: "Muchas decisiones de negocio no son «¿es mayor que?», sino «¿cuál de estos valores es?»: el origen de un caso, la etapa de una oportunidad, el sector de una cuenta. Para eso una cadena de else if funciona, pero switch lo dice más claro.",
        en: "Many business decisions are not “is it bigger than?” but “which of these values is it?”: a case's origin, an opportunity's stage, an account's industry. An else if chain works for that, but switch says it more clearly.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `Case support = new Case(Origin = 'Email');
String queueName;

switch on support.Origin {
    when 'Phone' {
        queueName = 'Teléfono';
    }
    when 'Email', 'Web' {
        queueName = 'Digital';
    }
    when null {
        queueName = 'Revisión';
    }
    when else {
        queueName = 'General';
    }
}`,
            en: `Case support = new Case(Origin = 'Email');
String queueName;

switch on support.Origin {
    when 'Phone' {
        queueName = 'Phone line';
    }
    when 'Email', 'Web' {
        queueName = 'Digital';
    }
    when null {
        queueName = 'Review';
    }
    when else {
        queueName = 'General';
    }
}`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Un caso y una pregunta", en: "A case and a question" },
          text: {
            es: "¿A qué cola va? No es «¿es mayor que?», es «¿cuál de estos valores es?». Para eso está switch.",
            en: "Which queue does it go to? It is not “is it greater than?” but “which of these values is it?”. That is what switch is for.",
          },
          at: [0, 1, 2],
          objects: [
            {
              name: "Case",
              refs: ["support"],
              fields: [
                { name: "Origin", value: { es: "'Email'", en: "'Email'" } },
              ],
            },
            {
              name: "queueName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
          ],
        },
        {
          title: { es: "Mira el valor una sola vez", en: "It looks at the value once" },
          text: {
            es: "Detrás de switch on va lo que se evalúa. Cada when es una salida, como en un Decision.",
            en: "What is evaluated goes after switch on. Each when is an outcome, like in a Decision.",
          },
          at: [0, 4, 4],
          objects: [
            {
              name: "Case",
              refs: ["support"],
              fields: [
                { name: "Origin", value: { es: "'Email'", en: "'Email'" } },
              ],
            },
            {
              name: "queueName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
          ],
        },
        {
          title: { es: "'Phone' no es", en: "'Phone' is not it" },
          text: {
            es: "El valor no coincide y la rama se salta entera.",
            en: "The value does not match and the whole branch is skipped.",
          },
          at: [0, 5, 7],
          objects: [
            {
              name: "Case",
              refs: ["support"],
              fields: [
                { name: "Origin", value: { es: "'Email'", en: "'Email'" } },
              ],
            },
            {
              name: "queueName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
          ],
        },
        {
          title: { es: "Varios valores, una rama", en: "Several values, one branch" },
          text: {
            es: "La coma significa «o». Coincide con 'Email', se ejecuta y el switch termina ahí: no hace falta ninguna palabra para salir.",
            en: "The comma means “or”. It matches 'Email', runs, and the switch ends there: no word is needed to leave.",
          },
          at: [0, 8, 10],
          objects: [
            {
              name: "Case",
              refs: ["support"],
              fields: [
                { name: "Origin", value: { es: "'Email'", en: "'Email'" } },
              ],
            },
            {
              name: "queueName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Digital'", en: "'Digital'" },
            },
          ],
        },
        {
          title: { es: "El campo vacío tiene su rama", en: "The empty field has its own branch" },
          text: {
            es: "when null recoge un Origin sin rellenar. Si no la escribes, ese caso acaba en when else, sin ningún error.",
            en: "when null catches an Origin nobody filled in. If you leave it out, that case ends up in when else, with no error.",
          },
          at: [0, 11, 13],
          objects: [
            {
              name: "Case",
              refs: ["support"],
              fields: [
                { name: "Origin", value: { es: "null", en: "null" } },
              ],
            },
            {
              name: "queueName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Revisión'", en: "'Review'" },
            },
          ],
        },
        {
          title: { es: "Te toca: 'phone' en minúsculas", en: "Your turn: 'phone' in lower case" },
          text: {
            es: "Llega un caso con el origen escrito a mano. ¿A qué cola va?",
            en: "A case comes in with its origin typed by hand. Which queue does it go to?",
          },
          at: [0, 14, 16],
          guess: {
            options: ["when 'Phone'", "when else"],
            answer: 1,
            right: { es: "Eso es: == no mira las mayúsculas, pero switch sí: 'phone' no es 'Phone'.", en: "That is it: == ignores upper and lower case, but switch does not: 'phone' is not 'Phone'." },
            wrong: { es: "Va a when else: == no mira las mayúsculas, pero switch sí, y 'phone' no es 'Phone'.", en: "It goes to when else: == ignores upper and lower case, but switch does not, and 'phone' is not 'Phone'." },
          },
          objects: [
            {
              name: "Case",
              refs: ["support"],
              fields: [
                { name: "Origin", value: { es: "'phone'", en: "'phone'" } },
              ],
            },
            {
              name: "queueName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'General'", en: "'General'" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "p",
      text: {
        es: "Los valores de un when tienen que ser fijos y escritos tal cual: 'Phone', 3, null. No valen rangos ni condiciones como amount > 1000. Por eso switch sirve para Strings (picklists), Integer y Long, pero la pregunta «¿está entre 10.000 y 100.000?» sigue siendo trabajo de if.",
        en: "The values in a when have to be fixed and written literally: 'Phone', 3, null. Ranges and conditions like amount > 1000 are not allowed. That is why switch works for Strings (picklists), Integer and Long, but the question “is it between 10,000 and 100,000?” is still a job for if.",
      },
    },
    {
      type: "table",
      head: [
        { es: "La pregunta es…", en: "The question is…" },
        { es: "Usa", en: "Use" },
      ],
      rows: [
        [
          { es: "¿Qué valor del picklist tiene?", en: "Which picklist value does it hold?" },
          { es: "switch", en: "switch" },
        ],
        [
          { es: "¿Es mayor, menor o está entre dos números?", en: "Is it greater, smaller or between two numbers?" },
          { es: "if / else if", en: "if / else if" },
        ],
        [
          { es: "¿Se cumplen varias cosas a la vez?", en: "Do several things hold at once?" },
          { es: "if con && o ||", en: "if with && or ||" },
        ],
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "En switch, las mayúsculas cuentan", en: "In a switch, case matters" },
      text: {
        es: "Recuerda que == entre Strings ignora mayúsculas. switch no: when 'Phone' no atrapa 'phone'. Con picklists no suele ser un problema porque el valor viene siempre igual, pero si el texto lo escribe una persona, normalízalo antes con toUpperCase() y escribe los when en mayúsculas.",
        en: "Remember that == between Strings ignores case. switch does not: when 'Phone' does not catch 'phone'. With picklists this is rarely a problem because the value always arrives the same way, but if a person typed the text, normalise it first with toUpperCase() and write the whens in upper case.",
      },
    },
    {
      type: "h",
      text: { es: "Expresión o sentencia", en: "Expression or statement" },
    },
    {
      type: "p",
      text: {
        es: "Una expresión es un trozo de código que da un valor, como un campo fórmula: amount * 1.21, stage == 'Closed Won', name.trim(). Una sentencia es una orden completa que hace algo, como un elemento de Flow: una declaración, un System.debug, un if entero. Las simples terminan en punto y coma; las que llevan bloque, en su llave de cierre.",
        en: "An expression is a piece of code that produces a value, like a formula field: amount * 1.21, stage == 'Closed Won', name.trim(). A statement is a complete order that does something, like a Flow element: a declaration, a System.debug, a whole if. Simple ones end with a semicolon; those with a block end at their closing brace.",
      },
    },
    {
      type: "p",
      text: {
        es: "Aquí la diferencia se vuelve práctica. El operador condicional que viste en Operadores (condición ? a : b) es una expresión: elige un valor. if es una sentencia: elige qué hacer. Si lo único que cambia entre las dos ramas es el valor que asignas, el operador condicional lo dice en una línea. Si cambian las acciones, usa if.",
        en: "Here the difference becomes practical. The conditional operator you saw in Operators — condition ? a : b — is an expression: it picks a value. if is a statement: it picks what to do. If the only thing that changes between the two branches is the value you assign, the conditional operator says it in one line. If the actions change, use if.",
      },
    },
    {
      type: "code",
      code: {
        es: `// Solo cambia el valor → expresión
String approver = amount >= 50000 ? 'Director' : 'Jefe de equipo';

// Cambian las acciones → sentencia
if (amount >= 50000) {
    System.debug('Pedir aprobación');
    requiresLegal = true;
} else {
    System.debug('Aprobación automática');
}`,
        en: `// Only the value changes → expression
String approver = amount >= 50000 ? 'Director' : 'Team lead';

// The actions change → statement
if (amount >= 50000) {
    System.debug('Request approval');
    requiresLegal = true;
} else {
    System.debug('Auto-approved');
}`,
      },
    },
    {
      type: "callout",
      variant: "tip",
      title: { es: "Un Boolean ya es una respuesta", en: "A Boolean is already an answer" },
      text: {
        es: "Si escribes if (amount > 1000) { isBig = true; } else { isBig = false; }, estás traduciendo una expresión a una sentencia para volver a obtener la misma expresión. Boolean isBig = amount > 1000; dice lo mismo.",
        en: "If you write if (amount > 1000) { isBig = true; } else { isBig = false; }, you are translating an expression into a statement only to get the same expression back. Boolean isBig = amount > 1000; says the same thing.",
      },
    },
    {
      type: "h",
      text: { es: "Ámbito: cada variable vive dentro de sus llaves", en: "Scope: every variable lives inside its braces" },
    },
    {
      type: "p",
      text: {
        es: "Una variable existe desde la línea en que se declara hasta la llave que cierra el [[bloque]] donde se declaró. Esa zona es su [[ambito|ámbito]]. Declarada dentro de un if, desaparece al cerrarse el if, y usarla después es un error de compilación. La solución es declararla antes, fuera, y solo asignarla dentro.",
        en: "A variable exists from the line where it is declared until the brace that closes the [[bloque|block]] it was declared in. That zone is its [[ambito|scope]]. Declared inside an if, it disappears when the if closes, and using it afterwards is a compile error. The fix is to declare it earlier, outside, and only assign it inside.",
      },
    },
    {
      type: "diagram",
      id: "m02-scope",
      caption: {
        es: "Desde dentro se ve lo de fuera; desde fuera no se ve lo de dentro.",
        en: "From inside you can see what is outside; from outside you cannot see what is inside.",
      },
    },
    {
      type: "code",
      code: {
        es: `// ❌ approver solo existe dentro de cada rama
if (amount >= 50000) {
    String approver = 'Director';
} else {
    String approver = 'Jefe de equipo';
}
System.debug(approver);   // no compila: aquí approver no existe

// ✅ se declara fuera y se asigna dentro
String approver;
if (amount >= 50000) {
    approver = 'Director';
} else {
    approver = 'Jefe de equipo';
}
System.debug(approver);`,
        en: `// ❌ approver only exists inside each branch
if (amount >= 50000) {
    String approver = 'Director';
} else {
    String approver = 'Team lead';
}
System.debug(approver);   // does not compile: approver does not exist here

// ✅ declared outside, assigned inside
String approver;
if (amount >= 50000) {
    approver = 'Director';
} else {
    approver = 'Team lead';
}
System.debug(approver);`,
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: en una cadena de else if, ¿qué rama se ejecuta si se cumplen dos condiciones? ¿Por qué when amount > 1000 no compila? ¿Y por qué una variable declarada dentro de un else no se puede leer debajo?",
        en: "Without looking up: in an else if chain, which branch runs when two conditions hold? Why does when amount > 1000 not compile? And why can a variable declared inside an else not be read below it?",
      },
    },
  ],
  quiz: [
    {
      id: "m02-l01-q1",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `Integer score = 85;
String grade;
if (score >= 50) {
    grade = 'C';
} else if (score >= 80) {
    grade = 'B';
} else {
    grade = 'D';
}
System.debug(grade);`,
        en: `Integer score = 85;
String grade;
if (score >= 50) {
    grade = 'C';
} else if (score >= 80) {
    grade = 'B';
} else {
    grade = 'D';
}
System.debug(grade);`,
      },
      options: [
        { es: "C", en: "C" },
        { es: "B", en: "B" },
        { es: "D", en: "D" },
        { es: "C y después B", en: "C and then B" },
      ],
      answer: 0,
      explain: {
        es: "85 cumple la primera condición (≥ 50), así que entra ahí y el resto de la cadena ni se evalúa. Para que salga B, la condición ≥ 80 tendría que ir antes.",
        en: "85 meets the first condition (≥ 50), so it goes in there and the rest of the chain is not even evaluated. For B to come out, the ≥ 80 condition would have to come first.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m02-l01-q2",
      kind: "single",
      prompt: { es: "¿Qué le pasa a este código?", en: "What is wrong with this code?" },
      code: {
        es: `String stage = 'Prospecting';
if (stage = 'Closed Won') {
    System.debug('¡Ganada!');
}`,
        en: `String stage = 'Prospecting';
if (stage = 'Closed Won') {
    System.debug('Won!');
}`,
      },
      options: [
        { es: "No compila: usa = (asignar) en lugar de == (comparar).", en: "It does not compile: it uses = (assign) instead of == (compare)." },
        { es: "Compila y muestra «¡Ganada!».", en: "It compiles and prints “Won!”." },
        { es: "Compila y no muestra nada.", en: "It compiles and prints nothing." },
        { es: "Compila, pero cambia la etapa a Closed Won.", en: "It compiles, but changes the stage to Closed Won." },
      ],
      answer: 0,
      explain: {
        es: "Una condición tiene que ser un Boolean. stage = 'Closed Won' es una asignación, no una pregunta, y Apex la rechaza al compilar.",
        en: "A condition has to be a Boolean. stage = 'Closed Won' is an assignment, not a question, and Apex rejects it at compile time.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m02-l01-q3",
      kind: "single",
      prompt: { es: "¿Entra el código en el bloque del if?", en: "Does the code enter the if block?" },
      code: {
        es: `String region = 'emea';
if (region == 'EMEA') {
    System.debug('Equipo europeo');
}`,
        en: `String region = 'emea';
if (region == 'EMEA') {
    System.debug('European team');
}`,
      },
      options: [
        { es: "Sí: == entre Strings ignora mayúsculas y minúsculas.", en: "Yes: == between Strings ignores upper and lower case." },
        { es: "No: 'emea' y 'EMEA' son textos distintos.", en: "No: 'emea' and 'EMEA' are different texts." },
        { es: "No compila: los Strings se comparan con equals().", en: "It does not compile: Strings are compared with equals()." },
      ],
      answer: 0,
      explain: {
        es: "Lo viste en String: == compara textos sin distinguir mayúsculas. Si necesitas una comparación estricta, usa equals().",
        en: "You saw it in String: == compares text without telling case apart. If you need a strict comparison, use equals().",
      },
      tags: [
        "spaced",
        "interleaving",
      ],
      from: { es: "Repaso · M1 L3", en: "Review · M1 L3" },
    },
    {
      id: "m02-l01-q4",
      kind: "text",
      prompt: {
        es: "¿Qué palabra clave abre la rama que se ejecuta cuando ninguna condición anterior se ha cumplido?",
        en: "Which keyword opens the branch that runs when no previous condition was met?",
      },
      accept: [
        "else",
      ],
      placeholder: { es: "una palabra", en: "one word" },
      explain: {
        es: "else. Es la salida por defecto del Decision: no lleva condición y recoge todo lo demás.",
        en: "else. It is the Decision's default outcome: it takes no condition and catches everything else.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m02-l02-q1",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `String origin = 'web';
switch on origin {
    when 'Web' {
        System.debug('Digital');
    }
    when else {
        System.debug('Otro');
    }
}`,
        en: `String origin = 'web';
switch on origin {
    when 'Web' {
        System.debug('Digital');
    }
    when else {
        System.debug('Other');
    }
}`,
      },
      options: [
        { es: "Otro", en: "Other" },
        { es: "Digital", en: "Digital" },
        { es: "Nada", en: "Nothing" },
        { es: "Lanza una excepción", en: "It throws an exception" },
      ],
      answer: 0,
      explain: {
        es: "switch distingue mayúsculas: 'web' no es 'Web', así que cae en when else. Con == sí habrían sido iguales.",
        en: "switch is case-sensitive: 'web' is not 'Web', so it falls into when else. With == they would have been equal.",
      },
      tags: [
        "predict-output",
        "interleaving",
      ],
    },
    {
      id: "m02-l02-q3",
      kind: "single",
      prompt: { es: "Lead.Rating está vacío y el switch no tiene when null. ¿Qué pasa?", en: "Lead.Rating is empty and the switch has no when null. What happens?" },
      options: [
        { es: "Entra en when else.", en: "It goes into when else." },
        { es: "Lanza una NullPointerException.", en: "It throws a NullPointerException." },
        { es: "No entra en ninguna rama.", en: "It enters no branch at all." },
        { es: "No compila.", en: "It does not compile." },
      ],
      answer: 0,
      explain: {
        es: "Un null que no tiene rama propia cae en when else, sin excepción. Si el vacío merece un trato distinto, dale su propio when null.",
        en: "A null with no branch of its own falls into when else, with no exception. If the empty value deserves different handling, give it its own when null.",
      },
    },
    {
      id: "m02-l02-q5",
      kind: "multi",
      prompt: { es: "¿Qué preguntas se resuelven bien con switch?", en: "Which questions are a good fit for switch?" },
      options: [
        { es: "¿Qué equipo atiende según Case.Origin?", en: "Which team handles it, by Case.Origin?" },
        { es: "¿Qué descuento aplica si el importe está entre 10.000 y 50.000?", en: "Which discount applies if the amount is between 10,000 and 50,000?" },
        {
          es: "¿Qué plantilla de correo usar según el idioma del contacto ('es', 'en', 'fr')?",
          en: "Which email template to use by the contact's language ('es', 'en', 'fr')?",
        },
        { es: "¿La cuenta es cliente y además tiene más de 50 empleados?", en: "Is the account a customer and does it also have more than 50 employees?" },
      ],
      answers: [0, 2],
      explain: {
        es: "switch brilla con valores exactos de un mismo campo. Los rangos y las combinaciones de condiciones necesitan if.",
        en: "switch shines with exact values of a single field. Ranges and combined conditions need if.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m02-l03-q1",
      kind: "multi",
      prompt: { es: "¿Cuáles de estos fragmentos son expresiones?", en: "Which of these fragments are expressions?" },
      options: [
        { es: "amount * 2", en: "amount * 2" },
        { es: "isActive && isVip", en: "isActive && isVip" },
        { es: "Integer count = 5;", en: "Integer count = 5;" },
        { es: "accountName.toUpperCase()", en: "accountName.toUpperCase()" },
      ],
      answers: [0, 1, 3],
      explain: {
        es: "Las tres dan un valor. Integer count = 5; es una sentencia: declara y asigna, pero no vale nada por sí misma.",
        en: "Those three produce a value. Integer count = 5; is a statement: it declares and assigns, but has no value of its own.",
      },
    },
    {
      id: "m02-l03-q2",
      kind: "single",
      prompt: { es: "¿Qué le pasa a este código?", en: "What is wrong with this code?" },
      code: {
        es: `Decimal amount = 80000;
if (amount > 50000) {
    Boolean needsApproval = true;
}
System.debug(needsApproval);`,
        en: `Decimal amount = 80000;
if (amount > 50000) {
    Boolean needsApproval = true;
}
System.debug(needsApproval);`,
      },
      options: [
        { es: "No compila: needsApproval solo existe dentro del if.", en: "It does not compile: needsApproval only exists inside the if." },
        { es: "Muestra true.", en: "It prints true." },
        { es: "Muestra null.", en: "It prints null." },
        { es: "Muestra false.", en: "It prints false." },
      ],
      answer: 0,
      explain: {
        es: "La variable nace y muere dentro de las llaves del if. Para leerla después hay que declararla antes del if.",
        en: "The variable is born and dies inside the if's braces. To read it afterwards it has to be declared before the if.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m02-l03-q5",
      kind: "single",
      prompt: {
        es: "Hay que guardar 'Renovación' o 'Nuevo negocio' en dealType según si la cuenta ya es cliente. ¿Qué es lo más claro?",
        en: "You need to store 'Renewal' or 'New business' in dealType depending on whether the account is already a customer. What is clearest?",
      },
      options: [
        { es: "String dealType = isCustomer ? 'Renovación' : 'Nuevo negocio';", en: "String dealType = isCustomer ? 'Renewal' : 'New business';" },
        { es: "Un if/else que declare String dealType dentro de cada rama.", en: "An if/else that declares String dealType inside each branch." },
        { es: "Un switch sobre isCustomer.", en: "A switch on isCustomer." },
      ],
      answer: 0,
      explain: {
        es: "Solo cambia el valor, así que basta una expresión. Declarar dealType dentro de cada rama del if/else ni siquiera dejaría usarla después (muere al cerrar la llave), y switch no acepta Boolean.",
        en: "Only the value changes, so an expression is enough. Declaring dealType inside each branch of an if/else would not even let you use it afterwards — it dies at the closing brace — and switch does not accept Boolean.",
      },
      tags: [
        "interleaving",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 1 DE 3 · Las tres primeras reglas del encargo, cada una con su herramienta. Regla 1: Customer Success clasifica cada cuenta por su facturación anual: 1.000.000 o más es 'Platinum', 100.000 o más es 'Gold' y el resto 'Standard', incluidas las cuentas sin facturación registrada. Regla 2: Soporte responde los casos High en 4 horas, Medium en 24 y Low en 72; los casos sin prioridad son Low, y cualquier valor nuevo del picklist da 48. Regla 3: hay que decidir quién aprueba la renovación y si pasa por Legal, y un compañero dejó ese código a medias y no compila.",
      en: "TASK 1 OF 3 · The first three rules of the assignment, each with its own tool. Rule 1: Customer Success ranks each account by annual revenue: 1,000,000 or more is 'Platinum', 100,000 or more is 'Gold' and the rest 'Standard', including accounts with no revenue on record. Rule 2: Support answers High cases in 4 hours, Medium in 24 and Low in 72; cases with no priority count as Low, and any new picklist value gets 48. Rule 3: someone must decide who approves the renewal and whether it goes through Legal, and a colleague left that code half done and it does not compile.",
    },
    brief: [
      { es: "Declara una variable de texto llamada tier para guardar el nivel.", en: "Declare a text variable named tier to hold the level." },
      { es: "Usa if, else if y else. Piensa en qué orden deben ir las condiciones.", en: "Use if, else if and else. Think about which order the conditions must go in." },
      {
        es: "Si annualRevenue es null, tier debe ser 'Standard' sin que el código lance una excepción.",
        en: "If annualRevenue is null, tier must be 'Standard' without the code throwing an exception.",
      },
      { es: "Declara un Integer llamado slaHours.", en: "Declare an Integer named slaHours." },
      { es: "Resuélvelo con switch, no con una cadena de if.", en: "Solve it with switch, not with an if chain." },
      {
        es: "El caso sin prioridad se trata exactamente igual que Low. Puedes darle su propia rama when null o, mejor, convertir el vacío en 'Low' antes de evaluar con el operador ?? del Módulo 1.",
        en: "The no-priority case is treated exactly like Low. You can give it its own when null branch or, better, turn the empty value into 'Low' before evaluating, with the ?? operator from Module 1.",
      },
      { es: "Cualquier otro valor da 48.", en: "Any other value gives 48." },
      {
        es: "approver debe valer 'Director' si el importe es de 50.000 o más, y el otro valor en caso contrario. Decláralo una sola vez y en una sola línea.",
        en: "approver must be 'Director' if the amount is 50,000 or more, and the other value otherwise. Declare it once, on one line.",
      },
      {
        es: "needsLegal debe ser un Boolean que valga true cuando el importe sea de 75.000 o más y además la etapa sea 'Negotiation'.",
        en: "needsLegal must be a Boolean that is true when the amount is 75,000 or more and the stage is also 'Negotiation'.",
      },
      { es: "La línea de System.debug del final tiene que poder leer las dos variables.", en: "The System.debug line at the end must be able to read both variables." },
      {
        es: "Ni approver ni needsLegal necesitan un if: en los dos casos lo único que se decide es un valor.",
        en: "Neither approver nor needsLegal needs an if: in both cases the only thing decided is a value.",
      },
    ],
    starter: {
      es: `// CASO: las reglas de negocio de la cuenta clave · Northwind Trading
// Tarea 1 de 3: las tres primeras reglas, cada una con su herramienta.

// Parte 1 · El nivel de servicio según lo que factura la cuenta.

Decimal annualRevenue = 250000;

// Declara tier y asígnale 'Platinum', 'Gold' o 'Standard'.


// Parte 2 · Las horas de respuesta de cada caso, según su prioridad.

Case support = new Case(Subject = 'Factura duplicada', Priority = 'High');

// Declara slaHours y asígnale las horas con un switch sobre support.Priority.


// Parte 3 · Quién aprueba la renovación y si pasa por Legal.
// Un compañero lo dejó a medias y no compila: arréglalo sin ningún if.

Opportunity opp = new Opportunity(Name = 'Renovación Acme', Amount = 80000, StageName = 'Negotiation');

if (opp.Amount >= 50000) {
    String approver = 'Director';
} else {
    String approver = 'Jefe de equipo';
}

System.debug(approver + ' · Legal: ' + needsLegal);

`,
      en: `// CASE: the key account's business rules · Northwind Trading
// Task 1 of 3: the first three rules, each with its own tool.

// Part 1 · The service tier from what the account bills.

Decimal annualRevenue = 250000;

// Declare tier and assign it 'Platinum', 'Gold' or 'Standard'.


// Part 2 · Each case's response hours, from its priority.

Case support = new Case(Subject = 'Duplicate invoice', Priority = 'High');

// Declare slaHours and assign the hours with a switch on support.Priority.


// Part 3 · Who approves the renewal and whether it goes through Legal.
// A colleague left it half done and it does not compile: fix it without a single if.

Opportunity opp = new Opportunity(Name = 'Acme Renewal', Amount = 80000, StageName = 'Negotiation');

if (opp.Amount >= 50000) {
    String approver = 'Director';
} else {
    String approver = 'Team lead';
}

System.debug(approver + ' · Legal: ' + needsLegal);

`,
    },
    hints: [
      {
        es: "Mira de qué regla es el check en rojo. En la 1 suele fallar el orden de las condiciones o el caso null; en la 2, un when que no cubre el vacío; en la 3, una variable que muere dentro de las llaves del if.",
        en: "Check which rule the red check belongs to. In rule 1 it is usually the order of the conditions or the null case; in rule 2, a when that does not cover the empty value; in rule 3, a variable that dies inside the if's braces.",
      },
      {
        es: "Regla 1: comprueba null primero y luego ve del umbral más alto al más bajo. Regla 2: switch on con un when por prioridad, convirtiendo antes el vacío en 'Low', y when else al final. Regla 3: lo que se necesita después de un bloque se declara fuera; y si solo cambia el valor, el operador condicional lo dice en una línea.",
        en: "Rule 1: check null first, then go from the highest threshold to the lowest. Rule 2: switch on with one when per priority, turning the empty value into 'Low' beforehand, and when else at the end. Rule 3: whatever you need after a block is declared outside it; and if only the value changes, the conditional operator says it in one line.",
      },
      {
        es: "Te dejo tres moldes: if (annualRevenue == null) { … } else if (annualRevenue >= 1000000) { … }; switch on (support.Priority ?? 'Low') { when 'High' { slaHours = 4; } … when else { slaHours = 48; } }; y String approver = opp.Amount >= 50000 ? 'Director' : 'Jefe de equipo';",
        en: "Here are three templates: if (annualRevenue == null) { … } else if (annualRevenue >= 1000000) { … }; switch on (support.Priority ?? 'Low') { when 'High' { slaHours = 4; } … when else { slaHours = 48; } }; and String approver = opp.Amount >= 50000 ? 'Director' : 'Jefe de equipo';",
      },
    ],
    solution: {
      es: `Decimal annualRevenue = 250000;

String tier;
if (annualRevenue == null) {
    tier = 'Standard';
} else if (annualRevenue >= 1000000) {
    tier = 'Platinum';
} else if (annualRevenue >= 100000) {
    tier = 'Gold';
} else {
    tier = 'Standard';
}
System.debug(tier);

Case support = new Case(Subject = 'Factura duplicada', Priority = 'High');

Integer slaHours;
switch on (support.Priority ?? 'Low') {
    when 'High' {
        slaHours = 4;
    }
    when 'Medium' {
        slaHours = 24;
    }
    when 'Low' {
        slaHours = 72;
    }
    when else {
        slaHours = 48;
    }
}
System.debug(slaHours);

Opportunity opp = new Opportunity(Name = 'Renovación Acme', Amount = 80000, StageName = 'Negotiation');

String approver = opp.Amount >= 50000 ? 'Director' : 'Jefe de equipo';
Boolean needsLegal = opp.Amount >= 75000 && opp.StageName == 'Negotiation';

System.debug(approver + ' · Legal: ' + needsLegal);`,
      en: `Decimal annualRevenue = 250000;

String tier;
if (annualRevenue == null) {
    tier = 'Standard';
} else if (annualRevenue >= 1000000) {
    tier = 'Platinum';
} else if (annualRevenue >= 100000) {
    tier = 'Gold';
} else {
    tier = 'Standard';
}
System.debug(tier);

Case support = new Case(Subject = 'Duplicate invoice', Priority = 'High');

Integer slaHours;
switch on (support.Priority ?? 'Low') {
    when 'High' {
        slaHours = 4;
    }
    when 'Medium' {
        slaHours = 24;
    }
    when 'Low' {
        slaHours = 72;
    }
    when else {
        slaHours = 48;
    }
}
System.debug(slaHours);

Opportunity opp = new Opportunity(Name = 'Acme Renewal', Amount = 80000, StageName = 'Negotiation');

String approver = opp.Amount >= 50000 ? 'Director' : 'Team lead';
Boolean needsLegal = opp.Amount >= 75000 && opp.StageName == 'Negotiation';

System.debug(approver + ' · Legal: ' + needsLegal);`,
    },
    checks: [
      {
        id: "m02-l01-c1",
        label: { es: "tier se declara como String", en: "tier is declared as a String" },
        rule: {
          op: "match",
          pattern: "String\\s+tier\\s*[;=]",
        },
        onFail: { es: "El nivel es un texto: declara String tier; antes de la cadena de if.", en: "The tier is text: declare String tier; before the if chain." },
        otter: {
          es: "tier es donde guardas el resultado, como la variable de texto que crearías en Flow antes del Decision: String tier;, declarada antes de la cadena de if.",
          en: "tier is where you store the result, like the text variable you would create in Flow before the Decision: String tier;, declared before the if chain.",
        },
      },
      {
        id: "m02-l01-c2",
        label: { es: "Usa if, else if y else", en: "Uses if, else if and else" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "\\bif\\s*\\(",
            },
            {
              op: "match",
              pattern: "else\\s+if\\s*\\(",
            },
            {
              op: "match",
              pattern: "else\\s*\\{",
            },
          ],
        },
        onFail: {
          es: "Tres niveles piden al menos un if, un else if y un else final para lo que no encaje en nada.",
          en: "Three tiers call for at least an if, an else if and a final else for whatever fits nowhere.",
        },
        otter: {
          es: "Tres niveles son tres salidas de un Decision: un if, un else if y un else final, que es tu salida por defecto.",
          en: "Three tiers are three outcomes of a Decision: an if, an else if and a final else, which is your default outcome.",
        },
      },
      {
        id: "m02-l01-c3",
        label: { es: "Asigna los tres niveles: 'Platinum', 'Gold' y 'Standard'", en: "Assigns all three tiers: 'Platinum', 'Gold' and 'Standard'" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "tier\\s*=\\s*'Platinum'",
            },
            {
              op: "match",
              pattern: "tier\\s*=\\s*'Gold'",
            },
            {
              op: "match",
              pattern: "tier\\s*=\\s*'Standard'",
            },
          ],
        },
        onFail: {
          es: "Cada rama debe asignar su nivel a tier, con el texto exacto entre comillas simples.",
          en: "Each branch must assign its tier to tier, with the exact text in single quotes.",
        },
        otter: {
          es: "Cada rama tiene que asignar su nivel a tier, igual que cada salida del Decision llevaría su Assignment: 'Platinum', 'Gold' y 'Standard', con el texto exacto entre comillas simples.",
          en: "Each branch has to assign its tier to tier, just as each Decision outcome would carry its own Assignment: 'Platinum', 'Gold' and 'Standard', with the exact text in single quotes.",
        },
      },
      {
        id: "m02-l01-c4",
        label: { es: "El umbral de 1.000.000 se comprueba antes que el de 100.000", en: "The 1,000,000 threshold is checked before the 100,000 one" },
        rule: {
          op: "match",
          pattern: ">=\\s*1000000\\b[\\s\\S]*>=\\s*100000\\b",
        },
        onFail: {
          es: "Gana la primera condición verdadera: una cuenta de 2.000.000 también es ≥ 100.000, así que si esa comprobación va primero, nunca llegará a 'Platinum'.",
          en: "The first true condition wins: a 2,000,000 account is also ≥ 100,000, so if that check comes first it will never reach 'Platinum'.",
        },
        otter: {
          es: "Como en un Decision, gana la primera salida que se cumple: una cuenta de 2.000.000 también es ≥ 100.000, así que si esa comprobación va primero, nunca llegará a 'Platinum'. Ordena de mayor a menor.",
          en: "As in a Decision, the first outcome that is met wins: an account of 2,000,000 is also ≥ 100,000, so if that check comes first it will never reach 'Platinum'. Order them from highest to lowest.",
        },
        onPass: {
          es: "De lo más exigente a lo menos exigente: así se ordena cualquier cadena de rangos.",
          en: "From strictest to loosest: that is how any chain of ranges is ordered.",
        },
      },
      {
        id: "m02-l01-c5",
        label: { es: "Un annualRevenue vacío no provoca una excepción", en: "An empty annualRevenue does not cause an exception" },
        rule: {
          op: "any",
          of: [
            {
              op: "match",
              pattern: "annualRevenue\\s*==\\s*null",
            },
            {
              op: "match",
              pattern: "annualRevenue\\s*!=\\s*null",
            },
            {
              op: "match",
              pattern: "annualRevenue\\s*\\?\\?",
            },
          ],
        },
        onFail: {
          es: "Compara null con >= y la transacción se cae. Comprueba annualRevenue == null en la primera rama, o conviértelo con annualRevenue ?? 0 antes de comparar.",
          en: "Compare null with >= and the transaction falls over. Check annualRevenue == null in the first branch, or convert it with annualRevenue ?? 0 before comparing.",
        },
        otter: {
          es: "annualRevenue puede venir vacío, y comparar null con >= tumba la transacción. Es tu ISBLANK() antes de comparar: comprueba annualRevenue == null en la primera rama, o conviértelo con annualRevenue ?? 0.",
          en: "annualRevenue can come in empty, and comparing null with >= brings the transaction down. It is your ISBLANK() before comparing: check annualRevenue == null in the first branch, or convert it with annualRevenue ?? 0.",
        },
      },
      {
        id: "m02-l02-c1",
        label: { es: "slaHours se declara como Integer", en: "slaHours is declared as an Integer" },
        rule: {
          op: "match",
          pattern: "Integer\\s+slaHours\\s*[;=]",
        },
        onFail: { es: "Las horas se cuentan en unidades enteras: declara Integer slaHours;", en: "Hours are counted in whole units: declare Integer slaHours;" },
        otter: {
          es: "slaHours son horas enteras, como un campo Number sin decimales: Integer slaHours;",
          en: "slaHours are whole hours, like a Number field with no decimals: Integer slaHours;",
        },
      },
      {
        id: "m02-l02-c2",
        label: { es: "Usa switch on sobre support.Priority", en: "Uses switch on support.Priority" },
        rule: {
          op: "match",
          pattern: "switch\\s+on\\s+\\(?\\s*support\\.Priority\\b",
        },
        onFail: {
          es: "La estructura es switch on support.Priority { … }: nombras el campo una vez y después listas los valores.",
          en: "The shape is switch on support.Priority { … }: you name the field once and then list the values.",
        },
        otter: {
          es: "switch on support.Priority { … } es tu Decision sobre un picklist: nombras el campo una vez y después listas los valores.",
          en: "switch on support.Priority { … } is your Decision on a picklist: you name the field once and then list the values.",
        },
      },
      {
        id: "m02-l02-c3",
        label: { es: "High da 4 y Medium da 24", en: "High gives 4 and Medium gives 24" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "when\\s+'High'\\s*\\{\\s*slaHours\\s*=\\s*4\\s*;",
            },
            {
              op: "match",
              pattern: "when\\s+'Medium'\\s*\\{\\s*slaHours\\s*=\\s*24\\s*;",
            },
          ],
        },
        onFail: {
          es: "Cada valor necesita su when con el texto exacto del picklist y la asignación dentro de sus llaves.",
          en: "Each value needs its when with the exact picklist text and the assignment inside its braces.",
        },
        otter: {
          es: "Cada valor del picklist necesita su when, con el texto exacto del valor y la asignación dentro de sus llaves: High da 4 y Medium da 24.",
          en: "Each picklist value needs its own when, with the exact value text and the assignment inside its braces: High gives 4 and Medium gives 24.",
        },
      },
      {
        id: "m02-l02-c4",
        label: { es: "Low da 72, y un caso sin prioridad también", en: "Low gives 72, and so does a case with no priority" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "when\\s+'Low'\\s*\\{\\s*slaHours\\s*=\\s*72\\s*;",
            },
            {
              op: "any",
              of: [
                {
                  op: "match",
                  pattern: "support\\.Priority\\s*\\?\\?\\s*'Low'",
                },
                {
                  op: "match",
                  pattern: "when\\s+null\\s*\\{\\s*slaHours\\s*=\\s*72\\s*;",
                },
              ],
            },
          ],
        },
        onFail: {
          es: "Low necesita su when con 72. Y el vacío tiene que acabar igual: o con switch on (support.Priority ?? 'Low'), o con una rama when null que también dé 72. Sin eso, un caso sin prioridad caería en when else y recibiría 48.",
          en: "Low needs its when with 72. And the empty value has to end up the same: either with switch on (support.Priority ?? 'Low'), or with a when null branch that also gives 72. Without it, a case with no priority would fall into when else and get 48.",
        },
        otter: {
          es: "Low da 72, y un caso sin prioridad también. Es como un BLANKVALUE(Priority, 'Low') antes del Decision: switch on (support.Priority ?? 'Low'), o una rama when null que también dé 72. Sin eso, el caso vacío caería en when else y recibiría 48.",
          en: "Low gives 72, and so does a case with no priority. It is like a BLANKVALUE(Priority, 'Low') before the Decision: switch on (support.Priority ?? 'Low'), or a when null branch that also gives 72. Without it, the empty case would fall into when else and get 48.",
        },
        onPass: {
          es: "Si usaste ??, el vacío y Low comparten una sola asignación: no hay dos copias del 72 que puedan desincronizarse.",
          en: "If you used ??, empty and Low share a single assignment: there are no two copies of 72 that could drift apart.",
        },
      },
      {
        id: "m02-l02-c5",
        label: { es: "when else da 48", en: "when else gives 48" },
        rule: {
          op: "match",
          pattern: "when\\s+else\\s*\\{\\s*slaHours\\s*=\\s*48\\s*;",
        },
        onFail: {
          es: "Los valores futuros del picklist no tienen rama propia: los recoge when else, que va la última.",
          en: "Future picklist values have no branch of their own: when else catches them, and it goes last.",
        },
        otter: {
          es: "when else es tu salida por defecto: recoge los valores del picklist que alguien añada mañana en Setup. Va la última y da 48.",
          en: "when else is your default outcome: it catches the picklist values someone adds in Setup tomorrow. It goes last and gives 48.",
        },
      },
      {
        id: "m02-l03-c1",
        label: { es: "approver se declara una sola vez", en: "approver is declared exactly once" },
        rule: {
          op: "count",
          pattern: "String\\s+approver\\b",
          min: 1,
          max: 1,
        },
        onFail: {
          es: "Si declaras approver dentro de cada rama, hay dos variables que mueren al cerrar sus llaves. Tiene que haber una sola declaración, fuera de cualquier bloque.",
          en: "If you declare approver inside each branch, there are two variables that die when their braces close. There must be a single declaration, outside any block.",
        },
        otter: {
          es: "approver tiene que declararse una sola vez, fuera de cualquier bloque. Si la declaras dentro de cada rama, son dos variables distintas que desaparecen al cerrar sus llaves, y la última línea no las ve.",
          en: "approver has to be declared once, outside any block. Declare it inside each branch and they are two different variables that disappear when their braces close, and the last line cannot see them.",
        },
      },
      {
        id: "m02-l03-c2",
        label: { es: "approver se elige con el operador condicional", en: "approver is picked with the conditional operator" },
        rule: {
          op: "match",
          pattern: "String\\s+approver\\s*=\\s*[^;]*>=\\s*50000[^;]*\\?\\s*'Director'\\s*:[^;]+;",
        },
        onFail: {
          es: "Lo que cambia es solo el valor: String approver = opp.Amount >= 50000 ? 'Director' : '…';",
          en: "Only the value changes: String approver = opp.Amount >= 50000 ? 'Director' : '…';",
        },
        otter: {
          es: "Lo que cambia es solo el valor, así que es un campo fórmula, no un Flow: String approver = opp.Amount >= 50000 ? 'Director' : '…';",
          en: "Only the value changes, so it is a formula field, not a Flow: String approver = opp.Amount >= 50000 ? 'Director' : '…';",
        },
      },
      {
        id: "m02-l03-c3",
        label: { es: "needsLegal es un Boolean que combina importe y etapa", en: "needsLegal is a Boolean combining amount and stage" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Boolean\\s+needsLegal\\s*=[^;]*;",
            },
            {
              op: "match",
              pattern: "needsLegal\\s*=[^;]*>=\\s*75000[^;]*&&[^;]*;",
            },
            {
              op: "match",
              pattern: "needsLegal\\s*=[^;]*StageName\\s*==\\s*'Negotiation'[^;]*;",
            },
          ],
        },
        onFail: {
          es: "La comparación ya es un Boolean: Boolean needsLegal = opp.Amount >= 75000 && opp.StageName == 'Negotiation';",
          en: "The comparison is already a Boolean: Boolean needsLegal = opp.Amount >= 75000 && opp.StageName == 'Negotiation';",
        },
        otter: {
          es: "needsLegal es como un campo fórmula de tipo Checkbox: la comparación ya da verdadero o falso. Boolean needsLegal = opp.Amount >= 75000 && opp.StageName == 'Negotiation';",
          en: "needsLegal is like a Checkbox formula field: the comparison already gives true or false. Boolean needsLegal = opp.Amount >= 75000 && opp.StageName == 'Negotiation';",
        },
        onPass: {
          es: "Una línea que se lee como la regla de negocio. Eso es lo que hace fácil revisarla dentro de un año.",
          en: "One line that reads like the business rule. That is what makes it easy to review a year from now.",
        },
      },
      {
        id: "m02-l03-c5",
        label: { es: "El System.debug final sigue ahí", en: "The final System.debug is still there" },
        rule: {
          op: "match",
          pattern: "System\\.debug\\([^;]*approver[^;]*needsLegal[^;]*\\)\\s*;",
        },
        onFail: {
          es: "No borres la última línea: es la prueba de que las dos variables están en el ámbito correcto.",
          en: "Do not delete the last line: it is the proof that both variables are in the right scope.",
        },
        otter: {
          es: "No borres el System.debug final: es tu prueba, como mirar el valor del campo después de guardar, de que las dos variables están en el ámbito correcto.",
          en: "Do not delete the final System.debug: it is your proof, like checking the field value after saving, that both variables are in the right scope.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Podría otra persona añadir un nivel 'Silver' sin tener que reordenar nada más que una línea?",
        en: "Could someone else add a 'Silver' tier without reordering more than one line?",
      },
      { es: "Lee cada línea en voz alta. ¿Suena como la regla que te dio el negocio?", en: "Read each line aloud. Does it sound like the rule the business gave you?" },
    ],
    outro: {
      es: "Ya traduces un Decision de Flow a if, switch o una expresión, y sabes elegir cuál según la pregunta. En la tarea 2 llegan las reglas que repiten: el objetivo del año, el pipeline del lunes, la cola de Soporte y los leads de la feria.",
      en: "You can now translate a Flow Decision into if, switch or an expression, and you know which to choose for each question. In task 2 the repeating rules arrive: the year's target, Monday's pipeline, the Support queue and the trade-show leads.",
    },
    voice: "otter",
  },
};
