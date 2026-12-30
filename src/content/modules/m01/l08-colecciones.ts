import type { Lesson } from "@/lib/types";

export const l08Colecciones: Lesson = {
  id: "m01-l08",
  slug: "colecciones",
  n: 5,
  kind: "lesson",
  minutes: 22,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 4", en: "Remember? · Review of lesson 4" },
    prompt: {
      es: "Si region vale '   ' (solo espacios), ¿qué devuelve String.isBlank(region) ? 'Sin región' : region?",
      en: "If region is '   ' (just spaces), what does String.isBlank(region) ? 'No region' : region return?",
    },
    options: [
      { es: "'   '", en: "'   '" },
      { es: "'Sin región'", en: "'No region'" },
      { es: "null", en: "null" },
    ],
    answer: 1,
    explain: {
      es: "isBlank() cuenta los espacios como vacío, así que gana el valor por defecto. Es tu IF(ISBLANK(…)) de fórmulas.",
      en: "isBlank() treats spaces as empty, so the default wins. It is your formula IF(ISBLANK(…)).",
    },
  },
  title: { es: "Colecciones: List, Set y Map", en: "Collections: List, Set and Map" },
  summary: {
    es: "Una variable guarda un dato. Estas tres guardan muchos, y elegir mal entre ellas es lo que separa el código que aguanta 200 registros del que no.",
    en: "A variable holds one value. These three hold many, and choosing wrongly between them is what separates code that survives 200 records from code that does not.",
  },
  analogy: { es: "Lista relacionada, agrupación de informe y cruce por Id", en: "Related list, report grouping and matching by Id" },
  objectives: [
    { es: "Elegir entre List, Set y Map según la pregunta que tengas que responder.", en: "Choose between List, Set and Map based on the question you need to answer." },
    { es: "Crear colecciones y añadir, leer y consultar sus elementos.", en: "Create collections and add, read and query their elements." },
    { es: "Anticipar qué devuelve un Map cuando la clave no existe.", en: "Anticipate what a Map returns when the key is missing." },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "Una colección es una variable que guarda varios valores a la vez. Hay tres, y ya las conoces: abre una cuenta y mira la lista relacionada de contactos: filas en un orden, con posibles repeticiones de nombre. Abre el filtro de un informe por Industry: valores únicos, sin repetir. Y piensa en cómo cruzas dos exportaciones por Id. Acabas de recorrer List, Set y Map.",
        en: "A collection is a variable that holds several values at once. There are three, and you already know them: open an account and look at the related list of contacts: rows in an order, possibly with repeated names. Open a report filter on Industry: unique values, no repeats. And think of how you match two exports by Id. You have just walked through List, Set and Map.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `List<String> pipeline = new List<String>();
pipeline.add('Prospecting');
pipeline.add('Negotiation');
pipeline.add('Prospecting');
String first = pipeline.get(0);

Set<String> stages = new Set<String>();
stages.addAll(pipeline);
Boolean isThere = stages.contains('Negotiation');

Map<String, Decimal> quotas = new Map<String, Decimal>();
quotas.put('EMEA', 150000);
quotas.put('AMER', 220000);
Decimal emea = quotas.get('EMEA');
Decimal apac = quotas.get('APAC');`,
            en: `List<String> pipeline = new List<String>();
pipeline.add('Prospecting');
pipeline.add('Negotiation');
pipeline.add('Prospecting');
String first = pipeline.get(0);

Set<String> stages = new Set<String>();
stages.addAll(pipeline);
Boolean isThere = stages.contains('Negotiation');

Map<String, Decimal> quotas = new Map<String, Decimal>();
quotas.put('EMEA', 150000);
quotas.put('AMER', 220000);
Decimal emea = quotas.get('EMEA');
Decimal apac = quotas.get('APAC');`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Una lista de textos, vacía", en: "A list of texts, empty" },
          text: {
            es: "Entre < y > va lo que guarda: aquí solo entran textos. Con new la lista ya existe, aunque no tenga nada: vacía no es [[null]].",
            en: "Between < and > goes what it holds: only text gets in here. With new the list already exists, even with nothing in it: empty is not [[null]].",
          },
          at: [0, 1, 1],
          objects: [
            {
              name: "List<String>",
              refs: ["pipeline"],
              fields: [],
              result: { es: "vacía", en: "empty" },
            },
          ],
        },
        {
          title: { es: "add() pone al final", en: "add() puts it at the end" },
          text: {
            es: "Una List conserva el orden y admite repetidos. Fíjate: add() cambia la lista por dentro, al contrario que los métodos de un String.",
            en: "A List keeps the order and accepts repeats. Notice: add() changes the list itself, unlike the methods of a String.",
          },
          at: [0, 2, 4],
          objects: [
            {
              name: "List<String>",
              refs: ["pipeline"],
              fields: [
                { name: "[0]", value: { es: "'Prospecting'", en: "'Prospecting'" }, fresh: true },
                { name: "[1]", value: { es: "'Negotiation'", en: "'Negotiation'" }, fresh: true },
                { name: "[2]", value: { es: "'Prospecting'", en: "'Prospecting'" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Leer por posición, desde 0", en: "Reading by position, from 0" },
          text: {
            es: "La primera es la 0, igual que en substring(). pipeline[0] hace lo mismo que get(0).",
            en: "The first one is 0, just like in substring(). pipeline[0] does the same as get(0).",
          },
          at: [0, 5, 5],
          objects: [
            {
              name: "List<String>",
              refs: ["pipeline"],
              fields: [
                { name: "[0]", value: { es: "'Prospecting'", en: "'Prospecting'" } },
                { name: "[1]", value: { es: "'Negotiation'", en: "'Negotiation'" } },
                { name: "[2]", value: { es: "'Prospecting'", en: "'Prospecting'" } },
              ],
            },
            {
              name: "first",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Prospecting'", en: "'Prospecting'" },
            },
          ],
        },
        {
          title: { es: "Un Set descarta repetidos", en: "A Set drops repeats" },
          text: {
            es: "Entran tres etapas y quedan dos. A cambio no tiene posiciones ni garantiza el orden: no puedes pedirle «la tercera».",
            en: "Three stages go in and two remain. In return it has no positions and does not guarantee the order: you cannot ask it for “the third one”.",
          },
          at: [0, 7, 8],
          objects: [
            {
              name: "List<String>",
              refs: ["pipeline"],
              fields: [
                { name: "[0]", value: { es: "'Prospecting'", en: "'Prospecting'" } },
                { name: "[1]", value: { es: "'Negotiation'", en: "'Negotiation'" } },
                { name: "[2]", value: { es: "'Prospecting'", en: "'Prospecting'" } },
              ],
            },
            {
              name: "Set<String>",
              refs: ["stages"],
              fields: [
                { name: "'Prospecting'", value: { es: "", en: "" }, fresh: true },
                { name: "'Negotiation'", value: { es: "", en: "" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "«¿Está aquí?»", en: "“Is it in here?”" },
          text: {
            es: "Es la pregunta para la que existe un Set. contains() responde con un Boolean.",
            en: "It is the question a Set exists for. contains() answers with a Boolean.",
          },
          at: [0, 9, 9],
          objects: [
            {
              name: "Set<String>",
              refs: ["stages"],
              fields: [
                { name: "'Prospecting'", value: { es: "", en: "" } },
                { name: "'Negotiation'", value: { es: "", en: "" } },
              ],
            },
            {
              name: "isThere",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "true", en: "true" },
            },
          ],
        },
        {
          title: { es: "Un Map guarda parejas", en: "A Map keeps pairs" },
          text: {
            es: "Cada clave lleva a su valor. put() añade la pareja; si la clave ya estaba, cambia su valor.",
            en: "Each key leads to its value. put() adds the pair; if the key was already there, it changes its value.",
          },
          at: [0, 11, 13],
          objects: [
            {
              name: "Map<String, Decimal>",
              refs: ["quotas"],
              fields: [
                { name: "'EMEA'", value: { es: "150000", en: "150000" }, fresh: true },
                { name: "'AMER'", value: { es: "220000", en: "220000" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "get(): tu BUSCARV", en: "get(): your VLOOKUP" },
          text: {
            es: "Le das la clave y te devuelve el valor, sin recorrer nada. Casi todo el Apex de producción se apoya en esto.",
            en: "You give it the key and it returns the value, without going through anything. Almost all production Apex leans on this.",
          },
          at: [0, 14, 14],
          objects: [
            {
              name: "Map<String, Decimal>",
              refs: ["quotas"],
              fields: [
                { name: "'EMEA'", value: { es: "150000", en: "150000" } },
                { name: "'AMER'", value: { es: "220000", en: "220000" } },
              ],
            },
            {
              name: "emea",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "150000", en: "150000" },
            },
          ],
        },
        {
          title: { es: "Te toca: una clave que no existe", en: "Your turn: a key that is not there" },
          text: {
            es: "Nadie puso la cuota de APAC. ¿Qué vale apac?",
            en: "Nobody put in the APAC quota. What is apac?",
          },
          at: [0, 15, 15],
          guess: {
            options: ["0", "null", "NullPointerException"],
            answer: 1,
            right: { es: "Eso es: no da error, devuelve null en silencio. El error llegará si después haces cuentas con apac.", en: "That is it: there is no error, it quietly returns null. The error will come later if you do sums with apac." },
            wrong: { es: "Vale null: no da error, y el problema llega si después haces cuentas con apac.", en: "It is null: there is no error, and the trouble comes later if you do sums with apac." },
          },
          objects: [
            {
              name: "Map<String, Decimal>",
              refs: ["quotas"],
              fields: [
                { name: "'EMEA'", value: { es: "150000", en: "150000" } },
                { name: "'AMER'", value: { es: "220000", en: "220000" } },
              ],
            },
            {
              name: "apac",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "h",
      text: { es: "Cómo se declara una colección", en: "How a collection is declared" },
    },
    {
      type: "p",
      text: {
        es: "Una colección declara dos cosas: qué tipo de colección es y qué guarda dentro, entre los símbolos de mayor y menor. List<String> es «una lista de textos» y no aceptará números. Es la misma promesa del tipo de la primera sub-lección, aplicada al contenido.",
        en: "A collection declares two things: which kind of collection it is, and what it holds inside, between angle brackets. List<String> is “a list of text values” and will not take numbers. It is the same type promise from the first sub-lesson, applied to the contents.",
      },
    },
    {
      type: "code",
      code: {
        es: `List<String> regions = new List<String>();
List<String> stages = new List<String>{ 'Prospecting', 'Closed Won' };
Set<Id> accountIds = new Set<Id>();
Map<Id, Account> accountsById = new Map<Id, Account>();`,
        en: `List<String> regions = new List<String>();
List<String> stages = new List<String>{ 'Prospecting', 'Closed Won' };
Set<Id> accountIds = new Set<Id>();
Map<Id, Account> accountsById = new Map<Id, Account>();`,
      },
      caption: {
        es: "Las llaves permiten crear la colección ya con contenido. Sin ellas, nace vacía pero lista para usarse.",
        en: "The braces let you create the collection with contents already in it. Without them it is born empty but ready to use.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Vacía no es null", en: "Empty is not null" },
      text: {
        es: "new List<String>() crea una lista que existe y no tiene nada dentro: puedes añadirle elementos sin problema. Una List declarada y no asignada vale null, y añadirle algo lanza un NullPointerException. Es el mismo blanco de la lección 3, con otro disfraz.",
        en: "new List<String>() creates a list that exists and holds nothing: you can add to it happily. A List declared and never assigned is null, and adding to it throws a NullPointerException. Same blank from lesson 3, wearing a different costume.",
      },
    },
    {
      type: "h",
      text: { es: "List: orden y posiciones", en: "List: order and positions" },
    },
    {
      type: "table",
      head: [
        { es: "Método", en: "Method" },
        { es: "Qué hace", en: "What it does" },
        { es: "Devuelve", en: "Returns" },
      ],
      rows: [
        [
          { es: "add(valor)", en: "add(value)" },
          { es: "Añade al final.", en: "Appends at the end." },
          { es: "nada", en: "nothing" },
        ],
        [
          { es: "get(0)  o  lista[0]", en: "get(0)  or  list[0]" },
          { es: "Lee la posición indicada.", en: "Reads the given position." },
          { es: "el elemento", en: "the element" },
        ],
        [
          { es: "size()", en: "size()" },
          { es: "Cuántos elementos hay.", en: "How many elements there are." },
          { es: "Integer", en: "Integer" },
        ],
        [
          { es: "isEmpty()", en: "isEmpty()" },
          { es: "¿Está vacía?", en: "Is it empty?" },
          { es: "Boolean", en: "Boolean" },
        ],
        [
          { es: "contains(valor)", en: "contains(value)" },
          { es: "¿Está dentro?", en: "Is it inside?" },
          { es: "Boolean", en: "Boolean" },
        ],
        [
          { es: "sort()", en: "sort()" },
          { es: "Ordena la lista en el sitio.", en: "Sorts the list in place." },
          { es: "nada", en: "nothing" },
        ],
      ],
    },
    {
      type: "h",
      text: { es: "Set: sin repetidos", en: "Set: no duplicates" },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El Set que ya usabas sin saberlo", en: "The Set you already used without knowing" },
      text: {
        es: "Yo usaba Sets sin saberlo: cuando agrupas un informe por Industry, la columna de grupos es un Set, porque cada valor aparece una vez aunque haya 4.000 cuentas detrás. Y cuando en Apex quieras recoger los Ids de cuenta de [[lote|200 Leads]] para [[soql|consultarlos]] de una vez, el Set es lo que evita pedir el mismo Id veinte veces.",
        en: "I was using Sets without knowing it: when you group a report by Industry, the group column is a Set, because each value appears once even with 4,000 accounts behind it. And when in Apex you want to collect the account Ids of [[lote|200 Leads]] to [[soql|query them]] in one go, the Set is what stops you asking for the same Id twenty times.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Map: buscar por clave", en: "Map: looking up by key" },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "get() con una clave que no existe devuelve null", en: "get() with a missing key returns null" },
      text: {
        es: "No lanza error: devuelve null, silenciosamente. Si la línea siguiente hace cuentas con ese valor, el NullPointerException salta ahí y parece que el problema está en la operación, cuando estaba en la clave. Por eso existe containsKey(), y por eso el operador condicional que viste en la sub-lección anterior aparece tanto al lado de un get().",
        en: "It does not error: it returns null, quietly. If the next line does arithmetic with that value, the NullPointerException fires there and looks like a problem with the maths, when it was a problem with the key. That is why containsKey() exists, and why the conditional operator from the previous sub-lesson shows up so often next to a get().",
      },
    },
    {
      type: "code",
      code: {
        es: `Decimal apacQuota = quotaByRegion.get('APAC');        // null
Decimal safeQuota = quotaByRegion.containsKey('APAC')
    ? quotaByRegion.get('APAC')
    : 0;                                                  // 0`,
        en: `Decimal apacQuota = quotaByRegion.get('APAC');        // null
Decimal safeQuota = quotaByRegion.containsKey('APAC')
    ? quotaByRegion.get('APAC')
    : 0;                                                  // 0`,
      },
    },
    {
      type: "scene3d",
      id: "m01-3d-collections",
      caption: {
        es: "Añade los mismos valores a una List, a un Set y a un Map, y compara qué guarda cada uno.",
        en: "Add the same values to a List, a Set and a Map, and compare what each one keeps.",
      },
    },
    {
      type: "h",
      text: { es: "Cuál elegir", en: "Which one to choose" },
    },
    {
      type: "table",
      head: [
        { es: "Si necesitas…", en: "If you need…" },
        { es: "Usa", en: "Use" },
        { es: "Porque", en: "Because" },
      ],
      rows: [
        [
          { es: "Conservar el orden o admitir repetidos", en: "Keep order, or allow duplicates" },
          { es: "List", en: "List" },
          { es: "Es la única con posiciones.", en: "It is the only one with positions." },
        ],
        [
          { es: "Valores únicos, o preguntar «¿está?»", en: "Unique values, or asking “is it there?”" },
          { es: "Set", en: "Set" },
          { es: "Descarta duplicados por diseño.", en: "It drops duplicates by design." },
        ],
        [
          { es: "Encontrar algo por una clave", en: "Find something by a key" },
          { es: "Map", en: "Map" },
          { es: "Responde sin recorrer la colección.", en: "It answers without scanning." },
        ],
      ],
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿qué devuelve size() sobre un Set al que has añadido tres veces el mismo valor? ¿Y qué devuelve get() con una clave inexistente?",
        en: "Without looking up: what does size() return on a Set you added the same value to three times? And what does get() return for a key that is not there?",
      },
    },
  ],
  quiz: [
    {
      id: "m01-l08-q1",
      kind: "single",
      prompt: { es: "¿Qué imprime este código?", en: "What does this code print?" },
      code: {
        es: `Set<String> regions = new Set<String>();
regions.add('EMEA');
regions.add('EMEA');
regions.add('AMER');
System.debug(regions.size());`,
        en: `Set<String> regions = new Set<String>();
regions.add('EMEA');
regions.add('EMEA');
regions.add('AMER');
System.debug(regions.size());`,
      },
      options: [
        { es: "2", en: "2" },
        { es: "3", en: "3" },
        { es: "1", en: "1" },
        { es: "Lanza una excepción por duplicado.", en: "It throws a duplicate exception." },
      ],
      answer: 0,
      explain: {
        es: "El Set descarta el duplicado sin protestar. No falla, simplemente no lo guarda dos veces.",
        en: "The Set drops the duplicate without complaining. It does not fail, it simply does not store it twice.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m01-l08-q2",
      kind: "single",
      prompt: { es: "¿Cuál es el valor de quota?", en: "What is the value of quota?" },
      code: {
        es: `Map<String, Decimal> quotaByRegion = new Map<String, Decimal>();
quotaByRegion.put('EMEA', 150000);
Decimal quota = quotaByRegion.get('APAC');`,
        en: `Map<String, Decimal> quotaByRegion = new Map<String, Decimal>();
quotaByRegion.put('EMEA', 150000);
Decimal quota = quotaByRegion.get('APAC');`,
      },
      options: [
        { es: "null", en: "null" },
        { es: "0", en: "0" },
        { es: "150000", en: "150000" },
        { es: "Lanza una excepción.", en: "It throws an exception." },
      ],
      answer: 0,
      explain: {
        es: "Una clave que no existe devuelve null en silencio. El error llegará después, cuando alguien intente sumar o multiplicar esa variable.",
        en: "A missing key returns null silently. The error arrives later, when somebody tries to add or multiply that variable.",
      },
      tags: [
        "predict-output",
        "interleaving",
      ],
    },
    {
      id: "m01-l08-q3",
      kind: "single",
      prompt: {
        es: "Necesitas recoger los Ids de cuenta de 200 Leads para luego buscarlos de una vez, sin repetir ninguno. ¿Qué colección usas?",
        en: "You need to gather account Ids from 200 Leads to look them up in one go, with no repeats. Which collection do you use?",
      },
      options: [
        { es: "Set<Id>", en: "Set<Id>" },
        { es: "List<Id>", en: "List<Id>" },
        { es: "Map<Id, Id>", en: "Map<Id, Id>" },
        { es: "List<String>", en: "List<String>" },
      ],
      answer: 0,
      explain: {
        es: "Sin repetidos y sin importar el orden: eso es exactamente un Set. Con una List acabarías pidiendo la misma cuenta veinte veces.",
        en: "No duplicates and order irrelevant: that is exactly a Set. With a List you would end up asking for the same account twenty times.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m01-l08-q4",
      kind: "single",
      prompt: { es: "¿Qué está mal aquí?", en: "What is wrong here?" },
      code: {
        es: `List<String> regions;
regions.add('EMEA');`,
        en: `List<String> regions;
regions.add('EMEA');`,
      },
      options: [
        {
          es: "La lista nunca se creó: vale null, y add() sobre null lanza NullPointerException.",
          en: "The list was never created: it is null, and add() on null throws a NullPointerException.",
        },
        { es: "Falta declarar el tipo de la lista.", en: "The list type is missing." },
        { es: "add() no existe en List.", en: "add() does not exist on List." },
        { es: "Nada, es correcto.", en: "Nothing, it is correct." },
      ],
      answer: 0,
      explain: {
        es: "Declarar no crea. Hacía falta new List<String>(); una lista vacía y una lista inexistente se parecen en el código y no se parecen en nada en ejecución.",
        en: "Declaring does not create. It needed new List<String>(); an empty list and a non-existent list look alike in the code and behave nothing alike at runtime.",
      },
      tags: [
        "find-error",
        "spaced",
      ],
      from: { es: "Repaso · M1 L3", en: "Review · M1 L3" },
    },
    {
      id: "m01-l08-q5",
      kind: "multi",
      prompt: { es: "¿Cuáles de estas operaciones existen en un Set?", en: "Which of these operations exist on a Set?" },
      options: [
        { es: "contains(valor)", en: "contains(value)" },
        { es: "size()", en: "size()" },
        { es: "get(0)", en: "get(0)" },
        { es: "add(valor)", en: "add(value)" },
      ],
      answers: [0, 1, 3],
      explain: {
        es: "Un Set no tiene posiciones, así que no hay get(0). Si necesitas el elemento «en la posición N», la colección correcta era una List.",
        en: "A Set has no positions, so there is no get(0). If you need the element “at position N”, the right collection was a List.",
      },
    },
    {
      id: "m01-l08-q6",
      kind: "text",
      prompt: {
        es: "Escribe la declaración de un mapa vacío que relacione Ids de cuenta con registros de cuenta. Llámalo accountsById.",
        en: "Write the declaration of an empty map relating account Ids to account records. Name it accountsById.",
      },
      accept: [
        "map\\s*<\\s*id\\s*,\\s*account\\s*>\\s*accountsbyid\\s*=\\s*new\\s+map\\s*<\\s*id\\s*,\\s*account\\s*>\\s*\\(\\s*\\)\\s*;?",
      ],
      placeholder: { es: "Map<…> … = …", en: "Map<…> … = …" },
      explain: {
        es: "Map<Id, Account> accountsById = new Map<Id, Account>(); el tipo se escribe dos veces: en la declaración y al crear el mapa.",
        en: "Map<Id, Account> accountsById = new Map<Id, Account>(); — the type appears twice: in the declaration and when creating the map.",
      },
      tags: [
        "recall",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 5 DE 6 · La ficha ha dejado de ser de una sola oportunidad: la campaña tiene varias, y Ventas pidió además «qué cuota tiene esa región». Un dato suelto por variable ya no sirve. Te dan tres necesidades distintas y cada una pide una colección diferente: elige tú cuál en cada caso y llena las tres.",
      en: "TASK 5 OF 6 · The summary is no longer about a single opportunity: the campaign has several, and Sales also asked for “what quota that region carries”. One loose variable per value no longer cuts it. You are given three different needs and each calls for a different collection: you choose which, and fill all three.",
    },
    brief: [
      {
        es: "stageHistory: las fases por las que ha pasado una oportunidad, en orden y admitiendo repeticiones. Añade 'Prospecting', 'Negotiation' y 'Prospecting'.",
        en: "stageHistory: the stages an opportunity has gone through, in order and allowing repeats. Add 'Prospecting', 'Negotiation' and 'Prospecting'.",
      },
      {
        es: "activeRegions: las regiones distintas con actividad, sin repetidos. Añade 'EMEA', 'AMER' y 'EMEA'.",
        en: "activeRegions: the distinct regions with activity, no duplicates. Add 'EMEA', 'AMER' and 'EMEA'.",
      },
      {
        es: "quotaByRegion: la cuota de cada región, para poder consultarla por nombre. Guarda 'EMEA' → 150000 y 'AMER' → 220000.",
        en: "quotaByRegion: each region's quota, so it can be looked up by name. Store 'EMEA' → 150000 and 'AMER' → 220000.",
      },
      {
        es: "stageCount: cuántas fases hay en stageHistory. distinctRegions: cuántas regiones distintas hay.",
        en: "stageCount: how many stages are in stageHistory. distinctRegions: how many distinct regions there are.",
      },
      {
        es: "apacQuota: la cuota de 'APAC', que no está en el mapa, sustituida por 0 si no existe. Que no salga null.",
        en: "apacQuota: the quota for 'APAC', which is not in the map, replaced by 0 when missing. It must not come out null.",
      },
    ],
    starter: {
      es: `// CASO: campaña de renovaciones · cliente Northwind Trading
// Tarea 5 de 6: ya no es una oportunidad, son varias.
// Tres necesidades, tres colecciones distintas. Elige cada una.

`,
      en: `// CASE: renewals campaign · customer Northwind Trading
// Task 5 of 6: it is no longer one opportunity, it is several.
// Three needs, three different collections. You pick each one.

`,
    },
    hints: [
      {
        es: "Yo miraría la última variable: ¿qué devuelve exactamente un get() con una clave que no está en el mapa? Es como un VLOOKUP que no encuentra la fila: ¿qué pasaría si alguien sumara ese valor?",
        en: "I would look at the last variable: what exactly does get() return for a key that is not in the map? It is like a VLOOKUP that cannot find the row: what would happen if someone added that value up?",
      },
      {
        es: "Lo que me ayudó: containsKey() responde si la clave existe antes de pedir el valor, y el operador condicional de la sub-lección anterior te deja elegir el valor por defecto en la misma línea, como BLANKVALUE().",
        en: "What helped me: containsKey() tells you whether the key exists before you ask for the value, and the conditional operator from the previous sub-lesson lets you choose the default on the same line, like BLANKVALUE().",
      },
      {
        es: "Te la dejo casi hecha: Decimal apacQuota = quotaByRegion.containsKey('APAC') ? quotaByRegion.get('APAC') : 0;",
        en: "Here it is nearly done: Decimal apacQuota = quotaByRegion.containsKey('APAC') ? quotaByRegion.get('APAC') : 0;",
      },
    ],
    solution: {
      es: `List<String> stageHistory = new List<String>();
stageHistory.add('Prospecting');
stageHistory.add('Negotiation');
stageHistory.add('Prospecting');

Set<String> activeRegions = new Set<String>();
activeRegions.add('EMEA');
activeRegions.add('AMER');
activeRegions.add('EMEA');

Map<String, Decimal> quotaByRegion = new Map<String, Decimal>();
quotaByRegion.put('EMEA', 150000);
quotaByRegion.put('AMER', 220000);

Integer stageCount = stageHistory.size();
Integer distinctRegions = activeRegions.size();

Decimal apacQuota = quotaByRegion.containsKey('APAC')
    ? quotaByRegion.get('APAC')
    : 0;`,
      en: `List<String> stageHistory = new List<String>();
stageHistory.add('Prospecting');
stageHistory.add('Negotiation');
stageHistory.add('Prospecting');

Set<String> activeRegions = new Set<String>();
activeRegions.add('EMEA');
activeRegions.add('AMER');
activeRegions.add('EMEA');

Map<String, Decimal> quotaByRegion = new Map<String, Decimal>();
quotaByRegion.put('EMEA', 150000);
quotaByRegion.put('AMER', 220000);

Integer stageCount = stageHistory.size();
Integer distinctRegions = activeRegions.size();

Decimal apacQuota = quotaByRegion.containsKey('APAC')
    ? quotaByRegion.get('APAC')
    : 0;`,
    },
    checks: [
      {
        id: "l08-c1",
        label: { es: "stageHistory es una List creada y con tres elementos", en: "stageHistory is a created List with three elements" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "List\\s*<\\s*String\\s*>\\s+stageHistory\\s*=\\s*new\\s+List\\s*<\\s*String\\s*>",
            },
            {
              op: "count",
              pattern: "stageHistory\\s*\\.\\s*add\\s*\\(",
              min: 3,
            },
          ],
        },
        onFail: {
          es: "«En orden y admitiendo repeticiones» solo lo cumple una List, y hay que crearla con new, no solo declararla.",
          en: "“In order and allowing repeats” is only a List — and it must be created with new, not merely declared.",
        },
        otter: {
          es: "stageHistory es como el historial de etapas de una oportunidad: en orden y admitiendo repeticiones, porque puede volver a una etapa anterior. Eso solo lo cumple una List, y hay que crearla con new, no solo declararla.",
          en: "stageHistory is like an opportunity's stage history: in order and allowing repeats, because it can go back to an earlier stage. Only a List does that, and it has to be created with new, not just declared.",
        },
      },
      {
        id: "l08-c2",
        label: { es: "activeRegions es un Set", en: "activeRegions is a Set" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Set\\s*<\\s*String\\s*>\\s+activeRegions\\s*=\\s*new\\s+Set\\s*<\\s*String\\s*>",
            },
            {
              op: "count",
              pattern: "activeRegions\\s*\\.\\s*add\\s*\\(",
              min: 3,
            },
          ],
        },
        onFail: {
          es: "«Distintas, sin repetidos» es un Set. Con una List tendrías 'EMEA' dos veces y el recuento saldría mal.",
          en: "“Distinct, no duplicates” is a Set. With a List you would hold 'EMEA' twice and the count would come out wrong.",
        },
        otter: {
          es: "activeRegions es como agrupar un informe por región: cada valor una sola vez. Eso es un Set. Con una List tendrías 'EMEA' dos veces y el recuento saldría mal.",
          en: "activeRegions is like grouping a report by region: each value only once. That is a Set. With a List you would have 'EMEA' twice and the count would be wrong.",
        },
        onPass: {
          es: "Elegir el Set hace que la deduplicación sea gratis: no hay que escribir ni comprobar nada.",
          en: "Choosing the Set makes deduplication free: there is nothing to write and nothing to check.",
        },
      },
      {
        id: "l08-c3",
        label: { es: "quotaByRegion es un Map con las dos cuotas", en: "quotaByRegion is a Map holding both quotas" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Map\\s*<\\s*String\\s*,\\s*Decimal\\s*>\\s+quotaByRegion\\s*=\\s*new\\s+Map\\s*<",
            },
            {
              op: "count",
              pattern: "quotaByRegion\\s*\\.\\s*put\\s*\\(",
              min: 2,
            },
          ],
        },
        onFail: {
          es: "«Consultarla por nombre» es un Map con clave String. Y las cuotas son dinero: el valor va en Decimal, no en Integer.",
          en: "“Looked up by name” is a Map keyed by String. And quotas are money: the value goes in a Decimal, not an Integer.",
        },
        otter: {
          es: "quotaByRegion es una tabla de consulta: das el nombre de la región y te devuelve su cuota, como un VLOOKUP. Eso es un Map con clave String. Y las cuotas son dinero, así que el valor va en Decimal.",
          en: "quotaByRegion is a lookup table: you give the region name and it returns its quota, like a VLOOKUP. That is a Map with a String key. And quotas are money, so the value goes in Decimal.",
        },
      },
      {
        id: "l08-c4",
        label: { es: "Los recuentos salen de size()", en: "The counts come from size()" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Integer\\s+stageCount\\s*=\\s*stageHistory\\s*\\.\\s*size\\s*\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "Integer\\s+distinctRegions\\s*=\\s*activeRegions\\s*\\.\\s*size\\s*\\(\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Escribir 3 y 2 a mano funciona con estos datos exactos y con ningunos otros. size() los cuenta siempre bien.",
          en: "Typing 3 and 2 by hand works with these exact values and no others. size() always counts correctly.",
        },
        otter: {
          es: "Los recuentos, como el Record Count de un informe, se calculan: size(). Escribir 3 y 2 a mano funciona con estos datos exactos y con ningunos otros.",
          en: "Counts, like a report's Record Count, are calculated: size(). Typing 3 and 2 by hand works with this exact data and no other.",
        },
      },
      {
        id: "l08-c5",
        label: { es: "apacQuota nunca queda en null", en: "apacQuota never ends up null" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Decimal\\s+apacQuota\\s*=",
            },
            {
              op: "any",
              of: [
                {
                  op: "match",
                  pattern: "containsKey\\s*\\(\\s*'APAC'\\s*\\)",
                },
                {
                  op: "match",
                  pattern: "get\\s*\\(\\s*'APAC'\\s*\\)\\s*==\\s*null",
                },
              ],
            },
            {
              op: "match",
              pattern: "\\?[\\s\\S]{0,120}:",
            },
          ],
        },
        onFail: {
          es: "get('APAC') devuelve null sin avisar. Comprueba con containsKey() y decide el valor por defecto con el operador condicional, o la primera suma que toque esa variable reventará.",
          en: "get('APAC') returns null without warning. Check with containsKey() and pick the default with the conditional operator, or the first sum touching that variable will blow up.",
        },
        otter: {
          es: "apacQuota: get('APAC') devuelve null sin avisar, como un VLOOKUP que no encuentra la fila. Compruébalo con containsKey() y pon el valor por defecto con el operador condicional, o la primera suma con esa variable reventará.",
          en: "apacQuota: get('APAC') returns null without warning, like a VLOOKUP that finds no row. Check it with containsKey() and set the default with the conditional operator, or the first sum using that variable will blow up.",
        },
        onPass: {
          es: "Comprobar la clave antes de usar el valor es el reflejo que evita la mitad de los NullPointerException de una org.",
          en: "Checking the key before using the value is the reflex that prevents half of an org's NullPointerExceptions.",
        },
      },
    ],
    rubric: [
      {
        es: "Con 200 oportunidades, ¿cuál de tus tres colecciones seguiría respondiendo igual de rápido a «¿cuál es la cuota de EMEA?»?",
        en: "With 200 opportunities, which of your three collections would still answer “what is EMEA's quota?” just as fast?",
      },
    ],
    outro: {
      es: "Ya eliges entre List, Set y Map según lo que te piden, y sabes que un get() puede devolver null sin avisar. La tarea 6 es la entrega: la ficha completa que pidió Ventas en la primera reunión, de una vez.",
      en: "You now choose between List, Set and Map according to what is asked, and you know a get() can return null without warning. Task 6 is delivery day: the full summary Sales asked for in the first meeting, all at once.",
    },
    voice: "otter",
  },
};
