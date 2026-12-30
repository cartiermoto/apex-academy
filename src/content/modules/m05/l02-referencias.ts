import type { Lesson } from "@/lib/types";

export const l02Referencias: Lesson = {
  id: "m05-l02",
  slug: "referencias",
  n: 2,
  kind: "lesson",
  minutes: 20,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 1", en: "Remember? · Review of lesson 1" },
    prompt: { es: "Si la clase es la definición del objeto, ¿qué es new WorkTicket()?", en: "If the class is the object's definition, what is new WorkTicket()?" },
    options: [
      { es: "Un campo nuevo", en: "A new field" },
      { es: "Un registro nuevo hecho con ese molde", en: "A new record made from that mould" },
      { es: "Una copia de la clase", en: "A copy of the class" },
    ],
    answer: 1,
    explain: { es: "Cada new es un registro: una instancia con sus propios valores.", en: "Each new is a record: an instance with its own values." },
  },
  title: {
    es: "Referencias: dos variables, un solo objeto",
    en: "References: two variables, one object",
  },
  summary: {
    es: "Una variable de tipo objeto no guarda el objeto: guarda el enlace a él. Copiar la variable copia el enlace, no el registro.",
    en: "An object-typed variable does not hold the object: it holds the link to it. Copying the variable copies the link, not the record.",
  },
  analogy: {
    es: "Dos pestañas abiertas del mismo registro",
    en: "Two open tabs of the same record",
  },
  objectives: [
    {
      es: "Predecir qué pasa al asignar una variable de objeto a otra y modificar una de las dos.",
      en: "Predict what happens when you assign one object variable to another and change one of them.",
    },
    {
      es: "Hacer una copia independiente con clone() cuando la necesitas.",
      en: "Make an independent copy with clone() when you need one.",
    },
    {
      es: "Aprovechar las referencias para modificar registros desde un bucle o un método.",
      en: "Use references to change records from a loop or a method.",
    },
  ],

  theory: [
    {
      type: "lead",
      text: {
        es: "Con los números y los textos, copiar una variable copia el valor: cambiar la copia no toca el original. Con los objetos no ocurre así, y esa diferencia explica tanto uno de los errores más desconcertantes de Apex como uno de sus trucos más útiles.",
        en: "With numbers and text, copying a variable copies the value: changing the copy does not touch the original. With objects it does not work that way, and that difference explains both one of Apex's most baffling bugs and one of its most useful tricks.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Te habrá pasado como a mí: abres la misma oportunidad en dos pestañas, cambias la etapa en una, guardas, refrescas la otra… y también ha cambiado. No hay dos oportunidades, hay dos ventanas al mismo registro. Una variable de objeto es una de esas pestañas: una [[referencia]] al objeto, no el objeto.",
        en: "It has probably happened to you as it did to me: you open the same opportunity in two tabs, change the stage in one, save, refresh the other… and it has changed too. There are not two opportunities, there are two windows onto the same record. An object variable is one of those tabs: a [[referencia]] to the object, not the object.",
      },
      voice: "otter",
    },
    {
      type: "livecode",
      parts: [
        {
          file: { es: "Valores", en: "Values" },
          code: {
            es: `Integer a = 5;
Integer b = a;
b = 10;
System.debug(a);`,
            en: `Integer a = 5;
Integer b = a;
b = 10;
System.debug(a);`,
          },
        },
        {
          file: { es: "Referencias", en: "References" },
          code: {
            es: `Opportunity opp1 = new Opportunity(
    Name = 'Acme', StageName = 'Prospecting');
Opportunity opp2 = opp1;
opp2.StageName = 'Closed Won';
System.debug(opp1.StageName);

Opportunity renewal = opp1.clone();
renewal.StageName = 'Prospecting';
System.debug(opp1 === opp2);
System.debug(opp1 === renewal);`,
            en: `Opportunity opp1 = new Opportunity(
    Name = 'Acme', StageName = 'Prospecting');
Opportunity opp2 = opp1;
opp2.StageName = 'Closed Won';
System.debug(opp1.StageName);

Opportunity renewal = opp1.clone();
renewal.StageName = 'Prospecting';
System.debug(opp1 === opp2);
System.debug(opp1 === renewal);`,
          },
        },
      ],
      steps: [
        {
          title: { es: "Copiar un número", en: "Copying a number" },
          text: {
            es: "b = a copia el valor. Desde ese momento hay dos números, cada uno en su variable.",
            en: "b = a copies the value. From that moment there are two numbers, each in its own variable.",
          },
          at: [0, 1, 2],
          objects: [
            { name: "a", fields: [], result: { es: "5", en: "5" } },
            { name: "b", fields: [], result: { es: "5", en: "5" } },
          ],
        },
        {
          title: { es: "Cambiar la copia", en: "Changing the copy" },
          text: {
            es: "b pasa a 10 y a sigue en 5: el debug imprime 5. Hasta aquí, lo que esperabas.",
            en: "b becomes 10 and a stays at 5: the debug prints 5. So far, just what you expected.",
          },
          at: [0, 3, 4],
          objects: [
            { name: "a", fields: [], result: { es: "5", en: "5" } },
            { name: "b", fields: [], result: { es: "10", en: "10" } },
          ],
        },
        {
          title: { es: "Un new, un objeto", en: "One new, one object" },
          text: {
            es: "Ahora con una oportunidad. opp1 no guarda la oportunidad: guarda un enlace que lleva hasta ella. Es la flecha que ves encima.",
            en: "Now with an opportunity. opp1 does not hold the opportunity: it holds a link that leads to it. That is the arrow you see on top.",
          },
          at: [1, 1, 2],
          objects: [
            {
              name: "Opportunity",
              refs: ["opp1"],
              fields: [
                { name: "Name", value: { es: "Acme", en: "Acme" }, fresh: true },
                { name: "StageName", value: { es: "Prospecting", en: "Prospecting" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "opp2 = opp1 no crea nada", en: "opp2 = opp1 creates nothing" },
          text: {
            es: "Copia el enlace, no la oportunidad. Cuenta los new: solo hay uno, así que solo hay un objeto, ahora con dos variables.",
            en: "It copies the link, not the opportunity. Count the news: there is only one, so there is only one object, now with two variables.",
          },
          at: [1, 3, 3],
          objects: [
            {
              name: "Opportunity",
              refs: ["opp1", "opp2"],
              fields: [
                { name: "Name", value: { es: "Acme", en: "Acme" } },
                { name: "StageName", value: { es: "Prospecting", en: "Prospecting" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: ¿qué imprime?", en: "Your turn: what does it print?" },
          text: {
            es: "Cambias la etapa a través de opp2 y luego lees la de opp1. Sigue las flechas antes de responder.",
            en: "You change the stage through opp2 and then read opp1's. Follow the arrows before you answer.",
          },
          at: [1, 4, 5],
          guess: {
            options: ["Prospecting", "Closed Won"],
            answer: 1,
            right: {
              es: "Eso es. Las dos variables llegan al mismo objeto: lo que cambias por una se ve por la otra.",
              en: "That is it. Both variables lead to the same object: what you change through one shows through the other.",
            },
            wrong: {
              es: "Imprime Closed Won. No hay dos oportunidades: opp1 y opp2 llegan al mismo objeto.",
              en: "It prints Closed Won. There are not two opportunities: opp1 and opp2 lead to the same object.",
            },
          },
          objects: [
            {
              name: "Opportunity",
              refs: ["opp1", "opp2"],
              fields: [
                { name: "Name", value: { es: "Acme", en: "Acme" } },
                { name: "StageName", value: { es: "Closed Won", en: "Closed Won" }, fresh: true, secret: true },
              ],
            },
          ],
        },
        {
          title: { es: "Una copia de verdad: clone()", en: "A real copy: clone()" },
          text: {
            es: "clone() fabrica otro objeto con los mismos valores, como el botón Clonar de un registro. Las listas también lo tienen.",
            en: "clone() makes another object with the same values, like the Clone button on a record. Lists have it too.",
          },
          at: [1, 7, 7],
          objects: [
            {
              name: "Opportunity",
              refs: ["opp1", "opp2"],
              fields: [
                { name: "Name", value: { es: "Acme", en: "Acme" } },
                { name: "StageName", value: { es: "Closed Won", en: "Closed Won" } },
              ],
            },
            {
              name: "Opportunity",
              refs: ["renewal"],
              fields: [
                { name: "Name", value: { es: "Acme", en: "Acme" }, fresh: true },
                { name: "StageName", value: { es: "Closed Won", en: "Closed Won" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Cada una por su lado", en: "Each goes its own way" },
          text: {
            es: "Cambias la etapa de renewal y la original no se entera. Es lo que quieres en una renovación que parte de la oportunidad de este año.",
            en: "You change renewal's stage and the original does not notice. It is what you want for a renewal that starts from this year's opportunity.",
          },
          at: [1, 8, 8],
          objects: [
            {
              name: "Opportunity",
              refs: ["opp1", "opp2"],
              fields: [
                { name: "Name", value: { es: "Acme", en: "Acme" } },
                { name: "StageName", value: { es: "Closed Won", en: "Closed Won" } },
              ],
            },
            {
              name: "Opportunity",
              refs: ["renewal"],
              fields: [
                { name: "Name", value: { es: "Acme", en: "Acme" } },
                { name: "StageName", value: { es: "Prospecting", en: "Prospecting" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "¿Es el mismo objeto?", en: "Is it the same object?" },
          text: {
            es: "=== pregunta si dos variables llevan al mismo objeto. opp1 === opp2 imprime true. ¿Y opp1 === renewal?",
            en: "=== asks whether two variables lead to the same object. opp1 === opp2 prints true. And opp1 === renewal?",
          },
          at: [1, 9, 10],
          guess: {
            options: ["true", "false"],
            answer: 1,
            right: {
              es: "Eso es: clone() creó otro objeto, así que las flechas llevan a sitios distintos.",
              en: "That is it: clone() created another object, so the arrows lead to different places.",
            },
            wrong: {
              es: "Imprime false: clone() creó otro objeto, así que las flechas llevan a sitios distintos.",
              en: "It prints false: clone() created another object, so the arrows lead to different places.",
            },
          },
          objects: [
            {
              name: "Opportunity",
              refs: ["opp1", "opp2"],
              fields: [
                { name: "Name", value: { es: "Acme", en: "Acme" } },
                { name: "StageName", value: { es: "Closed Won", en: "Closed Won" } },
              ],
            },
            {
              name: "Opportunity",
              refs: ["renewal"],
              fields: [
                { name: "Name", value: { es: "Acme", en: "Acme" } },
                { name: "StageName", value: { es: "Prospecting", en: "Prospecting" } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "p",
      text: {
        es: "Integer, Decimal, Boolean, Date y String se comportan como valores: puedes copiarlos sin miedo. Los sObjects, las colecciones y las instancias de tus clases se comportan como referencias. Regla práctica: si se creó con new, piensa en enlaces.",
        en: "Integer, Decimal, Boolean, Date and String behave as values: you can copy them without fear. sObjects, collections and instances of your classes behave as references. Rule of thumb: if it was made with new, think in links.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "¿El mismo objeto o dos iguales?", en: "The same object, or two equal ones?" },
      text: {
        es: "Para dos sObjects, == compara los valores de sus campos: una copia hecha con clone() es == al original. Si lo que quieres saber es si dos variables apuntan al mismo objeto, Apex tiene ===. opp1 === opp2 es true solo si son la misma pestaña del mismo registro.",
        en: "For two sObjects, == compares their field values: a copy made with clone() is == to the original. If what you want to know is whether two variables point to the same object, Apex has ===. opp1 === opp2 is true only if they are the same tab of the same record.",
      },
    },
    {
      type: "h",
      text: { es: "El lado útil: cambiar registros desde un bucle", en: "The useful side: changing records from a loop" },
    },
    {
      type: "p",
      text: {
        es: "Por esto funciona algo que hiciste en el Módulo 2 sin pensarlo: en for (Lead l : leads), l no es una copia, es una referencia al registro de la lista. Si cambias l.Rating, cambia el lead que está dentro de leads. Lo mismo ocurre cuando pasas un objeto a un método: el método recibe el enlace y puede modificar el objeto original. Así trabajarán tus triggers en el Módulo 6.",
        en: "This is why something you did in Module 2 without thinking works: in for (Lead l : leads), l is not a copy, it is a reference to the record in the list. If you change l.Rating, the lead inside leads changes. The same happens when you pass an object to a method: the method gets the link and can change the original object. That is how your triggers will work in Module 6.",
      },
    },
    {
      type: "code",
      code: {
        es: `for (Lead l : leads) {
    l.Rating = 'Hot';        // cambia el lead que está en la lista
}
System.debug(leads[0].Rating);   // Hot`,
        en: `for (Lead l : leads) {
    l.Rating = 'Hot';        // changes the lead that is in the list
}
System.debug(leads[0].Rating);   // Hot`,
      },
    },
    {
      type: "h",
      text: { es: "Un objeto en dos colecciones a la vez", en: "One object in two collections at once" },
    },
    {
      type: "p",
      text: {
        es: "Las referencias no solo aparecen al copiar variables: aparecen cada vez que guardas el mismo objeto en dos colecciones. Es muy habitual en triggers: tienes la lista de cuentas y construyes un Map por Id para buscarlas rápido. Lista y Map no tienen copias distintas, tienen flechas hacia las MISMAS cuentas. Cambia una a través del Map y el cambio se ve también desde la lista.",
        en: "References do not only appear when copying variables: they appear every time you keep the same object in two collections. It is very common in triggers: you have the list of accounts and build a Map by Id to find them fast. The List and the Map do not hold different copies, they hold arrows to the SAME accounts. Change one through the Map and the change is visible from the list too.",
      },
    },
    {
      type: "code",
      code: {
        es: `List<Account> accounts = [SELECT Id, Name, Rating FROM Account LIMIT 10];
Map<Id, Account> byId = new Map<Id, Account>(accounts);

Account acme = byId.get(accounts[0].Id);
acme.Rating = 'Hot';

System.debug(accounts[0].Rating); // Hot: es el mismo objeto`,
        en: `List<Account> accounts = [SELECT Id, Name, Rating FROM Account LIMIT 10];
Map<Id, Account> byId = new Map<Id, Account>(accounts);

Account acme = byId.get(accounts[0].Id);
acme.Rating = 'Hot';

System.debug(accounts[0].Rating); // Hot: it is the same object`,
      },
      caption: {
        es: "Por eso, en el Módulo 7, un servicio podrá cambiar la prioridad de los casos que reciba y el cambio llegará a Trigger.new.",
        en: "That is why, in Module 7, a service will be able to change the priority of the cases it receives and the change will reach Trigger.new.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El mismo contacto en dos related lists", en: "The same contact in two related lists" },
      text: {
        es: "Otro ejemplo que me ayudó: un contacto aparece en la related list de su cuenta y también en la de una campaña de la que es miembro. Si le cambias el teléfono desde la campaña, en la cuenta también sale cambiado: no hay dos contactos, hay uno visto desde dos sitios. Eso es exactamente una referencia. Lo que en Apex sería una copia de verdad (clone()) en la interfaz sería el botón «Clonar»: un registro nuevo que a partir de ahí va por su cuenta.",
        en: "Another example that helped me: a contact appears in its account's related list and also in the list of a campaign it belongs to. Change its phone from the campaign and it shows as changed in the account too: there are not two contacts, there is one seen from two places. That is exactly a reference. What in Apex would be a real copy — clone() — in the UI would be the «Clone» button: a new record that goes its own way from then on.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "tip",
      fold: true,
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "El ejemplo del libro (miPunto p3 = p2, y cualquier cambio a través de p2 se ve en p3) funciona exactamente igual en Apex. Lo que cambia es la limpieza: el libro habla del recolector de basura y de finalize(). En Apex no existen destructores ni finalize(); la memoria se libera sola al terminar la transacción. Tu preocupación no es liberarla, sino no pasarte del límite de memoria por transacción, el [[heap]].",
        en: "The book's example — miPunto p3 = p2; and any change through p2 shows in p3 — works exactly the same in Apex. What differs is the clean-up: the book talks about the garbage collector and finalize(). Apex has no destructors and no finalize(); memory is freed on its own when the transaction ends. Your concern is not freeing it, but staying under the per-transaction memory limit, the [[heap]].",
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: en un bloque de código con dos new y cinco variables de objeto, ¿cuántos objetos hay? ¿Qué método usas si quieres un tercero independiente?",
        en: "Without looking up: in a block of code with two news and five object variables, how many objects are there? Which method do you use if you want a third, independent one?",
      },
    },
  ],

  quiz: [
    {
      id: "m05-l02-q1",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `Account a = new Account(Name = 'Acme');
Account b = a;
b.Name = 'Globex';
System.debug(a.Name);`,
        en: `Account a = new Account(Name = 'Acme');
Account b = a;
b.Name = 'Globex';
System.debug(a.Name);`,
      },
      options: [
        { es: "Globex", en: "Globex" },
        { es: "Acme", en: "Acme" },
        { es: "null", en: "null" },
        { es: "No compila", en: "It does not compile" },
      ],
      answer: 0,
      explain: {
        es: "Un solo new, un solo objeto. a y b son dos flechas al mismo registro: cambiarlo por b se ve por a.",
        en: "One new, one object. a and b are two arrows at the same record: changing it through b shows through a.",
      },
      tags: ["predict-output"],
    },
    {
      id: "m05-l02-q2",
      kind: "single",
      prompt: { es: "¿Y este?", en: "And this one?" },
      code: {
        es: `String city = 'Madrid';
String other = city;
other = 'Lisboa';
System.debug(city);`,
        en: `String city = 'Madrid';
String other = city;
other = 'Lisbon';
System.debug(city);`,
      },
      options: [
        { es: "Madrid", en: "Madrid" },
        { es: "Lisboa / Lisbon", en: "Lisbon" },
        { es: "null", en: "null" },
      ],
      answer: 0,
      explain: {
        es: "String se comporta como un valor: other = 'Lisboa' cambia other, no city. Recuerda además que un String es inmutable: nunca se modifica, se sustituye.",
        en: "String behaves as a value: other = 'Lisbon' changes other, not city. Remember too that a String is immutable: it is never modified, only replaced.",
      },
      tags: ["predict-output", "spaced", "interleaving"],
      from: { es: "Repaso · M1 L3", en: "Review · M1 L3" },
    },
    {
      id: "m05-l02-q3",
      kind: "single",
      prompt: {
        es: "Quieres crear la oportunidad de renovación partiendo de la actual, sin tocar la actual. ¿Qué línea usas?",
        en: "You want to create the renewal opportunity starting from the current one, without touching the current one. Which line do you use?",
      },
      options: [
        { es: "Opportunity renewal = current.clone();", en: "Opportunity renewal = current.clone();" },
        { es: "Opportunity renewal = current;", en: "Opportunity renewal = current;" },
        { es: "Opportunity renewal = new Opportunity(current);", en: "Opportunity renewal = new Opportunity(current);" },
      ],
      answer: 0,
      explain: {
        es: "clone() fabrica un objeto nuevo con los mismos valores. renewal = current solo copia el enlace (las dos variables apuntan al mismo registro), y new Opportunity(current) no existe.",
        en: "clone() produces a new object with the same values. renewal = current only copies the link — both variables point at the same record — and new Opportunity(current) does not exist.",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l02-q4",
      kind: "single",
      prompt: {
        es: "¿Qué valor tiene leads[1].Status después del bucle?",
        en: "What value does leads[1].Status hold after the loop?",
      },
      code: {
        es: `List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'Ruiz', Status = 'Open'),
    new Lead(LastName = 'Kim', Status = 'Open')
};
for (Lead l : leads) {
    l.Status = 'Working';
}`,
        en: `List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'Ruiz', Status = 'Open'),
    new Lead(LastName = 'Kim', Status = 'Open')
};
for (Lead l : leads) {
    l.Status = 'Working';
}`,
      },
      options: [
        { es: "Working", en: "Working" },
        { es: "Open", en: "Open" },
        { es: "null", en: "null" },
      ],
      answer: 0,
      explain: {
        es: "l es una referencia a cada lead de la lista, no una copia. Cambiar l cambia el registro que está dentro de leads.",
        en: "l is a reference to each lead in the list, not a copy. Changing l changes the record inside leads.",
      },
      tags: ["predict-output", "spaced"],
      from: { es: "Repaso · M2 L5", en: "Review · M2 L5" },
    },
    {
      id: "m05-l02-q5",
      kind: "text",
      prompt: {
        es: "¿Qué operador de Apex dice si dos variables apuntan exactamente al mismo objeto?",
        en: "Which Apex operator tells you whether two variables point to exactly the same object?",
      },
      accept: ["===", "\\s*===\\s*"],
      placeholder: { es: "operador", en: "operator" },
      explain: {
        es: "===. Con sObjects, == compara los valores de los campos, así que un clon es == al original pero no === a él.",
        en: "===. With sObjects, == compares field values, so a clone is == to the original but not === to it.",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l02-q6",
      kind: "multi",
      prompt: {
        es: "¿Qué tipos se comportan como referencias?",
        en: "Which types behave as references?",
      },
      options: [
        { es: "Account", en: "Account" },
        { es: "List<Contact>", en: "List<Contact>" },
        { es: "Integer", en: "Integer" },
        { es: "Una instancia de tu clase WorkTicket", en: "An instance of your WorkTicket class" },
      ],
      answers: [0, 1, 3],
      explain: {
        es: "Todo lo que se crea con new (sObjects, colecciones, tus clases) viaja por referencia. Los números, Boolean, Date y String, por valor.",
        en: "Everything made with new — sObjects, collections, your classes — travels by reference. Numbers, Boolean, Date and String, by value.",
      },
      tags: ["interleaving"],
    },
  ],

  exercise: {
    draftVersion: 2,
    prompt: {
      es: "TAREA 2 DE 12 · La base del presupuesto: la oportunidad de renovación, que se prepara a partir de la ganada este año. Un compañero escribió el código que la prepara, pero Ventas se queja: después de ejecutarlo, la oportunidad ganada de este año aparece como 'Prospecting'. Encuentra el problema y arréglalo.",
      en: "TASK 2 OF 12 · The quote's foundation: the renewal opportunity, prepared from the one won this year. A colleague wrote the code that prepares it, but Sales is complaining: after running it, this year's won opportunity shows up as 'Prospecting'. Find the problem and fix it.",
    },
    brief: [
      {
        es: "La renovación tiene que ser un objeto independiente del original.",
        en: "The renewal has to be an object independent of the original.",
      },
      {
        es: "La renovación se llama 'Acme · 2027', está en 'Prospecting', cierra un año después que el original y su importe es un 5 % mayor.",
        en: "The renewal is called 'Acme · 2027', is in 'Prospecting', closes one year after the original and its amount is 5% higher.",
      },
      {
        es: "Añade al final un System.debug que muestre el StageName del original, para demostrar que sigue en 'Closed Won'.",
        en: "Add a System.debug at the end that prints the original's StageName, to prove it is still 'Closed Won'.",
      },
    ],
    starter: {
      es: `// CASO: el presupuesto de renovación de Northwind Trading
// Ya resuelto (tarea 1): WorkTicket calcula el coste de las horas de implantación.
// Tarea 2 de 12: la renovación, sin estropear la oportunidad original.

Opportunity original = new Opportunity(
    Name = 'Acme · 2026',
    StageName = 'Closed Won',
    Amount = 50000,
    CloseDate = Date.newInstance(2026, 12, 31)
);

Opportunity renewal = original;
renewal.Name = 'Acme · 2027';
renewal.StageName = 'Prospecting';
renewal.CloseDate = original.CloseDate.addYears(1);
`,
      en: `// CASE: Northwind Trading's renewal quote
// Already solved (task 1): WorkTicket works out the cost of the implementation hours.
// Task 2 of 12: the renewal, without spoiling the original opportunity.

Opportunity original = new Opportunity(
    Name = 'Acme · 2026',
    StageName = 'Closed Won',
    Amount = 50000,
    CloseDate = Date.newInstance(2026, 12, 31)
);

Opportunity renewal = original;
renewal.Name = 'Acme · 2027';
renewal.StageName = 'Prospecting';
renewal.CloseDate = original.CloseDate.addYears(1);
`,
    },
    hints: [
      {
        es: "Yo contaría los new, como contarías los registros creados: solo hay uno. Eso significa que original y renewal son dos pestañas del mismo registro.",
        en: "I would count the news, as you would count records created: there is only one. That means original and renewal are two tabs on the same record.",
      },
      {
        es: "Lo que me ayudó: la línea que crea renewal tiene que fabricar un objeto nuevo con los mismos valores, como el botón «Clonar». Para eso está clone(). El 5 % más es el importe original multiplicado por 1.05.",
        en: "What helped me: the line that creates renewal has to build a new object with the same values, like the «Clone» button. That is what clone() is for. 5% more is the original amount multiplied by 1.05.",
      },
      {
        es: "Te dejo el esquema: Opportunity renewal = original.clone(); después nombre, etapa, fecha, renewal.Amount = original.Amount * 1.05; y System.debug(original.StageName);",
        en: "Here is the outline: Opportunity renewal = original.clone(); then name, stage, date, renewal.Amount = original.Amount * 1.05; and System.debug(original.StageName);",
      },
    ],
    solution: {
      es: `Opportunity original = new Opportunity(
    Name = 'Acme · 2026',
    StageName = 'Closed Won',
    Amount = 50000,
    CloseDate = Date.newInstance(2026, 12, 31)
);

Opportunity renewal = original.clone();
renewal.Name = 'Acme · 2027';
renewal.StageName = 'Prospecting';
renewal.CloseDate = original.CloseDate.addYears(1);
renewal.Amount = original.Amount * 1.05;

System.debug(original.StageName);   // Closed Won`,
      en: `Opportunity original = new Opportunity(
    Name = 'Acme · 2026',
    StageName = 'Closed Won',
    Amount = 50000,
    CloseDate = Date.newInstance(2026, 12, 31)
);

Opportunity renewal = original.clone();
renewal.Name = 'Acme · 2027';
renewal.StageName = 'Prospecting';
renewal.CloseDate = original.CloseDate.addYears(1);
renewal.Amount = original.Amount * 1.05;

System.debug(original.StageName);   // Closed Won`,
    },
    checks: [
      {
        id: "m05-l02-c1",
        label: {
          es: "renewal es una copia hecha con clone()",
          en: "renewal is a copy made with clone()",
        },
        rule: { op: "match", pattern: "Opportunity\\s+renewal\\s*=\\s*original\\.clone\\(\\s*\\)\\s*;" },
        onFail: {
          es: "renewal = original copia el enlace. Para un objeto independiente: Opportunity renewal = original.clone();",
          en: "renewal = original copies the link. For an independent object: Opportunity renewal = original.clone();",
        },
        otter: {
          es: "renewal = original es abrir otra pestaña del mismo registro. Para un registro independiente necesitas el botón «Clonar»: Opportunity renewal = original.clone();",
          en: "renewal = original is opening another tab on the same record. For an independent record you need the «Clone» button: Opportunity renewal = original.clone();",
        },
      },
      {
        id: "m05-l02-c2",
        label: {
          es: "Ya no queda ninguna asignación directa renewal = original",
          en: "No direct renewal = original assignment is left",
        },
        rule: { op: "absent", pattern: "renewal\\s*=\\s*original\\s*;" },
        onFail: {
          es: "Mientras exista renewal = original; en algún sitio, las dos variables vuelven a apuntar al mismo registro.",
          en: "As long as renewal = original; exists anywhere, both variables point to the same record again.",
        },
        otter: {
          es: "Mientras quede renewal = original; en algún sitio, las dos variables vuelven a ser dos pestañas del mismo registro. Quita esa asignación.",
          en: "As long as renewal = original; remains anywhere, the two variables go back to being two tabs on the same record. Remove that assignment.",
        },
      },
      {
        id: "m05-l02-c3",
        label: {
          es: "La renovación tiene su nombre, su etapa y su fecha",
          en: "The renewal has its name, stage and date",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "renewal\\.Name\\s*=\\s*'Acme · 2027'\\s*;" },
            { op: "match", pattern: "renewal\\.StageName\\s*=\\s*'Prospecting'\\s*;" },
            { op: "match", pattern: "renewal\\.CloseDate\\s*=\\s*original\\.CloseDate\\.addYears\\(\\s*1\\s*\\)\\s*;" },
          ],
        },
        onFail: {
          es: "Mantén las tres asignaciones del código original: ahora son seguras porque renewal es otro objeto.",
          en: "Keep the three assignments from the original code: they are safe now because renewal is another object.",
        },
        otter: {
          es: "Ahora que renewal es un clon de verdad, sus cambios ya no tocan el original: mantén las tres asignaciones de nombre, etapa y fecha.",
          en: "Now that renewal is a real clone, its changes no longer touch the original: keep the three assignments for name, stage and date.",
        },
      },
      {
        id: "m05-l02-c4",
        label: {
          es: "El importe de la renovación es un 5 % mayor",
          en: "The renewal's amount is 5% higher",
        },
        rule: {
          op: "any",
          of: [
            { op: "match", pattern: "renewal\\.Amount\\s*=\\s*original\\.Amount\\s*\\*\\s*1\\.05\\s*;" },
            { op: "match", pattern: "renewal\\.Amount\\s*=\\s*renewal\\.Amount\\s*\\*\\s*1\\.05\\s*;" },
            { op: "match", pattern: "renewal\\.Amount\\s*\\*=\\s*1\\.05\\s*;" },
          ],
        },
        onFail: {
          es: "Un 5 % más es multiplicar por 1.05: renewal.Amount = original.Amount * 1.05;",
          en: "5% more means multiplying by 1.05: renewal.Amount = original.Amount * 1.05;",
        },
        otter: {
          es: "La renovación sube un 5 %, como una fórmula Amount * 1.05: renewal.Amount = original.Amount * 1.05;",
          en: "The renewal goes up 5%, like an Amount * 1.05 formula: renewal.Amount = original.Amount * 1.05;",
        },
      },
      {
        id: "m05-l02-c5",
        label: {
          es: "Un System.debug demuestra el StageName del original",
          en: "A System.debug proves the original's StageName",
        },
        rule: { op: "match", pattern: "System\\.debug\\([^;]*original\\.StageName[^;]*\\)\\s*;" },
        onFail: {
          es: "Añade System.debug(original.StageName); al final: con el arreglo, debe seguir mostrando Closed Won.",
          en: "Add System.debug(original.StageName); at the end: with the fix, it must still show Closed Won.",
        },
        otter: {
          es: "Comprueba la otra pestaña: añade System.debug(original.StageName); al final. Con el arreglo, debe seguir mostrando Closed Won.",
          en: "Check the other tab: add System.debug(original.StageName); at the end. With the fix, it must still show Closed Won.",
        },
        onPass: {
          es: "Con clone(), el registro de este año queda intacto: 'Closed Won' y 50.000.",
          en: "With clone(), this year's record stays intact: 'Closed Won' and 50,000.",
        },
      },
    ],
    rubric: [
      {
        es: "Si quitas el clone() y vuelves a ejecutar mentalmente el código, ¿qué dos campos del original quedarían mal?",
        en: "If you remove the clone() and run the code again in your head, which two fields of the original would end up wrong?",
      },
    ],
    outro: {
      es: "Ya sabes que una variable de objeto es una pestaña al registro, no el registro, y que clone() es tu botón «Clonar». Este clone() reaparece en la entrega del presupuesto. En la tarea 3, el presupuesto incluye un plan de soporte, y ese plan tiene que nacer completo, sin campos olvidados.",
      en: "You now know an object variable is a tab onto the record, not the record, and that clone() is your «Clone» button. This clone() comes back when the quote is delivered. In task 3 the quote includes a support plan, and that plan has to be born complete, with no forgotten fields.",
    },
    voice: "otter",
  },
};
