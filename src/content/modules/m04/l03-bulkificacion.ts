import type { Lesson } from "@/lib/types";

export const l03Bulkificacion: Lesson = {
  id: "m04-l03",
  slug: "bulkificacion",
  n: 2,
  kind: "lesson",
  minutes: 35,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 1", en: "Remember? · Review of lesson 1" },
    prompt: { es: "Con Database.insert(leads, false), si uno de 200 falla, ¿qué pasa?", en: "With Database.insert(leads, false), if one out of 200 fails, what happens?" },
    options: [
      { es: "Se guardan los 199 buenos y el error queda en su SaveResult", en: "The 199 good ones are saved and the error stays in its SaveResult" },
      { es: "No se guarda ninguno", en: "None is saved" },
      { es: "Se lanza una DmlException", en: "A DmlException is thrown" },
    ],
    answer: 0,
    explain: {
      es: "Con allOrNone en false se guarda lo que se puede y te cuenta el resto, como Data Loader.",
      en: "With allOrNone set to false, whatever can be saved is saved and you are told about the rest, like Data Loader.",
    },
  },
  title: { es: "Bulkificación y governor limits", en: "Bulkification and governor limits" },
  summary: {
    es: "Los registros llegan de 200 en 200: la receta para que el código aguante (juntar, consultar una vez, trabajar en memoria, guardar una vez) y el presupuesto que la plataforma te da por transacción, cómo se mide y por qué no se puede capturar.",
    en: "Records arrive 200 at a time: the recipe for code that holds up (gather, query once, work in memory, save once) and the budget the platform gives you per transaction, how to measure it and why it cannot be caught.",
  },
  analogy: { es: "El «Batch size» de Data Loader y el correo de «Too many SOQL queries» de un Flow", en: "Data Loader's “Batch size” and a Flow's “Too many SOQL queries” email" },
  objectives: [
    {
      es: "Reconocer consultas y DML dentro de bucles y explicar por qué fallan con volumen.",
      en: "Spot queries and DML inside loops and explain why they fail at volume.",
    },
    {
      es: "Aplicar la receta juntar → consultar una vez → trabajar en memoria → guardar una vez.",
      en: "Apply the recipe gather → query once → work in memory → save once.",
    },
    { es: "Explicar por qué existen los governor limits y qué es una transacción.", en: "Explain why governor limits exist and what a transaction is." },
    { es: "Recordar los límites que más se tocan: consultas, filas, DML, CPU y heap.", en: "Remember the limits most often hit: queries, rows, DML, CPU and heap." },
    { es: "Medir el consumo con la clase Limits.", en: "Measure consumption with the Limits class." },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "Casi todo el código de este curso funciona con un registro. La pregunta que separa el código de práctica del código de producción es otra: ¿funciona con doscientos a la vez? En Salesforce, esa pregunta no es teórica, porque doscientos a la vez es lo normal.",
        en: "Almost all the code in this course works with one record. The question that separates practice code from production code is a different one: does it work with two hundred at once? In Salesforce, that question is not theoretical, because two hundred at once is normal.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Yo lo vi por primera vez en Data Loader, en Settings: un «Batch size» que por defecto es 200. Cuando cargas 10.000 oportunidades, Salesforce las guarda en [[lote|lotes]] de 200, y cada lote es una transacción: tus triggers y flows reciben 200 registros de golpe, no uno. Lo mismo pasa con una actualización masiva desde una list view o con una integración. Tu código tiene que estar escrito pensando en ese lote.",
        en: "I first saw it in Data Loader, under Settings: a «Batch size» that defaults to 200. When you load 10,000 opportunities, Salesforce saves them in [[lote|batches]] of 200, and each batch is one transaction: your triggers and flows receive 200 records at once, not one. The same happens with a mass update from a list view or with an integration. Your code has to be written with that batch in mind.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "El código que funciona… hasta que no", en: "The code that works… until it does not" },
    },
    {
      type: "livecode",
      parts: [
        {
          file: { es: "Dentro del bucle", en: "Inside the loop" },
          code: {
            es: `List<Opportunity> wonToday = [
    SELECT AccountId FROM Opportunity
    WHERE IsWon = true AND CloseDate = TODAY
];
for (Opportunity o : wonToday) {
    Account acc = [SELECT Id FROM Account
                   WHERE Id = :o.AccountId];
    acc.Rating = 'Hot';
    update acc;
}`,
            en: `List<Opportunity> wonToday = [
    SELECT AccountId FROM Opportunity
    WHERE IsWon = true AND CloseDate = TODAY
];
for (Opportunity o : wonToday) {
    Account acc = [SELECT Id FROM Account
                   WHERE Id = :o.AccountId];
    acc.Rating = 'Hot';
    update acc;
}`,
          },
        },
        {
          file: { es: "Fuera del bucle", en: "Outside the loop" },
          code: {
            es: `// wonToday: la misma consulta de antes
Set<Id> accountIds = new Set<Id>();
for (Opportunity o : wonToday) {
    accountIds.add(o.AccountId);
}

List<Account> accounts = [
    SELECT Id FROM Account WHERE Id IN :accountIds];

for (Account a : accounts) {
    a.Rating = 'Hot';
}
update accounts;`,
            en: `// wonToday: the same query as before
Set<Id> accountIds = new Set<Id>();
for (Opportunity o : wonToday) {
    accountIds.add(o.AccountId);
}

List<Account> accounts = [
    SELECT Id FROM Account WHERE Id IN :accountIds];

for (Account a : accounts) {
    a.Rating = 'Hot';
}
update accounts;`,
          },
        },
      ],
      panel: { es: "En memoria y en el contador de límites", en: "In memory and on the limits counter" },
      steps: [
        {
          title: { es: "Las ganadas de hoy", en: "Today's won deals" },
          text: {
            es: "Es cierre de trimestre: vuelven 150 oportunidades. De momento, una sola consulta.",
            en: "It is quarter end: 150 opportunities come back. So far, a single query.",
          },
          at: [0, 1, 4],
          objects: [
            {
              name: { es: "Consultas", en: "Queries" },
              fields: [
                { name: { es: "de 100", en: "of 100" }, value: { es: "", en: "" } },
              ],
              result: { es: "1", en: "1" },
            },
            {
              name: "DML",
              fields: [
                { name: { es: "de 150", en: "of 150" }, value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
          ],
        },
        {
          title: { es: "Primera vuelta", en: "First lap" },
          text: {
            es: "Una consulta y un update más. En tu prueba, con una oportunidad ganada a mano, funciona de maravilla.",
            en: "One more query and one more update. In your test, with one deal won by hand, it works beautifully.",
          },
          at: [0, 6, 9],
          objects: [
            {
              name: { es: "Consultas", en: "Queries" },
              fields: [
                { name: { es: "de 100", en: "of 100" }, value: { es: "", en: "" } },
              ],
              result: { es: "2", en: "2" },
            },
            {
              name: "DML",
              fields: [
                { name: { es: "de 150", en: "of 150" }, value: { es: "", en: "" } },
              ],
              result: { es: "1", en: "1" },
            },
          ],
        },
        {
          title: { es: "Te toca: ¿llega al final?", en: "Your turn: does it get to the end?" },
          text: {
            es: "Quedan 149 vueltas, cada una con su consulta. ¿En qué consulta se detiene?",
            en: "149 laps to go, each with its own query. At which query does it stop?",
          },
          at: [0, 5, 7],
          guess: {
            options: ["101", "150", "151"],
            answer: 0,
            right: { es: "Eso es: el tope son 100. Salta una LimitException, nadie puede capturarla y se deshace todo lo que había hecho la transacción.", en: "That is it: the cap is 100. A LimitException is thrown, nobody can catch it, and everything the transaction had done is undone." },
            wrong: { es: "En la 101: el tope son 100. Salta una LimitException y se deshace todo.", en: "At 101: the cap is 100. A LimitException is thrown and everything is undone." },
          },
          objects: [
            {
              name: { es: "Consultas", en: "Queries" },
              fields: [
                { name: { es: "de 100", en: "of 100" }, value: { es: "", en: "" } },
              ],
              result: { es: "101: se detiene", en: "101: it stops" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
        {
          title: { es: "1. Juntar los Ids", en: "1. Gather the Ids" },
          text: {
            es: "El mismo trabajo, en otro orden. El bucle solo recoge Ids en un Set, que descarta los repetidos, y no gasta nada.",
            en: "The same work, in another order. The loop only collects Ids in a Set, which drops repeats, and it costs nothing.",
          },
          at: [1, 2, 5],
          objects: [
            {
              name: "Set<Id>",
              refs: ["accountIds"],
              fields: [
                { name: "001A", value: { es: "", en: "" } },
                { name: "001B", value: { es: "", en: "" } },
                { name: "…", value: { es: "", en: "" } },
              ],
            },
            {
              name: { es: "Consultas", en: "Queries" },
              fields: [
                { name: { es: "de 100", en: "of 100" }, value: { es: "", en: "" } },
              ],
              result: { es: "1", en: "1" },
            },
            {
              name: "DML",
              fields: [
                { name: { es: "de 150", en: "of 150" }, value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
          ],
        },
        {
          title: { es: "2. Consultar una vez", en: "2. Query once" },
          text: {
            es: "Todas las cuentas en un solo viaje, con IN.",
            en: "All the accounts in a single trip, with IN.",
          },
          at: [1, 7, 8],
          objects: [
            {
              name: "List<Account>",
              refs: ["accounts"],
              fields: [
                { name: "001A", value: { es: "", en: "" } },
                { name: "001B", value: { es: "", en: "" } },
                { name: "…", value: { es: "", en: "" } },
              ],
            },
            {
              name: { es: "Consultas", en: "Queries" },
              fields: [
                { name: { es: "de 100", en: "of 100" }, value: { es: "", en: "" } },
              ],
              result: { es: "2", en: "2" },
            },
            {
              name: "DML",
              fields: [
                { name: { es: "de 150", en: "of 150" }, value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
          ],
        },
        {
          title: { es: "3. Trabajar en memoria", en: "3. Work in memory" },
          text: {
            es: "Cambiar los registros de la lista no toca la base de datos: el contador no se mueve.",
            en: "Changing the records in the list does not touch the database: the counter does not move.",
          },
          at: [1, 10, 12],
          objects: [
            {
              name: "List<Account>",
              refs: ["accounts"],
              fields: [
                { name: "001A", value: { es: "Hot", en: "Hot" }, fresh: true },
                { name: "001B", value: { es: "Hot", en: "Hot" }, fresh: true },
                { name: "…", value: { es: "", en: "" } },
              ],
            },
            {
              name: { es: "Consultas", en: "Queries" },
              fields: [
                { name: { es: "de 100", en: "of 100" }, value: { es: "", en: "" } },
              ],
              result: { es: "2", en: "2" },
            },
            {
              name: "DML",
              fields: [
                { name: { es: "de 150", en: "of 150" }, value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
          ],
        },
        {
          title: { es: "4. Guardar una vez", en: "4. Save once" },
          text: {
            es: "Dos consultas y un DML. Con 3 oportunidades y con 200: exactamente lo mismo.",
            en: "Two queries and one DML. With 3 opportunities and with 200: exactly the same.",
          },
          at: [1, 13, 13],
          objects: [
            {
              name: "List<Account>",
              refs: ["accounts"],
              fields: [
                { name: "001A", value: { es: "Hot", en: "Hot" } },
                { name: "001B", value: { es: "Hot", en: "Hot" } },
                { name: "…", value: { es: "", en: "" } },
              ],
            },
            {
              name: { es: "Consultas", en: "Queries" },
              fields: [
                { name: { es: "de 100", en: "of 100" }, value: { es: "", en: "" } },
              ],
              result: { es: "2", en: "2" },
            },
            {
              name: "DML",
              fields: [
                { name: { es: "de 150", en: "of 150" }, value: { es: "", en: "" } },
              ],
              result: { es: "1", en: "1" },
            },
          ],
        },
      ],
    },
    {
      type: "p",
      text: {
        es: "La primera versión, con la consulta dentro del bucle, pasa cualquier prueba hecha a mano, porque a mano ganas una oportunidad cada vez. El día que Ventas cierra el trimestre con una carga masiva, falla. Y falla entero: la [[governor-limits|LimitException]] no se puede capturar, así que se deshace todo lo que había hecho la transacción, incluido lo que guardaron los flows.",
        en: "The first version, with the query inside the loop, passes any test done by hand, because by hand you win one opportunity at a time. The day Sales closes the quarter with a mass load, it fails. And it fails completely: the [[governor-limits|LimitException]] cannot be caught, so everything the transaction had done is undone, including what the flows saved.",
      },
    },
    {
      type: "diagram",
      id: "m04-bulk",
      caption: {
        es: "Mueve el número de oportunidades y cambia de versión: una hace un viaje a la base de datos por registro; la otra, dos viajes para todos.",
        en: "Move the number of opportunities and switch versions: one makes a trip to the database per record; the other, two trips for all of them.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Flow te enseñó esto primero", en: "Flow taught you this first" },
      text: {
        es: "Yo aprendí esto en Flow antes que en Apex: dentro del Loop no pones Update Records; pones un Assignment que añade el registro a una variable de colección, y después del Loop, un único Update Records con esa colección. Si alguna vez lo hiciste así, ya sabes [[bulkificacion|bulkificar]]. La diferencia es que Flow Builder te avisa de algunos de estos errores, mientras que en Apex la responsabilidad es tuya.",
        en: "I learnt this in Flow before Apex: inside the Loop you do not put Update Records; you put an Assignment that adds the record to a collection variable, and after the Loop, a single Update Records with that collection. If you ever did it that way, you already know how to [[bulkificacion|bulkify]]. The difference is that Flow Builder warns you about some of these mistakes, whereas in Apex the responsibility is yours.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "¿Y por qué no un Flow? Aquí Flow habría acertado solo", en: "Why not a Flow? Here Flow would have got it right on its own" },
      text: {
        es: "Te debo una confesión: un flow desencadenado por registro que actualiza la cuenta de cada oportunidad ganada habría aguantado el cierre de trimestre, porque Salesforce junta en un solo guardado los Update Records de las interviews del mismo lote. Apex no hace eso por ti: si tu código guarda dentro del bucle, guarda 180 veces. Bulkificar en Apex es responsabilidad tuya, y por eso existe esta lección.",
        en: "I owe you a confession: a record-triggered flow that updates each won opportunity's account would have survived the quarter close, because Salesforce merges the Update Records of the interviews in the same batch into one save. Apex does not do that for you: if your code saves inside the loop, it saves 180 times. Bulkifying in Apex is your job, and that is why this lesson exists.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "La trampa del Id duplicado", en: "The duplicate Id trap" },
    },
    {
      type: "p",
      text: {
        es: "Si dos oportunidades ganadas son de la misma cuenta y vas añadiendo cuentas a una List dentro del bucle, la lista acaba con la misma cuenta dos veces. update de una lista con Ids repetidos falla con «Duplicate id in list». Por eso el paso 1 usa un Set: guarda cada Id una sola vez. Si además necesitas ir modificando los registros mientras recorres, usa un Map<Id, Account>: put con la misma clave sustituye en lugar de duplicar, y al final haces update mapa.values().",
        en: "If two won opportunities belong to the same account and you keep adding accounts to a List inside the loop, the list ends up with the same account twice. An update of a list with repeated Ids fails with “Duplicate id in list”. That is why step 1 uses a Set: it keeps each Id only once. If you also need to modify records as you go, use a Map<Id, Account>: put with the same key replaces instead of duplicating, and at the end you do update map.values().",
      },
    },
    {
      type: "code",
      code: {
        es: `Map<Id, Account> toUpdate = new Map<Id, Account>();
for (Opportunity o : wonToday) {
    toUpdate.put(o.AccountId, new Account(Id = o.AccountId, Rating = 'Hot'));
}
update toUpdate.values();   // cada cuenta una sola vez, sin haberla consultado`,
        en: `Map<Id, Account> toUpdate = new Map<Id, Account>();
for (Opportunity o : wonToday) {
    toUpdate.put(o.AccountId, new Account(Id = o.AccountId, Rating = 'Hot'));
}
update toUpdate.values();   // each account once, without having queried it`,
      },
      caption: {
        es: "Aquí ni siquiera hace falta consultar: el update sin consulta de la lección 1, combinado con el Map del Módulo 1.",
        en: "Here there is not even a need to query: lesson 1's update without a query, combined with Module 1's Map.",
      },
    },
    {
      type: "h",
      text: { es: "Cómo detectar código sin bulkificar", en: "How to spot unbulkified code" },
    },
    {
      type: "list",
      items: [
        { es: "Un corchete de consulta [SELECT … ] dentro de las llaves de un for o de un while.", en: "A query bracket [SELECT … ] inside the braces of a for or a while." },
        {
          es: "insert, update, delete o upsert dentro de un bucle, o Database.insert/update llamados dentro.",
          en: "insert, update, delete or upsert inside a loop, or Database.insert/update called inside.",
        },
        {
          es: "Un método que recibe un solo registro (Account acc) y hace una consulta o un DML, llamado desde un bucle. Es el mismo error escondido un nivel más abajo: los métodos bien diseñados reciben listas.",
          en: "A method that takes a single record (Account acc) and does a query or DML, called from a loop. It is the same mistake hidden one level down: well-designed methods take lists.",
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      fold: true,
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "El formulario de facturas del libro crea un objeto DatosBDproductos y abre una conexión nueva cada vez que pulsas «Agregar», y su método grabar recorre toda la tabla antes de insertar un solo producto. En una aplicación de escritorio con un usuario, eso solo es lento. En Salesforce, donde un mismo guardado puede traer 200 registros y los límites se cuentan por transacción, ese estilo de «un viaje a la base de datos por cada cosa» es exactamente lo que la bulkificación prohíbe.",
        en: "The book's invoice form creates a DatosBDproductos object and opens a new connection every time you press “Add”, and its grabar method walks the whole table before inserting a single product. In a single-user desktop app, that is merely slow. In Salesforce, where one save can bring 200 records and limits are counted per transaction, that “one trip to the database per thing” style is exactly what bulkification forbids.",
      },
    },
    {
      type: "h",
      text: { es: "Governor limits: qué se cuenta y por qué", en: "Governor limits: what is counted and why" },
    },
    {
      type: "p",
      text: {
        es: "Has oído hablar de los [[governor-limits|governor limits]] desde el Módulo 1. Ya tienes todo lo necesario para entenderlos de verdad: sabes qué es una consulta, qué es un DML y por qué un bucle puede multiplicarlos. Esta lección pone los números encima de la mesa.",
        en: "You have heard about [[governor-limits|governor limits]] since Module 1. You now have everything you need to really understand them: you know what a query is, what a DML is and why a loop can multiply them. This lesson puts the numbers on the table.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Ya te has cruzado con ellos", en: "You have already run into them" },
      text: {
        es: "A mí me llegó más de una vez el correo «An error occurred with your … flow» con el texto «Too many SOQL queries: 101» o «Too many DML statements: 151». Si a ti también, ya conoces un governor limit. El Flow no tenía un fallo de lógica: hizo más viajes a la base de datos de los que la transacción permite. Apex juega exactamente con las mismas reglas, y con el mismo contador.",
        en: "More than once I got the «An error occurred with your … flow» email with the text «Too many SOQL queries: 101» or «Too many DML statements: 151». If you did too, you already know a governor limit. The Flow had no logic bug: it made more trips to the database than the transaction allows. Apex plays by exactly the same rules, with the same counter.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Por qué existen", en: "Why they exist" },
    },
    {
      type: "p",
      text: {
        es: "Tu org no tiene servidores propios: comparte la infraestructura con miles de otras empresas. Es lo que Salesforce llama arquitectura [[multitenant]]. Si un código mal escrito de otra empresa pudiera acaparar la base de datos durante diez minutos, tu org se volvería lenta sin que tú hubieras hecho nada. Los governor limits son el reparto justo: cada transacción recibe un presupuesto, y quien lo supera se detiene sin molestar a los demás.",
        en: "Your org has no servers of its own: it shares infrastructure with thousands of other companies. This is what Salesforce calls a [[multitenant]] architecture. If another company's badly written code could hog the database for ten minutes, your org would slow down without you having done anything. Governor limits are the fair share: every transaction gets a budget, and whoever exceeds it is stopped without bothering anyone else.",
      },
    },
    {
      type: "h",
      text: { es: "Qué es exactamente una transacción", en: "What exactly a transaction is" },
    },
    {
      type: "p",
      text: {
        es: "Una [[transaccion|transacción]] es todo lo que ocurre a raíz de un mismo guardado: el trigger, los flows desencadenados por registro, las reglas de validación, las actualizaciones de campo, otros triggers que esos cambios disparen… Todo comparte el mismo presupuesto. Por eso tu trigger puede fallar por culpa de consultas que hizo un flow antes que él, y al revés. Los límites no son de tu código: son del guardado entero.",
        en: "A [[transaccion|transaction]] is everything that happens as a result of one single save: the trigger, the record-triggered flows, the validation rules, the field updates, other triggers those changes fire… All of it shares the same budget. That is why your trigger can fail because of queries a flow made before it, and vice versa. The limits are not your code's: they belong to the whole save.",
      },
    },
    {
      type: "h",
      text: { es: "Los que vas a tocar primero", en: "The ones you will hit first" },
    },
    {
      type: "table",
      head: [
        { es: "Límite por transacción", en: "Per-transaction limit" },
        { es: "Síncrono", en: "Synchronous" },
        { es: "Asíncrono (Módulo 9)", en: "Asynchronous (Module 9)" },
        { es: "Qué lo gasta", en: "What spends it" },
      ],
      rows: [
        [
          { es: "Consultas SOQL", en: "SOQL queries" },
          { es: "100", en: "100" },
          { es: "200", en: "200" },
          { es: "Cada [SELECT …] y cada Get Records", en: "Every [SELECT …] and every Get Records" },
        ],
        [
          { es: "Filas devueltas por SOQL", en: "Rows returned by SOQL" },
          { es: "50.000", en: "50,000" },
          { es: "50.000", en: "50,000" },
          { es: "La suma de filas de todas las consultas", en: "The sum of rows from all queries" },
        ],
        [
          { es: "Instrucciones DML", en: "DML statements" },
          { es: "150", en: "150" },
          { es: "150", en: "150" },
          { es: "Cada insert/update/delete/upsert, tenga 1 o 200 registros", en: "Every insert/update/delete/upsert, whether 1 or 200 records" },
        ],
        [
          { es: "Filas procesadas por DML", en: "Rows processed by DML" },
          { es: "10.000", en: "10,000" },
          { es: "10.000", en: "10,000" },
          { es: "La suma de registros de todos los DML", en: "The sum of records across all DML" },
        ],
        [
          { es: "Tiempo de CPU", en: "CPU time" },
          { es: "10 s", en: "10 s" },
          { es: "60 s", en: "60 s" },
          { es: "Bucles, cálculos, flows, fórmulas…", en: "Loops, calculations, flows, formulas…" },
        ],
        [
          { es: "Memoria (heap)", en: "Memory (heap)" },
          { es: "6 MB", en: "6 MB" },
          { es: "12 MB", en: "12 MB" },
          { es: "Listas, mapas y objetos que guardas", en: "Lists, maps and objects you hold" },
        ],
        [
          { es: "Búsquedas SOSL", en: "SOSL searches" },
          { es: "20", en: "20" },
          { es: "20", en: "20" },
          { es: "Cada [FIND …]", en: "Every [FIND …]" },
        ],
      ],
    },
    {
      type: "diagram",
      id: "m04-limits",
      caption: {
        es: "Avanza línea a línea y mira qué contador sube con cada una: son los mismos que verás al final de cada log. La barra que se acerca al final es la que tienes que vigilar.",
        en: "Step through line by line and watch which counter each one raises: they are the same ones you will see at the end of every log. The bar approaching its end is the one to watch.",
      },
    },
    {
      type: "p",
      text: {
        es: "Fíjate en la diferencia entre instrucciones y filas. Un update de una lista de 200 cuentas es 1 instrucción DML y 200 filas. Por eso la bulkificación que acabas de ver funciona: no reduce los registros que guardas, reduce los viajes. 150 viajes se acaban enseguida; 10.000 filas dan para mucho.",
        en: "Notice the difference between statements and rows. An update of a list of 200 accounts is 1 DML statement and 200 rows. That is why the bulkification you have just seen works: it does not reduce the records you save, it reduces the trips. 150 trips run out fast; 10,000 rows go a long way.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "LimitException no se puede capturar", en: "LimitException cannot be caught" },
      text: {
        es: "Cuando se supera un límite, Salesforce lanza System.LimitException y detiene la transacción en seco. A diferencia de otros errores, no hay try/catch que la atrape (lo verás en el Módulo 8). Todo lo que la transacción había guardado se deshace. La única defensa es no llegar: bulkificar y medir.",
        en: "When a limit is exceeded, Salesforce throws System.LimitException and stops the transaction dead. Unlike other errors, no try/catch can catch it (you will see this in Module 8). Everything the transaction had saved is undone. The only defence is not getting there: bulkify and measure.",
      },
    },
    {
      type: "h",
      text: { es: "Medir: la clase Limits", en: "Measuring: the Limits class" },
    },
    {
      type: "code",
      code: {
        es: `System.debug('Consultas: ' + Limits.getQueries() + ' de ' + Limits.getLimitQueries());
System.debug('DML: '       + Limits.getDmlStatements() + ' de ' + Limits.getLimitDmlStatements());
System.debug('Filas DML: ' + Limits.getDmlRows() + ' de ' + Limits.getLimitDmlRows());
System.debug('CPU (ms): '  + Limits.getCpuTime() + ' de ' + Limits.getLimitCpuTime());`,
        en: `System.debug('Queries: '   + Limits.getQueries() + ' of ' + Limits.getLimitQueries());
System.debug('DML: '       + Limits.getDmlStatements() + ' of ' + Limits.getLimitDmlStatements());
System.debug('DML rows: '  + Limits.getDmlRows() + ' of ' + Limits.getLimitDmlRows());
System.debug('CPU (ms): '  + Limits.getCpuTime() + ' of ' + Limits.getLimitCpuTime());`,
      },
      caption: {
        es: "Cada límite tiene su pareja: getX() dice cuánto llevas gastado y getLimitX() cuánto tienes. Son métodos static: no hace falta crear nada (Módulo 5).",
        en: "Each limit has its pair: getX() says how much you have spent and getLimitX() how much you have. They are static methods: no need to create anything (Module 5).",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Leer el log como un Admin con lupa", en: "Reading the log like an Admin with a magnifying glass" },
      text: {
        es: "Mi truco cuando un Flow fallaba por límites: ir al final del debug log. Ahí hay un bloque LIMIT_USAGE_FOR_NS con todos los contadores: «Number of SOQL queries: 3 out of 100». Ese bloque te dice quién se come el presupuesto. Es la misma información que la clase Limits, pero al final en lugar de en el momento que tú elijas.",
        en: "My trick when a Flow failed on limits: go to the end of the debug log. There is a LIMIT_USAGE_FOR_NS block with every counter: «Number of SOQL queries: 3 out of 100». That block tells you who is eating the budget. It is the same information as the Limits class, but at the end instead of at the moment you choose.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: di los cuatro pasos de la receta. ¿Por qué el paso 1 usa un Set y no una List? ¿Cuántas consultas y cuántas instrucciones DML tienes en una transacción síncrona? Y un update de 300 contactos, ¿cuántas instrucciones y cuántas filas gasta?",
        en: "Without looking up: name the four steps of the recipe. Why does step 1 use a Set and not a List? How many queries and DML statements do you get in a synchronous transaction? And an update of 300 contacts, how many statements and rows does it spend?",
      },
    },
  ],
  quiz: [
    {
      id: "m04-l03-q1",
      kind: "single",
      prompt: {
        es: "Un usuario carga 1.000 contactos con Data Loader con el tamaño de lote por defecto. ¿Cuántos registros recibe cada ejecución de tu trigger?",
        en: "A user loads 1,000 contacts with Data Loader using the default batch size. How many records does each run of your trigger receive?",
      },
      options: [
        { es: "Hasta 200", en: "Up to 200" },
        { es: "1", en: "1" },
        { es: "1.000", en: "1,000" },
      ],
      answer: 0,
      explain: {
        es: "Lotes de 200: cinco transacciones de 200 registros cada una. Tu código tiene que aguantar 200 a la vez.",
        en: "Batches of 200: five transactions of 200 records each. Your code must cope with 200 at once.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m04-l03-q2",
      kind: "single",
      prompt: { es: "¿Cuántas consultas SOQL lanza este código con 80 casos?", en: "How many SOQL queries does this code run with 80 cases?" },
      code: {
        es: `List<Case> cases = [SELECT Id, ContactId FROM Case WHERE Status = 'New'];
for (Case c : cases) {
    Contact ct = [SELECT Email FROM Contact WHERE Id = :c.ContactId];
}`,
        en: `List<Case> cases = [SELECT Id, ContactId FROM Case WHERE Status = 'New'];
for (Case c : cases) {
    Contact ct = [SELECT Email FROM Contact WHERE Id = :c.ContactId];
}`,
      },
      options: [
        { es: "81", en: "81" },
        { es: "2", en: "2" },
        { es: "80", en: "80" },
      ],
      answer: 0,
      explain: {
        es: "Una fuera del bucle más una por vuelta. Todavía cabe en 100, pero con 100 casos ya no. Con la receta serían 2 siempre.",
        en: "One outside the loop plus one per iteration. It still fits within 100, but with 100 cases it does not. With the recipe it would always be 2.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m04-l03-q3",
      kind: "single",
      prompt: { es: "¿Qué pasa con este código si dos oportunidades son de la misma cuenta?", en: "What happens with this code if two opportunities belong to the same account?" },
      code: {
        es: `List<Account> toUpdate = new List<Account>();
for (Opportunity o : wonToday) {
    toUpdate.add(new Account(Id = o.AccountId, Rating = 'Hot'));
}
update toUpdate;`,
        en: `List<Account> toUpdate = new List<Account>();
for (Opportunity o : wonToday) {
    toUpdate.add(new Account(Id = o.AccountId, Rating = 'Hot'));
}
update toUpdate;`,
      },
      options: [
        { es: "Falla: «Duplicate id in list».", en: "It fails: “Duplicate id in list”." },
        { es: "Actualiza la cuenta dos veces sin problema.", en: "It updates the account twice with no problem." },
        { es: "Apex quita el duplicado automáticamente.", en: "Apex removes the duplicate automatically." },
      ],
      answer: 0,
      explain: {
        es: "Una List admite repetidos; un update no. Usa un Map<Id, Account> y update toUpdate.values().",
        en: "A List accepts repeats; an update does not. Use a Map<Id, Account> and update toUpdate.values().",
      },
      tags: [
        "predict-output",
        "spaced",
      ],
      from: { es: "Repaso · M1 L8", en: "Review · M1 L8" },
    },
    {
      id: "m04-l03-q5",
      kind: "multi",
      prompt: { es: "¿Cuáles de estas señales indican código sin bulkificar?", en: "Which of these signs point to unbulkified code?" },
      options: [
        { es: "Un [SELECT ...] dentro de un for.", en: "A [SELECT ...] inside a for." },
        { es: "Un update dentro de un for.", en: "An update inside a for." },
        { es: "Un método updateRating(Account a) que hace update, llamado desde un for.", en: "An updateRating(Account a) method that does an update, called from a for." },
        { es: "Un Set<Id> que se rellena dentro de un for.", en: "A Set<Id> filled inside a for." },
      ],
      answers: [0, 1, 2],
      explain: {
        es: "Rellenar un Set en un bucle es el paso 1 de la receta: perfecto. Lo peligroso son los viajes a la base de datos dentro, aunque estén escondidos en un método.",
        en: "Filling a Set in a loop is step 1 of the recipe: perfect. What is dangerous are the trips to the database inside, even when hidden in a method.",
      },
      tags: [
        "find-error",
        "spaced",
      ],
      from: { es: "Repaso · M5 L1", en: "Review · M5 L1" },
    },
    {
      id: "m04-l04-q1",
      kind: "single",
      prompt: { es: "Un update de una lista con 300 contactos, ¿qué gasta?", en: "An update of a list with 300 contacts, what does it spend?" },
      options: [
        { es: "1 instrucción DML y 300 filas DML", en: "1 DML statement and 300 DML rows" },
        { es: "300 instrucciones DML", en: "300 DML statements" },
        { es: "1 instrucción DML y 1 fila DML", en: "1 DML statement and 1 DML row" },
      ],
      answer: 0,
      explain: {
        es: "Un viaje, 300 registros. El límite de instrucciones (150) cuenta viajes; el de filas (10.000) cuenta registros.",
        en: "One trip, 300 records. The statement limit (150) counts trips; the row limit (10,000) counts records.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m04-l04-q2",
      kind: "single",
      prompt: {
        es: "Un flow desencadenado por registro hace 60 consultas. Después, en el mismo guardado, tu trigger hace 45. ¿Qué pasa?",
        en: "A record-triggered flow runs 60 queries. Then, in the same save, your trigger runs 45. What happens?",
      },
      options: [
        { es: "La transacción falla: entre los dos suman 105 y el límite es 100.", en: "The transaction fails: together they add up to 105 and the limit is 100." },
        { es: "Nada: cada uno tiene sus propias 100.", en: "Nothing: each has its own 100." },
        { es: "Falla solo el flow.", en: "Only the flow fails." },
      ],
      answer: 0,
      explain: {
        es: "El presupuesto es de la transacción, no de cada automatización. Flow y Apex lo comparten.",
        en: "The budget belongs to the transaction, not to each automation. Flow and Apex share it.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m04-l04-q3",
      kind: "single",
      prompt: {
        es: "Tu código supera el límite de consultas. Pones un try/catch alrededor para capturar el error. ¿Qué pasa?",
        en: "Your code exceeds the query limit. You wrap it in a try/catch to catch the error. What happens?",
      },
      options: [
        {
          es: "No sirve: LimitException no se puede capturar y la transacción se deshace entera.",
          en: "It does not help: LimitException cannot be caught and the whole transaction is rolled back.",
        },
        { es: "El catch la captura y el código sigue.", en: "The catch catches it and the code continues." },
        { es: "Salesforce amplía el límite a 200.", en: "Salesforce raises the limit to 200." },
      ],
      answer: 0,
      explain: {
        es: "La única defensa contra un límite es no alcanzarlo. Por eso se bulkifica y se mide antes.",
        en: "The only defence against a limit is not reaching it. That is why you bulkify and measure beforehand.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m04-l04-q4",
      kind: "single",
      prompt: { es: "¿Qué muestra este código si es lo primero que se ejecuta en la transacción?", en: "What does this code print if it is the first thing run in the transaction?" },
      code: {
        es: `List<Account> a = [SELECT Id FROM Account LIMIT 5];
List<Contact> c = [SELECT Id FROM Contact LIMIT 5];
System.debug(Limits.getQueries());`,
        en: `List<Account> a = [SELECT Id FROM Account LIMIT 5];
List<Contact> c = [SELECT Id FROM Contact LIMIT 5];
System.debug(Limits.getQueries());`,
      },
      options: [
        { es: "2", en: "2" },
        { es: "100", en: "100" },
        { es: "10", en: "10" },
      ],
      answer: 0,
      explain: {
        es: "getQueries() dice cuántas llevas: dos. getLimitQueries() diría 100. Las 10 filas cuentan en otro contador, getQueryRows().",
        en: "getQueries() says how many you have run: two. getLimitQueries() would say 100. The 10 rows count on another counter, getQueryRows().",
      },
      tags: [
        "predict-output",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 2 DE 4 · El cierre de trimestre, cuando las oportunidades ganadas llegan de golpe. Parte 1: este es el código que un compañero subió para marcar como Hot las cuentas de las oportunidades ganadas hoy. Con una o dos va bien; con las 180 de un cierre de trimestre revienta. Reescríbelo para que aguante 200. Parte 2: antes de darlo por bueno, mídelo: muestra al final cuánto ha gastado del presupuesto de la transacción.",
      en: "TASK 2 OF 4 · The quarter close, when won opportunities arrive all at once. Part 1: this is the code a colleague pushed to mark as Hot the accounts of today's won opportunities. With one or two it works; with the 180 of a quarter close it blows up. Rewrite it to hold 200. Part 2: before signing it off, measure it: show at the end how much of the transaction budget it spent.",
    },
    brief: [
      { es: "Ninguna consulta ni ningún DML dentro de un bucle.", en: "No query and no DML inside any loop." },
      { es: "Junta los AccountId en un Set<Id> accountIds.", en: "Gather the AccountIds into a Set<Id> accountIds." },
      {
        es: "Cada cuenta tiene que acabar con Rating 'Hot', y cada una se actualiza una sola vez.",
        en: "Every account must end up with Rating 'Hot', and each is updated only once.",
      },
      { es: "Una sola instrucción update en todo el código.", en: "A single update statement in the whole code." },
      {
        es: "Parte 2 · Al final del script, muestra con System.debug lo gastado y el máximo de: consultas, instrucciones DML, filas DML y tiempo de CPU. Usa la clase Limits.",
        en: "Part 2 · At the end of the script, use System.debug to show what was spent and the maximum for: queries, DML statements, DML rows and CPU time. Use the Limits class.",
      },
      {
        es: "Si las consultas gastadas superan el 80 % del máximo, muestra además un aviso con System.debug(LoggingLevel.WARN, ...).",
        en: "If the queries spent exceed 80% of the maximum, also show a warning with System.debug(LoggingLevel.WARN, ...).",
      },
    ],
    starter: {
      es: `// CASO: la operación diaria de Northwind, en código
// Tarea 2 de 4: el cierre de trimestre, pensado para 200, y medido.

// Parte 1 · Reescribe este bucle para que aguante 200 oportunidades.

List<Opportunity> wonToday = [SELECT Id, AccountId FROM Opportunity
                              WHERE IsWon = true AND CloseDate = TODAY];

for (Opportunity o : wonToday) {
    Account acc = [SELECT Id, Rating FROM Account WHERE Id = :o.AccountId];
    acc.Rating = 'Hot';
    update acc;
}


// Parte 2 · Mide lo que ha gastado con la clase Limits.

`,
      en: `// CASE: Northwind's daily operation, in code
// Task 2 of 4: the quarter close, built for 200, and measured.

// Part 1 · the quarter close, built for 200.

List<Opportunity> wonToday = [SELECT Id, AccountId FROM Opportunity
                              WHERE IsWon = true AND CloseDate = TODAY];

for (Opportunity o : wonToday) {
    Account acc = [SELECT Id, Rating FROM Account WHERE Id = :o.AccountId];
    acc.Rating = 'Hot';
    update acc;
}


// Part 2 · Measure what it spent with the Limits class.

`,
    },
    hints: [
      {
        es: "Mira de qué parte es el check en rojo. En la 1 casi siempre queda un [SELECT …] o un update dentro de las llaves del for. En la 2, falta alguno de los cuatro contadores o su máximo.",
        en: "Check which part the red check belongs to. In part 1 there is almost always a [SELECT …] or an update left inside the for's braces. In part 2, one of the four counters or its maximum is missing.",
      },
      {
        es: "La receta tiene cuatro pasos: juntar los AccountId en un Set, una sola consulta con IN, cambiar Rating en memoria y un solo update fuera del bucle. Para medir, cada contador de Limits tiene su pareja con el máximo: getQueries() y getLimitQueries(), getDmlStatements() y getLimitDmlStatements(), y así.",
        en: "The recipe has four steps: gather the AccountIds in a Set, a single query with IN, change Rating in memory and a single update outside the loop. To measure, each Limits counter has its pair with the maximum: getQueries() and getLimitQueries(), getDmlStatements() and getLimitDmlStatements(), and so on.",
      },
      {
        es: "Te dejo los moldes: List<Account> accounts = [SELECT Id, Rating FROM Account WHERE Id IN :accountIds]; … update accounts; y System.debug('SOQL ' + Limits.getQueries() + '/' + Limits.getLimitQueries()); con un if (Limits.getQueries() > Limits.getLimitQueries() * 0.8) para el aviso.",
        en: "Here are the templates: List<Account> accounts = [SELECT Id, Rating FROM Account WHERE Id IN :accountIds]; … update accounts; and System.debug('SOQL ' + Limits.getQueries() + '/' + Limits.getLimitQueries()); with an if (Limits.getQueries() > Limits.getLimitQueries() * 0.8) for the warning.",
      },
    ],
    solution: {
      es: `List<Opportunity> wonToday = [SELECT Id, AccountId FROM Opportunity
                              WHERE IsWon = true AND CloseDate = TODAY];

// 1. Juntar
Set<Id> accountIds = new Set<Id>();
for (Opportunity o : wonToday) {
    accountIds.add(o.AccountId);
}

// 2. Consultar una vez
List<Account> accounts = [SELECT Id, Rating FROM Account WHERE Id IN :accountIds];

// 3. Trabajar en memoria
for (Account a : accounts) {
    a.Rating = 'Hot';
}

// 4. Guardar una vez
update accounts;

// Parte 2 · Medir lo que ha gastado
System.debug('SOQL '      + Limits.getQueries()       + '/' + Limits.getLimitQueries());
System.debug('DML '       + Limits.getDmlStatements() + '/' + Limits.getLimitDmlStatements());
System.debug('filas DML ' + Limits.getDmlRows()       + '/' + Limits.getLimitDmlRows());
System.debug('CPU ms '    + Limits.getCpuTime()       + '/' + Limits.getLimitCpuTime());

if (Limits.getQueries() > Limits.getLimitQueries() * 0.8) {
    System.debug(LoggingLevel.WARN, 'Más del 80 % de las consultas gastadas');
}`,
      en: `List<Opportunity> wonToday = [SELECT Id, AccountId FROM Opportunity
                              WHERE IsWon = true AND CloseDate = TODAY];

// 1. Gather
Set<Id> accountIds = new Set<Id>();
for (Opportunity o : wonToday) {
    accountIds.add(o.AccountId);
}

// 2. Query once
List<Account> accounts = [SELECT Id, Rating FROM Account WHERE Id IN :accountIds];

// 3. Work in memory
for (Account a : accounts) {
    a.Rating = 'Hot';
}

// 4. Save once
update accounts;

// Part 2 · Measure what it spent
System.debug('SOQL '     + Limits.getQueries()       + '/' + Limits.getLimitQueries());
System.debug('DML '      + Limits.getDmlStatements() + '/' + Limits.getLimitDmlStatements());
System.debug('DML rows ' + Limits.getDmlRows()       + '/' + Limits.getLimitDmlRows());
System.debug('CPU ms '   + Limits.getCpuTime()       + '/' + Limits.getLimitCpuTime());

if (Limits.getQueries() > Limits.getLimitQueries() * 0.8) {
    System.debug(LoggingLevel.WARN, 'Over 80% of the queries spent');
}`,
    },
    checks: [
      {
        id: "m04-l03-c1",
        label: { es: "Ninguna consulta dentro de un bucle", en: "No query inside a loop" },
        rule: {
          op: "absent",
          pattern: "(for|while)\\s*\\([^)]*\\)\\s*\\{[^{}]*\\[\\s*SELECT\\b",
        },
        onFail: {
          es: "Hay un [SELECT ...] dentro de las llaves de un bucle. Sácalo: una consulta con IN antes del bucle.",
          en: "There is a [SELECT ...] inside a loop's braces. Move it out: one query with IN before the loop.",
        },
        otter: {
          es: "Hay un [SELECT ...] dentro de las llaves de un bucle: es el Get Records dentro del Loop. Sácalo: una consulta con IN antes del bucle.",
          en: "There is a [SELECT ...] inside a loop's braces: it is the Get Records inside the Loop. Move it out: one query with IN before the loop.",
        },
      },
      {
        id: "m04-l03-c2",
        label: { es: "Ningún DML dentro de un bucle", en: "No DML inside a loop" },
        rule: {
          op: "absent",
          pattern: "(for|while)\\s*\\([^)]*\\)\\s*\\{[^{}]*\\b(insert|update|delete|upsert)\\s+[\\w.()]+\\s*;",
        },
        onFail: { es: "Dentro del bucle solo cambias el campo; el update va una vez, después.", en: "Inside the loop you only change the field; the update goes once, afterwards." },
        otter: {
          es: "Hay un DML dentro del bucle: es el Update Records dentro del Loop. Dentro solo cambias el campo; el update va una vez, después.",
          en: "There is a DML inside the loop: it is the Update Records inside the Loop. Inside you only change the field; the update happens once, afterwards.",
        },
      },
      {
        id: "m04-l03-c3",
        label: { es: "Los AccountId se juntan en un Set<Id> accountIds", en: "The AccountIds are gathered in a Set<Id> accountIds" },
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
        onFail: {
          es: "Set<Id> accountIds = new Set<Id>(); y en un for: accountIds.add(o.AccountId);",
          en: "Set<Id> accountIds = new Set<Id>(); and in a for: accountIds.add(o.AccountId);",
        },
        otter: {
          es: "Primero junta los Ids sin repetir, como la variable de colección de tu Flow: Set<Id> accountIds = new Set<Id>(); y en un for, accountIds.add(o.AccountId);",
          en: "First collect the Ids without repeats, like your Flow's collection variable: Set<Id> accountIds = new Set<Id>(); and in a for, accountIds.add(o.AccountId);",
        },
      },
      {
        id: "m04-l03-c4",
        label: { es: "Las cuentas se obtienen de una vez y quedan en Hot", en: "Accounts are fetched in one go and set to Hot" },
        rule: {
          op: "all",
          of: [
            {
              op: "any",
              of: [
                {
                  op: "match",
                  pattern: "FROM\\s+Account\\s+WHERE\\s+Id\\s+IN\\s*:\\s*accountIds\\b",
                },
                {
                  op: "match",
                  pattern: "new\\s+Account\\(\\s*Id\\s*=\\s*\\w+\\s*,\\s*Rating\\s*=\\s*'Hot'\\s*\\)",
                },
              ],
            },
            {
              op: "match",
              pattern: "Rating\\s*=\\s*'Hot'",
            },
          ],
        },
        onFail: {
          es: "O consultas con WHERE Id IN :accountIds y cambias Rating en un bucle, o creas new Account(Id = id, Rating = 'Hot') para cada Id del Set.",
          en: "Either query with WHERE Id IN :accountIds and change Rating in a loop, or create new Account(Id = id, Rating = 'Hot') for each Id in the Set.",
        },
        otter: {
          es: "Las cuentas llegan de una vez: o consultas con WHERE Id IN :accountIds y cambias Rating en un bucle, o creas new Account(Id = id, Rating = 'Hot') para cada Id del Set.",
          en: "The accounts arrive in one go: either query with WHERE Id IN :accountIds and change Rating in a loop, or create new Account(Id = id, Rating = 'Hot') for each Id in the Set.",
        },
      },
      {
        id: "m04-l03-c5",
        label: { es: "Una sola instrucción update", en: "A single update statement" },
        rule: {
          op: "all",
          of: [
            {
              op: "count",
              pattern: "\\bupdate\\s+[\\w.()]+\\s*;",
              min: 1,
              max: 1,
            },
            {
              op: "absent",
              pattern: "\\[\\s*SELECT[^\\]]*WHERE\\s+Id\\s*=\\s*:",
            },
          ],
        },
        onFail: { es: "Deja un único update al final, sobre la lista (o sobre mapa.values()).", en: "Leave a single update at the end, on the list (or on map.values())." },
        otter: {
          es: "Un solo Update Records después del Loop: deja un único update al final, sobre la lista (o sobre mapa.values()).",
          en: "A single Update Records after the Loop: leave one update at the end, on the list (or on map.values()).",
        },
        onPass: {
          es: "Dos consultas y un DML, sean 3 oportunidades o 180. Ya está listo para el cierre de trimestre.",
          en: "Two queries and one DML, whether 3 opportunities or 180. It is ready for quarter close.",
        },
      },
      {
        id: "m04-l04-c2",
        label: { es: "Muestra consultas e instrucciones DML con su máximo", en: "Shows queries and DML statements with their maximum" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Limits\\.getQueries\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "Limits\\.getLimitQueries\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "Limits\\.getDmlStatements\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "Limits\\.getLimitDmlStatements\\(\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Usa las parejas getQueries/getLimitQueries y getDmlStatements/getLimitDmlStatements.",
          en: "Use the pairs getQueries/getLimitQueries and getDmlStatements/getLimitDmlStatements.",
        },
        otter: {
          es: "Como en el bloque LIMIT_USAGE_FOR_NS del log, cada contador va con su máximo: usa las parejas getQueries/getLimitQueries y getDmlStatements/getLimitDmlStatements.",
          en: "As in the log's LIMIT_USAGE_FOR_NS block, each counter comes with its maximum: use the pairs getQueries/getLimitQueries and getDmlStatements/getLimitDmlStatements.",
        },
      },
      {
        id: "m04-l04-c3",
        label: { es: "Muestra filas DML y CPU con su máximo", en: "Shows DML rows and CPU with their maximum" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Limits\\.getDmlRows\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "Limits\\.getLimitDmlRows\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "Limits\\.getCpuTime\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "Limits\\.getLimitCpuTime\\(\\s*\\)",
            },
          ],
        },
        onFail: { es: "Faltan getDmlRows/getLimitDmlRows o getCpuTime/getLimitCpuTime.", en: "getDmlRows/getLimitDmlRows or getCpuTime/getLimitCpuTime are missing." },
        otter: {
          es: "Faltan dos contadores del bloque del log: filas DML y CPU, con sus parejas getDmlRows/getLimitDmlRows y getCpuTime/getLimitCpuTime.",
          en: "Two counters from the log's block are missing: DML rows and CPU, with their pairs getDmlRows/getLimitDmlRows and getCpuTime/getLimitCpuTime.",
        },
      },
      {
        id: "m04-l04-c4",
        label: { es: "Avisa si las consultas pasan del 80 %", en: "Warns if queries go over 80%" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "if\\s*\\(\\s*Limits\\.getQueries\\(\\s*\\)\\s*>=?\\s*(Limits\\.getLimitQueries\\(\\s*\\)\\s*\\*\\s*0?\\.8|0?\\.8\\s*\\*\\s*Limits\\.getLimitQueries\\(\\s*\\)|80)",
            },
            {
              op: "match",
              pattern: "System\\.debug\\(\\s*LoggingLevel\\.WARN\\s*,",
            },
          ],
        },
        onFail: {
          es: "if (Limits.getQueries() > Limits.getLimitQueries() * 0.8) { System.debug(LoggingLevel.WARN, ...); }",
          en: "if (Limits.getQueries() > Limits.getLimitQueries() * 0.8) { System.debug(LoggingLevel.WARN, ...); }",
        },
        otter: {
          es: "El aviso es la alarma que te habría ahorrado aquel correo de «Too many SOQL queries»: if (Limits.getQueries() > Limits.getLimitQueries() * 0.8) { System.debug(LoggingLevel.WARN, ...); }",
          en: "The warning is the alarm that would have spared you that «Too many SOQL queries» email: if (Limits.getQueries() > Limits.getLimitQueries() * 0.8) { System.debug(LoggingLevel.WARN, ...); }",
        },
        onPass: {
          es: "Una herramienta que usarás en cada revisión: LimitsReport.log('antes') y LimitsReport.log('después') alrededor del bloque sospechoso.",
          en: "A tool you will use in every review: LimitsReport.log('before') and LimitsReport.log('after') around the suspicious block.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Qué versión es más corta: la que consulta las cuentas o la que usa new Account(Id = ..., Rating = 'Hot')? ¿Cuándo necesitarías consultar sí o sí?",
        en: "Which version is shorter: the one that queries the accounts or the one using new Account(Id = ..., Rating = 'Hot')? When would you absolutely need to query?",
      },
      {
        es: "¿Por qué comparar con getLimitQueries() en lugar de escribir el número 100 directamente?",
        en: "Why compare with getLimitQueries() instead of writing the number 100 directly?",
      },
    ],
    outro: {
      es: "Ya bulkificas, igual con 1 registro que con 200, y mides el presupuesto de la transacción con la clase Limits. En la tarea 3 vuelves al alta de la tarea 1: si un contacto falla, la cuenta se queda huérfana.",
      en: "You now bulkify, the same with 1 record as with 200, and measure the transaction budget with the Limits class. In task 3 you go back to task 1's onboarding: if a contact fails, the account is left orphaned.",
    },
    voice: "otter",
  },
};
