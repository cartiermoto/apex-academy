import type { Lesson } from "@/lib/types";

export const l04BindDinamico: Lesson = {
  id: "m03-l04",
  slug: "variables-de-enlace-y-soql-dinamico",
  n: 3,
  kind: "lesson",
  minutes: 35,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 2", en: "Remember? · Review of lesson 2" },
    prompt: {
      es: "La subconsulta (SELECT Id FROM Opportunities WHERE IsClosed = false) en el SELECT de cuentas, ¿quita las cuentas sin oportunidades abiertas?",
      en: "Does the subquery (SELECT Id FROM Opportunities WHERE IsClosed = false) in the accounts' SELECT remove the accounts with no open opportunities?",
    },
    options: [
      { es: "Sí, desaparecen", en: "Yes, they disappear" },
      { es: "No: salen con la lista vacía", en: "No: they come out with an empty list" },
      { es: "Solo si añades LIMIT", en: "Only if you add LIMIT" },
    ],
    answer: 1,
    explain: {
      es: "La subconsulta decide qué hijos viajan, no qué padres entran. Para quitar cuentas hace falta Id IN (…) en el WHERE de fuera.",
      en: "The subquery decides which children travel, not which parents get in. To remove accounts you need Id IN (…) in the outer WHERE.",
    },
  },
  title: { es: "Variables de enlace y agregados", en: "Bind variables and aggregates" },
  summary: {
    es: "Meter valores de Apex en una consulta sin riesgo (:variable e IN :conjunto), cuándo hace falta SOQL dinámico y por qué pegar texto del usuario es un agujero. Y los informes de resumen en código: COUNT, SUM, GROUP BY y HAVING.",
    en: "Putting Apex values into a query safely (:variable and IN :set), when dynamic SOQL is needed and why pasting user text is a hole. And summary reports in code: COUNT, SUM, GROUP BY and HAVING.",
  },
  analogy: { es: "El filtro {!variable} de un Get Records, y un informe de resumen", en: "A Get Records filter on {!variable}, and a summary report" },
  objectives: [
    { es: "Usar una variable de Apex dentro de una consulta con :variable.", en: "Use an Apex variable inside a query with :variable." },
    { es: "Filtrar por muchos Ids a la vez con IN :conjunto.", en: "Filter by many Ids at once with IN :set." },
    { es: "Saber cuándo hace falta SOQL dinámico y cómo evitar la inyección de SOQL.", en: "Know when dynamic SOQL is needed and how to avoid SOQL injection." },
    { es: "Contar registros con COUNT() sin traerlos.", en: "Count records with COUNT() without bringing them back." },
    { es: "Agrupar con GROUP BY y leer SUM, AVG, MIN y MAX desde AggregateResult.", en: "Group with GROUP BY and read SUM, AVG, MIN and MAX from AggregateResult." },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "Una consulta con 'Acme' escrito dentro solo sirve para Acme. En código real, el valor del filtro llega de fuera: el registro que se acaba de guardar, lo que un usuario escribió en un buscador, la lista de cuentas que procesas. Esta lección es sobre cómo meter esos valores en la consulta, de la forma segura y de la forma peligrosa.",
        en: "A query with 'Acme' typed inside only works for Acme. In real code, the filter value comes from outside: the record just saved, what a user typed into a search box, the list of accounts you are processing. This lesson is about putting those values into the query, the safe way and the dangerous way.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "En un Flow, yo filtraba el Get Records con «AccountId Equals {!$Record.AccountId}»: no escribía un Id, apuntaba a una variable del Flow y el valor se ponía en el momento. En SOQL eso se llama [[variable-enlace|variable de enlace]] y se escribe con dos puntos: WHERE AccountId = :accId.",
        en: "In a Flow, I filtered the Get Records with «AccountId Equals {!$Record.AccountId}»: I did not type an Id, I pointed at a Flow variable and the value was filled in at that moment. In SOQL that is called a [[variable-enlace|bind variable]] and it is written with a colon: WHERE AccountId = :accId.",
      },
      voice: "otter",
    },
    {
      type: "livecode",
      parts: [
        {
          file: { es: "Un valor", en: "One value" },
          code: {
            es: `String stage = 'Prospecting';
Decimal minimum = 10000;

List<Opportunity> opps = [
    SELECT Name, AccountId
    FROM Opportunity
    WHERE StageName = :stage
      AND Amount >= :minimum
];`,
            en: `String stage = 'Prospecting';
Decimal minimum = 10000;

List<Opportunity> opps = [
    SELECT Name, AccountId
    FROM Opportunity
    WHERE StageName = :stage
      AND Amount >= :minimum
];`,
          },
        },
        {
          file: { es: "Muchos valores", en: "Many values" },
          code: {
            es: `Set<Id> accountIds = new Set<Id>();
for (Opportunity o : opps) {
    accountIds.add(o.AccountId);
}

Map<Id, Account> accountsById = new Map<Id, Account>([
    SELECT Id, Name FROM Account WHERE Id IN :accountIds
]);

Account parent = accountsById.get(opps[0].AccountId);`,
            en: `Set<Id> accountIds = new Set<Id>();
for (Opportunity o : opps) {
    accountIds.add(o.AccountId);
}

Map<Id, Account> accountsById = new Map<Id, Account>([
    SELECT Id, Name FROM Account WHERE Id IN :accountIds
]);

Account parent = accountsById.get(opps[0].AccountId);`,
          },
        },
      ],
      panel: { es: "En la base de datos y en memoria", en: "In the database and in memory" },
      steps: [
        {
          title: { es: "Dos variables de Apex", en: "Two Apex variables" },
          text: {
            es: "Podrían venir de un registro recién guardado o de lo que escribió alguien en un buscador.",
            en: "They could come from a record just saved or from what someone typed in a search box.",
          },
          at: [0, 1, 2],
          objects: [
            {
              name: "stage",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Prospecting'", en: "'Prospecting'" },
            },
            {
              name: "minimum",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "10000", en: "10000" },
            },
          ],
        },
        {
          title: { es: "Los dos puntos: «pon aquí el valor»", en: "The colon: “put the value here”" },
          text: {
            es: "Es el {!variable} de tus Flows. :stage va sin comillas aunque sea un texto: viaja como valor, nunca como un trozo de la consulta.",
            en: "It is the {!variable} from your Flows. :stage takes no quotes even though it is text: it travels as a value, never as a piece of the query.",
          },
          at: [0, 7, 8],
          objects: [
            {
              name: "stage",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Prospecting'", en: "'Prospecting'" },
            },
            {
              name: "List<Opportunity>",
              refs: ["opps"],
              fields: [
                { name: "[0]", value: { es: "Ampliación · 001A", en: "Expansion · 001A" } },
                { name: "[1]", value: { es: "Renovación · 001A", en: "Renewal · 001A" } },
                { name: "[2]", value: { es: "Soporte · 001B", en: "Support · 001B" } },
              ],
            },
          ],
        },
        {
          title: { es: "Juntar los Ids", en: "Gather the Ids" },
          text: {
            es: "Tres oportunidades, pero solo dos cuentas distintas: el Set descarta la repetida.",
            en: "Three opportunities, but only two different accounts: the Set drops the repeat.",
          },
          at: [1, 1, 4],
          objects: [
            {
              name: "List<Opportunity>",
              refs: ["opps"],
              fields: [
                { name: "[0]", value: { es: "Ampliación · 001A", en: "Expansion · 001A" } },
                { name: "[1]", value: { es: "Renovación · 001A", en: "Renewal · 001A" } },
                { name: "[2]", value: { es: "Soporte · 001B", en: "Support · 001B" } },
              ],
            },
            {
              name: "Set<Id>",
              refs: ["accountIds"],
              fields: [
                { name: "001A", value: { es: "", en: "" } },
                { name: "001B", value: { es: "", en: "" } },
              ],
            },
          ],
        },
        {
          title: { es: "Una consulta para todas", en: "One query for all of them" },
          text: {
            es: "IN :accountIds es el operador «In» de Get Records. Y new Map<Id, Account>([...]) monta las parejas Id y registro él solo.",
            en: "IN :accountIds is the “In” operator from Get Records. And new Map<Id, Account>([...]) builds the Id and record pairs by itself.",
          },
          at: [1, 6, 8],
          objects: [
            {
              name: "Set<Id>",
              refs: ["accountIds"],
              fields: [
                { name: "001A", value: { es: "", en: "" } },
                { name: "001B", value: { es: "", en: "" } },
              ],
            },
            {
              name: "Map<Id, Account>",
              refs: ["accountsById"],
              fields: [
                { name: "001A", value: { es: "Acme", en: "Acme" } },
                { name: "001B", value: { es: "Globex", en: "Globex" } },
              ],
            },
          ],
        },
        {
          title: { es: "Buscar sin recorrer", en: "Looking up without looping" },
          text: {
            es: "La oportunidad te da la clave y el Map te da la cuenta.",
            en: "The opportunity gives you the key and the Map gives you the account.",
          },
          at: [1, 10, 10],
          objects: [
            {
              name: "Map<Id, Account>",
              refs: ["accountsById"],
              fields: [
                { name: "001A", value: { es: "Acme", en: "Acme" } },
                { name: "001B", value: { es: "Globex", en: "Globex" } },
              ],
            },
            {
              name: "Account",
              refs: ["parent"],
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" } },
                { name: "Name", value: { es: "'Acme'", en: "'Acme'" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: ¿y con 200?", en: "Your turn: and with 200?" },
          text: {
            es: "Si opps trajera 200 oportunidades, ¿cuántas consultas a Account harías?",
            en: "If opps brought 200 opportunities, how many queries on Account would you run?",
          },
          at: [1, 6, 8],
          guess: {
            options: ["1", "2", "200"],
            answer: 0,
            right: { es: "Eso es: la consulta está fuera del bucle, así que da igual cuántas haya. Es el patrón que verás en casi todos los triggers.", en: "That is it: the query is outside the loop, so it does not matter how many there are. It is the pattern you will see in almost every trigger." },
            wrong: { es: "Solo 1: la consulta está fuera del bucle, así que da igual cuántas haya.", en: "Just 1: the query is outside the loop, so it does not matter how many there are." },
          },
          objects: [
            {
              name: { es: "Consultas", en: "Queries" },
              fields: [
                { name: { es: "a Account", en: "on Account" }, value: { es: "", en: "" } },
              ],
              result: { es: "1", en: "1" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "list",
      items: [
        {
          es: "Detrás de los dos puntos puede ir una variable (:accId), el campo de un objeto (:opp.AccountId) o una expresión (:Date.today().addDays(-30)).",
          en: "After the colon you can put a variable (:accId), an object's field (:opp.AccountId) or an expression (:Date.today().addDays(-30)).",
        },
        {
          es: "El tipo tiene que encajar con el campo: no puedes comparar Amount con un String. Es el tipado estático del Módulo 1 funcionando también dentro de la consulta.",
          en: "The type has to match the field: you cannot compare Amount with a String. It is Module 1's static typing working inside the query too.",
        },
      ],
    },
    {
      type: "h",
      text: { es: "IN :colección: muchos valores de una vez", en: "IN :collection: many values at once" },
    },
    {
      type: "p",
      text: {
        es: "Aquí está la pieza que más usarás a partir del Módulo 6. Si tienes 200 oportunidades y quieres las cuentas de todas, no haces 200 consultas: juntas los AccountId en un Set<Id> y haces una sola consulta con IN :accountIds. Es el operador «In» del Get Records de Flow, apuntando a una variable de colección.",
        en: "Here is the piece you will use most from Module 6 onwards. If you have 200 opportunities and want all their accounts, you do not run 200 queries: you gather the AccountIds into a Set<Id> and run a single query with IN :accountIds. It is Flow's Get Records “In” operator, pointing at a collection variable.",
      },
    },
    {
      type: "callout",
      variant: "tip",
      title: { es: "Recuerda este patrón", en: "Remember this pattern" },
      text: {
        es: "Juntar Ids en un Set → una consulta con IN → un Map para buscar. Aparece en casi todos los triggers bien escritos. Si al terminar el curso solo recuerdas una cosa de SOQL, que sea esta.",
        en: "Gather Ids in a Set → one query with IN → a Map to look up. It shows up in almost every well-written trigger. If you only remember one thing about SOQL at the end of the course, make it this.",
      },
    },
    {
      type: "h",
      text: { es: "SOQL dinámico: cuando la consulta se decide al ejecutar", en: "Dynamic SOQL: when the query is decided at runtime" },
    },
    {
      type: "p",
      text: {
        es: "La consulta entre corchetes es estática: su forma (qué objeto, qué campos, qué condiciones) está fija al guardar la clase, y por eso el compilador la revisa. A veces la forma no se conoce hasta que el código corre: un buscador donde el usuario elige por qué campo ordenar, o una utilidad que sirve para cualquier objeto. Para eso existe Database.query, que recibe la consulta como texto.",
        en: "The query in square brackets is static: its shape (which object, which fields, which conditions) is fixed when you save the class, and that is why the compiler checks it. Sometimes the shape is not known until the code runs: a search where the user picks which field to sort by, or a utility that works for any object. That is what Database.query is for: it takes the query as text.",
      },
    },
    {
      type: "code",
      code: {
        es: `String sortField = 'Name';   // viene de una opción del usuario
String soql = 'SELECT Id, Name FROM Account ORDER BY ' + sortField + ' LIMIT 50';
List<Account> accs = Database.query(soql);`,
        en: `String sortField = 'Name';   // comes from a user's choice
String soql = 'SELECT Id, Name FROM Account ORDER BY ' + sortField + ' LIMIT 50';
List<Account> accs = Database.query(soql);`,
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Es la diferencia entre un informe que yo dejaba configurado y una list view donde cada usuario elige sus propias columnas y filtros. Más flexible, pero ahora lo que llega del usuario forma parte de la definición. Y ahí empieza el riesgo.",
        en: "It is the difference between a report I left configured and a list view where every user picks their own columns and filters. More flexible, but now what comes from the user is part of the definition. And that is where the risk begins.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "La inyección de SOQL", en: "SOQL injection" },
    },
    {
      type: "p",
      text: {
        es: "Si pegas con + lo que escribió el usuario dentro del texto de la consulta, el usuario ya no escribe un valor: escribe código. Imagina un buscador de casos por asunto que hace '... WHERE IsClosed = false AND Subject LIKE \\'%' + keyword + '%\\''. Alguien escribe en el buscador «%' OR Subject LIKE '%» y la consulta resultante ya no filtra casos cerrados: ve todos. Eso es la [[inyeccion-soql|inyección de SOQL]].",
        en: "If you glue what the user typed into the query text with +, the user is no longer typing a value: they are typing code. Imagine a case search by subject that does '... WHERE IsClosed = false AND Subject LIKE \\'%' + keyword + '%\\''. Someone types into the search box: %' OR Subject LIKE '% — and the resulting query no longer filters closed cases: it sees them all. That is [[inyeccion-soql|SOQL injection]].",
      },
    },
    {
      type: "diagram",
      id: "m03-bind",
      caption: {
        es: "Con : el valor viaja en un sobre cerrado. Con + se mezcla con el código de la consulta.",
        en: "With : the value travels in a sealed envelope. With + it mixes with the query's code.",
      },
    },
    {
      type: "list",
      ordered: true,
      items: [
        {
          es: "Primera opción: no uses SOQL dinámico. Si solo cambia el valor del filtro, la consulta estática con :variable basta y es inmune a la inyección.",
          en: "First choice: do not use dynamic SOQL. If only the filter value changes, the static query with :variable is enough and immune to injection.",
        },
        {
          es: "Si necesitas dinámico, pasa los valores como enlaces: Database.queryWithBinds(soql, new Map<String, Object>{ 'kw' => pattern }, AccessLevel.USER_MODE), con :kw dentro del texto.",
          en: "If you need dynamic, pass the values as binds: Database.queryWithBinds(soql, new Map<String, Object>{ 'kw' => pattern }, AccessLevel.USER_MODE), with :kw inside the text.",
        },
        {
          es: "Lo que no puede ir como enlace (un nombre de campo para ORDER BY) compruébalo contra una lista de valores permitidos. String.escapeSingleQuotes() existe, pero es la última línea de defensa, no la primera.",
          en: "What cannot go as a bind (a field name for ORDER BY) check against a list of allowed values. String.escapeSingleQuotes() exists, but it is the last line of defence, not the first.",
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      fold: true,
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "Todas las consultas de la capa de datos del libro se construyen pegando textos: \"UPDATE Clientes set nomcli = '\" + wnom1 + \"' ... where codcli = '\" + cod + \"'\". Es exactamente el patrón vulnerable de esta lección: cualquier comilla en un nombre de cliente (O'Brien) rompe la sentencia, y un usuario malintencionado puede reescribirla. En Java la solución es PreparedStatement con ?; en Apex, la :variable. Es la misma idea: el valor va por un canal separado del código.",
        en: "Every query in the book's data layer is built by gluing text: \"UPDATE Clientes set nomcli = '\" + wnom1 + \"' ... where codcli = '\" + cod + \"'\". It is exactly this lesson's vulnerable pattern: any quote in a customer name (O'Brien) breaks the statement, and a malicious user can rewrite it. In Java the fix is PreparedStatement with ?; in Apex, the :variable. It is the same idea: the value travels on a channel separate from the code.",
      },
    },
    {
      type: "h",
      text: { es: "Agregados: que la base de datos sume por ti", en: "Aggregates: let the database add up for you" },
    },
    {
      type: "p",
      text: {
        es: "Muchas preguntas de negocio no piden registros sino números: cuántos casos abiertos hay, cuánto pipeline tiene cada etapa, cuál es el ticket medio. Podrías traer todas las oportunidades y sumarlas en un bucle, pero sería como exportar el informe a Excel para sumar una columna que el propio informe ya sabía sumar.",
        en: "Many business questions do not ask for records but for numbers: how many open cases there are, how much pipeline each stage holds, what the average deal size is. You could bring back every opportunity and add them up in a loop, but it would be like exporting the report to Excel to sum a column the report already knew how to sum.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Yo hacía esto con un informe de resumen: agrupaba filas (Agrupar por: Etapa) y mostraba totales por grupo (Suma de Importe, Recuento de registros). Un campo roll-up hace lo mismo en el registro padre: COUNT, SUM, MIN o MAX de sus hijos. SOQL tiene exactamente esas funciones, más AVG, y GROUP BY es tu «Agrupar filas por».",
        en: "I did this with a summary report: I grouped rows (Group by: Stage) and showed totals per group (Sum of Amount, Record Count). A roll-up field does the same on the parent record: COUNT, SUM, MIN or MAX of its children. SOQL has exactly those functions, plus AVG, and GROUP BY is your «Group rows by».",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Contar: COUNT()", en: "Counting: COUNT()" },
    },
    {
      type: "code",
      code: {
        es: `Integer openCases = [SELECT COUNT() FROM Case WHERE IsClosed = false];
System.debug('Casos abiertos: ' + openCases);`,
        en: `Integer openCases = [SELECT COUNT() FROM Case WHERE IsClosed = false];
System.debug('Open cases: ' + openCases);`,
      },
      caption: {
        es: "COUNT() sin nada dentro es especial: la consulta devuelve directamente un Integer. Es el «Recuento de registros» del informe.",
        en: "COUNT() with nothing inside is special: the query returns an Integer directly. It is the report's “Record Count”.",
      },
    },
    {
      type: "h",
      text: { es: "Agrupar: GROUP BY y AggregateResult", en: "Grouping: GROUP BY and AggregateResult" },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `List<AggregateResult> byStage = [
    SELECT StageName, COUNT(Id) deals, SUM(Amount) total
    FROM Opportunity
    WHERE IsClosed = false
    GROUP BY StageName
    HAVING COUNT(Id) > 1
];

AggregateResult row = byStage[0];
Decimal total = (Decimal) row.get('total');`,
            en: `List<AggregateResult> byStage = [
    SELECT StageName, COUNT(Id) deals, SUM(Amount) total
    FROM Opportunity
    WHERE IsClosed = false
    GROUP BY StageName
    HAVING COUNT(Id) > 1
];

AggregateResult row = byStage[0];
Decimal total = (Decimal) row.get('total');`,
          },
        },
      ],
      panel: { es: "En la base de datos y en memoria", en: "In the database and in memory" },
      steps: [
        {
          title: { es: "WHERE: qué filas entran", en: "WHERE: which rows get in" },
          text: {
            es: "Primero se descartan las cerradas. Quedan tres oportunidades.",
            en: "First the closed ones are dropped. Three opportunities remain.",
          },
          at: [0, 3, 4],
          objects: [
            {
              name: "Opportunity",
              db: true,
              fields: [
                { name: "Prospecting", value: { es: "10000", en: "10000" } },
                { name: "Prospecting", value: { es: "20000", en: "20000" } },
                { name: "Negotiation", value: { es: "50000", en: "50000" } },
                { name: "Closed Won", value: { es: "90000", en: "90000" } },
              ],
            },
            {
              name: { es: "Entran", en: "They get in" },
              fields: [
                { name: "Prospecting", value: { es: "10000", en: "10000" }, fresh: true },
                { name: "Prospecting", value: { es: "20000", en: "20000" }, fresh: true },
                { name: "Negotiation", value: { es: "50000", en: "50000" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "GROUP BY: un montón por etapa", en: "GROUP BY: one pile per stage" },
          text: {
            es: "Es el «Agrupar filas por» de tu informe. Ya no hay oportunidades sueltas, hay grupos.",
            en: "It is “Group rows by” in your report. There are no loose opportunities any more, there are groups.",
          },
          at: [0, 5, 5],
          objects: [
            {
              name: "Opportunity",
              db: true,
              fields: [
                { name: "Prospecting", value: { es: "10000", en: "10000" } },
                { name: "Prospecting", value: { es: "20000", en: "20000" } },
                { name: "Negotiation", value: { es: "50000", en: "50000" } },
                { name: "Closed Won", value: { es: "90000", en: "90000" } },
              ],
            },
            {
              name: { es: "Grupos", en: "Groups" },
              fields: [
                { name: "Prospecting", value: { es: "2 filas", en: "2 rows" }, fresh: true },
                { name: "Negotiation", value: { es: "1 fila", en: "1 row" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Un número por grupo", en: "One number per group" },
          text: {
            es: "COUNT cuenta y SUM suma. deals y total son los alias: el nombre con el que leerás cada número. Todo campo suelto del SELECT tiene que estar en el GROUP BY.",
            en: "COUNT counts and SUM adds up. deals and total are the aliases: the name you will read each number by. Any plain field in the SELECT has to be in the GROUP BY.",
          },
          at: [0, 2, 2],
          objects: [
            {
              name: "Opportunity",
              db: true,
              fields: [
                { name: "Prospecting", value: { es: "10000", en: "10000" } },
                { name: "Prospecting", value: { es: "20000", en: "20000" } },
                { name: "Negotiation", value: { es: "50000", en: "50000" } },
                { name: "Closed Won", value: { es: "90000", en: "90000" } },
              ],
            },
            {
              name: { es: "Grupos", en: "Groups" },
              fields: [
                { name: "Prospecting", value: { es: "2 · 30000", en: "2 · 30000" }, fresh: true },
                { name: "Negotiation", value: { es: "1 · 50000", en: "1 · 50000" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "HAVING: qué grupos salen", en: "HAVING: which groups come out" },
          text: {
            es: "WHERE miraba filas; HAVING mira el total del grupo. Solo pasan las etapas con más de una oportunidad.",
            en: "WHERE looked at rows; HAVING looks at the group's total. Only stages with more than one opportunity get through.",
          },
          at: [0, 6, 6],
          objects: [
            {
              name: "Opportunity",
              db: true,
              fields: [
                { name: "Prospecting", value: { es: "10000", en: "10000" } },
                { name: "Prospecting", value: { es: "20000", en: "20000" } },
                { name: "Negotiation", value: { es: "50000", en: "50000" } },
                { name: "Closed Won", value: { es: "90000", en: "90000" } },
              ],
            },
            {
              name: { es: "Grupos", en: "Groups" },
              fields: [
                { name: "Prospecting", value: { es: "2 · 30000", en: "2 · 30000" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Llega una fila por grupo", en: "One row per group arrives" },
          text: {
            es: "No son oportunidades: son AggregateResult. La base de datos ya hizo las cuentas y a tu código solo llega el resumen.",
            en: "They are not opportunities: they are AggregateResult. The database has done the sums and only the summary reaches your code.",
          },
          at: [0, 1, 1],
          objects: [
            {
              name: "Opportunity",
              db: true,
              fields: [
                { name: "Prospecting", value: { es: "10000", en: "10000" } },
                { name: "Prospecting", value: { es: "20000", en: "20000" } },
                { name: "Negotiation", value: { es: "50000", en: "50000" } },
                { name: "Closed Won", value: { es: "90000", en: "90000" } },
              ],
            },
            {
              name: "List<AggregateResult>",
              refs: ["byStage"],
              fields: [
                { name: "[0]", value: { es: "Prospecting · 2 · 30000", en: "Prospecting · 2 · 30000" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: ¿cuánto vale total?", en: "Your turn: what is total?" },
          text: {
            es: "get() devuelve el tipo comodín Object, por eso el casting del Módulo 1.",
            en: "get() returns the wildcard type Object, hence the casting from Module 1.",
          },
          at: [0, 9, 10],
          guess: {
            options: ["30000", "80000", "170000"],
            answer: 0,
            right: { es: "Eso es: la suma es de su grupo, no de todas: 10000 más 20000.", en: "That is it: the sum is for its group, not for all of them: 10000 plus 20000." },
            wrong: { es: "Vale 30000: la suma es de su grupo, no de todas las oportunidades.", en: "It is 30000: the sum is for its group, not for all the opportunities." },
          },
          objects: [
            {
              name: "AggregateResult",
              refs: ["row"],
              fields: [
                { name: "StageName", value: { es: "Prospecting", en: "Prospecting" } },
                { name: "deals", value: { es: "2", en: "2" } },
                { name: "total", value: { es: "30000", en: "30000" }, secret: true },
              ],
            },
            {
              name: "total",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "30000", en: "30000" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "list",
      items: [
        {
          es: "Con GROUP BY ya no recibes Opportunity, sino AggregateResult: una fila por grupo, no por registro.",
          en: "With GROUP BY you no longer get Opportunity but AggregateResult: one row per group, not per record.",
        },
        {
          es: "Cada total lleva un alias (deals, total, average) escrito justo detrás de la función. Con ese alias lo lees: ar.get('total'). Sin alias, Salesforce los llama expr0, expr1… y tu código se vuelve ilegible.",
          en: "Each total carries an alias (deals, total, average) written right after the function. You read it with that alias: ar.get('total'). Without an alias, Salesforce calls them expr0, expr1… and your code becomes unreadable.",
        },
        {
          es: "get() devuelve Object, el tipo comodín. Para usarlo como número haces el casting del Módulo 1: (Decimal) ar.get('total').",
          en: "get() returns Object, the catch-all type. To use it as a number you do Module 1's casting: (Decimal) ar.get('total').",
        },
        {
          es: "Todo campo del SELECT tiene que estar agrupado o dentro de una función. Pedir Name aquí no compila: ¿el nombre de cuál de las cuarenta oportunidades del grupo?",
          en: "Every field in the SELECT must be grouped or inside a function. Asking for Name here does not compile: the name of which of the group's forty opportunities?",
        },
      ],
    },
    {
      type: "h",
      text: { es: "WHERE antes, HAVING después", en: "WHERE before, HAVING after" },
    },
    {
      type: "p",
      text: {
        es: "WHERE decide qué filas entran en los grupos. HAVING decide qué grupos salen, mirando sus totales. En un informe de resumen no hay forma sencilla de decir «enséñame solo las etapas con más de 100.000»: lo miras a ojo. HAVING lo hace por ti.",
        en: "WHERE decides which rows go into the groups. HAVING decides which groups come out, looking at their totals. In a summary report there is no simple way to say “show me only stages with more than 100,000”: you eyeball it. HAVING does it for you.",
      },
    },
    {
      type: "code",
      code: {
        es: `// Cuentas con más de 5 casos abiertos: candidatas a revisión de servicio
List<AggregateResult> busy = [
    SELECT AccountId, COUNT(Id) openCases
    FROM Case
    WHERE IsClosed = false            // filas: solo casos abiertos
    GROUP BY AccountId
    HAVING COUNT(Id) > 5              // grupos: solo cuentas con más de 5
    ORDER BY COUNT(Id) DESC
];`,
        en: `// Accounts with more than 5 open cases: service review candidates
List<AggregateResult> busy = [
    SELECT AccountId, COUNT(Id) openCases
    FROM Case
    WHERE IsClosed = false            // rows: only open cases
    GROUP BY AccountId
    HAVING COUNT(Id) > 5              // groups: only accounts with more than 5
    ORDER BY COUNT(Id) DESC
];`,
      },
      caption: {
        es: "En HAVING y ORDER BY repites la función (COUNT(Id)), no el alias. El alias solo sirve para leer el resultado.",
        en: "In HAVING and ORDER BY you repeat the function (COUNT(Id)), not the alias. The alias is only for reading the result.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "¿Y por qué no un Flow? Porque Get Records no agrupa", en: "Why not a Flow? Because Get Records does not group" },
      text: {
        es: "El pipeline por etapa lo intenté con un flow programado. Get Records no tiene GROUP BY ni HAVING: devuelve filas, no totales por grupo. Tocaba traer todas las oportunidades abiertas al flow y repartirlas por etapa a mano, con un Loop y una Decision con una rama por etapa, que había que tocar cada vez que Ventas creaba una etapa nueva. En SOQL, GROUP BY StageName hace el reparto en la base de datos y te devuelve una fila por etapa, sea cual sea el número de etapas.",
        en: "I tried the pipeline by stage with a scheduled flow. Get Records has no GROUP BY or HAVING: it returns rows, not totals per group. You had to bring every open opportunity into the flow and split them by stage by hand, with a Loop and a Decision with one branch per stage, which needed editing every time Sales created a new stage. In SOQL, GROUP BY StageName does the split in the database and returns one row per stage, however many stages there are.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿cómo filtras por 300 Ids con una sola consulta? ¿Qué pierdes al pasar a Database.query, además de seguridad? ¿Qué tipo devuelve una consulta con GROUP BY? ¿Y qué filtra WHERE y qué filtra HAVING?",
        en: "Without looking up: how do you filter by 300 Ids with a single query? What do you lose moving to Database.query, besides safety? Which type does a GROUP BY query return? And what does WHERE filter versus HAVING?",
      },
    },
  ],
  quiz: [
    {
      id: "m03-l04-q1",
      kind: "single",
      prompt: { es: "¿Cómo filtras por el valor de la variable String region?", en: "How do you filter by the value of the String variable region?" },
      options: [
        { es: "WHERE BillingState = :region", en: "WHERE BillingState = :region" },
        { es: "WHERE BillingState = ':region'", en: "WHERE BillingState = ':region'" },
        { es: "WHERE BillingState = region", en: "WHERE BillingState = region" },
        { es: "WHERE BillingState = {!region}", en: "WHERE BillingState = {!region}" },
      ],
      answer: 0,
      explain: {
        es: "Dos puntos y sin comillas. Con comillas buscarías literalmente el texto «:region»; sin dos puntos, SOQL buscaría un campo llamado region. {!…} es la sintaxis de Flow y fórmulas.",
        en: "Colon and no quotes. With quotes you would search for the literal text “:region”; without the colon, SOQL would look for a field called region. {!…} is Flow and formula syntax.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m03-l04-q2",
      kind: "single",
      prompt: { es: "Tienes 200 contactos y necesitas sus cuentas. ¿Cuál es la MEJOR opción?", en: "You have 200 contacts and need their accounts. Which is the BEST option?" },
      options: [
        {
          es: "Juntar los AccountId en un Set<Id> y hacer una consulta con WHERE Id IN :accountIds.",
          en: "Gather the AccountIds in a Set<Id> and run one query with WHERE Id IN :accountIds.",
        },
        {
          es: "Dentro del for de contactos, una consulta WHERE Id = :c.AccountId por cada uno.",
          en: "Inside the contacts loop, a WHERE Id = :c.AccountId query for each one.",
        },
        { es: "Consultar todas las cuentas de la org y buscar cada una en un bucle.", en: "Query every account in the org and look each one up in a loop." },
      ],
      answer: 0,
      explain: {
        es: "Una consulta en lugar de 200. La segunda superaría el límite de 100 consultas por transacción; la tercera trae miles de filas que no necesitas.",
        en: "One query instead of 200. The second would exceed the 100-queries-per-transaction limit; the third brings thousands of rows you do not need.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m03-l04-q4",
      kind: "single",
      prompt: { es: "¿Qué problema tiene este código?", en: "What is wrong with this code?" },
      code: {
        es: `String name = searchBox;   // lo que escribe el usuario
List<Account> r = Database.query(
    'SELECT Id FROM Account WHERE Name = \\'' + name + '\\''
);`,
        en: `String name = searchBox;   // what the user types
List<Account> r = Database.query(
    'SELECT Id FROM Account WHERE Name = \\'' + name + '\\''
);`,
      },
      options: [
        {
          es: "Es vulnerable a inyección de SOQL: el texto del usuario pasa a formar parte de la consulta.",
          en: "It is vulnerable to SOQL injection: the user's text becomes part of the query.",
        },
        { es: "Database.query no acepta WHERE.", en: "Database.query does not accept WHERE." },
        { es: "No tiene ningún problema.", en: "It has no problem at all." },
      ],
      answer: 0,
      explain: {
        es: "Y ni siquiera necesita ser dinámico: solo cambia el valor. [SELECT Id FROM Account WHERE Name = :name] es más corto, lo revisa el compilador y es inmune.",
        en: "And it does not even need to be dynamic: only the value changes. [SELECT Id FROM Account WHERE Name = :name] is shorter, compiler-checked and immune.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m03-l04-q6",
      kind: "text",
      prompt: {
        es: "Completa la línea que construye el mapa Id → cuenta directamente desde la consulta: Map<Id, Account> m = new ______([SELECT Id, Name FROM Account WHERE Id IN :ids]);",
        en: "Complete the line that builds the Id → account map straight from the query: Map<Id, Account> m = new ______([SELECT Id, Name FROM Account WHERE Id IN :ids]);",
      },
      accept: [
        "^\\s*Map\\s*<\\s*Id\\s*,\\s*Account\\s*>\\s*$",
      ],
      placeholder: { es: "tipo", en: "type" },
      explain: {
        es: "new Map<Id, Account>(lista) usa el Id de cada registro como clave. Te ahorras el bucle de rellenar el mapa.",
        en: "new Map<Id, Account>(list) uses each record's Id as the key. It saves you the loop that fills the map.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m03-l05-q1",
      kind: "single",
      prompt: {
        es: "Necesitas saber cuántos leads se crearon este mes. ¿Cuál es la MEJOR opción?",
        en: "You need to know how many leads were created this month. Which is the BEST option?",
      },
      options: [
        { es: "Integer n = [SELECT COUNT() FROM Lead WHERE CreatedDate = THIS_MONTH];", en: "Integer n = [SELECT COUNT() FROM Lead WHERE CreatedDate = THIS_MONTH];" },
        { es: "Integer n = [SELECT Id FROM Lead WHERE CreatedDate = THIS_MONTH].size();", en: "Integer n = [SELECT Id FROM Lead WHERE CreatedDate = THIS_MONTH].size();" },
        { es: "Recorrer todos los leads y sumar 1 a un contador si son de este mes.", en: "Loop through every lead and add 1 to a counter if it is from this month." },
      ],
      answer: 0,
      explain: {
        es: "COUNT() cuenta en la base de datos y te da el número. La segunda da el mismo resultado pero trae todas las filas a memoria; la tercera, además, trae leads de otros meses.",
        en: "COUNT() counts in the database and hands you the number. The second gives the same result but brings every row into memory; the third also brings leads from other months.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m03-l05-q2",
      kind: "single",
      prompt: { es: "Esta consulta no compila. ¿Por qué?", en: "This query does not compile. Why?" },
      code: {
        es: `[SELECT StageName, Name, SUM(Amount) total
 FROM Opportunity
 GROUP BY StageName]`,
        en: `[SELECT StageName, Name, SUM(Amount) total
 FROM Opportunity
 GROUP BY StageName]`,
      },
      options: [
        { es: "Name no está agrupado ni dentro de una función.", en: "Name is neither grouped nor inside a function." },
        { es: "SUM no admite alias.", en: "SUM does not accept an alias." },
        { es: "Falta un WHERE.", en: "A WHERE is missing." },
      ],
      answer: 0,
      explain: {
        es: "Cada grupo es una etapa con muchas oportunidades: no hay un único Name que mostrar. O lo agrupas, o lo quitas.",
        en: "Each group is a stage with many opportunities: there is no single Name to show. Either group by it, or remove it.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m03-l05-q3",
      kind: "single",
      prompt: { es: "¿Cómo lees el total como número?", en: "How do you read the total as a number?" },
      code: {
        es: `for (AggregateResult ar : [SELECT SUM(Amount) total FROM Opportunity]) {
    // ???
}`,
        en: `for (AggregateResult ar : [SELECT SUM(Amount) total FROM Opportunity]) {
    // ???
}`,
      },
      options: [
        { es: "Decimal t = (Decimal) ar.get('total');", en: "Decimal t = (Decimal) ar.get('total');" },
        { es: "Decimal t = ar.total;", en: "Decimal t = ar.total;" },
        { es: "Decimal t = ar.get('total');", en: "Decimal t = ar.get('total');" },
        { es: "Decimal t = ar.Amount;", en: "Decimal t = ar.Amount;" },
      ],
      answer: 0,
      explain: {
        es: "get() devuelve Object; para guardarlo en un Decimal lo conviertes explícitamente. Sin el casting, no compila: es lo que viste en el Módulo 1 con los tipos «hacia abajo».",
        en: "get() returns Object; to store it in a Decimal you convert it explicitly. Without the cast, it does not compile: it is what you saw in Module 1 with “downward” types.",
      },
      tags: [
        "spaced",
        "recall",
      ],
      from: { es: "Repaso · M1 L9", en: "Review · M1 L9" },
    },
    {
      id: "m03-l05-q4",
      kind: "single",
      prompt: {
        es: "Quieres las cuentas con más de 10 oportunidades ganadas. ¿Dónde va cada condición?",
        en: "You want the accounts with more than 10 won opportunities. Where does each condition go?",
      },
      options: [
        { es: "IsWon = true en WHERE; COUNT(Id) > 10 en HAVING.", en: "IsWon = true in WHERE; COUNT(Id) > 10 in HAVING." },
        { es: "Las dos en WHERE.", en: "Both in WHERE." },
        { es: "Las dos en HAVING.", en: "Both in HAVING." },
      ],
      answer: 0,
      explain: {
        es: "IsWon es una propiedad de cada fila: se filtra antes de agrupar. «Más de 10» es una propiedad del grupo: solo existe después de contar.",
        en: "IsWon is a property of each row: it is filtered before grouping. “More than 10” is a property of the group: it only exists after counting.",
      },
      tags: [
        "interleaving",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 3 DE 4 · Parte 1: Soporte entra en la revisión con su buscador de casos, y Seguridad acaba de marcarlo como vulnerable: un compañero lo montó pegando textos. Ciérralo con una variable de enlace y, de paso, trae las cuentas de esos casos con una sola consulta. Parte 2: el comité del viernes no quiere filas, quiere el pipeline abierto por etapa (cuántas oportunidades y cuánto importe), solo las etapas de más de 100.000 y de mayor a menor, sumado por la base de datos y no a mano.",
      en: "TASK 3 OF 4 · Part 1: Support joins the review with its case search box, and Security has just flagged it as vulnerable: a colleague built it by pasting strings. Close it with a bind variable and, while you are at it, fetch those cases' accounts with a single query. Part 2: Friday's committee does not want rows, it wants the open pipeline by stage (how many opportunities and how much amount), only stages above 100,000 and largest first, added up by the database rather than by hand.",
    },
    brief: [
      { es: "Nada de Database.query ni de concatenar keyword dentro de la consulta.", en: "No Database.query and no gluing keyword into the query." },
      {
        es: "Prepara una variable pattern con el comodín: % + keyword + %. Úsala con LIKE :pattern.",
        en: "Prepare a pattern variable with the wildcard: % + keyword + %. Use it with LIKE :pattern.",
      },
      { es: "Solo casos abiertos (IsClosed = false), con Id, Subject y AccountId.", en: "Only open cases (IsClosed = false), with Id, Subject and AccountId." },
      {
        es: "Junta los AccountId en un Set<Id> accountIds y consulta esas cuentas con IN, guardándolas en un Map<Id, Account> accountsById.",
        en: "Gather the AccountIds into a Set<Id> accountIds and query those accounts with IN, storing them in a Map<Id, Account> accountsById.",
      },
      {
        es: "Una List<AggregateResult> llamada byStage, agrupada por StageName, solo con oportunidades abiertas.",
        en: "A List<AggregateResult> called byStage, grouped by StageName, open opportunities only.",
      },
      { es: "Con COUNT(Id) de alias deals y SUM(Amount) de alias total.", en: "With COUNT(Id) aliased deals and SUM(Amount) aliased total." },
      {
        es: "Solo los grupos cuyo importe total supera 100.000, ordenados de mayor a menor total.",
        en: "Only the groups whose total amount exceeds 100,000, sorted from largest to smallest total.",
      },
      {
        es: "Recorre el resultado leyendo la etapa como String y el total como Decimal, y muéstralos.",
        en: "Loop the result reading the stage as a String and the total as a Decimal, and show them.",
      },
    ],
    starter: {
      es: `// CASO: la revisión trimestral de cartera del equipo de cuentas
// Tarea 3 de 4: el buscador de casos, seguro, y el pipeline por etapa.

// Parte 1 · El buscador de casos, seguro, y las cuentas de esos casos.

String keyword = 'impresora';   // lo escribe el agente en el buscador

String soql = 'SELECT Id, Subject, AccountId FROM Case '
            + 'WHERE IsClosed = false AND Subject LIKE \\'%' + keyword + '%\\'';
List<Case> cases = Database.query(soql);


// Parte 2 · El pipeline abierto por etapa, sumado por la base de datos.

// Pipeline abierto por etapa (> 100.000)
List<Opportunity> opps = [SELECT StageName, Amount FROM Opportunity WHERE IsClosed = false];

Decimal total = 0;
for (Opportunity o : opps) {
    total += o.Amount;
}

`,
      en: `// CASE: the account team's quarterly portfolio review
// Task 3 of 4: the case search, made safe, and the pipeline by stage.

// Part 1 · The case search, made safe, and those cases' accounts.

String keyword = 'printer';   // typed by the agent in the search box

String soql = 'SELECT Id, Subject, AccountId FROM Case '
            + 'WHERE IsClosed = false AND Subject LIKE \\'%' + keyword + '%\\'';
List<Case> cases = Database.query(soql);


// Part 2 · Open pipeline per stage, summed by the database.

// Open pipeline by stage (> 100,000)
List<Opportunity> opps = [SELECT StageName, Amount FROM Opportunity WHERE IsClosed = false];

Decimal total = 0;
for (Opportunity o : opps) {
    total += o.Amount;
}

`,
    },
    hints: [
      {
        es: "Mira de qué parte es el check en rojo. En la 1 suele quedar un + dentro de la consulta o una consulta por caso en vez de una con IN. En la 2, una condición sobre el total puesta en WHERE en vez de en HAVING, o leer el AggregateResult sin alias ni casting.",
        en: "Check which part the red check belongs to. In part 1 there is usually a + left inside the query, or one query per case instead of one with IN. In part 2, a condition on the total placed in WHERE instead of HAVING, or reading the AggregateResult without alias or cast.",
      },
      {
        es: "El comodín del LIKE se pega en una variable de Apex, fuera de la consulta, y se enlaza con dos puntos. Los AccountId se juntan en un Set y van a una sola consulta con IN :accountIds. Para totales: GROUP BY StageName, alias en cada función, HAVING SUM(Amount) > 100000 y ORDER BY SUM(Amount) DESC.",
        en: "The LIKE wildcard is glued in an Apex variable, outside the query, and bound with a colon. The AccountIds are gathered in a Set and go to a single query with IN :accountIds. For totals: GROUP BY StageName, an alias on each function, HAVING SUM(Amount) > 100000 and ORDER BY SUM(Amount) DESC.",
      },
      {
        es: "Te dejo los moldes: String pattern = '%' + keyword + '%'; … WHERE Subject LIKE :pattern; new Map<Id, Account>([SELECT Id, Name FROM Account WHERE Id IN :accountIds]); y Decimal total = (Decimal) ar.get('total');",
        en: "Here are the templates: String pattern = '%' + keyword + '%'; … WHERE Subject LIKE :pattern; new Map<Id, Account>([SELECT Id, Name FROM Account WHERE Id IN :accountIds]); and Decimal total = (Decimal) ar.get('total');",
      },
    ],
    solution: {
      es: `String keyword = 'impresora';   // lo escribe el agente en el buscador
String pattern = '%' + keyword + '%';

List<Case> cases = [
    SELECT Id, Subject, AccountId
    FROM Case
    WHERE IsClosed = false AND Subject LIKE :pattern
];

Set<Id> accountIds = new Set<Id>();
for (Case c : cases) {
    accountIds.add(c.AccountId);
}

Map<Id, Account> accountsById = new Map<Id, Account>(
    [SELECT Id, Name FROM Account WHERE Id IN :accountIds]
);

List<AggregateResult> byStage = [
    SELECT StageName, COUNT(Id) deals, SUM(Amount) total
    FROM Opportunity
    WHERE IsClosed = false
    GROUP BY StageName
    HAVING SUM(Amount) > 100000
    ORDER BY SUM(Amount) DESC
];

for (AggregateResult ar : byStage) {
    String  stage = (String)  ar.get('StageName');
    Integer deals = (Integer) ar.get('deals');
    Decimal total = (Decimal) ar.get('total');
    System.debug(stage + ' · ' + deals + ' oportunidades · ' + total);
}`,
      en: `String keyword = 'printer';   // typed by the agent in the search box
String pattern = '%' + keyword + '%';

List<Case> cases = [
    SELECT Id, Subject, AccountId
    FROM Case
    WHERE IsClosed = false AND Subject LIKE :pattern
];

Set<Id> accountIds = new Set<Id>();
for (Case c : cases) {
    accountIds.add(c.AccountId);
}

Map<Id, Account> accountsById = new Map<Id, Account>(
    [SELECT Id, Name FROM Account WHERE Id IN :accountIds]
);

List<AggregateResult> byStage = [
    SELECT StageName, COUNT(Id) deals, SUM(Amount) total
    FROM Opportunity
    WHERE IsClosed = false
    GROUP BY StageName
    HAVING SUM(Amount) > 100000
    ORDER BY SUM(Amount) DESC
];

for (AggregateResult ar : byStage) {
    String  stage = (String)  ar.get('StageName');
    Integer deals = (Integer) ar.get('deals');
    Decimal total = (Decimal) ar.get('total');
    System.debug(stage + ' · ' + deals + ' opportunities · ' + total);
}`,
    },
    checks: [
      {
        id: "m03-l04-c1",
        label: { es: "Ya no hay Database.query ni concatenación en la consulta", en: "No Database.query and no concatenation in the query" },
        rule: {
          op: "all",
          of: [
            {
              op: "absent",
              pattern: "Database\\.query",
            },
            {
              op: "absent",
              pattern: "LIKE\\s*\\\\'",
            },
          ],
        },
        onFail: {
          es: "Quita el texto soql y el Database.query: la consulta va entre corchetes.",
          en: "Remove the soql text and the Database.query: the query goes in square brackets.",
        },
        otter: {
          es: "Pegar el texto del usuario dentro de la consulta es el agujero que marcó Seguridad. Quita el texto soql y el Database.query: la consulta va entre corchetes, estática, como un Get Records bien configurado.",
          en: "Pasting the user's text into the query is the hole Security flagged. Remove the soql text and the Database.query: the query goes in square brackets, static, like a well-configured Get Records.",
        },
      },
      {
        id: "m03-l04-c2",
        label: { es: "El comodín va en una variable pattern y se enlaza con LIKE :pattern", en: "The wildcard goes in a pattern variable bound with LIKE :pattern" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "String\\s+pattern\\s*=\\s*'%'\\s*\\+\\s*keyword\\s*\\+\\s*'%'\\s*;",
            },
            {
              op: "match",
              pattern: "Subject\\s+LIKE\\s*:\\s*pattern\\b",
            },
          ],
        },
        onFail: {
          es: "String pattern = '%' + keyword + '%'; y en la consulta: Subject LIKE :pattern.",
          en: "String pattern = '%' + keyword + '%'; and in the query: Subject LIKE :pattern.",
        },
        otter: {
          es: "Es tu {!variable} en el filtro del Get Records: el comodín se prepara en una variable, String pattern = '%' + keyword + '%';, y en la consulta se enlaza con Subject LIKE :pattern.",
          en: "It is your {!variable} in the Get Records filter: the wildcard is prepared in a variable, String pattern = '%' + keyword + '%';, and bound in the query with Subject LIKE :pattern.",
        },
      },
      {
        id: "m03-l04-c3",
        label: { es: "Consulta estática de casos abiertos con AccountId", en: "Static query of open cases with AccountId" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "List\\s*<\\s*Case\\s*>\\s+cases\\s*=\\s*\\[\\s*SELECT[^\\]]*\\bAccountId\\b[^\\]]*FROM\\s+Case\\b",
            },
            {
              op: "match",
              pattern: "FROM\\s+Case\\s+WHERE[^\\]]*IsClosed\\s*=\\s*false",
            },
          ],
        },
        onFail: {
          es: "List<Case> cases = [SELECT Id, Subject, AccountId FROM Case WHERE IsClosed = false AND ...];",
          en: "List<Case> cases = [SELECT Id, Subject, AccountId FROM Case WHERE IsClosed = false AND ...];",
        },
        otter: {
          es: "La consulta de casos es fija y solo cambia el valor: List<Case> cases = [SELECT Id, Subject, AccountId FROM Case WHERE IsClosed = false AND ...];",
          en: "The case query is fixed and only the value changes: List<Case> cases = [SELECT Id, Subject, AccountId FROM Case WHERE IsClosed = false AND ...];",
        },
      },
      {
        id: "m03-l04-c4",
        label: { es: "Los AccountId se juntan en un Set<Id> accountIds", en: "The AccountIds are gathered into a Set<Id> accountIds" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Set\\s*<\\s*Id\\s*>\\s+accountIds\\s*=\\s*new\\s+Set\\s*<\\s*Id\\s*>\\s*\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "accountIds\\.add\\(\\s*\\w+\\.AccountId\\s*\\)",
            },
          ],
        },
        onFail: { es: "Crea el Set vacío y, en un for sobre cases, accountIds.add(c.AccountId);", en: "Create the empty Set and, in a for over cases, accountIds.add(c.AccountId);" },
        otter: {
          es: "Primero recoges los Ids de cuenta sin repetir, como la columna que preparas antes de un BUSCARV: un Set<Id> vacío y, en un for sobre cases, accountIds.add(c.AccountId);",
          en: "First you collect the account Ids with no repeats, like the column you prepare before a VLOOKUP: an empty Set<Id> and, in a for over cases, accountIds.add(c.AccountId);",
        },
      },
      {
        id: "m03-l04-c5",
        label: { es: "Una sola consulta con IN :accountIds llena un Map<Id, Account>", en: "A single query with IN :accountIds fills a Map<Id, Account>" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Map\\s*<\\s*Id\\s*,\\s*Account\\s*>\\s+accountsById\\s*=\\s*new\\s+Map\\s*<\\s*Id\\s*,\\s*Account\\s*>\\s*\\(\\s*\\[",
            },
            {
              op: "match",
              pattern: "FROM\\s+Account\\s+WHERE\\s+Id\\s+IN\\s*:\\s*accountIds\\b",
            },
            {
              op: "count",
              pattern: "FROM\\s+Account\\b",
              max: 1,
            },
          ],
        },
        onFail: {
          es: "new Map<Id, Account>([SELECT Id, Name FROM Account WHERE Id IN :accountIds]). Y fuera de cualquier bucle.",
          en: "new Map<Id, Account>([SELECT Id, Name FROM Account WHERE Id IN :accountIds]) — and outside any loop.",
        },
        otter: {
          es: "Una sola consulta para todas las cuentas, fuera de cualquier bucle, nada de un Get Records por caso: new Map<Id, Account>([SELECT Id, Name FROM Account WHERE Id IN :accountIds]).",
          en: "A single query for all the accounts, outside any loop, no Get Records per case: new Map<Id, Account>([SELECT Id, Name FROM Account WHERE Id IN :accountIds]).",
        },
        onPass: {
          es: "Inmune a la inyección y con dos consultas en total, busque lo que busque el agente.",
          en: "Immune to injection and two queries in total, whatever the agent searches for.",
        },
      },
      {
        id: "m03-l05-c1",
        label: { es: "Una List<AggregateResult> byStage con COUNT(Id) deals y SUM(Amount) total", en: "A List<AggregateResult> byStage with COUNT(Id) deals and SUM(Amount) total" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "List\\s*<\\s*AggregateResult\\s*>\\s+byStage\\s*=\\s*\\[",
            },
            {
              op: "match",
              pattern: "COUNT\\(\\s*Id\\s*\\)\\s+deals\\b",
            },
            {
              op: "match",
              pattern: "SUM\\(\\s*Amount\\s*\\)\\s+total\\b",
            },
          ],
        },
        onFail: {
          es: "El resultado es List<AggregateResult>, y cada función lleva su alias detrás: COUNT(Id) deals, SUM(Amount) total.",
          en: "The result is List<AggregateResult>, and each function carries its alias after it: COUNT(Id) deals, SUM(Amount) total.",
        },
        otter: {
          es: "El resultado ya no son filas sino totales, como un informe de resumen: List<AggregateResult>, y cada función lleva su alias detrás, como el nombre de la columna: COUNT(Id) deals, SUM(Amount) total.",
          en: "The result is no longer rows but totals, like a summary report: List<AggregateResult>, and each function carries its alias after it, like the column name: COUNT(Id) deals, SUM(Amount) total.",
        },
      },
      {
        id: "m03-l05-c2",
        label: { es: "Abiertas en WHERE, agrupadas por etapa", en: "Open ones in WHERE, grouped by stage" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "WHERE\\s+IsClosed\\s*=\\s*false[^\\]]*GROUP\\s+BY\\s+StageName\\b",
            },
          ],
        },
        onFail: { es: "WHERE IsClosed = false y, después, GROUP BY StageName.", en: "WHERE IsClosed = false and, after it, GROUP BY StageName." },
        otter: {
          es: "Primero el filtro de filas y luego tu «Agrupar filas por»: WHERE IsClosed = false y, después, GROUP BY StageName.",
          en: "First the row filter and then your «Group rows by»: WHERE IsClosed = false and, after it, GROUP BY StageName.",
        },
      },
      {
        id: "m03-l05-c3",
        label: { es: "HAVING filtra los grupos de más de 100.000", en: "HAVING filters groups over 100,000" },
        rule: {
          op: "match",
          pattern: "GROUP\\s+BY\\s+StageName\\s+HAVING\\s+SUM\\(\\s*Amount\\s*\\)\\s*>\\s*100000\\b",
        },
        onFail: {
          es: "Justo después del GROUP BY: HAVING SUM(Amount) > 100000. Se repite la función, no el alias.",
          en: "Right after the GROUP BY: HAVING SUM(Amount) > 100000. Repeat the function, not the alias.",
        },
        otter: {
          es: "Filtrar filas es WHERE; filtrar grupos ya sumados es HAVING, justo después del GROUP BY: HAVING SUM(Amount) > 100000. Se repite la función, no el alias.",
          en: "Filtering rows is WHERE; filtering already-summed groups is HAVING, right after the GROUP BY: HAVING SUM(Amount) > 100000. You repeat the function, not the alias.",
        },
      },
      {
        id: "m03-l05-c4",
        label: { es: "Ordena por el total de mayor a menor", en: "Sorts by total, largest first" },
        rule: {
          op: "match",
          pattern: "ORDER\\s+BY\\s+SUM\\(\\s*Amount\\s*\\)\\s+DESC\\b",
        },
        onFail: { es: "ORDER BY SUM(Amount) DESC, al final.", en: "ORDER BY SUM(Amount) DESC, at the end." },
        otter: {
          es: "Es ordenar el informe de resumen por el total, de mayor a menor: ORDER BY SUM(Amount) DESC, al final.",
          en: "It is sorting the summary report by the total, highest first: ORDER BY SUM(Amount) DESC, at the end.",
        },
      },
      {
        id: "m03-l05-c5",
        label: { es: "Lee la etapa y el total con casting y ya no suma a mano", en: "Reads stage and total with a cast and no longer sums by hand" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "\\(\\s*String\\s*\\)\\s*\\w+\\.get\\(\\s*'StageName'\\s*\\)",
            },
            {
              op: "match",
              pattern: "\\(\\s*Decimal\\s*\\)\\s*\\w+\\.get\\(\\s*'total'\\s*\\)",
            },
            {
              op: "absent",
              pattern: "total\\s*\\+=\\s*\\w+\\.Amount",
            },
          ],
        },
        onFail: {
          es: "Dentro del for de AggregateResult: (String) ar.get('StageName') y (Decimal) ar.get('total'). Y quita el bucle que sumaba a mano.",
          en: "Inside the AggregateResult for: (String) ar.get('StageName') and (Decimal) ar.get('total'). And remove the loop that summed by hand.",
        },
        otter: {
          es: "Cada AggregateResult es una fila de totales, y sus columnas se leen con get() y casting: (String) ar.get('StageName') y (Decimal) ar.get('total'). Y quita el bucle que sumaba a mano: ahora suma la base de datos.",
          en: "Each AggregateResult is a row of totals, and its columns are read with get() and casting: (String) ar.get('StageName') and (Decimal) ar.get('total'). And remove the loop that added up by hand: now the database adds.",
        },
        onPass: {
          es: "A tu código llegan cuatro o cinco filas, una por etapa, aunque haya miles de oportunidades detrás.",
          en: "Four or five rows reach your code, one per stage, even with thousands of opportunities behind them.",
        },
      },
    ],
    rubric: [
      {
        es: "Si el agente escribe O'Brien en el buscador, ¿qué habría pasado con el código original? ¿Y con el tuyo?",
        en: "If the agent types O'Brien into the search box, what would have happened with the original code? And with yours?",
      },
      {
        es: "Si mañana piden además la oportunidad más grande de cada etapa, ¿qué función añades al SELECT?",
        en: "If tomorrow they also want the largest opportunity per stage, which function do you add to the SELECT?",
      },
    ],
    outro: {
      es: "Ya enlazas variables con dos puntos, juntas Ids en un Set para una sola consulta y haces informes de resumen con GROUP BY y HAVING. La tarea 4 es la entrega: la revisión trimestral de una región entera, sin una consulta dentro de un bucle.",
      en: "You now bind variables with a colon, gather Ids in a Set for a single query and build summary reports with GROUP BY and HAVING. Task 4 is delivery day: the quarterly review of a whole region, without a query inside a loop.",
    },
    voice: "otter",
  },
};
