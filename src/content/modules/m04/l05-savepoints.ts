import type { Lesson } from "@/lib/types";

export const l05Savepoints: Lesson = {
  id: "m04-l05",
  slug: "savepoints-y-rollback",
  n: 3,
  kind: "lesson",
  minutes: 22,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 2", en: "Remember? · Review of lesson 2" },
    prompt: {
      es: "Limits.getQueries() devuelve 95 y Limits.getLimitQueries() devuelve 100. ¿Qué significa?",
      en: "Limits.getQueries() returns 95 and Limits.getLimitQueries() returns 100. What does it mean?",
    },
    options: [
      { es: "Quedan 95 consultas hoy en la org", en: "95 queries are left today in the org" },
      { es: "Llevas 95 errores", en: "You have 95 errors" },
      { es: "Llevas 95 de las 100 consultas de esta transacción", en: "You have used 95 of this transaction's 100 queries" },
    ],
    answer: 2,
    explain: {
      es: "Es por transacción, no por día: estás al 95 % y a punto de morir en la consulta 101.",
      en: "It is per transaction, not per day: you are at 95% and about to die at query 101.",
    },
  },
  title: { es: "Savepoints y rollback", en: "Savepoints and rollback" },
  summary: {
    es: "Marcar un punto de la transacción y, si lo que viene después sale mal, volver a él: deshacer solo una parte, sin tirar todo lo anterior.",
    en: "Mark a point in the transaction and, if what follows goes wrong, go back to it: undo just one part, without throwing away everything before.",
  },
  analogy: { es: "El elemento Roll Back Records de un camino de error en Flow", en: "The Roll Back Records element on a Flow fault path" },
  objectives: [
    { es: "Explicar qué se deshace automáticamente cuando una transacción falla.", en: "Explain what is undone automatically when a transaction fails." },
    {
      es: "Usar Database.setSavepoint() y Database.rollback() para deshacer una parte concreta.",
      en: "Use Database.setSavepoint() and Database.rollback() to undo a specific part.",
    },
    { es: "Conocer lo que un rollback no deshace y lo que cuesta en límites.", en: "Know what a rollback does not undo and what it costs in limits." },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "Ya sabes que un error sin tratar deshace la [[transaccion|transacción]] entera. Pero a veces no quieres eso: quieres intentar un paso y, si falla, dejar la base de datos como estaba justo antes de ese paso, y seguir con lo demás. Para eso existen los [[savepoint|puntos de guardado]].",
        en: "You already know an unhandled error undoes the whole [[transaccion|transaction]]. But sometimes you do not want that: you want to try a step and, if it fails, leave the database as it was just before that step, and carry on with the rest. That is what [[savepoint|save points]] are for.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "En mis Flows, cuando un Create Records fallaba, conectaba un camino de error (fault path) y ponía en él el elemento Roll Back Records: deshace los cambios pendientes de ese flow y luego decides qué hacer, por ejemplo mandar un aviso. Database.rollback() es ese elemento, con una ventaja: tú eliges exactamente a qué punto volver.",
        en: "In my Flows, when a Create Records failed, I connected a fault path and put the Roll Back Records element on it: it undoes that flow's pending changes and then you decide what to do, for example send an alert. Database.rollback() is that element, with one advantage: you choose exactly which point to go back to.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Lo que ya ocurre solo", en: "What already happens on its own" },
    },
    {
      type: "p",
      text: {
        es: "Si la transacción termina con un error sin tratar, Salesforce no guarda nada de ella: ni tus inserts, ni lo que hicieron los flows, ni los triggers. Por eso un usuario nunca ve «media cuenta guardada». Esta red de seguridad es automática y es todo o nada. Los savepoints sirven para cuando quieres algo intermedio.",
        en: "If the transaction ends with an unhandled error, Salesforce saves nothing from it: not your inserts, not what the flows did, not the triggers. That is why a user never sees “half an account saved”. This safety net is automatic and all-or-nothing. Savepoints are for when you want something in between.",
      },
    },
    {
      type: "h",
      text: { es: "Marcar y volver", en: "Mark and go back" },
    },
    {
      type: "livecode",
      parts: [
        {
          file: { es: "1 · El alta", en: "1 · The sign-up" },
          code: {
            es: `Savepoint sp = Database.setSavepoint();

Account acc = new Account(Name = 'Aurora');
insert acc;

List<Contact> contacts = new List<Contact>{
    new Contact(LastName = 'Nakamura', AccountId = acc.Id),
    new Contact(LastName = 'Okafor', AccountId = acc.Id,
        Email = 'no-es-un-email')
};
List<Database.SaveResult> results =
    Database.insert(contacts, false);`,
            en: `Savepoint sp = Database.setSavepoint();

Account acc = new Account(Name = 'Aurora');
insert acc;

List<Contact> contacts = new List<Contact>{
    new Contact(LastName = 'Nakamura', AccountId = acc.Id),
    new Contact(LastName = 'Okafor', AccountId = acc.Id,
        Email = 'not-an-email')
};
List<Database.SaveResult> results =
    Database.insert(contacts, false);`,
          },
        },
        {
          file: { es: "2 · La decisión", en: "2 · The decision" },
          code: {
            es: `Boolean anyFailed = false;
for (Database.SaveResult sr : results) {
    if (!sr.isSuccess()) {
        anyFailed = true;
    }
}

if (anyFailed) {
    Database.rollback(sp);
}
System.debug(acc.Id);`,
            en: `Boolean anyFailed = false;
for (Database.SaveResult sr : results) {
    if (!sr.isSuccess()) {
        anyFailed = true;
    }
}

if (anyFailed) {
    Database.rollback(sp);
}
System.debug(acc.Id);`,
          },
        },
      ],
      panel: { es: "En la base de datos y en memoria", en: "In the database and in memory" },
      steps: [
        {
          title: { es: "La marca", en: "The mark" },
          text: {
            es: "Todavía no se ha guardado nada. sp recuerda la base de datos tal como está en este momento.",
            en: "Nothing has been saved yet. sp remembers the database exactly as it is at this moment.",
          },
          at: [0, 1, 1],
          objects: [
            {
              name: "sp",
              fields: [
                { name: "Savepoint", value: { es: "", en: "" } },
              ],
              result: { es: "la marca", en: "the mark" },
            },
            {
              name: "Account",
              db: true,
              fields: [],
              result: { es: "nada", en: "nothing" },
            },
          ],
        },
        {
          title: { es: "Se guarda la cuenta", en: "The account is saved" },
          text: {
            es: "Aurora ya existe y acc recibe su Id.",
            en: "Aurora now exists and acc gets its Id.",
          },
          at: [0, 3, 4],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" }, fresh: true },
                { name: "Name", value: { es: "'Aurora'", en: "'Aurora'" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "001A", value: { es: "Aurora", en: "Aurora" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Un contacto entra, el otro no", en: "One contact gets in, the other does not" },
          text: {
            es: "Okafor trae un correo mal escrito. Con false, Nakamura se guarda igualmente: queda un alta a medias, justo lo que el negocio no quiere.",
            en: "Okafor comes with a mistyped email. With false, Nakamura is saved anyway: a half-finished sign-up is left, exactly what the business does not want.",
          },
          at: [0, 11, 12],
          objects: [
            {
              name: "Account",
              db: true,
              fields: [
                { name: "001A", value: { es: "Aurora", en: "Aurora" } },
              ],
            },
            {
              name: "Contact",
              db: true,
              fields: [
                { name: "Nakamura", value: { es: "", en: "" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "¿Falló alguno?", en: "Did any fail?" },
          text: {
            es: "Se miran los resultados uno a uno, como en la lección 1.",
            en: "The results are checked one by one, as in lesson 1.",
          },
          at: [1, 2, 5],
          objects: [
            {
              name: "Account",
              db: true,
              fields: [
                { name: "001A", value: { es: "Aurora", en: "Aurora" } },
              ],
            },
            {
              name: "Contact",
              db: true,
              fields: [
                { name: "Nakamura", value: { es: "", en: "" } },
              ],
            },
            {
              name: "anyFailed",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "true", en: "true" },
            },
          ],
        },
        {
          title: { es: "rollback: volver a la marca", en: "rollback: back to the mark" },
          text: {
            es: "Desaparece todo lo que se guardó después de ella, y solo eso. Tu código sigue: puedes avisar o pasar al siguiente cliente.",
            en: "Everything saved after it disappears, and only that. Your code goes on: you can send an alert or move on to the next customer.",
          },
          at: [1, 8, 10],
          objects: [
            {
              name: "Account",
              db: true,
              fields: [],
              result: { es: "nada", en: "nothing" },
            },
            {
              name: "Contact",
              db: true,
              fields: [],
              result: { es: "nada", en: "nothing" },
            },
          ],
        },
        {
          title: { es: "Te toca: ¿qué imprime?", en: "Your turn: what does it print?" },
          text: {
            es: "La cuenta ya no está en la base de datos. ¿Qué tiene acc.Id?",
            en: "The account is no longer in the database. What does acc.Id hold?",
          },
          at: [1, 11, 11],
          guess: {
            options: ["null", "001A", "NullPointerException"],
            answer: 1,
            right: { es: "Eso es: el rollback deshace la base de datos, no tus variables. Si vuelves a hacer insert acc, falla: ya tiene Id.", en: "That is it: rollback undoes the database, not your variables. If you insert acc again, it fails: it already has an Id." },
            wrong: { es: "Imprime 001A: el rollback deshace la base de datos, no tus variables.", en: "It prints 001A: rollback undoes the database, not your variables." },
          },
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" }, secret: true },
                { name: "Name", value: { es: "'Aurora'", en: "'Aurora'" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [],
              result: { es: "nada", en: "nothing" },
            },
          ],
        },
      ],
    },
    {
      type: "p",
      text: {
        es: "En este ejemplo el fallo se detecta mirando los SaveResult, como en la lección 1. En el Módulo 8 verás la otra forma habitual: capturar la excepción de un insert con try/catch y hacer el rollback dentro del catch. La mecánica del savepoint es la misma.",
        en: "In this example the failure is detected by looking at the SaveResults, as in lesson 1. In Module 8 you will see the other usual way: catch an insert's exception with try/catch and do the rollback inside the catch. The savepoint mechanics are the same.",
      },
    },
    {
      type: "h",
      text: { es: "Lo que conviene saber antes de usarlo", en: "What is worth knowing before using it" },
    },
    {
      type: "list",
      items: [
        {
          es: "setSavepoint() y rollback() cuentan cada uno como una instrucción DML en los límites. No los metas en un bucle.",
          en: "setSavepoint() and rollback() each count as one DML statement against the limits. Do not put them in a loop.",
        },
        {
          es: "El rollback deshace la base de datos, no tus variables. Después del rollback, acc sigue teniendo el Id que recibió en el insert. Si intentas insert acc otra vez, falla: un registro con Id no se puede insertar. Si necesitas reintentar, crea el objeto de nuevo o usa acc.clone() (Módulo 5).",
          en: "The rollback undoes the database, not your variables. After the rollback, acc still has the Id it received on insert. If you try insert acc again, it fails: a record with an Id cannot be inserted. If you need to retry, create the object again or use acc.clone() (Module 5).",
        },
        {
          es: "Los contadores de límites no vuelven atrás: las consultas y DML que gastaste antes del rollback siguen gastados.",
          en: "The limit counters do not go back: the queries and DML you spent before the rollback stay spent.",
        },
        {
          es: "Solo deshace lo que se hizo después de esa marca, en esa misma transacción. No es un «deshacer» de ayer.",
          en: "It only undoes what was done after that mark, in that same transaction. It is not an “undo” for yesterday.",
        },
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "¿Savepoint o todo o nada?", en: "Savepoint or all-or-nothing?" },
      text: {
        es: "Si el objetivo es «si algo falla, que no quede nada», a menudo te basta con el todo o nada de insert: dejas que el error suba y Salesforce deshace la transacción entera. El savepoint tiene sentido cuando quieres deshacer una parte y seguir: por ejemplo, anular un alta fallida pero registrar el intento en un objeto de log, o continuar con el siguiente cliente de un lote.",
        en: "If the goal is “if anything fails, leave nothing”, insert's all-or-nothing is often enough: you let the error rise and Salesforce undoes the whole transaction. The savepoint makes sense when you want to undo a part and carry on: for example, cancel a failed onboarding but record the attempt in a log object, or continue with the next customer in a batch.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Ya conoces el «todo o nada» de un guardado", en: "You already know a save's «all or nothing»" },
      text: {
        es: "Piensa en lo que ves cada día: cuando una regla de validación rechaza un registro en pantalla, no se guarda nada de ese guardado, ni el campo que estaba bien ni el que estaba mal. Toda la transacción funciona así por defecto: si algo falla sin tratar, se deshace entero. El savepoint sirve para el caso contrario: cuando has decidido capturar el error y seguir, te deja elegir qué parte deshacer.",
        en: "Think of what you see every day: when a validation rule rejects a record on screen, nothing from that save is kept, neither the field that was fine nor the one that was wrong. The whole transaction works like that by default: if something fails unhandled, it is all undone. The savepoint is for the opposite case: when you have decided to catch the error and carry on, it lets you choose which part to undo.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "¿Y por qué no un Flow? Roll Back Records se lo lleva todo", en: "Why not a Flow? Roll Back Records takes everything" },
      text: {
        es: "Para el alta de Aurora Foods sola, un fault path con Roll Back Records habría funcionado. El problema llega cuando el mismo proceso hace varias cosas: Roll Back Records deshace todo lo pendiente de la transacción. Si el proceso da de alta tres clientes y falla el tercero, se lleva también los dos que salieron bien. Con un savepoint antes de cada alta, solo se deshace la que falló.",
        en: "For Aurora Foods' onboarding alone, a fault path with Roll Back Records would have worked. The problem comes when the same process does several things: Roll Back Records undoes everything pending in the transaction. If the process onboards three customers and the third fails, it also takes the two that went fine. With a savepoint before each onboarding, only the failed one is undone.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "tip",
      fold: true,
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "El libro no trata transacciones: cada INSERT y cada UPDATE de su capa de datos se confirma por separado en cuanto se ejecuta, así que si la factura se graba y la línea falla, la base de datos queda con una factura sin líneas. En Java se resuelve con connection.setAutoCommit(false), commit() y rollback() sobre la conexión. En Apex la transacción ya existe sin pedirla, y el savepoint te da el control fino que en Java tendrías que montar a mano.",
        en: "The book does not cover transactions: every INSERT and UPDATE in its data layer is committed separately as soon as it runs, so if the invoice is saved and the line fails, the database is left with an invoice without lines. In Java that is solved with connection.setAutoCommit(false), commit() and rollback() on the connection. In Apex the transaction already exists without asking for it, and the savepoint gives you the fine control you would have to build by hand in Java.",
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar: ¿qué dos métodos marcan y vuelven? Después de un rollback, ¿qué conserva tu variable que la base de datos ya no tiene? ¿Cuántas instrucciones DML gastan un setSavepoint y un rollback?",
        en: "Without looking: which two methods mark and go back? After a rollback, what does your variable keep that the database no longer has? How many DML statements do a setSavepoint and a rollback spend?",
      },
    },
  ],
  quiz: [
    {
      id: "m04-l05-q1",
      kind: "single",
      prompt: { es: "¿Qué queda en la base de datos al final?", en: "What is left in the database at the end?" },
      code: {
        es: `insert new Account(Name = 'Uno');
Savepoint sp = Database.setSavepoint();
insert new Account(Name = 'Dos');
Database.rollback(sp);
insert new Account(Name = 'Tres');`,
        en: `insert new Account(Name = 'One');
Savepoint sp = Database.setSavepoint();
insert new Account(Name = 'Two');
Database.rollback(sp);
insert new Account(Name = 'Three');`,
      },
      options: [
        { es: "Uno y Tres", en: "One and Three" },
        { es: "Solo Tres", en: "Only Three" },
        { es: "Uno, Dos y Tres", en: "One, Two and Three" },
        { es: "Ninguna", en: "None" },
      ],
      answer: 0,
      explain: {
        es: "La marca se puso después de Uno, así que Uno se queda. Dos se deshace. Tres se inserta después del rollback.",
        en: "The mark was set after One, so One stays. Two is undone. Three is inserted after the rollback.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m04-l05-q2",
      kind: "single",
      prompt: { es: "Después de este código, ¿qué pasa en la última línea?", en: "After this code, what happens on the last line?" },
      code: {
        es: `Savepoint sp = Database.setSavepoint();
Account acc = new Account(Name = 'Aurora');
insert acc;
Database.rollback(sp);
insert acc;`,
        en: `Savepoint sp = Database.setSavepoint();
Account acc = new Account(Name = 'Aurora');
insert acc;
Database.rollback(sp);
insert acc;`,
      },
      options: [
        { es: "Falla: acc todavía tiene un Id, y un registro con Id no se puede insertar.", en: "It fails: acc still has an Id, and a record with an Id cannot be inserted." },
        { es: "Inserta Aurora de nuevo sin problema.", en: "It inserts Aurora again with no problem." },
        { es: "No hace nada.", en: "It does nothing." },
      ],
      answer: 0,
      explain: {
        es: "El rollback deshace la base de datos, no la memoria. Para reintentar, crea el objeto otra vez o usa acc.clone().",
        en: "The rollback undoes the database, not memory. To retry, create the object again or use acc.clone().",
      },
      tags: [
        "predict-output",
        "spaced",
      ],
      from: { es: "Repaso · M5 L2", en: "Review · M5 L2" },
    },
    {
      id: "m04-l05-q3",
      kind: "single",
      prompt: { es: "¿Cuál es el equivalente en Flow de Database.rollback()?", en: "What is the Flow equivalent of Database.rollback()?" },
      options: [
        { es: "El elemento Roll Back Records", en: "The Roll Back Records element" },
        { es: "El elemento Delete Records", en: "The Delete Records element" },
        { es: "Desactivar la versión del flow", en: "Deactivating the flow version" },
      ],
      answer: 0,
      explain: {
        es: "Roll Back Records, normalmente en un camino de error, deshace los cambios pendientes. Delete Records borraría registros confirmados, que es otra cosa.",
        en: "Roll Back Records, usually on a fault path, undoes pending changes. Delete Records would delete committed records, which is something else.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m04-l05-q4",
      kind: "multi",
      prompt: { es: "¿Qué es cierto sobre los savepoints?", en: "What is true about savepoints?" },
      options: [
        { es: "setSavepoint() y rollback() cuentan como instrucciones DML.", en: "setSavepoint() and rollback() count as DML statements." },
        { es: "Después de un rollback, las consultas gastadas vuelven a estar disponibles.", en: "After a rollback, the queries spent become available again." },
        { es: "Solo deshacen lo hecho después de la marca, en la misma transacción.", en: "They only undo what was done after the mark, in the same transaction." },
        { es: "Sirven para deshacer lo que se guardó ayer.", en: "They can undo what was saved yesterday." },
      ],
      answers: [0, 2],
      explain: {
        es: "Los contadores de límites nunca retroceden, y lo confirmado en otra transacción ya no se puede tocar con un rollback.",
        en: "Limit counters never go back, and what was committed in another transaction can no longer be touched by a rollback.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m04-l05-q5",
      kind: "single",
      prompt: {
        es: "Procesas un lote de 50 altas de cliente. Si un alta falla, quieres anularla por completo pero seguir con las demás. ¿Cuál es la MEJOR opción?",
        en: "You are processing a batch of 50 customer onboardings. If one fails, you want to cancel it completely but carry on with the rest. Which is the BEST option?",
      },
      options: [
        {
          es: "Un savepoint antes de cada alta y rollback si esa falla, sin que el error detenga el lote.",
          en: "A savepoint before each onboarding and a rollback if it fails, without the error stopping the batch.",
        },
        { es: "insert normal de todo: si una falla, que no se guarde ninguna.", en: "A plain insert of everything: if one fails, none is saved." },
        { es: "No hacer nada y revisar a mano al día siguiente.", en: "Do nothing and check by hand the next day." },
      ],
      answer: 0,
      explain: {
        es: "Es el caso típico del savepoint: deshacer una parte y seguir. Ojo al coste: cada setSavepoint y rollback gasta una instrucción DML, así que con 50 altas hay que vigilar el límite de 150 (y en el Módulo 9 verás cómo repartir el trabajo en lotes).",
        en: "It is the textbook savepoint case: undo a part and carry on. Mind the cost: each setSavepoint and rollback spends a DML statement, so with 50 onboardings you must watch the 150 limit (and in Module 9 you will see how to split the work into batches).",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m04-l05-q6",
      kind: "text",
      prompt: { es: "Escribe la línea que crea un punto de guardado en una variable sp.", en: "Write the line that creates a save point in a variable sp." },
      accept: [
        "^\\s*Savepoint\\s+sp\\s*=\\s*Database\\.setSavepoint\\(\\s*\\)\\s*;?\\s*$",
      ],
      placeholder: { es: "una línea de Apex", en: "one line of Apex" },
      explain: {
        es: "Savepoint sp = Database.setSavepoint(); y para volver, Database.rollback(sp);",
        en: "Savepoint sp = Database.setSavepoint(); — and to go back, Database.rollback(sp);",
      },
      tags: [
        "recall",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 3 DE 4 · Vuelta a la pieza 1: el alta de clientes tiene un hueco, y hoy firma Aurora Foods. El alta de un cliente crea la cuenta y sus contactos. Hoy, si un contacto falla, la cuenta se queda huérfana y alguien del equipo tiene que borrarla a mano. Haz que el alta sea completa o no exista.",
      en: "TASK 3 OF 4 · Back to piece 1: customer onboarding has a gap, and today Aurora Foods signs. A customer onboarding creates the account and its contacts. Today, if a contact fails, the account is left orphaned and someone on the team has to delete it by hand. Make the onboarding either complete or non-existent.",
    },
    brief: [
      { es: "Crea un Savepoint sp antes de insertar la cuenta.", en: "Create a Savepoint sp before inserting the account." },
      {
        es: "Inserta los contactos con resultados parciales y averigua si alguno falló en una variable Boolean anyFailed.",
        en: "Insert the contacts with partial results and find out whether any failed in a Boolean anyFailed variable.",
      },
      {
        es: "Si alguno falló, vuelve al savepoint y muestra un aviso. Si no, muestra el Id de la cuenta creada.",
        en: "If any failed, go back to the savepoint and show a warning. If not, show the created account's Id.",
      },
    ],
    starter: {
      es: `// CASO: la operación diaria de Northwind, en código
// Tarea 3 de 4: el alta de la tarea 1, completa o inexistente.

Account acc = new Account(Name = 'Aurora Foods');
insert acc;

List<Contact> contacts = new List<Contact>{
    new Contact(LastName = 'Nakamura', AccountId = acc.Id),
    new Contact(LastName = 'Okafor',   AccountId = acc.Id, Email = 'no-es-un-email')
};
Database.insert(contacts, false);
`,
      en: `// CASE: Northwind's daily operation, in code
// Task 3 of 4: task 1's onboarding, complete or non-existent.

Account acc = new Account(Name = 'Aurora Foods');
insert acc;

List<Contact> contacts = new List<Contact>{
    new Contact(LastName = 'Nakamura', AccountId = acc.Id),
    new Contact(LastName = 'Okafor',   AccountId = acc.Id, Email = 'not-an-email')
};
Database.insert(contacts, false);
`,
    },
    hints: [
      {
        es: "Yo pensaría en dónde pondrías el Roll Back Records en tu Flow: la marca tiene que ir antes del insert de la cuenta. Si va después, el rollback no la deshace.",
        en: "I would think about where you would put the Roll Back Records in your Flow: the mark has to go before the account's insert. If it goes after, the rollback does not undo it.",
      },
      {
        es: "Lo que me ayudó: guarda los SaveResult, recórrelos y pon anyFailed = true si alguno no es isSuccess(). Después, un if/else: el camino de error y el camino feliz.",
        en: "What helped me: keep the SaveResults, walk through them and set anyFailed = true if any is not isSuccess(). Then an if/else: the fault path and the happy path.",
      },
      {
        es: "Te dejo el esquema: Savepoint sp = Database.setSavepoint(); insert acc; ... List<Database.SaveResult> results = Database.insert(contacts, false); Boolean anyFailed = false; for (...) if (!sr.isSuccess()) anyFailed = true; if (anyFailed) { Database.rollback(sp); System.debug(...); } else { System.debug(acc.Id); }",
        en: "Here is the outline: Savepoint sp = Database.setSavepoint(); insert acc; ... List<Database.SaveResult> results = Database.insert(contacts, false); Boolean anyFailed = false; for (...) if (!sr.isSuccess()) anyFailed = true; if (anyFailed) { Database.rollback(sp); System.debug(...); } else { System.debug(acc.Id); }",
      },
    ],
    solution: {
      es: `Savepoint sp = Database.setSavepoint();

Account acc = new Account(Name = 'Aurora Foods');
insert acc;

List<Contact> contacts = new List<Contact>{
    new Contact(LastName = 'Nakamura', AccountId = acc.Id),
    new Contact(LastName = 'Okafor',   AccountId = acc.Id, Email = 'no-es-un-email')
};
List<Database.SaveResult> results = Database.insert(contacts, false);

Boolean anyFailed = false;
for (Database.SaveResult sr : results) {
    if (!sr.isSuccess()) {
        anyFailed = true;
    }
}

if (anyFailed) {
    Database.rollback(sp);
    System.debug('Alta anulada: algún contacto no se pudo crear');
} else {
    System.debug('Alta completa: ' + acc.Id);
}`,
      en: `Savepoint sp = Database.setSavepoint();

Account acc = new Account(Name = 'Aurora Foods');
insert acc;

List<Contact> contacts = new List<Contact>{
    new Contact(LastName = 'Nakamura', AccountId = acc.Id),
    new Contact(LastName = 'Okafor',   AccountId = acc.Id, Email = 'not-an-email')
};
List<Database.SaveResult> results = Database.insert(contacts, false);

Boolean anyFailed = false;
for (Database.SaveResult sr : results) {
    if (!sr.isSuccess()) {
        anyFailed = true;
    }
}

if (anyFailed) {
    Database.rollback(sp);
    System.debug('Onboarding cancelled: a contact could not be created');
} else {
    System.debug('Onboarding complete: ' + acc.Id);
}`,
    },
    checks: [
      {
        id: "m04-l05-c1",
        label: { es: "El savepoint se crea antes de insertar la cuenta", en: "The savepoint is created before inserting the account" },
        rule: {
          op: "match",
          pattern: "Savepoint\\s+sp\\s*=\\s*Database\\.setSavepoint\\(\\s*\\)\\s*;[\\s\\S]*\\binsert\\s+acc\\s*;",
        },
        onFail: { es: "Savepoint sp = Database.setSavepoint(); tiene que ir antes de insert acc;", en: "Savepoint sp = Database.setSavepoint(); has to come before insert acc;" },
        otter: {
          es: "La marca es el punto al que vuelves: Savepoint sp = Database.setSavepoint(); tiene que ir antes de insert acc;, o la cuenta quedará huérfana.",
          en: "The mark is the point you go back to: Savepoint sp = Database.setSavepoint(); has to come before insert acc;, or the account will be left orphaned.",
        },
      },
      {
        id: "m04-l05-c2",
        label: { es: "Los resultados de los contactos se guardan y se revisan", en: "The contacts' results are stored and checked" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "List\\s*<\\s*Database\\.SaveResult\\s*>\\s+\\w+\\s*=\\s*Database\\.insert\\(\\s*contacts\\s*,\\s*false\\s*\\)",
            },
            {
              op: "match",
              pattern: "Boolean\\s+anyFailed\\s*=\\s*false\\s*;",
            },
            {
              op: "match",
              pattern: "!\\s*\\w+(\\[\\s*\\w+\\s*\\])?\\.isSuccess\\(\\s*\\)[\\s\\S]*anyFailed\\s*=\\s*true",
            },
          ],
        },
        onFail: {
          es: "Guarda List<Database.SaveResult> results = Database.insert(contacts, false); y en un bucle: if (!sr.isSuccess()) anyFailed = true;",
          en: "Store List<Database.SaveResult> results = Database.insert(contacts, false); and in a loop: if (!sr.isSuccess()) anyFailed = true;",
        },
        otter: {
          es: "Como en el fault path, primero hay que saber si algo falló: guarda List<Database.SaveResult> results = Database.insert(contacts, false); y en un bucle, if (!sr.isSuccess()) anyFailed = true;",
          en: "As with the fault path, first you need to know whether something failed: keep List<Database.SaveResult> results = Database.insert(contacts, false); and in a loop, if (!sr.isSuccess()) anyFailed = true;",
        },
      },
      {
        id: "m04-l05-c3",
        label: { es: "Si algo falló, vuelve al savepoint", en: "If anything failed, it goes back to the savepoint" },
        rule: {
          op: "match",
          pattern: "if\\s*\\(\\s*anyFailed\\s*\\)\\s*\\{[^}]*Database\\.rollback\\(\\s*sp\\s*\\)\\s*;",
        },
        onFail: { es: "if (anyFailed) { Database.rollback(sp); ... }", en: "if (anyFailed) { Database.rollback(sp); ... }" },
        otter: {
          es: "Si algo falló, es tu Roll Back Records: if (anyFailed) { Database.rollback(sp); ... }",
          en: "If something failed, it is your Roll Back Records: if (anyFailed) { Database.rollback(sp); ... }",
        },
      },
      {
        id: "m04-l05-c4",
        label: { es: "Si todo fue bien, muestra el Id de la cuenta", en: "If all went well, it shows the account's Id" },
        rule: {
          op: "match",
          pattern: "else\\s*\\{[^}]*System\\.debug\\([^;]*acc\\.Id[^;]*\\)",
        },
        onFail: { es: "En el else: System.debug('Alta completa: ' + acc.Id);", en: "In the else: System.debug('Onboarding complete: ' + acc.Id);" },
        otter: {
          es: "Y el camino feliz: en el else, System.debug('Alta completa: ' + acc.Id);",
          en: "And the happy path: in the else, System.debug('Onboarding complete: ' + acc.Id);",
        },
        onPass: {
          es: "Nadie más tendrá que borrar cuentas huérfanas a mano: el alta existe entera o no existe.",
          en: "Nobody will have to delete orphaned accounts by hand again: the onboarding exists whole or not at all.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Qué pasaría si movieras el Savepoint justo después de insert acc? Recórrelo mentalmente con el contacto Okafor fallando.",
        en: "What would happen if you moved the Savepoint right after insert acc? Walk through it in your head with the Okafor contact failing.",
      },
    ],
    outro: {
      es: "Ya proteges una unidad de trabajo con un savepoint: o se guarda el alta completa o no existe. La tarea 4 es la entrega: el escalado diario de casos de Soporte, con todo lo del módulo junto.",
      en: "You can now protect a unit of work with a savepoint: either the whole onboarding is saved or it does not exist. Task 4 is the delivery: Support's daily case escalation, with the whole module together.",
    },
    voice: "otter",
  },
};
