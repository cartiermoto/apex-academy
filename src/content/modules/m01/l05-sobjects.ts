import type { Lesson } from "@/lib/types";

export const l05SObjects: Lesson = {
  id: "m01-l05",
  slug: "sobjects",
  n: 3,
  kind: "lesson",
  minutes: 28,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 2", en: "Remember? · Review of lesson 2" },
    prompt: { es: "¿Qué devuelve Date.today().daysBetween(renewalDate)?", en: "What does Date.today().daysBetween(renewalDate) return?" },
    options: [
      { es: "Un Integer con los días", en: "An Integer with the days" },
      { es: "Un Date", en: "A Date" },
      { es: "Un Datetime", en: "A Datetime" },
    ],
    answer: 0,
    explain: {
      es: "Un número de días, igual que CloseDate - TODAY() en una fórmula te da un Number.",
      en: "A number of days, just as CloseDate - TODAY() in a formula gives you a Number.",
    },
  },
  title: { es: "sObjects y null", en: "sObjects and null" },
  summary: {
    es: "Un sObject es un registro entero dentro de una variable: se crea con new y sus campos se leen con un punto. Y cuando un campo está vacío vale null, que si no lo compruebas detiene la transacción.",
    en: "An sObject is a whole record inside a variable: you create it with new and read its fields with a dot. And when a field is empty it is null, which stops the transaction unless you check for it.",
  },
  analogy: { es: "Pulsar «Nuevo» y rellenar el formulario, y el ISBLANK() de tus fórmulas", en: "Clicking “New” and filling in the form, and your formula ISBLANK()" },
  objectives: [
    { es: "Crear un registro en memoria y rellenar sus campos.", en: "Create a record in memory and fill in its fields." },
    { es: "Usar nombres de API en lugar de etiquetas, y saber por qué importa.", en: "Use API names instead of labels, and know why it matters." },
    { es: "Distinguir null de una cadena vacía y de un cero.", en: "Tell null apart from an empty string and from zero." },
    { es: "Reconocer las tres operaciones que hacen saltar un NullPointerException.", en: "Recognise the three operations that trigger a NullPointerException." },
    {
      es: "Comprobar la ausencia de un dato antes de usarlo, con la herramienta adecuada a cada tipo.",
      en: "Check for a missing value before using it, with the right tool for each type.",
    },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "sObject (de «Salesforce object») es el nombre general de cualquier registro, estándar o personalizado: Account, Lead o Assignment_Rule__c son sObjects. Hasta ahora las variables guardaban un dato suelto: un texto, un número, una fecha. Un sObject guarda una fila entera (un registro con todos sus campos) y en Apex se maneja exactamente igual que cualquier otra variable.",
        en: "sObject (from “Salesforce object”) is the general name for any record, standard or custom: Account, Lead and Assignment_Rule__c are all sObjects. Until now variables held a single piece of data: a text, a number, a date. An sObject holds a whole row (a record with all its fields), and in Apex it is handled exactly like any other variable.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Object Manager es la definición; el sObject es la fila", en: "Object Manager is the definition; the sObject is the row" },
      text: {
        es: "Así lo entendí yo: en Setup defines el objeto Account una vez (qué campos tiene, de qué tipo, con qué nombre de API). Eso es el molde. Cada cuenta que existe en la org es una fila hecha con ese molde. Cuando en Apex escribes Account, estás usando el molde; cuando escribes new Account(), estás fabricando una fila nueva.",
        en: "This is how it clicked for me: in Setup you define the Account object once — which fields it has, of what type, with which API name. That is the mould. Every account in the org is a row made from that mould. When you write Account in Apex you are using the mould; when you write new Account() you are making a new row.",
      },
      voice: "otter",
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `Account acc = new Account();
acc.Name = 'Northwind';
acc.Industry = 'Technology';
acc.NumberOfEmployees = 340;

Opportunity opp = new Opportunity(
    Name = 'Renovación',
    Amount = 24500
);

String industry = acc.Industry;
System.debug(opp.Id);`,
            en: `Account acc = new Account();
acc.Name = 'Northwind';
acc.Industry = 'Technology';
acc.NumberOfEmployees = 340;

Opportunity opp = new Opportunity(
    Name = 'Renewal',
    Amount = 24500
);

String industry = acc.Industry;
System.debug(opp.Id);`,
          },
        },
      ],
      empty: { es: "Todavía no hay ningún registro", en: "No records yet" },
      steps: [
        {
          title: { es: "new fabrica una fila vacía", en: "new makes an empty row" },
          text: {
            es: "Account es la definición que ves en Object Manager. new Account() crea una fila con ese molde, y todos sus campos empiezan en [[null]].",
            en: "Account is the definition you see in Object Manager. new Account() makes a row from that mould, and all its fields start as [[null]].",
          },
          at: [0, 1, 1],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Name", value: { es: "null", en: "null" }, fresh: true },
                { name: "Industry", value: { es: "null", en: "null" }, fresh: true },
                { name: "NumberOfEmployees", value: { es: "null", en: "null" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "El punto significa «el campo de»", en: "The dot means “the field of”" },
          text: {
            es: "Rellenas la fila campo a campo, siempre con el nombre de API.",
            en: "You fill the row in field by field, always with the API name.",
          },
          at: [0, 2, 4],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Name", value: { es: "'Northwind'", en: "'Northwind'" }, fresh: true },
                { name: "Industry", value: { es: "'Technology'", en: "'Technology'" }, fresh: true },
                { name: "NumberOfEmployees", value: { es: "340", en: "340" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "La forma corta", en: "The short way" },
          text: {
            es: "Los campos van dentro de los paréntesis, cada uno con su nombre y un solo igual. Hace lo mismo, y es lo que verás en casi cualquier org.",
            en: "The fields go inside the parentheses, each with its name and a single equals sign. It does the same, and it is what you will see in almost any org.",
          },
          at: [0, 6, 9],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Name", value: { es: "'Northwind'", en: "'Northwind'" } },
                { name: "Industry", value: { es: "'Technology'", en: "'Technology'" } },
                { name: "NumberOfEmployees", value: { es: "340", en: "340" } },
              ],
            },
            {
              name: "Opportunity",
              refs: ["opp"],
              fields: [
                { name: "Name", value: { es: "'Renovación'", en: "'Renewal'" }, fresh: true },
                { name: "Amount", value: { es: "24500", en: "24500" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "En memoria, todavía sin guardar", en: "In memory, not saved yet" },
          text: {
            es: "Es como pulsar «Nuevo» y rellenar el formulario sin guardar: no tiene Id, nadie más lo ve y desaparece al terminar. Guardarlo es otra operación ([[dml]]), en el Módulo 4.",
            en: "It is like clicking “New” and filling in the form without saving: it has no Id, nobody else sees it and it is gone at the end. Saving it is another operation ([[dml]]), in Module 4.",
          },
          at: [0, 6, 9],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Name", value: { es: "'Northwind'", en: "'Northwind'" } },
                { name: "Industry", value: { es: "'Technology'", en: "'Technology'" } },
                { name: "NumberOfEmployees", value: { es: "340", en: "340" } },
              ],
            },
            {
              name: "Opportunity",
              refs: ["opp"],
              fields: [
                { name: "Id", value: { es: "null", en: "null" }, fresh: true },
                { name: "Name", value: { es: "'Renovación'", en: "'Renewal'" } },
                { name: "Amount", value: { es: "24500", en: "24500" } },
              ],
            },
          ],
        },
        {
          title: { es: "Leer un campo", en: "Reading a field" },
          text: {
            es: "El mismo punto, a la derecha del igual. El valor sale con el tipo del campo: un texto da un String, una moneda un Decimal y una casilla un Boolean.",
            en: "The same dot, to the right of the equals sign. The value comes out with the field's type: text gives a String, currency a Decimal and a checkbox a Boolean.",
          },
          at: [0, 11, 11],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Name", value: { es: "'Northwind'", en: "'Northwind'" } },
                { name: "Industry", value: { es: "'Technology'", en: "'Technology'" } },
                { name: "NumberOfEmployees", value: { es: "340", en: "340" } },
              ],
            },
            {
              name: "industry",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Technology'", en: "'Technology'" },
            },
          ],
        },
        {
          title: { es: "Te toca: ¿qué imprime?", en: "Your turn: what does it print?" },
          text: {
            es: "La oportunidad tiene nombre e importe. ¿Y su Id?",
            en: "The opportunity has a name and an amount. What about its Id?",
          },
          at: [0, 12, 12],
          guess: {
            options: ["null", "0", "''"],
            answer: 0,
            right: { es: "Eso es: el Id lo pone la base de datos al guardar, y este registro solo existe en memoria.", en: "That is it: the database sets the Id when saving, and this record only exists in memory." },
            wrong: { es: "Imprime null: el Id lo pone la base de datos al guardar, y este registro solo existe en memoria.", en: "It prints null: the database sets the Id when saving, and this record only exists in memory." },
          },
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Name", value: { es: "'Northwind'", en: "'Northwind'" } },
                { name: "Industry", value: { es: "'Technology'", en: "'Technology'" } },
                { name: "NumberOfEmployees", value: { es: "340", en: "340" } },
              ],
            },
            {
              name: "Opportunity",
              refs: ["opp"],
              fields: [
                { name: "Id", value: { es: "null", en: "null" }, secret: true },
                { name: "Name", value: { es: "'Renovación'", en: "'Renewal'" } },
                { name: "Amount", value: { es: "24500", en: "24500" } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "scene3d",
      id: "m01-3d-sobject",
      caption: { es: "Crea registros a partir de la definición y rellena un campo.", en: "Create records from the definition and fill in a field." },
    },
    {
      type: "h",
      text: { es: "El nombre de API manda", en: "The API name rules" },
    },
    {
      type: "p",
      text: {
        es: "En el layout ves «Número de empleados». En Apex escribes NumberOfEmployees. La etiqueta es para las personas y puede cambiar (incluso traducirse) sin romper nada; el nombre de API es el que usa el código, y Salesforce no te deja cambiarlo mientras haya código que lo use.",
        en: "On the layout you see “Number of employees”. In Apex you write NumberOfEmployees. The label is for people and can change (even be translated) without breaking anything; the API name is what the code uses, and Salesforce will not let you change it while code is using it.",
      },
    },
    {
      type: "table",
      head: [
        { es: "Tipo de campo", en: "Field kind" },
        { es: "Cómo se escribe", en: "How it is written" },
        { es: "Ejemplo", en: "Example" },
      ],
      rows: [
        [
          { es: "Estándar", en: "Standard" },
          { es: "Tal cual, sin sufijo.", en: "As is, no suffix." },
          { es: "opportunity.StageName", en: "opportunity.StageName" },
        ],
        [
          { es: "Personalizado", en: "Custom" },
          { es: "Termina en __c (dos guiones bajos).", en: "Ends in __c (two underscores)." },
          { es: "lead.Region__c", en: "lead.Region__c" },
        ],
        [
          { es: "Objeto personalizado", en: "Custom object" },
          { es: "El propio objeto también lleva __c.", en: "The object itself also carries __c." },
          { es: "new Assignment_Rule__c()", en: "new Assignment_Rule__c()" },
        ],
        [
          { es: "Identificador", en: "Identifier" },
          { es: "Siempre se llama Id.", en: "Always called Id." },
          { es: "account.Id", en: "account.Id" },
        ],
      ],
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "En account.Name.trim() el punto hace dos trabajos", en: "In account.Name.trim() the dot does two jobs" },
      text: {
        es: "Esto me confundió al principio, porque el punto hace dos trabajos. El primero significa «el campo de»: account.Name es como el campo de combinación {!Account.Name} de una plantilla de email. El segundo es el de los métodos: a ese String le pides trim(). Se lee de izquierda a derecha, igual que cualquier cadena: registro → campo → método. En fórmula sería TRIM(Account.Name). Mi forma de distinguirlos: si lleva paréntesis es un método; si no los lleva, es un campo.",
        en: "This confused me at first, because the dot does two jobs. The first means «the field of»: account.Name is like the merge field {!Account.Name} in an email template. The second is the method one: you ask that String for trim(). It reads left to right like any chain: record → field → method. In a formula it would be TRIM(Account.Name). My way of telling them apart: with brackets it is a method; without them, it is a field.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Null: cuando el campo está vacío", en: "Null: when the field is empty" },
    },
    {
      type: "p",
      text: {
        es: "null significa que no hay ningún valor: ni cero, ni texto vacío, nada. Abre cualquier lista de Leads de tu org y mira la columna de teléfono: habrá filas en blanco. Ese blanco es null en Apex y, a diferencia de la interfaz, aquí no se ignora educadamente: si intentas usarlo, la [[transaccion]] entera se detiene.",
        en: "null means there is no value at all: not zero, not empty text, nothing. Open any Leads list in your org and look at the phone column: there will be blank rows. That blank is null in Apex and, unlike the UI, here it is not politely ignored: try to use it and the whole [[transaccion|transaction]] stops.",
      },
    },
    {
      type: "h",
      text: { es: "Cuatro cosas que no son lo mismo", en: "Four things that are not the same" },
    },
    {
      type: "table",
      head: [
        { es: "Valor", en: "Value" },
        { es: "Significa", en: "Means" },
        { es: "length() devuelve", en: "length() returns" },
      ],
      rows: [
        [
          { es: "null", en: "null" },
          { es: "Nunca se rellenó.", en: "Never filled in." },
          { es: "NullPointerException", en: "NullPointerException" },
        ],
        [
          { es: "''", en: "''" },
          { es: "Se rellenó con nada.", en: "Filled in with nothing." },
          { es: "0", en: "0" },
        ],
        [
          { es: "'   '", en: "'   '" },
          { es: "Se rellenó con espacios.", en: "Filled in with spaces." },
          { es: "3", en: "3" },
        ],
        [
          { es: "0", en: "0" },
          { es: "Se midió y salió cero.", en: "Measured, and it came out zero." },
          { es: "No aplica (no es texto)", en: "— (not text)" },
        ],
      ],
    },
    {
      type: "h",
      text: { es: "Todo empieza en null", en: "Everything starts as null" },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `String region;
Integer contactCount;
Lead webLead = new Lead(LastName = 'Ruiz');

Boolean exists = region != null;
Boolean missing = String.isBlank(webLead.Company);

String safe = region?.toUpperCase();
String loud = region.toUpperCase();`,
            en: `String region;
Integer contactCount;
Lead webLead = new Lead(LastName = 'Ruiz');

Boolean exists = region != null;
Boolean missing = String.isBlank(webLead.Company);

String safe = region?.toUpperCase();
String loud = region.toUpperCase();`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Declaradas y sin valor", en: "Declared, with no value" },
          text: {
            es: "Valen null, sea del tipo que sea: contactCount no es 0 y region no es un texto vacío.",
            en: "They are null, whatever their type: contactCount is not 0 and region is not an empty text.",
          },
          at: [0, 1, 2],
          objects: [
            {
              name: "region",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
            {
              name: "contactCount",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
          ],
        },
        {
          title: { es: "Los campos sin rellenar, igual", en: "Unfilled fields, the same" },
          text: {
            es: "Nadie dijo la empresa, así que Company es null. Lo mismo pasa con un campo vacío leído de la base de datos.",
            en: "Nobody gave the company, so Company is null. The same goes for an empty field read from the database.",
          },
          at: [0, 3, 3],
          objects: [
            {
              name: "region",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
            {
              name: "contactCount",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
            {
              name: "Lead",
              refs: ["webLead"],
              fields: [
                { name: "LastName", value: { es: "'Ruiz'", en: "'Ruiz'" }, fresh: true },
                { name: "Company", value: { es: "null", en: "null" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Preguntar antes de usar", en: "Asking before using" },
          text: {
            es: "Comparar con null, usando == o !=, vale para cualquier tipo. Aquí responde false: no hay nada.",
            en: "Comparing with null, using == or !=, works for any type. Here the answer is false: there is nothing.",
          },
          at: [0, 5, 5],
          objects: [
            {
              name: "region",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
            {
              name: "exists",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "false", en: "false" },
            },
          ],
        },
        {
          title: { es: "Para textos, algo mejor", en: "For text, something better" },
          text: {
            es: "String.isBlank() detecta de una vez el null, el texto vacío y el que solo tiene espacios. Su contrario es String.isNotBlank().",
            en: "String.isBlank() catches null, empty text and text with only spaces in one go. Its opposite is String.isNotBlank().",
          },
          at: [0, 6, 6],
          objects: [
            {
              name: "Lead",
              refs: ["webLead"],
              fields: [
                { name: "LastName", value: { es: "'Ruiz'", en: "'Ruiz'" } },
                { name: "Company", value: { es: "null", en: "null" } },
              ],
            },
            {
              name: "missing",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "true", en: "true" },
            },
          ],
        },
        {
          title: { es: "?. lee sin explotar", en: "?. reads without blowing up" },
          text: {
            es: "Si lo de la izquierda es null, la expresión entera vale null y no salta ningún error. Úsalo cuando te dé igual que el dato no exista.",
            en: "If what is on the left is null, the whole expression is null and no error is thrown. Use it when you do not mind the data being missing.",
          },
          at: [0, 8, 8],
          objects: [
            {
              name: "region",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
            {
              name: "safe",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
          ],
        },
        {
          title: { es: "Te toca: ¿y con el punto normal?", en: "Your turn: and with the plain dot?" },
          text: {
            es: "La misma línea, sin el signo de interrogación. ¿Qué pasa al ejecutarla?",
            en: "The same line, without the question mark. What happens when it runs?",
          },
          at: [0, 9, 9],
          guess: {
            options: ["null", "''", "NullPointerException"],
            answer: 2,
            right: { es: "Eso es: le has pedido un método a algo que no existe, y la transacción entera se detiene.", en: "That is it: you asked something that does not exist for a method, and the whole transaction stops." },
            wrong: { es: "Salta un NullPointerException: le has pedido un método a algo que no existe.", en: "It throws a NullPointerException: you asked something that does not exist for a method." },
          },
          objects: [
            {
              name: "region",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
            {
              name: "loud",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "no llega a existir", en: "never gets created" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "h",
      text: { es: "Las tres formas de romperlo", en: "The three ways to break it" },
    },
    {
      type: "p",
      text: {
        es: "El error se llama NullPointerException y siempre dice lo mismo: «Attempt to de-reference a null object». Traducido: le has pedido algo a algo que no existe. Ocurre en tres situaciones, y las tres se reconocen a simple vista.",
        en: "The error is called NullPointerException and always says the same thing: “Attempt to de-reference a null object”. Translated: you asked something of something that is not there. It happens in three situations, and all three are visible at a glance.",
      },
    },
    {
      type: "code",
      code: {
        es: `String region = null;
Integer count = null;
Account account = null;

region.toUpperCase();      // 1. llamar a un método sobre null
Integer total = count + 5; // 2. operar aritméticamente con null
String name = account.Name;// 3. leer un campo de un registro null`,
        en: `String region = null;
Integer count = null;
Account account = null;

region.toUpperCase();      // 1. calling a method on null
Integer total = count + 5; // 2. doing arithmetic with null
String name = account.Name;// 3. reading a field off a null record`,
      },
      caption: {
        es: "Las tres fallan en ejecución, no al compilar: el compilador no sabe qué valdrá la variable.",
        en: "All three fail at runtime, not at compile time: the compiler cannot know what the variable will hold.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "La excepción que no salta", en: "The exception that does not fire" },
      text: {
        es: "Concatenar texto con null no da error: 'Región: ' + null produce 'Región: null', con la palabra «null» escrita tal cual dentro del texto. Es peor que un error, porque no se entera nadie hasta que un cliente ve «Estimado null» en un correo.",
        en: "Concatenating text with null does not error: 'Region: ' + null produces 'Region: null', with the word “null” written out inside the text. That is worse than an error, because nobody notices until a customer reads “Dear null” in an email.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Ya escribiste esto en una fórmula", en: "You already wrote this in a formula" },
      text: {
        es: "Yo ya escribía esto en fórmulas: ISBLANK(Region__c) y BLANKVALUE(Region__c, 'Sin región') son exactamente la misma idea: comprobar el hueco antes de usarlo y decidir qué poner si está vacío. Apex te obliga a hacerlo explícito, pero la lógica es la que ya aplicabas.",
        en: "I was already writing this in formulas: ISBLANK(Region__c) and BLANKVALUE(Region__c, 'No region') are exactly the same idea: check the gap before using it and decide what to show if it is empty. Apex makes you spell it out, but the logic is the one you already applied.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿qué vale el campo Id de un registro recién creado con new? ¿Cuáles son las tres operaciones que hacen saltar un NullPointerException? ¿Y qué operación con null no da error, sino un texto raro?",
        en: "Without looking up: what is the Id field of a record just created with new? Which three operations throw a NullPointerException? And which operation with null gives no error, only odd text?",
      },
    },
  ],
  quiz: [
    {
      id: "m01-l05-q1",
      kind: "single",
      prompt: { es: "¿Qué imprime este código?", en: "What does this code print?" },
      code: {
        es: `Contact c = new Contact(LastName = 'García');
System.debug(c.Id);`,
        en: `Contact c = new Contact(LastName = 'Garcia');
System.debug(c.Id);`,
      },
      options: [
        { es: "null", en: "null" },
        { es: "Un Id de 18 caracteres.", en: "An 18-character Id." },
        { es: "0", en: "0" },
        { es: "Lanza una excepción.", en: "It throws an exception." },
      ],
      answer: 0,
      explain: {
        es: "El Id lo asigna la base de datos al guardar. Hasta que no haya un insert, el registro solo existe en memoria y su Id está vacío.",
        en: "The Id is assigned by the database on save. Until there is an insert, the record only exists in memory and its Id is empty.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m01-l05-q2",
      kind: "single",
      prompt: {
        es: "Tienes un campo personalizado con etiqueta «Región» y nombre de API Region__c. ¿Cómo lo asignas en Apex?",
        en: "You have a custom field labelled “Region” with API name Region__c. How do you set it in Apex?",
      },
      options: [
        { es: "lead.Region__c = 'EMEA';", en: "lead.Region__c = 'EMEA';" },
        { es: "lead.Región = 'EMEA';", en: "lead.Region = 'EMEA';" },
        { es: "lead.Region_c = 'EMEA';", en: "lead.Region_c = 'EMEA';" },
        { es: "lead['Región'] = 'EMEA';", en: "lead['Region'] = 'EMEA';" },
      ],
      answer: 0,
      explain: {
        es: "Siempre el nombre de API, y los campos personalizados llevan dos guiones bajos antes de la c. Con uno solo no compila.",
        en: "Always the API name, and custom fields carry two underscores before the c. With only one it does not compile.",
      },
    },
    {
      id: "m01-l05-q4",
      kind: "multi",
      prompt: { es: "¿Cuáles de estas afirmaciones sobre un registro creado con new son ciertas?", en: "Which of these statements about a record created with new are true?" },
      options: [
        { es: "Existe solo en la memoria de esta transacción.", en: "It exists only in this transaction's memory." },
        { es: "Su Id está vacío hasta que se guarde.", en: "Its Id is empty until it is saved." },
        { es: "Otros usuarios pueden verlo en la interfaz.", en: "Other users can see it in the UI." },
        { es: "Sus campos se leen y escriben con un punto.", en: "Its fields are read and written with a dot." },
      ],
      answers: [0, 1, 3],
      explain: {
        es: "Hasta que no se ejecuta un DML no existe para nadie más. Es exactamente el formulario «Nuevo» a medio rellenar.",
        en: "Until a DML runs it does not exist for anyone else. It is exactly the half-filled “New” form.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m01-l05-q6",
      kind: "text",
      prompt: {
        es: "Escribe la línea que crea en memoria una oportunidad con el nombre 'Renovación' usando la forma corta (los campos dentro de los paréntesis). Llama a la variable opp.",
        en: "Write the line that creates an opportunity in memory named 'Renewal' using the short form (fields inside the brackets). Name the variable opp.",
      },
      accept: [
        "opportunity\\s+opp\\s*=\\s*new\\s+opportunity\\s*\\(\\s*name\\s*=\\s*'[^']+'\\s*\\)\\s*;?",
      ],
      placeholder: { es: "Opportunity opp = …", en: "Opportunity opp = …" },
      explain: {
        es: "Opportunity opp = new Opportunity(Name = 'Renovación'); dentro de los paréntesis va un solo igual, aunque parezca una comparación.",
        en: "Opportunity opp = new Opportunity(Name = 'Renewal'); — inside the brackets it is a single equals, even though it looks like a comparison.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m01-l06-q1",
      kind: "single",
      prompt: { es: "¿Qué imprime este código?", en: "What does this code print?" },
      code: {
        es: `String region;
System.debug('Región: ' + region);`,
        en: `String region;
System.debug('Region: ' + region);`,
      },
      options: [
        { es: "Región: null", en: "Region: null" },
        { es: "Región: ", en: "Region: " },
        { es: "Lanza NullPointerException.", en: "It throws a NullPointerException." },
        { es: "No compila.", en: "It does not compile." },
      ],
      answer: 0,
      explain: {
        es: "Concatenar con null no falla: escribe la palabra «null» dentro del texto. Es el bug que acaba en un correo que empieza por «Estimado null».",
        en: "Concatenating with null does not fail: it writes the word “null” into the text. It is the bug that ends up in an email starting “Dear null”.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m01-l06-q2",
      kind: "single",
      prompt: { es: "¿Cuál de estas líneas lanza un NullPointerException?", en: "Which of these lines throws a NullPointerException?" },
      code: {
        es: `String empty = '';
String missing = null;`,
        en: `String empty = '';
String missing = null;`,
      },
      options: [
        { es: "missing.length()", en: "missing.length()" },
        { es: "empty.length()", en: "empty.length()" },
        { es: "String.isBlank(missing)", en: "String.isBlank(missing)" },
        { es: "'x' + missing", en: "'x' + missing" },
      ],
      answer: 0,
      explain: {
        es: "empty sí es un texto (vacío, pero existe) y devuelve 0. missing no existe, así que no hay a quién pedirle length(). isBlank() está pensado precisamente para aceptar null.",
        en: "empty is a string — empty, but present — and returns 0. missing does not exist, so there is nobody to ask for length(). isBlank() exists precisely to accept null.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m01-l06-q3",
      kind: "single",
      prompt: {
        es: "Los Leads del formulario web a veces traen Region__c vacío, a veces con espacios y a veces sin rellenar. ¿Qué comprobación los cubre los tres casos?",
        en: "Web-form Leads sometimes arrive with Region__c empty, sometimes with spaces, sometimes never filled. Which check covers all three?",
      },
      options: [
        { es: "String.isBlank(lead.Region__c)", en: "String.isBlank(lead.Region__c)" },
        { es: "lead.Region__c == null", en: "lead.Region__c == null" },
        { es: "lead.Region__c == ''", en: "lead.Region__c == ''" },
        { es: "lead.Region__c.length() == 0", en: "lead.Region__c.length() == 0" },
      ],
      answer: 0,
      explain: {
        es: "isBlank() cubre null, cadena vacía y cadena de espacios de una vez. Y lead.Region__c.length() == 0, además, explotaría justo en el caso que intenta detectar: si Region__c es null, no hay a quién pedirle length().",
        en: "isBlank() covers null, empty string and whitespace-only in one go. And lead.Region__c.length() == 0 would also explode on the exact case it is trying to detect: if Region__c is null, there is nothing to ask for length().",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m01-l06-q5",
      kind: "multi",
      prompt: { es: "¿Cuáles de estas variables valen null justo después de declararse?", en: "Which of these variables are null right after being declared?" },
      options: [
        { es: "Integer count;", en: "Integer count;" },
        { es: "Boolean isActive;", en: "Boolean isActive;" },
        { es: "String region;", en: "String region;" },
        { es: "Integer count = 0;", en: "Integer count = 0;" },
      ],
      answers: [0, 1, 2],
      explain: {
        es: "Todo lo declarado sin asignar vale null, incluidos los números y los Boolean. Solo la cuarta tiene un valor real, que además no es null sino cero.",
        en: "Anything declared without a value is null, numbers and Booleans included. Only the fourth has a real value — and that value is zero, not null.",
      },
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 3 DE 6 · Hasta ahora llevabas los datos de Northwind en variables sueltas, como apuntes en un papel. Hoy pasan a donde viven de verdad: dentro de un registro. Crea en memoria el Lead que originó esta renovación y saca de ÉL (no de textos sueltos) los valores que necesita el panel. Pero la campaña trajo un segundo Lead, y llegó a medias: sin región y sin empleados. Antes de arreglar nada (eso es la tarea 4) escribe el diagnóstico de qué falta, sin que el código explote.",
      en: "TASK 3 OF 6 · Until now you carried Northwind's data in loose variables, like notes on paper. Today it moves where it really lives: inside a record. Create in memory the Lead that started this renewal and derive from IT, not from loose strings, the values the dashboard needs. But the campaign brought a second Lead, and it arrived half-filled: no region and no employees. Before fixing anything (that is task 4), write the diagnosis of what is missing, without the code exploding.",
    },
    brief: [
      {
        es: "Crea un Lead llamado newLead con Company = '  northwind trading  ', LastName = 'Torres' y NumberOfEmployees = 120.",
        en: "Create a Lead named newLead with Company = '  northwind trading  ', LastName = 'Torres' and NumberOfEmployees = 120.",
      },
      { es: "Asigna también el campo personalizado Region__c con el valor 'EMEA'.", en: "Also set the custom field Region__c to 'EMEA'." },
      {
        es: "cleanCompany: el nombre de empresa del Lead, sin los espacios de los extremos. Léelo del registro, no de un texto suelto.",
        en: "cleanCompany: the Lead's company name with the outer spaces removed. Read it from the record, not from a loose string.",
      },
      {
        es: "employeeCount: el número de empleados del Lead. Elige el tipo que corresponde a un recuento.",
        en: "employeeCount: the Lead's employee count. Choose the type that fits a count.",
      },
      { es: "capturedOn: el día en que se captura el Lead, que es hoy.", en: "capturedOn: the day the Lead is captured, which is today." },
      {
        es: "regionMissing: Boolean que diga si la región del Lead incompleto está ausente, vacía o solo con espacios. Elige la comprobación que cubre los tres casos.",
        en: "regionMissing: a Boolean saying whether the incomplete Lead's region is absent, empty or whitespace-only. Choose the check that covers all three.",
      },
      {
        es: "companyUsable: Boolean que diga si la empresa del Lead incompleto sí se puede usar.",
        en: "companyUsable: a Boolean saying whether the incomplete Lead's company is actually usable.",
      },
      {
        es: "safeRegionUpper: la región del Lead incompleto en mayúsculas, sin que el código falle si no existe. Usa el operador de navegación segura.",
        en: "safeRegionUpper: the incomplete Lead's region in upper case, without the code failing when it is missing. Use the safe navigation operator.",
      },
      {
        es: "employeesMissing: Boolean que diga si el número de empleados del Lead incompleto no tiene valor. Para un número no sirve isBlank().",
        en: "employeesMissing: a Boolean saying whether the incomplete Lead's employee count has no value. isBlank() does not work for a number.",
      },
    ],
    starter: {
      es: `// CASO: campaña de renovaciones · cliente Northwind Trading
// Tarea 3 de 6: los datos entran en registros, y uno llega a medias.

// Parte 1: crea el Lead completo en memoria y deriva los valores leyéndolos de él.


// Parte 2: este segundo Lead llegó del formulario sin región ni empleados.
Lead incompleteLead = new Lead(LastName = 'Ruiz');
incompleteLead.Company = '   ';

// Diagnostica el Lead incompleto. Que no explote nada.

`,
      en: `// CASE: renewals campaign · customer Northwind Trading
// Task 3 of 6: the data moves into records, and one arrives half-filled.

// Part 1: create the complete Lead in memory and derive the values by reading them from it.


// Part 2: this second Lead came from the form with no region and no employees.
Lead incompleteLead = new Lead(LastName = 'Ruiz');
incompleteLead.Company = '   ';

// Diagnose the incomplete Lead. Nothing may explode.

`,
    },
    hints: [
      {
        es: "Mira de qué parte es el check en rojo. En la parte 1 suele fallar el nombre de API (Region__c lleva __c) o leer un texto suelto en vez del campo del registro. En la parte 2, casi siempre es una llamada a un método sobre un campo que puede estar vacío.",
        en: "Check which part the red check belongs to. In part 1 it is usually the API name (Region__c takes __c) or reading a loose string instead of the record's field. In part 2 it is almost always a method call on a field that may be empty.",
      },
      {
        es: "Para crear el registro: new Lead(Campo = valor, …), y para leer, registro.Campo. Para diagnosticar: en texto, String.isBlank() cubre null, vacío y espacios de una vez; para un número, isBlank() no sirve y se compara con == null; y para leer sin riesgo, ?. en lugar del punto.",
        en: "To create the record: new Lead(Field = value, …), and to read, record.Field. To diagnose: for text, String.isBlank() covers null, empty and blanks in one go; for a number isBlank() does not apply, so compare with == null; and to read without risk, ?. instead of the dot.",
      },
      {
        es: "Te dejo tres moldes: String cleanCompany = newLead.Company.trim(); Boolean regionMissing = String.isBlank(incompleteLead.Region__c); String safeRegionUpper = incompleteLead.Region__c?.toUpperCase();",
        en: "Here are three templates: String cleanCompany = newLead.Company.trim(); Boolean regionMissing = String.isBlank(incompleteLead.Region__c); String safeRegionUpper = incompleteLead.Region__c?.toUpperCase();",
      },
    ],
    solution: {
      es: `Lead newLead = new Lead(
    Company = '  northwind trading  ',
    LastName = 'Torres',
    NumberOfEmployees = 120
);
newLead.Region__c = 'EMEA';

String cleanCompany = newLead.Company.trim();
Integer employeeCount = newLead.NumberOfEmployees;
Date capturedOn = Date.today();

Boolean regionMissing = String.isBlank(incompleteLead.Region__c);
Boolean companyUsable = String.isNotBlank(incompleteLead.Company);
String safeRegionUpper = incompleteLead.Region__c?.toUpperCase();
Boolean employeesMissing = incompleteLead.NumberOfEmployees == null;`,
      en: `Lead newLead = new Lead(
    Company = '  northwind trading  ',
    LastName = 'Torres',
    NumberOfEmployees = 120
);
newLead.Region__c = 'EMEA';

String cleanCompany = newLead.Company.trim();
Integer employeeCount = newLead.NumberOfEmployees;
Date capturedOn = Date.today();

Boolean regionMissing = String.isBlank(incompleteLead.Region__c);
Boolean companyUsable = String.isNotBlank(incompleteLead.Company);
String safeRegionUpper = incompleteLead.Region__c?.toUpperCase();
Boolean employeesMissing = incompleteLead.NumberOfEmployees == null;`,
    },
    checks: [
      {
        id: "l05-c1",
        label: { es: "Crea un Lead en memoria con los tres campos estándar", en: "Creates a Lead in memory with the three standard fields" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Lead\\s+newLead\\s*=\\s*new\\s+Lead\\s*\\(",
            },
            {
              op: "match",
              pattern: "Company\\s*=",
            },
            {
              op: "match",
              pattern: "LastName\\s*=",
            },
            {
              op: "match",
              pattern: "NumberOfEmployees\\s*=\\s*120",
            },
          ],
        },
        onFail: {
          es: "El registro se fabrica con new Lead(...) y los campos se escriben con su nombre de API exacto: Company, LastName, NumberOfEmployees.",
          en: "The record is produced with new Lead(...) and the fields are written with their exact API names: Company, LastName, NumberOfEmployees.",
        },
        otter: {
          es: "El Lead se fabrica con new Lead(...), y los campos se escriben con su nombre de API exacto, el que ves en Object Manager, no la etiqueta: Company, LastName, NumberOfEmployees.",
          en: "The Lead is made with new Lead(...), and the fields are written with their exact API name, the one you see in Object Manager, not the label: Company, LastName, NumberOfEmployees.",
        },
      },
      {
        id: "l05-c2",
        label: { es: "Asigna el campo personalizado Region__c", en: "Sets the custom field Region__c" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Region__c\\s*=\\s*'EMEA'",
            },
            {
              op: "absent",
              pattern: "Region_c\\s*=",
            },
          ],
        },
        onFail: {
          es: "Los campos personalizados llevan dos guiones bajos antes de la c: Region__c. Con uno solo, Apex no encuentra el campo y no compila.",
          en: "Custom fields carry two underscores before the c: Region__c. With only one, Apex cannot find the field and will not compile.",
        },
        otter: {
          es: "Region__c es un campo personalizado, y su nombre de API lleva dos guiones bajos antes de la c, tal como lo ves en Fields & Relationships. Con uno solo, Apex no encuentra el campo y no compila.",
          en: "Region__c is a custom field, and its API name has two underscores before the c, exactly as you see it in Fields & Relationships. With just one, Apex cannot find the field and it does not compile.",
        },
      },
      {
        id: "l05-c3",
        label: { es: "cleanCompany se lee del registro y se limpia", en: "cleanCompany is read off the record and cleaned" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "String\\s+cleanCompany\\s*=",
            },
            {
              op: "match",
              pattern: "cleanCompany\\s*=\\s*newLead\\s*\\.\\s*Company\\s*\\.\\s*trim\\s*\\(\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Tiene que salir del registro: newLead.Company.trim(). Si vuelves a escribir el texto a mano, el día que cambie el Lead el panel seguirá mostrando lo de antes.",
          en: "It must come off the record: newLead.Company.trim(). Retype the text by hand and the day the Lead changes, the dashboard keeps showing the old value.",
        },
        otter: {
          es: "cleanCompany tiene que salir del registro, como un campo de combinación: newLead.Company.trim(). Si vuelves a escribir el texto a mano, el día que cambie el Lead la ficha seguirá mostrando lo de antes.",
          en: "cleanCompany has to come from the record, like a merge field: newLead.Company.trim(). If you type the text again by hand, the day the Lead changes the sheet will still show the old value.",
        },
        onPass: {
          es: "Leer del registro en vez de repetir el literal es lo que hace que el código siga sirviendo con el siguiente Lead.",
          en: "Reading from the record instead of repeating the literal is what keeps the code useful for the next Lead.",
        },
      },
      {
        id: "l05-c4",
        label: { es: "employeeCount es Integer y sale del campo", en: "employeeCount is an Integer taken from the field" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Integer\\s+employeeCount\\s*=",
            },
            {
              op: "match",
              pattern: "employeeCount\\s*=\\s*newLead\\s*\\.\\s*NumberOfEmployees",
            },
          ],
        },
        onFail: {
          es: "Un recuento de empleados es Integer, y el valor tiene que leerse del campo del registro, no volver a escribirse.",
          en: "An employee count is an Integer, and the value has to be read from the record's field rather than retyped.",
        },
        otter: {
          es: "employeeCount es el campo Employees del Lead: un número entero, Integer. Y el valor se lee del registro (newLead.NumberOfEmployees), no se vuelve a teclear.",
          en: "employeeCount is the Lead's Employees field: a whole number, an Integer. And the value is read from the record (newLead.NumberOfEmployees), not typed again.",
        },
      },
      {
        id: "l05-c5",
        label: { es: "capturedOn es un Date de hoy", en: "capturedOn is today's Date" },
        rule: {
          op: "match",
          pattern: "Date\\s+capturedOn\\s*=\\s*(Date|System)\\s*\\.\\s*today\\s*\\(\\s*\\)",
        },
        onFail: {
          es: "«El día en que se captura» es un día, no un instante: Date.today(). Datetime.now() añadiría una hora y una zona horaria que nadie pidió.",
          en: "“The day it is captured” is a day, not an instant: Date.today(). Datetime.now() would add a time and a zone nobody asked for.",
        },
        otter: {
          es: "capturedOn es como un campo Date: solo importa el día, así que Date.today(). Datetime.now() sería un campo Date/Time, con una hora y una zona horaria que nadie pidió.",
          en: "capturedOn is like a Date field: only the day matters, so Date.today(). Datetime.now() would be a Date/Time field, with a time and a time zone nobody asked for.",
        },
      },
      {
        id: "l06-c1",
        label: { es: "regionMissing usa isBlank sobre el campo del Lead", en: "regionMissing uses isBlank on the Lead's field" },
        rule: {
          op: "match",
          pattern: "Boolean\\s+regionMissing\\s*=\\s*String\\s*\\.\\s*isBlank\\s*\\(\\s*incompleteLead\\s*\\.\\s*Region__c\\s*\\)",
        },
        onFail: {
          es: "Comparar solo con null dejaría pasar la cadena vacía y la de espacios, que es exactamente lo que manda un formulario web. String.isBlank() cubre los tres casos de una vez.",
          en: "Comparing against null alone would let the empty string and the whitespace string through — exactly what a web form sends. String.isBlank() covers all three at once.",
        },
        otter: {
          es: "regionMissing es tu ISBLANK(Region__c). Comparar solo con null dejaría pasar la cadena vacía y la de espacios, que es exactamente lo que manda un formulario web. String.isBlank() cubre los tres casos de una vez.",
          en: "regionMissing is your ISBLANK(Region__c). Comparing only with null would let through the empty string and the string of spaces, which is exactly what a web form sends. String.isBlank() covers all three cases at once.",
        },
        onPass: {
          es: "isBlank() en vez de == null: has cubierto el caso que de verdad llega en producción, no solo el de manual.",
          en: "isBlank() instead of == null: you covered the case that actually arrives in production, not just the textbook one.",
        },
      },
      {
        id: "l06-c2",
        label: { es: "companyUsable comprueba que la empresa sí sirve", en: "companyUsable checks the company is actually usable" },
        rule: {
          op: "any",
          of: [
            {
              op: "match",
              pattern: "Boolean\\s+companyUsable\\s*=\\s*String\\s*\\.\\s*isNotBlank\\s*\\(\\s*incompleteLead\\s*\\.\\s*Company\\s*\\)",
            },
            {
              op: "match",
              pattern: "Boolean\\s+companyUsable\\s*=\\s*!\\s*String\\s*\\.\\s*isBlank\\s*\\(\\s*incompleteLead\\s*\\.\\s*Company\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "La empresa de este Lead es '   ': existe, pero no sirve para nada. isNotBlank() responde a «¿puedo usarlo?», que es la pregunta real.",
          en: "This Lead's company is '   ': it exists, but it is useless. isNotBlank() answers “can I use it?”, which is the real question.",
        },
        otter: {
          es: "companyUsable: la empresa de este Lead es '   '. Es como un campo que parece relleno pero solo tiene espacios: existe, pero no sirve para nada. isNotBlank() responde a «¿puedo usarlo?», que es la pregunta real.",
          en: "companyUsable: this Lead's company is '   '. It is like a field that looks filled in but only holds spaces: it exists, but it is no use. isNotBlank() answers «can I use it?», which is the real question.",
        },
      },
      {
        id: "l06-c3",
        label: { es: "safeRegionUpper usa navegación segura", en: "safeRegionUpper uses safe navigation" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "String\\s+safeRegionUpper\\s*=",
            },
            {
              op: "match",
              pattern: "Region__c\\s*\\?\\.\\s*toUpperCase\\s*\\(\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Con el punto normal, toUpperCase() sobre un campo vacío lanza NullPointerException y para la transacción. Con ?. la expresión devuelve null y el código sigue.",
          en: "With the plain dot, toUpperCase() on an empty field throws a NullPointerException and halts the transaction. With ?. the expression returns null and the code carries on.",
        },
        otter: {
          es: "safeRegionUpper: con el punto normal, toUpperCase() sobre un campo vacío lanza NullPointerException y se para todo, como el error rojo que impide guardar. Con ?. la expresión devuelve null y el código sigue.",
          en: "safeRegionUpper: with the plain dot, toUpperCase() on an empty field throws NullPointerException and everything stops, like the red error that blocks a save. With ?. the expression returns null and the code carries on.",
        },
      },
      {
        id: "l06-c4",
        label: { es: "employeesMissing compara el número con null", en: "employeesMissing compares the number against null" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Boolean\\s+employeesMissing\\s*=",
            },
            {
              op: "match",
              pattern: "incompleteLead\\s*\\.\\s*NumberOfEmployees\\s*==\\s*null",
            },
          ],
        },
        onFail: {
          es: "isBlank() solo existe para texto. Para un número, la comprobación es comparar con null: NumberOfEmployees == null.",
          en: "isBlank() only exists for text. For a number, the check is a comparison against null: NumberOfEmployees == null.",
        },
        otter: {
          es: "employeesMissing: en una fórmula, ISBLANK() vale también para números, pero en Apex isBlank() solo existe para texto. Para un número se compara con null: NumberOfEmployees == null.",
          en: "employeesMissing: in a formula, ISBLANK() also works for numbers, but in Apex isBlank() only exists for text. For a number you compare with null: NumberOfEmployees == null.",
        },
      },
      {
        id: "l06-c5",
        label: { es: "Ninguna línea llama a un método directamente sobre un campo que puede faltar", en: "No line calls a method straight on a field that may be missing" },
        rule: {
          op: "absent",
          pattern: "incompleteLead\\s*\\.\\s*(Region__c|Company)\\s*\\.\\s*(toUpperCase|toLowerCase|trim|length|substring)\\s*\\(",
        },
        onFail: {
          es: "Queda una llamada directa sobre un campo que puede venir vacío. Tal cual está, un solo Lead sin región tira la carga entera: o la envuelves en una comprobación, o usas el operador ?. en esa llamada.",
          en: "There is still a direct call on a field that can arrive empty. Either guard it or use ?. — as written, one region-less Lead brings the whole load down.",
        },
        otter: {
          es: "Queda una línea que llama a un método directamente sobre un campo que puede venir vacío. Es el error rojo al guardar, esperando su momento: tal cual está, un solo Lead sin región tira la carga entera. O la envuelves en una comprobación, o usas el operador ?. en esa llamada.",
          en: "There is still a line calling a method straight on a field that can come in empty. It is the red save error, waiting for its moment: either wrap it in a check or use ?. — as it is, a single Lead without a region brings the whole load down.",
        },
      },
    ],
    rubric: [
      {
        es: "Si este Lead viniera de un formulario y Company llegara vacío, ¿qué haría .trim()? Esa pregunta la responde la segunda parte de esta misma lección.",
        en: "If this Lead came from a form and Company arrived empty, what would .trim() do? The second half of this same lesson answers that question.",
      },
      {
        es: "Ahora tienes el diagnóstico, pero los datos siguen igual. ¿Con qué los sustituirías cuando faltan? Esa decisión llega en la lección 4.",
        en: "You have the diagnosis, but the data is unchanged. What would you substitute when a value is missing? That decision comes in lesson 4.",
      },
    ],
    outro: {
      es: "Ya creas registros en memoria, lees sus campos con el punto y detectas los huecos: isBlank() para texto, == null para números y ?. para leer sin riesgo. En la tarea 4, saber qué falta ya no basta: toca decidir qué mostrar cuando falta, y convertir lo que la integración manda como texto.",
      en: "You now create records in memory, read their fields with the dot and spot the gaps: isBlank() for text, == null for numbers and ?. to read safely. In task 4, knowing what is missing is no longer enough: you decide what to show when it is missing, and convert what the integration sends as text.",
    },
    voice: "otter",
  },
};
