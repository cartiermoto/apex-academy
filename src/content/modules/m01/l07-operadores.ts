import type { Lesson } from "@/lib/types";

export const l07Operadores: Lesson = {
  id: "m01-l07",
  slug: "operadores",
  n: 4,
  kind: "lesson",
  minutes: 28,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 3", en: "Remember? · Review of lesson 3" },
    prompt: {
      es: "Region__c viene vacío. ¿Qué pasa con incompleteLead.Region__c.toUpperCase()?",
      en: "Region__c is empty. What happens with incompleteLead.Region__c.toUpperCase()?",
    },
    options: [
      { es: "Lanza NullPointerException", en: "It throws NullPointerException" },
      { es: "Devuelve null", en: "It returns null" },
      { es: "Devuelve un texto vacío", en: "It returns an empty string" },
    ],
    answer: 0,
    explain: {
      es: "Con el punto normal revienta y para la transacción. Con ?. en lugar del punto, devolvería null y el código seguiría.",
      en: "With the plain dot it blows up and stops the transaction. With ?. instead of the dot, it would return null and the code would carry on.",
    },
  },
  title: { es: "Operadores y conversión de tipos", en: "Operators and type conversion" },
  summary: {
    es: "Los operadores de una regla de validación con símbolos de Apex, el && que te protege de null y el IF() de una línea. Y cómo pasar un dato de un tipo a otro sin perder nada por el camino.",
    en: "A validation rule's operators in Apex symbols, the && that protects you from null and the one-line IF(). And how to move a value from one type to another without losing anything on the way.",
  },
  analogy: { es: "Una regla de validación, IF() y los VALUE() y TEXT() de tus fórmulas", en: "A validation rule, IF() and your formula VALUE() and TEXT()" },
  objectives: [
    { es: "No volver a confundir = con ==.", en: "Never again confuse = with ==." },
    { es: "Combinar condiciones con && y || y aprovechar que se evalúan en corto.", en: "Combine conditions with && and || and take advantage of short-circuiting." },
    { es: "Sustituir un valor ausente por uno por defecto con el operador condicional.", en: "Replace a missing value with a default using the conditional operator." },
    { es: "Distinguir la conversión que Apex hace sola de la que tienes que pedir.", en: "Tell the conversion Apex performs on its own from the one you must request." },
    { es: "Pasar de texto a número y de número a texto sin perder datos por el camino.", en: "Go from text to number and back without losing data on the way." },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "Una regla de validación es una expresión con operadores: AND(ISBLANK(Region__c), NOT(ISPICKVAL(Status, 'Closed'))). Ya sabes razonar así. Apex usa los mismos conceptos con símbolos más cortos, y añade uno que en fórmulas conocías como IF().",
        en: "A validation rule is an expression made of operators: AND(ISBLANK(Region__c), NOT(ISPICKVAL(Status, 'Closed'))). You already reason this way. Apex uses the same concepts with shorter symbols, and adds one you knew in formulas as IF().",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `Decimal amount = 25000;
Decimal withTax = amount * 1.21;
Integer remainder = Math.mod(17, 5);

String stage = 'Negotiation';
Boolean isBigDeal = amount >= 20000;
Boolean isWon = stage == 'Closed Won';
Boolean celebrate = isBigDeal && isWon;

String region = null;
Boolean isEmea = region != null
    && region.toUpperCase() == 'EMEA';

String shown = String.isBlank(region)
    ? 'Sin región' : region;
Boolean review = isBigDeal || isWon;`,
            en: `Decimal amount = 25000;
Decimal withTax = amount * 1.21;
Integer remainder = Math.mod(17, 5);

String stage = 'Negotiation';
Boolean isBigDeal = amount >= 20000;
Boolean isWon = stage == 'Closed Won';
Boolean celebrate = isBigDeal && isWon;

String region = null;
Boolean isEmea = region != null
    && region.toUpperCase() == 'EMEA';

String shown = String.isBlank(region)
    ? 'No region' : region;
Boolean review = isBigDeal || isWon;`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Hacer cuentas", en: "Doing sums" },
          text: {
            es: "Los signos son + - * y /. El resto de una división se pide con Math.mod(): 17 entre 5 deja 2, y en Apex no existe el operador %.",
            en: "The signs are + - * and /. You ask for the remainder of a division with Math.mod(): 17 over 5 leaves 2, and Apex has no % operator.",
          },
          at: [0, 1, 3],
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "25000", en: "25000" },
            },
            {
              name: "withTax",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "30250", en: "30250" },
            },
            {
              name: "remainder",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "2", en: "2" },
            },
          ],
        },
        {
          title: { es: "Preguntar devuelve un Boolean", en: "Asking returns a Boolean" },
          text: {
            es: "¿Es 25000 mayor o igual que 20000? Sí. Guardar la respuesta con un buen nombre convierte la condición en una frase.",
            en: "Is 25000 greater than or equal to 20000? Yes. Keeping the answer under a good name turns the condition into a sentence.",
          },
          at: [0, 5, 6],
          objects: [
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "25000", en: "25000" },
            },
            {
              name: "stage",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Negotiation'", en: "'Negotiation'" },
            },
            {
              name: "isBigDeal",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "true", en: "true" },
            },
          ],
        },
        {
          title: { es: "Un igual guarda, dos preguntan", en: "One equals stores, two ask" },
          text: {
            es: "El primer = mete el resultado en isWon. El == compara la etapa con 'Closed Won', y no es la misma.",
            en: "The first = puts the result into isWon. The == compares the stage with 'Closed Won', and it is not the same.",
          },
          at: [0, 7, 7],
          objects: [
            {
              name: "stage",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Negotiation'", en: "'Negotiation'" },
            },
            {
              name: "isBigDeal",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "true", en: "true" },
            },
            {
              name: "isWon",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "false", en: "false" },
            },
          ],
        },
        {
          title: { es: "&&: tienen que cumplirse las dos", en: "&&: both must be true" },
          text: {
            es: "Es el AND() de tus fórmulas. Una es falsa, así que el resultado es false. El signo ! es NOT(): !isWon valdría true.",
            en: "It is AND() from your formulas. One of them is false, so the result is false. The ! sign is NOT(): !isWon would be true.",
          },
          at: [0, 8, 8],
          objects: [
            {
              name: "isBigDeal",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "true", en: "true" },
            },
            {
              name: "isWon",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "false", en: "false" },
            },
            {
              name: "celebrate",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "false", en: "false" },
            },
          ],
        },
        {
          title: { es: "La primera protege a la segunda", en: "The first protects the second" },
          text: {
            es: "region es null: la primera parte ya es falsa y Apex ni mira la segunda. Con el orden al revés, region.toUpperCase() saltaría por los aires.",
            en: "region is null: the first part is already false and Apex never looks at the second. The other way round, region.toUpperCase() would blow up.",
          },
          at: [0, 10, 12],
          objects: [
            {
              name: "region",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
            {
              name: "isEmea",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "false", en: "false" },
            },
          ],
        },
        {
          title: { es: "Un IF() en una línea", en: "An IF() in one line" },
          text: {
            es: "Condición, un ?, el valor si se cumple, dos puntos y el valor si no. Se llama operador ternario, y aquí hace de BLANKVALUE().",
            en: "Condition, a ?, the value if it is true, a colon and the value if not. It is called the ternary operator, and here it does the job of BLANKVALUE().",
          },
          at: [0, 14, 15],
          objects: [
            {
              name: "region",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
            {
              name: "shown",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Sin región'", en: "'No region'" },
            },
          ],
        },
        {
          title: { es: "Te toca: ¿y con ||?", en: "Your turn: and with ||?" },
          text: {
            es: "|| es el OR() de tus fórmulas. ¿Qué vale review?",
            en: "|| is OR() from your formulas. What is review?",
          },
          at: [0, 16, 16],
          guess: {
            options: ["true", "false"],
            answer: 0,
            right: { es: "Eso es: con || basta que se cumpla una, e isBigDeal es true.", en: "That is it: with || one is enough, and isBigDeal is true." },
            wrong: { es: "Vale true: con || basta que se cumpla una, e isBigDeal es true.", en: "It is true: with || one is enough, and isBigDeal is true." },
          },
          objects: [
            {
              name: "isBigDeal",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "true", en: "true" },
            },
            {
              name: "isWon",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "false", en: "false" },
            },
            {
              name: "review",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "true", en: "true" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "scene3d",
      id: "m01-3d-operators",
      caption: {
        es: "Cambia el operador y el valor: la balanza compara y el resultado es un Boolean.",
        en: "Change the operator and the value: the scale compares and the result is a Boolean.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "El orden es el de matemáticas", en: "The order is the maths one" },
      text: {
        es: "La multiplicación y la división van antes que la suma y la resta. base + base * taxRate no es lo mismo que (base + base) * taxRate. Cuando la expresión tenga más de dos operadores, pon paréntesis aunque no hagan falta: el compilador no los necesita, quien lea el código sí.",
        en: "Multiplication and division come before addition and subtraction. base + base * taxRate is not the same as (base + base) * taxRate. When an expression has more than two operators, add brackets even if they are unnecessary: the compiler does not need them, the next reader does.",
      },
    },
    {
      type: "h",
      text: { es: "Comparación: uno o dos iguales", en: "Comparison: one equals or two" },
    },
    {
      type: "p",
      text: {
        es: "Un solo igual asigna: pone un valor dentro de una variable. Dos iguales comparan: preguntan si dos cosas valen lo mismo y devuelven un Boolean. Es el error de tecleo más caro del lenguaje, porque a veces compila igualmente.",
        en: "A single equals assigns: it puts a value into a variable. Two equals compare: they ask whether two things are the same and return a Boolean. It is the language's most expensive typo, because sometimes it still compiles.",
      },
    },
    {
      type: "table",
      head: [
        { es: "Operador", en: "Operator" },
        { es: "Pregunta", en: "Question" },
        { es: "Devuelve", en: "Returns" },
      ],
      rows: [
        [
          { es: "==   !=", en: "==   !=" },
          { es: "¿Son iguales? ¿Son distintos?", en: "Are they equal? Are they different?" },
          { es: "Boolean", en: "Boolean" },
        ],
        [
          { es: "<   >   <=   >=", en: "<   >   <=   >=" },
          { es: "¿Es menor, mayor…?", en: "Is it smaller, larger…?" },
          { es: "Boolean", en: "Boolean" },
        ],
        [
          { es: "&&", en: "&&" },
          { es: "¿Se cumplen las dos?", en: "Do both hold?" },
          { es: "Boolean", en: "Boolean" },
        ],
        [
          { es: "||", en: "||" },
          { es: "¿Se cumple al menos una?", en: "Does at least one hold?" },
          { es: "Boolean", en: "Boolean" },
        ],
        [
          { es: "!", en: "!" },
          { es: "Lo contrario de…", en: "The opposite of…" },
          { es: "Boolean", en: "Boolean" },
        ],
      ],
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Como las condiciones de entrada de un Flow", en: "Like a Flow's entry conditions" },
      text: {
        es: "Cuando yo hacía Flows desencadenados por registro, las condiciones de entrada decidían si el Flow ni siquiera arrancaba: si el registro no las cumplía, ningún elemento de dentro llegaba a ejecutarse. region != null && … funciona igual: la primera condición es la condición de entrada, y lo que va detrás del && solo corre si la supera. (Simplificación: en un Flow no tienes que preocuparte del orden de las condiciones; en Apex es justo lo que te protege).",
        en: "When I built record-triggered Flows, the entry conditions decided whether the Flow even started: if the record did not meet them, no element inside ever ran. region != null && … works the same way: the first condition is the entry condition, and whatever comes after the && only runs if it passes. (Simplification: in a Flow you do not have to worry about the order of the conditions; in Apex it is exactly what protects you).",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Convertir tipos: de texto a número y de genérico a concreto", en: "Converting types: from text to number and from generic to specific" },
    },
    {
      type: "p",
      text: {
        es: "Convertir es pasar un dato de un tipo a otro, por ejemplo del texto '42' al número 42. Cambiar un campo de Texto a Número en Setup lanza una advertencia: los datos que no se puedan convertir se pueden perder. De ese riesgo trata esta sub-lección.",
        en: "Converting means turning data from one type into another, for example the text '42' into the number 42. Changing a field from Text to Number in Setup shows a warning: data that cannot be converted may be lost. That risk is what this sub-lesson is about.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `Integer units = 5;
Decimal price = units;

Decimal rate = 19.99;
Integer cut = rate.intValue();
Long rounded = rate.round();

Integer fromText = Integer.valueOf('42');
String label = String.valueOf(42);

sObject record = new Account(Name = 'Northwind');
Account acc = (Account) record;

Contact wrong = (Contact) record;`,
            en: `Integer units = 5;
Decimal price = units;

Decimal rate = 19.99;
Integer cut = rate.intValue();
Long rounded = rate.round();

Integer fromText = Integer.valueOf('42');
String label = String.valueOf(42);

sObject record = new Account(Name = 'Northwind');
Account acc = (Account) record;

Contact wrong = (Contact) record;`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Si cabe, Apex lo hace solo", en: "If it fits, Apex does it alone" },
          text: {
            es: "Un entero cabe en un Decimal sin perder nada, como ampliar un campo de Texto(40) a Texto(255).",
            en: "A whole number fits in a Decimal without losing anything, like growing a Text(40) field to Text(255).",
          },
          at: [0, 1, 2],
          objects: [
            {
              name: "units",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "5", en: "5" },
            },
            {
              name: "price",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "5", en: "5" },
            },
          ],
        },
        {
          title: { es: "Si se pierde algo, lo pides tú", en: "If something is lost, you ask" },
          text: {
            es: "Pasar 19.99 a un Integer deja fuera los decimales, así que Apex no lo hace por su cuenta. intValue() corta: 19.",
            en: "Turning 19.99 into an Integer drops the decimals, so Apex will not do it on its own. intValue() truncates: 19.",
          },
          at: [0, 4, 5],
          objects: [
            {
              name: "rate",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "19.99", en: "19.99" },
            },
            {
              name: "cut",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "19", en: "19" },
            },
          ],
        },
        {
          title: { es: "Cortar no es redondear", en: "Truncating is not rounding" },
          text: {
            es: "round() va al entero más cercano, 20, y devuelve un Long. Con dinero, elige siempre a propósito.",
            en: "round() goes to the nearest whole number, 20, and returns a Long. With money, always choose on purpose.",
          },
          at: [0, 6, 6],
          objects: [
            {
              name: "rate",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "19.99", en: "19.99" },
            },
            {
              name: "cut",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "19", en: "19" },
            },
            {
              name: "rounded",
              fields: [
                { name: "Long", value: { es: "", en: "" } },
              ],
              result: { es: "20", en: "20" },
            },
          ],
        },
        {
          title: { es: "Texto y número, siempre pidiéndolo", en: "Text and number, always on request" },
          text: {
            es: "'42' no es 42. valueOf() se le pide al tipo de destino, como VALUE() y TEXT() en tus fórmulas.",
            en: "'42' is not 42. You ask the target type for valueOf(), like VALUE() and TEXT() in your formulas.",
          },
          at: [0, 8, 9],
          objects: [
            {
              name: "fromText",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "42", en: "42" },
            },
            {
              name: "label",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'42'", en: "'42'" },
            },
          ],
        },
        {
          title: { es: "Un registro visto en genérico", en: "A record seen generically" },
          text: {
            es: "record guarda una cuenta, pero su tipo solo dice «un registro de algo». Con esa variable no puedes escribir record.Name.",
            en: "record holds an account, but its type only says “a record of something”. With that variable you cannot write record.Name.",
          },
          at: [0, 11, 11],
          objects: [
            {
              name: "Account",
              refs: ["record"],
              fields: [
                { name: "Name", value: { es: "'Northwind'", en: "'Northwind'" } },
              ],
            },
          ],
        },
        {
          title: { es: "Casting: decir qué es en realidad", en: "Casting: saying what it really is" },
          text: {
            es: "El tipo entre paréntesis no transforma nada: es la misma fila, y ahora acc sí puede leer Name.",
            en: "The type in parentheses transforms nothing: it is the same row, and now acc can read Name.",
          },
          at: [0, 12, 12],
          objects: [
            {
              name: "Account",
              refs: ["record", "acc"],
              fields: [
                { name: "Name", value: { es: "'Northwind'", en: "'Northwind'" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: ¿y si te equivocas?", en: "Your turn: what if you are wrong?" },
          text: {
            es: "record es una cuenta y aquí se trata como un contacto. La línea compila. ¿Qué pasa al ejecutarla?",
            en: "record is an account and here it is treated as a contact. The line compiles. What happens when it runs?",
          },
          at: [0, 14, 14],
          guess: {
            options: ["null", "Contact", "TypeException"],
            answer: 2,
            right: { es: "Eso es: el compilador confía en ti; el error llega al ejecutar.", en: "That is it: the compiler trusts you; the error comes at run time." },
            wrong: { es: "Salta un TypeException: el compilador confía en ti y el error llega al ejecutar.", en: "It throws a TypeException: the compiler trusts you and the error comes at run time." },
          },
          objects: [
            {
              name: "Account",
              refs: ["record", "acc"],
              fields: [
                { name: "Name", value: { es: "'Northwind'", en: "'Northwind'" } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "h",
      text: { es: "Lo que tienes que pedir", en: "What you have to ask for" },
    },
    {
      type: "p",
      text: {
        es: "En sentido contrario hay pérdida: un Decimal en un Integer deja los decimales fuera. Por eso Apex no lo hace solo y hay que llamar a un método que diga qué quieres exactamente: cortar, redondear o ajustar decimales.",
        en: "The other way round there is loss: a Decimal into an Integer leaves the decimals behind. That is why Apex will not do it silently, and you call a method that says exactly what you want — truncate, round, or set the scale.",
      },
    },
    {
      type: "table",
      head: [
        { es: "Método", en: "Method" },
        { es: "Qué hace con 19.99", en: "What it does to 19.99" },
        { es: "Devuelve", en: "Returns" },
      ],
      rows: [
        [
          { es: "intValue()", en: "intValue()" },
          { es: "19: corta, no redondea.", en: "19 — truncates, does not round." },
          { es: "Integer", en: "Integer" },
        ],
        [
          { es: "round()", en: "round()" },
          { es: "20: redondea al entero más cercano.", en: "20 — rounds to the nearest whole." },
          { es: "Long", en: "Long" },
        ],
        [
          { es: "setScale(1)", en: "setScale(1)" },
          { es: "20.0: ajusta los decimales.", en: "20.0 — adjusts the decimals." },
          { es: "Decimal", en: "Decimal" },
        ],
        [
          { es: "longValue()", en: "longValue()" },
          { es: "19: como intValue pero con más rango.", en: "19 — like intValue with a wider range." },
          { es: "Long", en: "Long" },
        ],
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Cortar no es redondear", en: "Truncating is not rounding" },
      text: {
        es: "intValue() sobre 19.99 devuelve 19, no 20. Si eso son euros y el cálculo se repite mil veces, acabas de perder cientos sin que nadie vea un error. Cuando la cifra importa, el método es round() o setScale(), nunca el corte por defecto.",
        en: "intValue() on 19.99 returns 19, not 20. If those are euros and the calculation repeats a thousand times, you just lost hundreds with nobody seeing an error. When the figure matters, the method is round() or setScale(), never the default truncation.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Si el texto no es un número, revienta", en: "If the text is not a number, it blows up" },
      text: {
        es: "Integer.valueOf('N/A') lanza una excepción en ejecución. Y como los datos de formularios y de integraciones llegan como texto, esta es la línea que más veces falla en producción por un dato que nadie previó. El Módulo 8 enseña a capturarla; por ahora, recuerda que puede ocurrir.",
        en: "Integer.valueOf('N/A') throws at runtime. And because form and integration data arrives as text, this is the line that most often fails in production over a value nobody anticipated. Module 8 teaches how to catch it; for now, just remember it can happen.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Como abrir un registro sin saber de qué objeto es", en: "Like opening a record without knowing its object" },
      text: {
        es: "A mí me ayudó imaginarlo así: un sObject es «un registro de algo»; sabes que es una fila, pero no de qué objeto. El casting es el momento en que dices «esto es una Account» y, a partir de ahí, puedes pedirle Name, Industry o AnnualRevenue. Si te equivocas de objeto, el error no llega al compilar sino al ejecutar, con un TypeException.",
        en: "Picturing it like this helped me: an sObject is «a record of something»; you know it is a row, but not of which object. Casting is the moment you say «this is an Account», and from then on you can ask it for Name, Industry or AnnualRevenue. Get the object wrong and the error does not arrive at compile time but at run time, as a TypeException.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿por qué region != null && region.length() > 2 es seguro y el orden contrario no? ¿Qué devuelve Decimal.valueOf('19.99').intValue()? ¿Y en qué momento falla un casting equivocado, al compilar o al ejecutar?",
        en: "Without looking up: why is region != null && region.length() > 2 safe while the reverse order is not? What does Decimal.valueOf('19.99').intValue() return? And when does a wrong cast fail, at compile time or at run time?",
      },
    },
  ],
  quiz: [
    {
      id: "m01-l07-q1",
      kind: "single",
      prompt: { es: "¿Qué imprime este código?", en: "What does this code print?" },
      code: {
        es: `Integer base = 100;
Decimal rate = 0.1;
System.debug(base + base * rate);`,
        en: `Integer base = 100;
Decimal rate = 0.1;
System.debug(base + base * rate);`,
      },
      options: [
        { es: "110", en: "110" },
        { es: "20", en: "20" },
        { es: "100.1", en: "100.1" },
        { es: "No compila.", en: "It does not compile." },
      ],
      answer: 0,
      explain: {
        es: "La multiplicación va primero: 100 * 0.1 = 10, y luego 100 + 10 = 110. Si querías (100 + 100) * 0.1, los paréntesis eran obligatorios.",
        en: "Multiplication goes first: 100 * 0.1 = 10, then 100 + 10 = 110. If you wanted (100 + 100) * 0.1, the brackets were mandatory.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m01-l07-q2",
      kind: "single",
      prompt: { es: "¿Cuál de estas dos líneas es segura cuando region vale null?", en: "Which of these two lines is safe when region is null?" },
      options: [
        { es: "region != null && region.length() > 2", en: "region != null && region.length() > 2" },
        { es: "region.length() > 2 && region != null", en: "region.length() > 2 && region != null" },
        { es: "Las dos son seguras.", en: "Both are safe." },
        { es: "Ninguna es segura.", en: "Neither is safe." },
      ],
      answer: 0,
      explain: {
        es: "&& para en cuanto la primera condición es falsa, así que length() nunca se llega a ejecutar. En la segunda, length() es lo primero que se evalúa y explota antes de llegar a la comprobación.",
        en: "&& stops as soon as the first condition is false, so length() is never reached. In the second, length() is evaluated first and explodes before the check ever happens.",
      },
      tags: [
        "interleaving",
        "find-error",
      ],
    },
    {
      id: "m01-l07-q3",
      kind: "single",
      prompt: { es: "¿Cuál es el valor de label?", en: "What is the value of label?" },
      code: {
        es: `String region = '   ';
String label = String.isBlank(region) ? 'Sin región' : region;`,
        en: `String region = '   ';
String label = String.isBlank(region) ? 'No region' : region;`,
      },
      options: [
        { es: "'Sin región'", en: "'No region'" },
        { es: "'   '", en: "'   '" },
        { es: "null", en: "null" },
        { es: "''", en: "''" },
      ],
      answer: 0,
      explain: {
        es: "isBlank() considera en blanco una cadena de solo espacios, así que la condición es verdadera y se toma la rama de la izquierda.",
        en: "isBlank() treats a whitespace-only string as blank, so the condition is true and the left-hand branch is taken.",
      },
      tags: [
        "predict-output",
        "interleaving",
      ],
    },
    {
      id: "m01-l07-q5",
      kind: "multi",
      prompt: { es: "¿Cuáles de estas expresiones devuelven un Boolean?", en: "Which of these expressions return a Boolean?" },
      options: [
        { es: "amount >= 20000", en: "amount >= 20000" },
        { es: "String.isBlank(region)", en: "String.isBlank(region)" },
        { es: "amount * 1.21", en: "amount * 1.21" },
        { es: "name.contains('Corp')", en: "name.contains('Corp')" },
      ],
      answers: [0, 1, 3],
      explain: {
        es: "Comparar, preguntar si está vacío y preguntar si contiene son preguntas de sí o no. Multiplicar devuelve un número.",
        en: "Comparing, asking whether it is blank, and asking whether it contains are all yes/no questions. Multiplying returns a number.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m01-l09-q1",
      kind: "single",
      prompt: { es: "¿Qué imprime este código?", en: "What does this code print?" },
      code: {
        es: `Decimal price = 19.99;
System.debug(price.intValue());`,
        en: `Decimal price = 19.99;
System.debug(price.intValue());`,
      },
      options: [
        { es: "19", en: "19" },
        { es: "20", en: "20" },
        { es: "19.99", en: "19.99" },
        { es: "Lanza una excepción.", en: "It throws an exception." },
      ],
      answer: 0,
      explain: {
        es: "intValue() corta la parte decimal, no la redondea. Para obtener 20 había que usar round().",
        en: "intValue() chops the decimal part off, it does not round. To get 20 you needed round().",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m01-l09-q2",
      kind: "single",
      prompt: {
        es: "Un formulario web envía la cantidad como texto: '25'. Necesitas multiplicarla por el precio unitario. ¿Qué haces?",
        en: "A web form sends the quantity as text: '25'. You need to multiply it by the unit price. What do you do?",
      },
      options: [
        { es: "Integer qty = Integer.valueOf(raw);", en: "Integer qty = Integer.valueOf(raw);" },
        { es: "Integer qty = raw;", en: "Integer qty = raw;" },
        { es: "Integer qty = (Integer) raw;", en: "Integer qty = (Integer) raw;" },
        { es: "Integer qty = raw.intValue();", en: "Integer qty = raw.intValue();" },
      ],
      answer: 0,
      explain: {
        es: "Texto y número no se convierten solos ni con paréntesis: hace falta valueOf(). Y un String no tiene intValue(), porque no es un número.",
        en: "Text and number do not convert on their own, nor with brackets: valueOf() is required. And a String has no intValue(), because it is not a number.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m01-l09-q3",
      kind: "single",
      prompt: { es: "¿Cuándo falla esta línea?", en: "When does this line fail?" },
      code: {
        es: `sObject record = new Account(Name = 'Northwind');
Contact c = (Contact) record;`,
        en: `sObject record = new Account(Name = 'Northwind');
Contact c = (Contact) record;`,
      },
      options: [
        { es: "En ejecución, con un TypeException.", en: "At runtime, with a TypeException." },
        { es: "Al compilar: Apex detecta el objeto equivocado.", en: "At compile time: Apex spots the wrong object." },
        { es: "No falla: c queda en null.", en: "It does not fail: c ends up null." },
        { es: "No falla nunca.", en: "It never fails." },
      ],
      answer: 0,
      explain: {
        es: "El compilador solo ve un sObject, así que acepta la promesa. La verdad se descubre al ejecutar, cuando resulta que debajo había una Account.",
        en: "The compiler only sees an sObject, so it accepts the promise. The truth surfaces at runtime, when it turns out there was an Account underneath.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m01-l09-q4",
      kind: "multi",
      prompt: {
        es: "¿Cuáles de estas conversiones hace Apex automáticamente, sin que pidas nada?",
        en: "Which of these conversions does Apex perform automatically, without you asking?",
      },
      options: [
        { es: "Integer → Decimal", en: "Integer → Decimal" },
        { es: "Integer → Long", en: "Integer → Long" },
        { es: "Decimal → Integer", en: "Decimal → Integer" },
        { es: "String → Integer", en: "String → Integer" },
      ],
      answers: [0, 1],
      explain: {
        es: "Solo las que no pierden nada. Bajar de Decimal a Integer pierde decimales y pasar de texto a número puede fallar directamente: las dos hay que pedirlas.",
        en: "Only the lossless ones. Going down from Decimal to Integer loses decimals, and text to number can fail outright: both must be requested.",
      },
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 4 DE 6 · Ayer diagnosticaste el Lead incompleto; hoy hay que resolverlo. Ventas fue clara: «si no sabemos la región, que ponga algo». El panel necesita valores que se puedan mostrar siempre, más un indicador de si el Lead está listo para asignarse. Y el sistema de pedidos de Northwind manda las líneas de la renovación por una integración, TODAS como texto, más el registro como sObject genérico: conviértelo a los tipos correctos. Tú decides qué poner cuando falta un dato y qué conversión usa cada uno.",
      en: "TASK 4 OF 6 · Yesterday you diagnosed the incomplete Lead; today you resolve it. Sales was clear: “if we do not know the region, put something”. The dashboard needs values that can always be displayed, plus a flag for whether the Lead is ready to be assigned. And Northwind's order system sends the renewal lines through an integration, ALL of them as text, plus the record as a generic sObject: convert them to the right types. You decide what goes in when a value is missing and which conversion each value needs.",
    },
    brief: [
      {
        es: "displayRegion: la región del Lead, o el texto 'Sin región' si está ausente, vacía o en blanco. Usa el operador condicional.",
        en: "displayRegion: the Lead's region, or the text 'No region' when it is absent, empty or blank. Use the conditional operator.",
      },
      { es: "safeEmployees: el número de empleados, o 0 si no tiene valor.", en: "safeEmployees: the employee count, or 0 when it has no value." },
      { es: "isLargeAccount: verdadero si safeEmployees es 100 o más.", en: "isLargeAccount: true when safeEmployees is 100 or more." },
      {
        es: "isAssignable: verdadero solo si la empresa se puede usar Y además tiene región. Combina dos condiciones.",
        en: "isAssignable: true only when the company is usable AND there is a region. Combine two conditions.",
      },
      { es: "quantity: el texto rawQuantity convertido a número entero.", en: "quantity: the text rawQuantity converted to a whole number." },
      { es: "unitPrice: el texto rawPrice convertido al tipo correcto para dinero.", en: "unitPrice: the text rawPrice converted to the right type for money." },
      { es: "orderTotal: quantity multiplicado por unitPrice.", en: "orderTotal: quantity multiplied by unitPrice." },
      {
        es: "roundedTotal: orderTotal ajustado a dos decimales. Tiene que redondear, no cortar.",
        en: "roundedTotal: orderTotal set to two decimals. It must round, not truncate.",
      },
      { es: "totalLabel: roundedTotal convertido a texto, para mostrarlo.", en: "totalLabel: roundedTotal converted to text, for display." },
      {
        es: "accountRecord: el sObject genericRecord tratado como una Account. accountName: su campo Name.",
        en: "accountRecord: the sObject genericRecord treated as an Account. accountName: its Name field.",
      },
      { es: "Ninguna línea puede lanzar NullPointerException con este Lead.", en: "No line may throw a NullPointerException with this Lead." },
    ],
    starter: {
      es: `// CASO: campaña de renovaciones · cliente Northwind Trading
// Tarea 4 de 6: resolver el Lead incompleto y convertir lo que manda la integración.
Lead incompleteLead = new Lead(LastName = 'Ruiz');
incompleteLead.Company = 'Northwind Trading';
// Region__c y NumberOfEmployees se quedan sin asignar: vienen vacíos del formulario.

// Parte 1: los valores del panel. Que siempre haya algo que mostrar.


// Parte 2: las líneas de la renovación, tal y como las manda la integración.
String rawQuantity = '25';
String rawPrice = '19.99';
sObject genericRecord = new Account(Name = 'Northwind Trading');

// Convierte cada dato al tipo que necesitas para poder operar.

`,
      en: `// CASE: renewals campaign · customer Northwind Trading
// Task 4 of 6: resolve the incomplete Lead and convert what the integration sends.
Lead incompleteLead = new Lead(LastName = 'Ruiz');
incompleteLead.Company = 'Northwind Trading';
// Region__c and NumberOfEmployees stay unassigned: they come empty from the form.

// Part 1: the dashboard values. There must always be something to show.


// Part 2: the renewal lines, exactly as the integration sends them.
String rawQuantity = '25';
String rawPrice = '19.99';
sObject genericRecord = new Account(Name = 'Northwind Trading');

// Convert each value to the type you need to work with it.

`,
    },
    hints: [
      {
        es: "Mira de qué parte es el check en rojo. En la parte 1 suele ser una llamada directa sobre un campo que puede faltar, o un = donde querías comparar con ==. En la parte 2, casi siempre es un texto que se intenta usar como número sin convertirlo.",
        en: "Check which part the red check belongs to. In part 1 it is usually a direct call on a field that may be missing, or an = where you meant to compare with ==. In part 2 it is almost always text being used as a number without converting it.",
      },
      {
        es: "Para los valores por defecto, el operador condicional: condición ? valorSiSí : valorSiNo, que es tu IF() de fórmulas. Para combinar dos condiciones, &&. Para convertir, pídeselo al tipo destino con valueOf(); para redondear dinero, setScale(2) y no intValue(); y para tratar un sObject como Account, el tipo entre paréntesis delante.",
        en: "For default values, the conditional operator: condition ? valueIfYes : valueIfNo, which is your formula IF(). To combine two conditions, &&. To convert, ask the target type with valueOf(); to round money, setScale(2) rather than intValue(); and to treat an sObject as an Account, the type in brackets in front.",
      },
      {
        es: "Te dejo tres moldes: String displayRegion = String.isBlank(incompleteLead.Region__c) ? 'Sin región' : incompleteLead.Region__c; Integer quantity = Integer.valueOf(rawQuantity); Account accountRecord = (Account) genericRecord;",
        en: "Here are three templates: String displayRegion = String.isBlank(incompleteLead.Region__c) ? 'No region' : incompleteLead.Region__c; Integer quantity = Integer.valueOf(rawQuantity); Account accountRecord = (Account) genericRecord;",
      },
    ],
    solution: {
      es: `String displayRegion = String.isBlank(incompleteLead.Region__c)
    ? 'Sin región'
    : incompleteLead.Region__c;

Integer safeEmployees = incompleteLead.NumberOfEmployees == null
    ? 0
    : incompleteLead.NumberOfEmployees;

Boolean isLargeAccount = safeEmployees >= 100;

Boolean isAssignable = String.isNotBlank(incompleteLead.Company)
    && String.isNotBlank(incompleteLead.Region__c);

Integer quantity = Integer.valueOf(rawQuantity);
Decimal unitPrice = Decimal.valueOf(rawPrice);
Decimal orderTotal = quantity * unitPrice;
Decimal roundedTotal = orderTotal.setScale(2);
String totalLabel = String.valueOf(roundedTotal);

Account accountRecord = (Account) genericRecord;
String accountName = accountRecord.Name;`,
      en: `String displayRegion = String.isBlank(incompleteLead.Region__c)
    ? 'No region'
    : incompleteLead.Region__c;

Integer safeEmployees = incompleteLead.NumberOfEmployees == null
    ? 0
    : incompleteLead.NumberOfEmployees;

Boolean isLargeAccount = safeEmployees >= 100;

Boolean isAssignable = String.isNotBlank(incompleteLead.Company)
    && String.isNotBlank(incompleteLead.Region__c);

Integer quantity = Integer.valueOf(rawQuantity);
Decimal unitPrice = Decimal.valueOf(rawPrice);
Decimal orderTotal = quantity * unitPrice;
Decimal roundedTotal = orderTotal.setScale(2);
String totalLabel = String.valueOf(roundedTotal);

Account accountRecord = (Account) genericRecord;
String accountName = accountRecord.Name;`,
    },
    checks: [
      {
        id: "l07-c1",
        label: { es: "displayRegion usa el operador condicional con un valor por defecto", en: "displayRegion uses the conditional operator with a default" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "String\\s+displayRegion\\s*=",
            },
            {
              op: "match",
              pattern: "isBlank\\s*\\(\\s*incompleteLead\\s*\\.\\s*Region__c\\s*\\)",
            },
            {
              op: "match",
              pattern: "\\?[\\s\\S]{0,80}:",
            },
          ],
        },
        onFail: {
          es: "Necesitas decidir en una expresión: String.isBlank(campo) ? 'Sin región' : campo. Es el IF() de las fórmulas, con otra puntuación.",
          en: "You need to decide inside one expression: String.isBlank(field) ? 'No region' : field. It is the formula IF() with different punctuation.",
        },
        otter: {
          es: "displayRegion es tu IF(ISBLANK(Region__c), 'Sin región', Region__c) de fórmulas, con otra puntuación: String.isBlank(campo) ? 'Sin región' : campo.",
          en: "displayRegion is your formula IF(ISBLANK(Region__c), 'No region', Region__c), with different punctuation: String.isBlank(field) ? 'No region' : field.",
        },
      },
      {
        id: "l07-c2",
        label: { es: "safeEmployees sustituye el null por 0", en: "safeEmployees replaces the null with 0" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Integer\\s+safeEmployees\\s*=",
            },
            {
              op: "match",
              pattern: "NumberOfEmployees\\s*==\\s*null",
            },
            {
              op: "match",
              pattern: "\\?[\\s\\S]{0,80}:",
            },
          ],
        },
        onFail: {
          es: "Para un número la comprobación es == null, no isBlank(). Y el valor por defecto tiene que ser 0, no dejar el null: lo siguiente que hagas con él sería una suma.",
          en: "For a number the check is == null, not isBlank(). And the default has to be 0, not the null left in place: the next thing you do with it would be arithmetic.",
        },
        otter: {
          es: "safeEmployees es como BLANKVALUE(NumberOfEmployees, 0): si falta, 0. En Apex, para un número se compara con == null, no con isBlank(). Y el 0 importa: lo siguiente que hagas con él es comparar o sumar.",
          en: "safeEmployees is like BLANKVALUE(NumberOfEmployees, 0): if it is missing, 0. In Apex, for a number you compare with == null, not isBlank(). And the 0 matters: the next thing you do with it is compare or add.",
        },
        onPass: {
          es: "Sustituir el null por 0 antes de operar es lo que evita el NullPointerException tres líneas más abajo.",
          en: "Replacing the null with 0 before any arithmetic is what prevents the NullPointerException three lines later.",
        },
      },
      {
        id: "l07-c3",
        label: { es: "isLargeAccount compara con >= 100", en: "isLargeAccount compares with >= 100" },
        rule: {
          op: "match",
          pattern: "Boolean\\s+isLargeAccount\\s*=\\s*safeEmployees\\s*>=\\s*100",
        },
        onFail: {
          es: "«100 o más» es >=, no >. Y tiene que comparar safeEmployees, no el campo original: ese puede ser null y la comparación fallaría.",
          en: "“100 or more” is >=, not >. And it must compare safeEmployees, not the original field: that one can be null and the comparison would fail.",
        },
        otter: {
          es: "isLargeAccount: «100 o más» es >=, como el operador «mayor o igual que» de un filtro de informe. Y compara safeEmployees, no el campo original, que puede ser null.",
          en: "isLargeAccount: «100 or more» is >=, like the «greater or equal» operator in a report filter. And it compares safeEmployees, not the original field, which can be null.",
        },
      },
      {
        id: "l07-c4",
        label: { es: "isAssignable combina las dos condiciones con &&", en: "isAssignable combines both conditions with &&" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Boolean\\s+isAssignable\\s*=",
            },
            {
              op: "match",
              pattern: "&&",
            },
            {
              op: "count",
              pattern: "isNotBlank\\s*\\(",
              min: 2,
            },
          ],
        },
        onFail: {
          es: "«Y además» es &&, y las dos condiciones tienen que comprobar que el texto sirve de verdad (isNotBlank), no solo que no sea null.",
          en: "“And also” is &&, and both conditions must check the text is genuinely usable — isNotBlank — not merely non-null.",
        },
        otter: {
          es: "isAssignable es como una vista de lista con dos filtros que tienen que cumplirse a la vez: eso es &&. Y cada condición tiene que comprobar que el texto sirve de verdad (isNotBlank), no solo que no sea null.",
          en: "isAssignable is like a list view with two filters that must both hold: that is &&. And each condition has to check the text is really usable (isNotBlank), not just that it is not null.",
        },
      },
      {
        id: "l07-c5",
        label: { es: "Ninguna llamada directa sobre un campo que puede faltar", en: "No direct call on a field that may be missing" },
        rule: {
          op: "absent",
          pattern: "incompleteLead\\s*\\.\\s*Region__c\\s*\\.\\s*(toUpperCase|toLowerCase|trim|length|substring)\\s*\\(",
        },
        onFail: {
          es: "Sigue habiendo un método llamado directamente sobre Region__c, que en este Lead es null. Protégelo con la comprobación o con ?.",
          en: "There is still a method called straight on Region__c, which is null for this Lead. Guard it with the check or with ?.",
        },
        otter: {
          es: "Sigue habiendo un método llamado directamente sobre Region__c, que en este Lead viene vacío: es el error rojo al guardar esperando su momento. Protégelo con la comprobación o con ?.",
          en: "There is still a method called straight on Region__c, which is empty in this Lead: it is the red save error waiting for its moment. Protect it with the check or with ?.",
        },
      },
      {
        id: "l09-c1",
        label: { es: "quantity convierte el texto a Integer", en: "quantity converts the text to an Integer" },
        rule: {
          op: "match",
          pattern: "Integer\\s+quantity\\s*=\\s*Integer\\s*\\.\\s*valueOf\\s*\\(\\s*rawQuantity\\s*\\)",
        },
        onFail: {
          es: "Un texto no se convierte en número con paréntesis ni por asignación: hace falta Integer.valueOf(rawQuantity).",
          en: "Text does not become a number through brackets or assignment: it needs Integer.valueOf(rawQuantity).",
        },
        otter: {
          es: "quantity: un texto no se convierte en número con paréntesis ni asignándolo. Es tu VALUE() de fórmulas, que en Apex se le pide al tipo destino: Integer.valueOf(rawQuantity).",
          en: "quantity: text does not become a number with brackets or by assigning it. It is your formula VALUE(), which in Apex you ask of the target type: Integer.valueOf(rawQuantity).",
        },
      },
      {
        id: "l09-c2",
        label: { es: "unitPrice es Decimal, no Double ni Integer", en: "unitPrice is a Decimal, not a Double or Integer" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Decimal\\s+unitPrice\\s*=\\s*Decimal\\s*\\.\\s*valueOf\\s*\\(\\s*rawPrice\\s*\\)",
            },
            {
              op: "absent",
              pattern: "(Double|Integer)\\s+unitPrice",
            },
          ],
        },
        onFail: {
          es: "Es un precio: Decimal. Con Integer.valueOf('19.99') perderías los céntimos antes incluso de multiplicar.",
          en: "It is a price: Decimal. With Integer.valueOf('19.99') you would lose the cents before you even multiplied.",
        },
        otter: {
          es: "unitPrice es un precio, como un campo Currency: Decimal. Con Integer.valueOf('19.99') perderías los céntimos antes incluso de multiplicar.",
          en: "unitPrice is a price, like a Currency field: Decimal. With Integer.valueOf('19.99') you would lose the cents before even multiplying.",
        },
        onPass: {
          es: "Elegir Decimal al convertir evita que el redondeo ocurra en el peor sitio posible: al principio.",
          en: "Choosing Decimal at conversion time keeps the rounding from happening in the worst possible place: at the start.",
        },
      },
      {
        id: "l09-c3",
        label: { es: "orderTotal se calcula con las dos variables convertidas", en: "orderTotal is computed from both converted variables" },
        rule: {
          op: "match",
          pattern: "Decimal\\s+orderTotal\\s*=\\s*quantity\\s*\\*\\s*unitPrice",
        },
        onFail: {
          es: "El total sale de multiplicar las variables ya convertidas, no los textos originales: '25' * '19.99' no compila.",
          en: "The total comes from multiplying the already-converted variables, not the original strings: '25' * '19.99' does not compile.",
        },
        otter: {
          es: "orderTotal es como un campo fórmula Quantity * UnitPrice: multiplica las variables ya convertidas, no los textos originales. '25' * '19.99' no compila, igual que una fórmula no multiplica dos campos de texto.",
          en: "orderTotal is like a Quantity * UnitPrice formula field: it multiplies the variables already converted, not the original text. '25' * '19.99' does not compile, just as a formula will not multiply two text fields.",
        },
      },
      {
        id: "l09-c4",
        label: { es: "roundedTotal redondea a dos decimales", en: "roundedTotal rounds to two decimals" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Decimal\\s+roundedTotal\\s*=",
            },
            {
              op: "match",
              pattern: "setScale\\s*\\(\\s*2\\s*\\)",
            },
            {
              op: "absent",
              pattern: "roundedTotal\\s*=[^;]*intValue\\s*\\(",
            },
          ],
        },
        onFail: {
          es: "intValue() cortaría los céntimos enteros. setScale(2) ajusta a dos decimales redondeando, que es lo que pide un importe.",
          en: "intValue() would chop the cents off entirely. setScale(2) adjusts to two decimals by rounding, which is what an amount needs.",
        },
        otter: {
          es: "roundedTotal es tu ROUND(Total, 2): setScale(2) ajusta a dos decimales redondeando. intValue() cortaría los céntimos enteros.",
          en: "roundedTotal is your ROUND(Total, 2): setScale(2) adjusts to two decimals with rounding. intValue() would chop the cents off entirely.",
        },
      },
      {
        id: "l09-c5",
        label: { es: "totalLabel convierte el número a texto", en: "totalLabel converts the number to text" },
        rule: {
          op: "match",
          pattern: "String\\s+totalLabel\\s*=\\s*String\\s*\\.\\s*valueOf\\s*\\(\\s*roundedTotal\\s*\\)",
        },
        onFail: {
          es: "Para mostrarlo hace falta texto, y la conversión de vuelta también se pide: String.valueOf(roundedTotal).",
          en: "Displaying it needs text, and the conversion back must also be requested: String.valueOf(roundedTotal).",
        },
        otter: {
          es: "totalLabel es el TEXT() de las fórmulas: para mostrarlo hace falta texto, y la conversión de vuelta también se pide: String.valueOf(roundedTotal).",
          en: "totalLabel is the formula TEXT(): to show it you need text, and the conversion back also has to be asked for: String.valueOf(roundedTotal).",
        },
      },
      {
        id: "l09-c6",
        label: { es: "accountRecord usa el operador de casting", en: "accountRecord uses the cast operator" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Account\\s+accountRecord\\s*=\\s*\\(\\s*Account\\s*\\)\\s*genericRecord",
            },
            {
              op: "match",
              pattern: "String\\s+accountName\\s*=\\s*accountRecord\\s*\\.\\s*Name",
            },
          ],
        },
        onFail: {
          es: "Un sObject no deja leer Name directamente: hay que decirle a Apex qué objeto es, con el tipo entre paréntesis delante. Aquí sí se usa el casting de verdad.",
          en: "An sObject will not let you read Name directly: you have to tell Apex which object it is, with the type in brackets in front. This is where a real cast belongs.",
        },
        otter: {
          es: "accountRecord: un sObject genérico no deja leer Name, como un registro del que no sabes el objeto. Dile a Apex qué es, con el tipo entre paréntesis delante: (Account) genericRecord. Aquí sí es casting de verdad.",
          en: "accountRecord: a generic sObject will not let you read Name, like a record whose object you do not know. Tell Apex what it is, with the type in brackets in front: (Account) genericRecord. This one is real casting.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Qué pasaría si mañana hubiera que elegir entre cinco regiones por defecto según el país? El operador condicional deja de ser legible ahí: ese es el trabajo del if/else.",
        en: "What if tomorrow you had to pick between five default regions depending on the country? The conditional operator stops being readable there: that is if/else's job.",
      },
      {
        es: "Si mañana la integración enviara 'N/A' en rawQuantity, ¿qué línea se rompería y qué vería el usuario? Esa pregunta es el Módulo 8.",
        en: "If the integration sent 'N/A' in rawQuantity tomorrow, which line would break and what would the user see? That question is Module 8.",
      },
    ],
    outro: {
      es: "Ya decides valores en una línea con el operador condicional, proteges tus condiciones con && y conviertes texto en números sin perder céntimos. En la tarea 5 la ficha deja de ser de una sola oportunidad: llegan varias, y con ellas las colecciones.",
      en: "You now decide values on one line with the conditional operator, protect your conditions with && and convert text into numbers without losing cents. In task 5 the summary stops being about a single opportunity: several arrive, and with them, collections.",
    },
    voice: "otter",
  },
};
