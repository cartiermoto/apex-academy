import type { Lesson } from "@/lib/types";

export const l01Anatomia: Lesson = {
  id: "m03-l01",
  slug: "anatomia-soql",
  n: 1,
  kind: "lesson",
  minutes: 35,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso del Módulo 2", en: "Remember? · Review of Module 2" },
    prompt: {
      es: "En el Módulo 2 comprobabas si la empresa de un lead estaba entre los clientes usando un Set. ¿Qué método respondía sí o no?",
      en: "In Module 2 you checked whether a lead's company was among the customers using a Set. Which method answered yes or no?",
    },
    options: [
      { es: "contains()", en: "contains()" },
      { es: "get()", en: "get()" },
      { es: "add()", en: "add()" },
    ],
    answer: 0,
    explain: {
      es: "contains(), tu BUSCARV. Hasta ahora esas listas venían escritas en el código; desde hoy se las pides a la org con SOQL.",
      en: "contains(), your VLOOKUP. Until now those lists were written into the code; from today you ask the org for them with SOQL.",
    },
  },
  title: { es: "Consultar: SELECT, WHERE, ORDER BY y LIMIT", en: "Querying: SELECT, WHERE, ORDER BY and LIMIT" },
  summary: {
    es: "Tu primer informe escrito en código: qué objeto y qué columnas, qué filtros, en qué orden y cuántas filas. Con las mismas fechas relativas que usas en los informes.",
    en: "Your first report written as code: which object and which columns, which filters, in what order and how many rows. With the same relative dates you use in reports.",
  },
  analogy: { es: "Un informe: Report Type, columnas, filtros, orden y límite de filas", en: "A report: Report Type, columns, filters, sort order and row limit" },
  objectives: [
    {
      es: "Escribir una consulta SOQL con SELECT y FROM y guardar el resultado en una List.",
      en: "Write a SOQL query with SELECT and FROM and store the result in a List.",
    },
    { es: "Explicar por qué solo puedes leer los campos que pediste en el SELECT.", en: "Explain why you can only read the fields you asked for in the SELECT." },
    {
      es: "Traducir un filtro de informe (igual a, contiene, empieza por, fecha relativa) a una cláusula WHERE.",
      en: "Translate a report filter (equals, contains, starts with, relative date) into a WHERE clause.",
    },
    {
      es: "Combinar condiciones con AND, OR y paréntesis, como la lógica de filtros de un informe.",
      en: "Combine conditions with AND, OR and brackets, like a report's filter logic.",
    },
    { es: "Ordenar con ORDER BY y limitar con LIMIT para traer solo lo que necesitas.", en: "Sort with ORDER BY and cap with LIMIT to bring back only what you need." },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "Hasta ahora tus registros los fabricabas tú con new. En una org real ya existen: miles de cuentas, contactos y oportunidades guardados en la base de datos. [[soql|SOQL]] es la forma de pedírselos a Salesforce desde Apex.",
        en: "Until now you made your records yourself with new. In a real org they already exist: thousands of accounts, contacts and opportunities stored in the database. [[soql|SOQL]] is how you ask Salesforce for them from Apex.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Cuando yo creaba un informe, primero elegía el Report Type (Cuentas, Oportunidades…) y luego las columnas que quería ver. SOQL es exactamente eso, escrito en una línea: FROM es el Report Type y SELECT son las columnas. Si una columna no está en el informe, no la ves; si un campo no está en el SELECT, tu código tampoco lo ve.",
        en: "When I built a report, I first picked the Report Type (Accounts, Opportunities…) and then the columns I wanted to see. SOQL is exactly that, written on one line: FROM is the Report Type and SELECT is the columns. If a column is not in the report you do not see it; if a field is not in the SELECT, your code does not see it either.",
      },
      voice: "otter",
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `List<Account> accounts = [
    SELECT Id, Name, Industry
    FROM Account
    WHERE Industry = 'Retail'
    ORDER BY Name
    LIMIT 2
];

Account first = accounts[0];
System.debug(first.Phone);`,
            en: `List<Account> accounts = [
    SELECT Id, Name, Industry
    FROM Account
    WHERE Industry = 'Retail'
    ORDER BY Name
    LIMIT 2
];

Account first = accounts[0];
System.debug(first.Phone);`,
          },
        },
      ],
      panel: { es: "En la base de datos y en memoria", en: "In the database and in memory" },
      steps: [
        {
          title: { es: "FROM: tu Report Type", en: "FROM: your Report Type" },
          text: {
            es: "Los corchetes dicen «esto es una consulta». Empieza a leerla por FROM: de qué objeto salen los registros, con su nombre de API.",
            en: "The square brackets say “this is a query”. Start reading at FROM: which object the records come from, by its API name.",
          },
          at: [0, 3, 3],
          objects: [
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Globex", value: { es: "Retail", en: "Retail" } },
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Initech", value: { es: "Banking", en: "Banking" } },
                { name: "Nimbus", value: { es: "Retail", en: "Retail" } },
              ],
            },
          ],
        },
        {
          title: { es: "WHERE: el filtro", en: "WHERE: the filter" },
          text: {
            es: "Solo pasan las cuentas de Retail. Dentro de los corchetes se compara con un solo =: es otro lenguaje.",
            en: "Only the Retail accounts get through. Inside the brackets you compare with a single =: it is another language.",
          },
          at: [0, 4, 4],
          objects: [
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Globex", value: { es: "Retail", en: "Retail" } },
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Initech", value: { es: "Banking", en: "Banking" } },
                { name: "Nimbus", value: { es: "Retail", en: "Retail" } },
              ],
            },
            {
              name: { es: "Resultado", en: "Result" },
              fields: [
                { name: "Globex", value: { es: "Retail", en: "Retail" }, fresh: true },
                { name: "Acme", value: { es: "Retail", en: "Retail" }, fresh: true },
                { name: "Nimbus", value: { es: "Retail", en: "Retail" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "ORDER BY: en qué orden", en: "ORDER BY: in which order" },
          text: {
            es: "Por nombre, de la A a la Z. Si no lo pides, el orden no está garantizado.",
            en: "By name, from A to Z. If you do not ask for it, the order is not guaranteed.",
          },
          at: [0, 5, 5],
          objects: [
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Globex", value: { es: "Retail", en: "Retail" } },
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Initech", value: { es: "Banking", en: "Banking" } },
                { name: "Nimbus", value: { es: "Retail", en: "Retail" } },
              ],
            },
            {
              name: { es: "Resultado", en: "Result" },
              fields: [
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Globex", value: { es: "Retail", en: "Retail" } },
                { name: "Nimbus", value: { es: "Retail", en: "Retail" } },
              ],
            },
          ],
        },
        {
          title: { es: "LIMIT: cuántas como mucho", en: "LIMIT: how many at most" },
          text: {
            es: "Se queda con las dos primeras de ese orden.",
            en: "It keeps the first two in that order.",
          },
          at: [0, 6, 6],
          objects: [
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Globex", value: { es: "Retail", en: "Retail" } },
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Initech", value: { es: "Banking", en: "Banking" } },
                { name: "Nimbus", value: { es: "Retail", en: "Retail" } },
              ],
            },
            {
              name: { es: "Resultado", en: "Result" },
              fields: [
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Globex", value: { es: "Retail", en: "Retail" } },
              ],
            },
          ],
        },
        {
          title: { es: "SELECT: las columnas", en: "SELECT: the columns" },
          text: {
            es: "De cada fila, solo estos campos viajan a tu código. No existe «SELECT *»: se piden uno a uno. El Id viene siempre, pero pídelo igual.",
            en: "From each row, only these fields travel to your code. There is no “SELECT *”: you ask one by one. The Id always comes, but ask for it anyway.",
          },
          at: [0, 2, 2],
          objects: [
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Globex", value: { es: "Retail", en: "Retail" } },
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Initech", value: { es: "Banking", en: "Banking" } },
                { name: "Nimbus", value: { es: "Retail", en: "Retail" } },
              ],
            },
            {
              name: { es: "Resultado", en: "Result" },
              fields: [
                { name: "Id, Name, Industry", value: { es: "", en: "" } },
                { name: "× 2", value: { es: "filas", en: "rows" } },
              ],
            },
          ],
        },
        {
          title: { es: "Y llega como una lista", en: "And it arrives as a list" },
          text: {
            es: "Ya es una List<Account> normal, en memoria: la recorres con el for del Módulo 2.",
            en: "It is now an ordinary List<Account>, in memory: you go through it with the for from Module 2.",
          },
          at: [0, 1, 1],
          objects: [
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Globex", value: { es: "Retail", en: "Retail" } },
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Initech", value: { es: "Banking", en: "Banking" } },
                { name: "Nimbus", value: { es: "Retail", en: "Retail" } },
              ],
            },
            {
              name: "List<Account>",
              refs: ["accounts"],
              fields: [
                { name: "[0]", value: { es: "Acme · Retail", en: "Acme · Retail" } },
                { name: "[1]", value: { es: "Globex · Retail", en: "Globex · Retail" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: ¿y el teléfono?", en: "Your turn: and the phone?" },
          text: {
            es: "Acme tiene un teléfono en su ficha. ¿Qué pasa al leer first.Phone?",
            en: "Acme has a phone on its record. What happens when reading first.Phone?",
          },
          at: [0, 9, 10],
          guess: {
            options: ["null", "''", "SObjectException"],
            answer: 2,
            right: { es: "Eso es: Phone no está en el SELECT, y Apex no va a buscarlo por ti: avisa de que el campo no se consultó.", en: "That is it: Phone is not in the SELECT, and Apex will not fetch it for you: it tells you the field was not queried." },
            wrong: { es: "Salta un SObjectException: Phone no está en el SELECT y Apex no va a buscarlo por ti.", en: "It throws an SObjectException: Phone is not in the SELECT and Apex will not fetch it for you." },
          },
          objects: [
            {
              name: "Account",
              refs: ["first"],
              fields: [
                { name: "Id", value: { es: "001…", en: "001…" } },
                { name: "Name", value: { es: "'Acme'", en: "'Acme'" } },
                { name: "Industry", value: { es: "'Retail'", en: "'Retail'" } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "h",
      text: { es: "Un solo registro", en: "A single record" },
    },
    {
      type: "code",
      code: {
        es: `// Si estás seguro de que hay exactamente uno:
Account acme = [SELECT Id, Name FROM Account WHERE Name = 'Acme' LIMIT 1];

// Si puede no haber ninguno, pide una lista y compruébala:
List<Account> found = [SELECT Id, Name FROM Account WHERE Name = 'Acme' LIMIT 1];
if (!found.isEmpty()) {
    Account acme2 = found[0];
}`,
        en: `// If you are sure there is exactly one:
Account acme = [SELECT Id, Name FROM Account WHERE Name = 'Acme' LIMIT 1];

// If there may be none, ask for a list and check it:
List<Account> found = [SELECT Id, Name FROM Account WHERE Name = 'Acme' LIMIT 1];
if (!found.isEmpty()) {
    Account acme2 = found[0];
}`,
      },
      caption: {
        es: "WHERE y LIMIT los verás a fondo en la siguiente lección. Aquí solo importa dónde guardas el resultado.",
        en: "You will see WHERE and LIMIT in depth in the next lesson. Here all that matters is where you store the result.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "List has no rows for assignment", en: "List has no rows for assignment" },
      text: {
        es: "Asignar una consulta a un solo registro (Account acme = [...]) funciona solo si vuelve exactamente una fila. Si vuelven cero, Apex lanza QueryException: «List has no rows for assignment to SObject». Es uno de los errores más vistos en producción. Si puede no haber ninguno, usa una lista y comprueba isEmpty(), como aprendiste con las colecciones.",
        en: "Assigning a query to a single record (Account acme = [...]) only works if exactly one row comes back. If zero come back, Apex throws QueryException: “List has no rows for assignment to SObject”. It is one of the most common errors in production. If there may be none, use a list and check isEmpty(), as you learned with collections.",
      },
    },
    {
      type: "callout",
      variant: "tip",
      fold: true,
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "En la capa de datos del libro, consultar clientes cuesta cinco pasos: cargar un driver con Class.forName, abrir una conexión con usuario y contraseña, crear un Statement, lanzar el texto \"SELECT * FROM clientes\" y recorrer un ResultSet pidiendo cada columna con getString(\"nomcli\"). En Apex no hay driver, ni conexión, ni contraseña: ya estás dentro de la base de datos. La consulta va entre corchetes, el compilador comprueba que el objeto y los campos existen al guardar, y el resultado ya llega como registros con sus campos (a.Name), no como texto que tienes que leer columna a columna.",
        en: "In the book's data layer, querying customers takes five steps: load a driver with Class.forName, open a connection with user and password, create a Statement, send the text \"SELECT * FROM clientes\" and walk a ResultSet asking for each column with getString(\"nomcli\"). In Apex there is no driver, no connection, no password: you are already inside the database. The query goes in square brackets, the compiler checks that the object and fields exist when you save, and the result arrives as records with their fields (a.Name), not as text you read column by column.",
      },
    },
    {
      type: "h",
      text: { es: "El encargo de este módulo", en: "This module's assignment" },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Lo que pide el equipo de cuentas", en: "What the account team asks for" },
      text: {
        es: "Vengo de hablar con el equipo de cuentas y esto es lo que quieren: «Para la revisión trimestral queremos: ver la cartera; las diez oportunidades grandes del trimestre; cada cuenta de Retail con su propietario y sus contactos; cuáles tienen negocio abierto y cuáles no han comprado nunca; un buscador de casos que no sea un agujero de seguridad; el pipeline sumado por etapa; un buscador para cuando llaman y no sabemos qué es; y todo eso junto para una región». Yo lo habría montado con varios informes, un par de Report Types personalizados y alguna exportación a Excel. Aquí son consultas, y la primera es la de hoy: ver qué hay.",
        en: "I have just talked to the accounts team and this is what they want: “For the quarterly review we want: to see the portfolio; the quarter's ten big opportunities; each Retail account with its owner and contacts; which have open business and which never bought; a case search that is not a security hole; the pipeline summed by stage; a search for when someone calls and we do not know what it is about; and all of that together for one region.” I would have built it with several reports, a couple of custom Report Types and an export to Excel. Here it is queries, and the first one is today's: see what is there.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "¿Y por qué no un informe o un Flow?", en: "Why not a report or a Flow?" },
      text: {
        es: "Te lo digo con franqueza: para mirar datos, un informe gana. Y en Flow, cada Get Records es una consulta SOQL montada con clics; por eso cuenta para el mismo límite de 100 consultas. Entonces, ¿para qué SOQL? Porque el código de los próximos módulos (triggers, procesos nocturnos, integraciones) no puede abrir un informe: siempre empieza por una consulta. Y porque en varios encargos de este módulo Get Records se queda corto; en esas lecciones te enseño dónde y por qué.",
        en: "I will be frank: for looking at data, a report wins. And in Flow, every Get Records is a SOQL query built with clicks; that is why it counts toward the same 100-query limit. So why SOQL? Because the code of the coming modules (triggers, nightly jobs, integrations) cannot open a report: it always starts with a query. And because in several of this module's requests Get Records falls short; in those lessons I show you where and why.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Filtrar, ordenar y limitar", en: "Filter, sort and limit" },
    },
    {
      type: "p",
      text: {
        es: "Una consulta sin filtro es un informe de «todas las cuentas»: útil una vez, peligroso siempre. En una org con 400.000 cuentas, traerlas todas para quedarte con cinco es lento y además choca con los [[governor-limits|governor limits]]. La regla de oro de SOQL es pedirle a la base de datos exactamente lo que necesitas, y nada más.",
        en: "A query with no filter is an “all accounts” report: useful once, dangerous always. In an org with 400,000 accounts, bringing them all back to keep five is slow and also runs into the [[governor-limits|governor limits]]. SOQL's golden rule is to ask the database for exactly what you need, and nothing more.",
      },
    },
    {
      type: "h",
      text: { es: "WHERE: los filtros", en: "WHERE: the filters" },
    },
    {
      type: "code",
      code: {
        es: `List<Opportunity> opps = [
    SELECT Id, Name, Amount, StageName
    FROM Opportunity
    WHERE Amount > 50000 AND IsClosed = false
];`,
        en: `List<Opportunity> opps = [
    SELECT Id, Name, Amount, StageName
    FROM Opportunity
    WHERE Amount > 50000 AND IsClosed = false
];`,
      },
      caption: {
        es: "Puedes repartir la consulta en varias líneas: Apex la lee igual. Así se leen mejor las consultas largas.",
        en: "You can spread the query over several lines: Apex reads it the same. Long queries read better this way.",
      },
    },
    {
      type: "table",
      head: [
        { es: "Operador del filtro de informe", en: "Report filter operator" },
        { es: "En SOQL", en: "In SOQL" },
      ],
      rows: [
        [
          { es: "igual a", en: "equals" },
          { es: "Industry = 'Retail'", en: "Industry = 'Retail'" },
        ],
        [
          { es: "distinto de", en: "not equal to" },
          { es: "StageName != 'Closed Lost'", en: "StageName != 'Closed Lost'" },
        ],
        [
          { es: "mayor que / menor o igual", en: "greater than / less or equal" },
          { es: "Amount > 50000 · Amount <= 1000", en: "Amount > 50000 · Amount <= 1000" },
        ],
        [
          { es: "contiene", en: "contains" },
          { es: "Name LIKE '%Global%'", en: "Name LIKE '%Global%'" },
        ],
        [
          { es: "empieza por", en: "starts with" },
          { es: "Name LIKE 'Acme%'", en: "Name LIKE 'Acme%'" },
        ],
        [
          { es: "igual a (varios valores)", en: "equals (several values)" },
          { es: "Rating IN ('Hot', 'Warm')", en: "Rating IN ('Hot', 'Warm')" },
        ],
        [
          { es: "el campo está vacío", en: "the field is blank" },
          { es: "Phone = null", en: "Phone = null" },
        ],
      ],
    },
    {
      type: "list",
      items: [
        {
          es: "Los textos van entre comillas simples, igual que en Apex. Las comillas dobles no existen en SOQL.",
          en: "Text goes in single quotes, as in Apex. Double quotes do not exist in SOQL.",
        },
        {
          es: "En SOQL se compara con un solo =, no con ==. Es un lenguaje distinto dentro de los corchetes.",
          en: "In SOQL you compare with a single =, not ==. It is a different language inside the brackets.",
        },
        {
          es: "Las comparaciones de texto no distinguen mayúsculas: Industry = 'retail' encuentra 'Retail'. Como el buscador de un informe.",
          en: "Text comparisons are case-insensitive: Industry = 'retail' finds 'Retail'. Like a report's search box.",
        },
        { es: "En LIKE, % significa «cualquier cosa». '%Global%' es «contiene Global».", en: "In LIKE, % means “anything”. '%Global%' is “contains Global”." },
      ],
    },
    {
      type: "h",
      text: { es: "AND, OR y paréntesis: la lógica de filtros", en: "AND, OR and brackets: the filter logic" },
    },
    {
      type: "p",
      text: {
        es: "Cuando un informe tiene tres filtros, Salesforce los une con AND por defecto; si quieres otra cosa, escribes la lógica de filtros: 1 AND (2 OR 3). En SOQL escribes esa misma lógica con las condiciones en lugar de los números. Y los paréntesis importan igual que allí: sin ellos, AND se evalúa antes que OR, como la multiplicación antes que la suma en el Módulo 1.",
        en: "When a report has three filters, Salesforce joins them with AND by default; if you want something else, you write the filter logic: 1 AND (2 OR 3). In SOQL you write that same logic with the conditions in place of the numbers. And the brackets matter just as they do there: without them, AND is evaluated before OR, like multiplication before addition in Module 1.",
      },
    },
    {
      type: "code",
      code: {
        es: `// Lógica de filtros del informe: 1 AND (2 OR 3)
[SELECT Id, Name FROM Account
 WHERE BillingCountry = 'Spain'
   AND (Industry = 'Retail' OR Industry = 'Banking')]

// Lo mismo, más corto, con IN
[SELECT Id, Name FROM Account
 WHERE BillingCountry = 'Spain'
   AND Industry IN ('Retail', 'Banking')]`,
        en: `// Report filter logic: 1 AND (2 OR 3)
[SELECT Id, Name FROM Account
 WHERE BillingCountry = 'Spain'
   AND (Industry = 'Retail' OR Industry = 'Banking')]

// The same, shorter, with IN
[SELECT Id, Name FROM Account
 WHERE BillingCountry = 'Spain'
   AND Industry IN ('Retail', 'Banking')]`,
      },
    },
    {
      type: "h",
      text: { es: "Fechas relativas: las mismas que en tus informes", en: "Relative dates: the same as in your reports" },
    },
    {
      type: "p",
      text: {
        es: "En un informe eliges «Fecha de cierre: este trimestre» o «Últimos 30 días» sin escribir ninguna fecha. SOQL tiene los mismos atajos, llamados literales de fecha. Se escriben sin comillas y se recalculan cada vez que se ejecuta la consulta, así que tu código sigue funcionando el año que viene.",
        en: "In a report you pick “Close Date: this quarter” or “Last 30 days” without typing any date. SOQL has the same shortcuts, called date literals. They are written without quotes and recalculated every time the query runs, so your code keeps working next year.",
      },
    },
    {
      type: "table",
      head: [
        { es: "En el informe", en: "In the report" },
        { es: "Literal de fecha SOQL", en: "SOQL date literal" },
      ],
      rows: [
        [
          { es: "Hoy", en: "Today" },
          { es: "CloseDate = TODAY", en: "CloseDate = TODAY" },
        ],
        [
          { es: "Este trimestre", en: "This quarter" },
          { es: "CloseDate = THIS_QUARTER", en: "CloseDate = THIS_QUARTER" },
        ],
        [
          { es: "Últimos 30 días", en: "Last 30 days" },
          { es: "CreatedDate = LAST_N_DAYS:30", en: "CreatedDate = LAST_N_DAYS:30" },
        ],
        [
          { es: "Próximos 7 días", en: "Next 7 days" },
          { es: "ActivityDate = NEXT_N_DAYS:7", en: "ActivityDate = NEXT_N_DAYS:7" },
        ],
        [
          { es: "Año pasado", en: "Last year" },
          { es: "CloseDate = LAST_YEAR", en: "CloseDate = LAST_YEAR" },
        ],
      ],
    },
    {
      type: "h",
      text: { es: "ORDER BY y LIMIT", en: "ORDER BY and LIMIT" },
    },
    {
      type: "code",
      code: {
        es: `// Las 10 oportunidades abiertas más grandes de este trimestre
List<Opportunity> top10 = [
    SELECT Id, Name, Amount
    FROM Opportunity
    WHERE IsClosed = false AND CloseDate = THIS_QUARTER
    ORDER BY Amount DESC NULLS LAST
    LIMIT 10
];`,
        en: `// This quarter's 10 biggest open opportunities
List<Opportunity> top10 = [
    SELECT Id, Name, Amount
    FROM Opportunity
    WHERE IsClosed = false AND CloseDate = THIS_QUARTER
    ORDER BY Amount DESC NULLS LAST
    LIMIT 10
];`,
      },
      caption: {
        es: "El orden de las cláusulas es fijo: SELECT, FROM, WHERE, ORDER BY, LIMIT. Si lo cambias, no compila.",
        en: "The order of the clauses is fixed: SELECT, FROM, WHERE, ORDER BY, LIMIT. Change it and it does not compile.",
      },
    },
    {
      type: "diagram",
      id: "m03-filter-funnel",
      caption: {
        es: "Cada cláusula deja pasar menos registros. Cuanto antes filtres, menos trabajo para todos.",
        en: "Each clause lets fewer records through. The earlier you filter, the less work for everyone.",
      },
    },
    {
      type: "h",
      text: { es: "Pruébalo: la consulta y su resultado, en vivo", en: "Try it: the query and its result, live" },
    },
    {
      type: "p",
      text: {
        es: "Abajo tienes una org de Sales Cloud en miniatura (cinco cuentas con sus contactos) y una consulta que puedes montar por piezas. Cambia el filtro, el orden, el límite y los campos: la consulta se reescribe sola y la tabla de resultados se recalcula al instante. Es el Developer Console sin salir de aquí.",
        en: "Below is a miniature Sales Cloud org — five accounts with their contacts — and a query you can assemble piece by piece. Change the filter, the order, the limit and the fields: the query rewrites itself and the result table recomputes instantly. It is the Developer Console without leaving this page.",
      },
    },
    {
      type: "diagram",
      id: "m03-soql-live",
      caption: {
        es: "Dos cosas que merece la pena probar: poner LIMIT sin ORDER BY (¿qué fila te toca?) y filtrar por 'technology' en minúsculas.",
        en: "Two things worth trying: LIMIT with no ORDER BY (which row do you get?) and filtering by lower-case 'technology'.",
      },
    },
    {
      type: "list",
      items: [
        {
          es: "ASC ordena de menor a mayor (o A→Z) y es el valor por defecto; DESC, al revés.",
          en: "ASC sorts smallest to largest (or A→Z) and is the default; DESC, the other way round.",
        },
        {
          es: "NULLS LAST manda los vacíos al final. Sin él, en orden ascendente los null salen primero.",
          en: "NULLS LAST sends blanks to the end. Without it, in ascending order the nulls come first.",
        },
        {
          es: "Sin ORDER BY, el orden no está garantizado: no des por hecho que llegan por fecha de creación.",
          en: "Without ORDER BY, the order is not guaranteed: do not assume they arrive by creation date.",
        },
      ],
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿qué parte de la consulta es el Report Type y cuál las columnas? ¿Qué error sale si asignas a un solo registro una consulta que no devuelve filas? ¿Cómo se escribe «contiene 'Tech'» en SOQL? ¿Y «últimos 90 días»?",
        en: "Without looking up: which part of the query is the Report Type and which the columns? Which error do you get assigning a query that returns no rows to a single record? How do you write “contains 'Tech'” in SOQL? And “last 90 days”?",
      },
    },
  ],
  quiz: [
    {
      id: "m03-l01-q1",
      kind: "single",
      prompt: { es: "¿Qué tipo devuelve esta consulta?", en: "What type does this query return?" },
      code: { es: "[SELECT Id, LastName FROM Contact]", en: "[SELECT Id, LastName FROM Contact]" },
      options: [
        { es: "List<Contact>", en: "List<Contact>" },
        { es: "Contact", en: "Contact" },
        { es: "Set<Id>", en: "Set<Id>" },
        { es: "String", en: "String" },
      ],
      answer: 0,
      explain: {
        es: "Una consulta devuelve una lista de registros del objeto del FROM. Solo si la asignas a un Contact suelto Apex intenta darte uno.",
        en: "A query returns a list of records of the FROM object. Only if you assign it to a single Contact does Apex try to give you one.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m03-l01-q2",
      kind: "single",
      prompt: { es: "¿Qué pasa al ejecutar este código?", en: "What happens when this code runs?" },
      code: {
        es: `List<Account> accs = [SELECT Id, Name FROM Account LIMIT 5];
System.debug(accs[0].Phone);`,
        en: `List<Account> accs = [SELECT Id, Name FROM Account LIMIT 5];
System.debug(accs[0].Phone);`,
      },
      options: [
        { es: "Lanza una SObjectException: Phone no se pidió en el SELECT.", en: "It throws an SObjectException: Phone was not asked for in the SELECT." },
        { es: "Muestra null.", en: "It prints null." },
        { es: "Apex consulta Phone automáticamente.", en: "Apex queries Phone automatically." },
      ],
      answer: 0,
      explain: {
        es: "Solo ves las columnas que pusiste en el informe. Leer un campo no consultado es un error en ejecución, no un null.",
        en: "You only see the columns you put in the report. Reading a field you did not query is a runtime error, not a null.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m03-l01-q3",
      kind: "single",
      prompt: { es: "En la org no existe ninguna cuenta llamada 'Zeta'. ¿Qué hace esta línea?", en: "There is no account called 'Zeta' in the org. What does this line do?" },
      code: { es: "Account z = [SELECT Id FROM Account WHERE Name = 'Zeta' LIMIT 1];", en: "Account z = [SELECT Id FROM Account WHERE Name = 'Zeta' LIMIT 1];" },
      options: [
        { es: "Lanza QueryException: List has no rows for assignment to SObject.", en: "It throws QueryException: List has no rows for assignment to SObject." },
        { es: "z queda en null.", en: "z ends up null." },
        { es: "z queda como una cuenta vacía.", en: "z ends up as an empty account." },
      ],
      answer: 0,
      explain: {
        es: "Asignar a un solo registro exige exactamente una fila. Si puede no haber ninguna, consulta a una List y comprueba isEmpty().",
        en: "Assigning to a single record requires exactly one row. If there may be none, query into a List and check isEmpty().",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m03-l01-q5",
      kind: "text",
      prompt: { es: "Completa: List<Opportunity> opps = [SELECT Id, Name ____ Opportunity];", en: "Complete: List<Opportunity> opps = [SELECT Id, Name ____ Opportunity];" },
      accept: [
        "^\\s*from\\s*$",
      ],
      placeholder: { es: "palabra clave", en: "keyword" },
      explain: { es: "FROM indica el objeto, como el Report Type del informe.", en: "FROM names the object, like the report's Report Type." },
      tags: [
        "recall",
      ],
    },
    {
      id: "m03-l02-q1",
      kind: "single",
      prompt: {
        es: "Un informe tiene la lógica de filtros 1 AND (2 OR 3), con 1 = País es España, 2 = Sector es Retail, 3 = Sector es Banca. ¿Qué WHERE es equivalente?",
        en: "A report has the filter logic 1 AND (2 OR 3), with 1 = Country is Spain, 2 = Industry is Retail, 3 = Industry is Banking. Which WHERE is equivalent?",
      },
      options: [
        {
          es: "WHERE BillingCountry = 'Spain' AND (Industry = 'Retail' OR Industry = 'Banking')",
          en: "WHERE BillingCountry = 'Spain' AND (Industry = 'Retail' OR Industry = 'Banking')",
        },
        {
          es: "WHERE BillingCountry = 'Spain' AND Industry = 'Retail' OR Industry = 'Banking'",
          en: "WHERE BillingCountry = 'Spain' AND Industry = 'Retail' OR Industry = 'Banking'",
        },
        {
          es: "WHERE (BillingCountry = 'Spain' AND Industry = 'Retail') OR Industry = 'Banking'",
          en: "WHERE (BillingCountry = 'Spain' AND Industry = 'Retail') OR Industry = 'Banking'",
        },
      ],
      answer: 0,
      explain: {
        es: "Sin paréntesis, AND va antes que OR: la versión sin paréntesis traería todas las cuentas de Banca del mundo, y la que agrupa (Spain AND Retail) OR Banking es exactamente ese error escrito explícito.",
        en: "Without brackets, AND goes before OR: the version without brackets would bring back every Banking account in the world, and the one grouping (Spain AND Retail) OR Banking is exactly that mistake, written out.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m03-l02-q3",
      kind: "multi",
      prompt: { es: "Esta consulta no compila. ¿Qué está mal? (Marca todo lo que aplique.)", en: "This query does not compile. What is wrong? (Tick everything that applies.)" },
      code: {
        es: `[SELECT Id, Name FROM Lead
 WHERE Status == "Open"
 LIMIT 20
 ORDER BY CreatedDate DESC]`,
        en: `[SELECT Id, Name FROM Lead
 WHERE Status == "Open"
 LIMIT 20
 ORDER BY CreatedDate DESC]`,
      },
      options: [
        { es: "En SOQL se compara con =, no con ==.", en: "In SOQL you compare with =, not ==." },
        { es: "Los textos van entre comillas simples.", en: "Text goes in single quotes." },
        { es: "ORDER BY tiene que ir antes que LIMIT.", en: "ORDER BY has to come before LIMIT." },
        { es: "Falta pedir el campo Status en el SELECT.", en: "The Status field must be in the SELECT." },
      ],
      answers: [0, 1, 2],
      explain: {
        es: "Tres errores: ==, comillas dobles y el orden de las cláusulas. Filtrar por un campo no obliga a traerlo en el SELECT: solo lo necesitas ahí si vas a leerlo.",
        en: "Three mistakes: ==, double quotes and the clause order. Filtering on a field does not require it in the SELECT: you only need it there if you will read it.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m03-l02-q4",
      kind: "text",
      prompt: { es: "Escribe el literal de fecha para «los últimos 30 días».", en: "Write the date literal for “the last 30 days”." },
      accept: [
        "^\\s*LAST_N_DAYS\\s*:\\s*30\\s*$",
      ],
      placeholder: { es: "literal de fecha", en: "date literal" },
      explain: {
        es: "LAST_N_DAYS:30, sin comillas. Se recalcula cada vez, igual que la fecha relativa de un informe.",
        en: "LAST_N_DAYS:30, no quotes. It is recalculated every time, just like a report's relative date.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m03-l02-q5",
      kind: "single",
      prompt: {
        es: "Necesitas la oportunidad abierta más reciente de una cuenta. ¿Cuál es la MEJOR consulta?",
        en: "You need an account's most recent open opportunity. Which is the BEST query?",
      },
      options: [
        {
          es: "WHERE AccountId = :accId AND IsClosed = false ORDER BY CreatedDate DESC LIMIT 1",
          en: "WHERE AccountId = :accId AND IsClosed = false ORDER BY CreatedDate DESC LIMIT 1",
        },
        {
          es: "WHERE AccountId = :accId, y luego recorrer la lista en Apex buscando la más reciente abierta",
          en: "WHERE AccountId = :accId, then loop the list in Apex looking for the newest open one",
        },
        { es: "WHERE IsClosed = false LIMIT 1", en: "WHERE IsClosed = false LIMIT 1" },
      ],
      answer: 0,
      explain: {
        es: "Filtra, ordena y limita la base de datos: viaja un solo registro. La segunda funciona, pero trae filas de más y hace a mano lo que SOQL hace gratis. La tercera ni siquiera filtra por cuenta ni ordena.",
        en: "The database filters, sorts and caps: a single record travels. The second works, but brings extra rows and does by hand what SOQL does for free. The third does not even filter by account or sort.",
      },
      tags: [
        "interleaving",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 1 DE 4 · Antes de revisar la cartera hay que verla, y después recortarla a lo que se revisa en la reunión. Parte 1: Customer Success quiere un listado rápido de las cuentas y su sector. Parte 2: la directora de Ventas quiere, cada lunes, las 10 oportunidades abiertas más grandes que cierran este trimestre y superan los 50.000.",
      en: "TASK 1 OF 4 · Before reviewing the portfolio you need to see it, and then cut it down to what the meeting reviews. Part 1: Customer Success wants a quick list of the accounts and their industry. Part 2: the Sales director wants, every Monday, the 10 largest open opportunities closing this quarter and above 50,000.",
    },
    brief: [
      {
        es: "Guarda en una List<Account> llamada accounts las cuentas con sus campos Id, Name e Industry.",
        en: "Store in a List<Account> called accounts the accounts with their Id, Name and Industry fields.",
      },
      {
        es: "Recorre la lista con un for-each y muestra con System.debug el nombre y el sector de cada cuenta.",
        en: "Loop over the list with a for-each and show each account's name and industry with System.debug.",
      },
      { es: "Al final, muestra cuántas cuentas se han leído.", en: "At the end, show how many accounts were read." },
      {
        es: "Guarda el resultado en una List<Opportunity> llamada bigDeals, con Id, Name, Amount y CloseDate.",
        en: "Store the result in a List<Opportunity> called bigDeals, with Id, Name, Amount and CloseDate.",
      },
      {
        es: "Solo abiertas (IsClosed), con importe mayor que 50.000 y cierre en el trimestre actual, sin escribir ninguna fecha a mano.",
        en: "Only open ones (IsClosed), with an amount over 50,000 and closing in the current quarter, without typing any date by hand.",
      },
      { es: "De mayor a menor importe, y como mucho 10.", en: "Largest amount first, and at most 10." },
      { es: "Recorre bigDeals y muestra nombre e importe de cada una.", en: "Loop over bigDeals and show each one's name and amount." },
    ],
    starter: {
      es: `// CASO: la revisión trimestral de cartera del equipo de cuentas
// Tarea 1 de 4: ver la cartera y recortarla para la reunión del lunes.

// Parte 1 · Ver qué hay en la cartera.

// 1. Consulta las cuentas con Id, Name e Industry


// 2. Recorre y muestra nombre y sector


// 3. Muestra cuántas hay


// Parte 2 · Filtrar, ordenar y limitar para la reunión del lunes.

// Las 10 oportunidades abiertas más grandes del trimestre (> 50.000)
List<Opportunity> bigDeals = [
    SELECT Id, Name
    FROM Opportunity
];

`,
      en: `// CASE: the account team's quarterly portfolio review
// Task 1 of 4: see the portfolio and cut it down for Monday's meeting.

// Part 1 · See what is in the portfolio.

// 1. Query the accounts with Id, Name and Industry


// 2. Loop and show name and industry


// 3. Show how many there are


// Part 2 · Filter, order and cap for Monday's meeting.

// The quarter's 10 biggest open opportunities (> 50,000)
List<Opportunity> bigDeals = [
    SELECT Id, Name
    FROM Opportunity
];

`,
    },
    hints: [
      {
        es: "Mira de qué parte es el check en rojo. En la 1 suele faltar un campo en el SELECT que luego lees; en la 2, una cláusula fuera de su orden o una fecha escrita a mano en vez de un literal.",
        en: "Check which part the red check belongs to. In part 1 a field you read later is usually missing from the SELECT; in part 2, a clause out of order or a date typed by hand instead of a literal.",
      },
      {
        es: "El orden de las cláusulas es fijo: SELECT, FROM, WHERE, ORDER BY, LIMIT. «Abiertas» es IsClosed = false, «este trimestre» es THIS_QUARTER, «las más grandes» es ORDER BY Amount DESC, y «las 10» es LIMIT 10. Todo lo que muestres después tiene que estar en el SELECT.",
        en: "The order of the clauses is fixed: SELECT, FROM, WHERE, ORDER BY, LIMIT. “Open” is IsClosed = false, “this quarter” is THIS_QUARTER, “the largest” is ORDER BY Amount DESC, and “the 10” is LIMIT 10. Anything you display later must be in the SELECT.",
      },
      {
        es: "Te dejo los moldes: List<Account> accounts = [SELECT Id, Name, Industry FROM Account]; y [SELECT Id, Name, Amount, CloseDate FROM Opportunity WHERE IsClosed = false AND Amount > 50000 AND CloseDate = THIS_QUARTER ORDER BY Amount DESC LIMIT 10]",
        en: "Here are the templates: List<Account> accounts = [SELECT Id, Name, Industry FROM Account]; and [SELECT Id, Name, Amount, CloseDate FROM Opportunity WHERE IsClosed = false AND Amount > 50000 AND CloseDate = THIS_QUARTER ORDER BY Amount DESC LIMIT 10]",
      },
    ],
    solution: {
      es: `List<Account> accounts = [SELECT Id, Name, Industry FROM Account];

for (Account a : accounts) {
    System.debug(a.Name + ' · ' + a.Industry);
}

System.debug('Cuentas leídas: ' + accounts.size());

List<Opportunity> bigDeals = [
    SELECT Id, Name, Amount, CloseDate
    FROM Opportunity
    WHERE IsClosed = false
      AND Amount > 50000
      AND CloseDate = THIS_QUARTER
    ORDER BY Amount DESC
    LIMIT 10
];

for (Opportunity o : bigDeals) {
    System.debug(o.Name + ' · ' + o.Amount);
}`,
      en: `List<Account> accounts = [SELECT Id, Name, Industry FROM Account];

for (Account a : accounts) {
    System.debug(a.Name + ' · ' + a.Industry);
}

System.debug('Accounts read: ' + accounts.size());

List<Opportunity> bigDeals = [
    SELECT Id, Name, Amount, CloseDate
    FROM Opportunity
    WHERE IsClosed = false
      AND Amount > 50000
      AND CloseDate = THIS_QUARTER
    ORDER BY Amount DESC
    LIMIT 10
];

for (Opportunity o : bigDeals) {
    System.debug(o.Name + ' · ' + o.Amount);
}`,
    },
    checks: [
      {
        id: "m03-l01-c1",
        label: { es: "La consulta se guarda en una List<Account> llamada accounts", en: "The query is stored in a List<Account> called accounts" },
        rule: {
          op: "match",
          pattern: "List\\s*<\\s*Account\\s*>\\s+accounts\\s*=\\s*\\[\\s*SELECT\\b",
        },
        onFail: { es: "Declara List<Account> accounts = [SELECT ... ];", en: "Declare List<Account> accounts = [SELECT ... ];" },
        otter: {
          es: "El resultado de un informe son filas; el de una consulta, una lista de registros: List<Account> accounts = [SELECT ... ];",
          en: "A report's result is rows; a query's result is a list of records: List<Account> accounts = [SELECT ... ];",
        },
      },
      {
        id: "m03-l01-c2",
        label: { es: "El SELECT pide Id, Name e Industry FROM Account", en: "The SELECT asks for Id, Name and Industry FROM Account" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "SELECT[^\\]]*\\bId\\b[^\\]]*FROM\\s+Account\\b",
            },
            {
              op: "match",
              pattern: "SELECT[^\\]]*\\bName\\b[^\\]]*FROM\\s+Account\\b",
            },
            {
              op: "match",
              pattern: "SELECT[^\\]]*\\bIndustry\\b[^\\]]*FROM\\s+Account\\b",
            },
          ],
        },
        onFail: {
          es: "Los tres campos van en el SELECT, antes de FROM Account. Si no pides Industry, no podrás leerlo.",
          en: "All three fields go in the SELECT, before FROM Account. If you do not ask for Industry, you cannot read it.",
        },
        otter: {
          es: "Los tres campos van en el SELECT, como las columnas de tu informe, antes de FROM Account. Si no añades la columna Industry no la verás: en Apex, leer un campo que no pediste da error.",
          en: "The three fields go in the SELECT, like your report columns, before FROM Account. If you do not add the Industry column you will not see it: in Apex, reading a field you did not ask for gives an error.",
        },
      },
      {
        id: "m03-l01-c3",
        label: { es: "Un for-each recorre accounts", en: "A for-each loops over accounts" },
        rule: {
          op: "match",
          pattern: "for\\s*\\(\\s*Account\\s+\\w+\\s*:\\s*accounts\\s*\\)",
        },
        onFail: { es: "Recorre la lista con for (Account a : accounts) { ... }", en: "Loop the list with for (Account a : accounts) { ... }" },
        otter: {
          es: "Ahora recorres las filas de tu informe, igual que con el Loop de Flow: for (Account a : accounts) { ... }",
          en: "Now you walk through your report's rows, just like the Flow Loop: for (Account a : accounts) { ... }",
        },
      },
      {
        id: "m03-l01-c4",
        label: { es: "Dentro del bucle se muestran el nombre y el sector", en: "Inside the loop, name and industry are shown" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "System\\.debug\\([^;]*\\.Name\\b[^;]*\\)\\s*;",
            },
            {
              op: "match",
              pattern: "System\\.debug\\([^;]*\\.Industry\\b[^;]*\\)\\s*;",
            },
          ],
        },
        onFail: { es: "Usa System.debug con a.Name y a.Industry (pueden ir en la misma línea).", en: "Use System.debug with a.Name and a.Industry (they can go on the same line)." },
        otter: {
          es: "Dentro del bucle muestra cada fila con sus dos columnas: System.debug con a.Name y a.Industry, en la misma línea si quieres.",
          en: "Inside the loop, show each row with its two columns: System.debug with a.Name and a.Industry, on the same line if you like.",
        },
      },
      {
        id: "m03-l01-c5",
        label: { es: "Se muestra cuántas cuentas hay", en: "The number of accounts is shown" },
        rule: {
          op: "match",
          pattern: "accounts\\.size\\(\\s*\\)",
        },
        onFail: { es: "Las listas saben cuántos elementos tienen: accounts.size().", en: "Lists know how many elements they hold: accounts.size()." },
        otter: {
          es: "El total de filas, el Record Count del informe, lo da la propia lista: accounts.size().",
          en: "The total number of rows, the report's Record Count, comes from the list itself: accounts.size().",
        },
        onPass: {
          es: "Consulta, recorrido y recuento: el esqueleto de casi todo el código que lee datos.",
          en: "Query, loop and count: the skeleton of almost all code that reads data.",
        },
      },
      {
        id: "m03-l02-c1",
        label: { es: "El SELECT trae Amount y CloseDate", en: "The SELECT brings Amount and CloseDate" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "SELECT[^\\]]*\\bAmount\\b[^\\]]*FROM\\s+Opportunity",
            },
            {
              op: "match",
              pattern: "SELECT[^\\]]*\\bCloseDate\\b[^\\]]*FROM\\s+Opportunity",
            },
          ],
        },
        onFail: { es: "Vas a leer el importe y la fecha: pídelos en el SELECT.", en: "You will read the amount and the date: ask for them in the SELECT." },
        otter: {
          es: "Vas a leer el importe y la fecha, así que son columnas de tu informe: pídelos en el SELECT.",
          en: "You are going to read the amount and the date, so they are columns of your report: ask for them in the SELECT.",
        },
      },
      {
        id: "m03-l02-c2",
        label: { es: "Filtra abiertas, > 50.000 y este trimestre", en: "Filters open, > 50,000 and this quarter" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "WHERE[^\\]]*IsClosed\\s*=\\s*false",
            },
            {
              op: "match",
              pattern: "WHERE[^\\]]*Amount\\s*>\\s*50000\\b",
            },
            {
              op: "match",
              pattern: "WHERE[^\\]]*CloseDate\\s*=\\s*THIS_QUARTER\\b",
            },
          ],
        },
        onFail: {
          es: "Las tres condiciones van en el WHERE unidas con AND: IsClosed = false, Amount > 50000 y CloseDate = THIS_QUARTER.",
          en: "All three conditions go in the WHERE joined with AND: IsClosed = false, Amount > 50000 and CloseDate = THIS_QUARTER.",
        },
        otter: {
          es: "Son tres filtros de informe unidos con AND: IsClosed = false, Amount > 50000 y CloseDate = THIS_QUARTER, todos en el WHERE.",
          en: "They are three report filters joined with AND: IsClosed = false, Amount > 50000 and CloseDate = THIS_QUARTER, all in the WHERE.",
        },
      },
      {
        id: "m03-l02-c3",
        label: { es: "No escribe fechas a mano", en: "No hand-typed dates" },
        rule: {
          op: "absent",
          pattern: "\\d{4}-\\d{2}-\\d{2}",
        },
        onFail: {
          es: "Una fecha escrita a mano deja de valer el trimestre que viene. Usa el literal THIS_QUARTER.",
          en: "A hand-typed date stops working next quarter. Use the THIS_QUARTER literal.",
        },
        otter: {
          es: "Una fecha escrita a mano es como un filtro de informe con fechas fijas: el trimestre que viene ya no vale. Usa el literal THIS_QUARTER, tu filtro relativo «Este trimestre».",
          en: "A hand-typed date is like a report filter with fixed dates: next quarter it is no longer valid. Use the THIS_QUARTER literal, your relative «This quarter» filter.",
        },
      },
      {
        id: "m03-l02-c4",
        label: { es: "Ordena por importe descendente y limita a 10, en ese orden", en: "Sorts by amount descending and caps at 10, in that order" },
        rule: {
          op: "match",
          pattern: "ORDER\\s+BY\\s+Amount\\s+DESC[^\\]]*LIMIT\\s+10\\b",
        },
        onFail: { es: "Después del WHERE: ORDER BY Amount DESC y, al final, LIMIT 10.", en: "After the WHERE: ORDER BY Amount DESC and, last, LIMIT 10." },
        otter: {
          es: "Es como ordenar la columna de importe de mayor a menor y mostrar solo las 10 primeras filas: ORDER BY Amount DESC y, al final, LIMIT 10.",
          en: "It is like sorting the amount column from highest to lowest and showing only the first 10 rows: ORDER BY Amount DESC and, at the end, LIMIT 10.",
        },
      },
      {
        id: "m03-l02-c5",
        label: { es: "Recorre bigDeals y muestra nombre e importe", en: "Loops bigDeals and shows name and amount" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "for\\s*\\(\\s*Opportunity\\s+\\w+\\s*:\\s*bigDeals\\s*\\)",
            },
            {
              op: "match",
              pattern: "System\\.debug\\([^;]*\\.Name\\b[^;]*\\.Amount\\b[^;]*\\)|System\\.debug\\([^;]*\\.Amount\\b[^;]*\\.Name\\b[^;]*\\)",
            },
          ],
        },
        onFail: {
          es: "for (Opportunity o : bigDeals) { System.debug(o.Name + ' · ' + o.Amount); }",
          en: "for (Opportunity o : bigDeals) { System.debug(o.Name + ' · ' + o.Amount); }",
        },
        otter: {
          es: "Recorre las filas y muestra sus dos columnas: for (Opportunity o : bigDeals) { System.debug(o.Name + ' · ' + o.Amount); }",
          en: "Walk the rows and show their two columns: for (Opportunity o : bigDeals) { System.debug(o.Name + ' · ' + o.Amount); }",
        },
        onPass: { es: "La base de datos filtra, ordena y corta: a tu código solo llegan 10 filas.", en: "The database filters, sorts and cuts: only 10 rows reach your code." },
      },
    ],
    rubric: [
      {
        es: "Si mañana Customer Success también quiere el teléfono, ¿qué dos líneas cambias?",
        en: "If tomorrow Customer Success also wants the phone number, which two lines do you change?",
      },
      {
        es: "Si la directora pide «también las de más de 50.000 del trimestre que viene», ¿qué cambias y qué queda igual?",
        en: "If the director asks for “also the ones over 50,000 next quarter”, what do you change and what stays the same?",
      },
    ],
    outro: {
      es: "Ya le pides datos a la org como montas un informe: objeto, columnas, filtros, orden y tope, con fechas relativas. En la tarea 2 las oportunidades dejan de vivir solas: cada cuenta con su propietario, sus contactos y su negocio abierto.",
      en: "You now ask the org for data the way you build a report: object, columns, filters, order and cap, with relative dates. In task 2 the opportunities stop living alone: each account with its owner, its contacts and its open business.",
    },
    voice: "otter",
  },
};
