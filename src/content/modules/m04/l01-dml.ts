import type { Lesson } from "@/lib/types";

export const l01Dml: Lesson = {
  id: "m04-l01",
  slug: "insert-update-delete-upsert",
  n: 1,
  kind: "lesson",
  minutes: 35,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso del Módulo 3", en: "Remember? · Review of Module 3" },
    prompt: {
      es: "Tienes los Ids de 200 cuentas en un Set. ¿Cómo las traes de la base de datos?",
      en: "You have the Ids of 200 accounts in a Set. How do you fetch them from the database?",
    },
    options: [
      { es: "Una consulta con WHERE Id IN :accountIds", en: "One query with WHERE Id IN :accountIds" },
      { es: "Una consulta por Id dentro de un bucle", en: "One query per Id inside a loop" },
      { es: "Con una búsqueda SOSL", en: "With a SOSL search" },
    ],
    answer: 0,
    explain: {
      es: "Una consulta con IN: un solo viaje. Hoy empiezas a escribir datos, y la regla es la misma: nada de viajes a la base de datos dentro de un bucle.",
      en: "One query with IN: a single trip. Today you start writing data, and the rule is the same: no trips to the database inside a loop.",
    },
  },
  title: { es: "DML: escribir en la base de datos", en: "DML: writing to the database" },
  summary: {
    es: "insert, update, delete y upsert son las operaciones de Data Loader escritas en código. Y la decisión de negocio que hay detrás de cada carga: todo o nada, o guardar lo que se pueda y leer cada error.",
    en: "insert, update, delete and upsert are Data Loader's operations written as code. And the business decision behind every load: all or nothing, or save what you can and read every error.",
  },
  analogy: {
    es: "Data Loader: Insert, Update, Upsert, Delete, y su success.csv y error.csv",
    en: "Data Loader: Insert, Update, Upsert, Delete, and its success.csv and error.csv",
  },
  objectives: [
    {
      es: "Crear, modificar, borrar y recuperar registros con insert, update, delete y undelete.",
      en: "Create, change, delete and restore records with insert, update, delete and undelete.",
    },
    {
      es: "Usar upsert con un campo de Id externo para crear o actualizar según exista.",
      en: "Use upsert with an external Id field to create or update depending on whether it exists.",
    },
    { es: "Explicar qué dispara un DML: reglas de validación, flows y triggers.", en: "Explain what a DML sets off: validation rules, flows and triggers." },
    { es: "Explicar qué hace insert cuando falla un solo registro de la lista.", en: "Explain what insert does when a single record in the list fails." },
    { es: "Usar Database.insert(lista, false) y leer cada SaveResult.", en: "Use Database.insert(list, false) and read each SaveResult." },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "En el Módulo 3 aprendiste a leer la base de datos. Todo lo que has construido hasta ahora (objetos con new, campos cambiados, listas preparadas) vive solo en memoria y desaparece al terminar la [[transaccion|transacción]]. Para que algo se guarde de verdad hace falta [[dml|DML]]: las instrucciones que escriben en la base de datos.",
        en: "In Module 3 you learned to read the database. Everything you have built so far (objects made with new, fields changed, lists prepared) lives only in memory and disappears when the [[transaccion|transaction]] ends. For anything to be really saved you need [[dml|DML]]: the statements that write to the database.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "La primera vez que vi esto pensé en Data Loader: Insert, Update, Upsert, Delete son exactamente las instrucciones de esta lección, con las mismas reglas (Update necesita el Id, Upsert un Id externo, lo borrado va a la Papelera). En Flow son Create, Update y Delete Records. Apex no inventa nada: te da las mismas operaciones con más control.",
        en: "The first time I saw this I thought of Data Loader: Insert, Update, Upsert, Delete are exactly this lesson's statements, with the same rules (Update needs the Id, Upsert an external Id, deleted records go to the Recycle Bin). In Flow they are Create, Update and Delete Records. Apex invents nothing: it gives you the same operations with more control.",
      },
      voice: "otter",
    },
    {
      type: "livecode",
      parts: [
        {
          file: "insert, update",
          code: {
            es: `Account acc = new Account(
    Name = 'Nimbus', ERP_Id__c = 'C-1');
insert acc;

List<Contact> contacts = new List<Contact>{
    new Contact(LastName = 'Ortega', AccountId = acc.Id),
    new Contact(LastName = 'Silva', AccountId = acc.Id)
};
insert contacts;

acc.Rating = 'Hot';
update acc;`,
            en: `Account acc = new Account(
    Name = 'Nimbus', ERP_Id__c = 'C-1');
insert acc;

List<Contact> contacts = new List<Contact>{
    new Contact(LastName = 'Ortega', AccountId = acc.Id),
    new Contact(LastName = 'Silva', AccountId = acc.Id)
};
insert contacts;

acc.Rating = 'Hot';
update acc;`,
          },
        },
        {
          file: "upsert, delete",
          code: {
            es: `List<Account> fromErp = new List<Account>{
    new Account(ERP_Id__c = 'C-1', Name = 'Nimbus'),
    new Account(ERP_Id__c = 'C-2', Name = 'Aurora')
};
upsert fromErp Account.Fields.ERP_Id__c;

delete acc;
System.debug(acc.Name);`,
            en: `List<Account> fromErp = new List<Account>{
    new Account(ERP_Id__c = 'C-1', Name = 'Nimbus'),
    new Account(ERP_Id__c = 'C-2', Name = 'Aurora')
};
upsert fromErp Account.Fields.ERP_Id__c;

delete acc;
System.debug(acc.Name);`,
          },
        },
      ],
      panel: { es: "En la base de datos y en memoria", en: "In the database and in memory" },
      steps: [
        {
          title: { es: "De momento, solo en memoria", en: "For now, only in memory" },
          text: {
            es: "Es el formulario sin guardar: no tiene Id y nadie más lo ve.",
            en: "It is the unsaved form: it has no Id and nobody else sees it.",
          },
          at: [0, 1, 2],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Id", value: { es: "null", en: "null" }, fresh: true },
                { name: "Name", value: { es: "'Nimbus'", en: "'Nimbus'" } },
                { name: "Rating", value: { es: "null", en: "null" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [],
              result: { es: "nada aún", en: "nothing yet" },
            },
          ],
        },
        {
          title: { es: "insert: ahora existe", en: "insert: now it exists" },
          text: {
            es: "Salesforce la guarda y rellena el Id en tu variable, como el success.csv de Data Loader.",
            en: "Salesforce saves it and fills in the Id on your variable, like Data Loader's success.csv.",
          },
          at: [0, 3, 3],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" }, fresh: true },
                { name: "Name", value: { es: "'Nimbus'", en: "'Nimbus'" } },
                { name: "Rating", value: { es: "null", en: "null" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" }, fresh: true },
                { name: "Name", value: { es: "Nimbus", en: "Nimbus" }, fresh: true },
                { name: "Rating", value: { es: "null", en: "null" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Una instrucción para toda la lista", en: "One statement for the whole list" },
          text: {
            es: "Con ese Id creas los hijos. Dos contactos, un solo insert: a la base de datos se va una vez, no dos.",
            en: "With that Id you create the children. Two contacts, a single insert: one trip to the database, not two.",
          },
          at: [0, 9, 9],
          objects: [
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" } },
                { name: "Name", value: { es: "Nimbus", en: "Nimbus" } },
                { name: "Rating", value: { es: "null", en: "null" } },
              ],
            },
            {
              name: "Contact",
              db: true,
              fields: [
                { name: "Ortega →", value: { es: "001A", en: "001A" }, fresh: true },
                { name: "Silva →", value: { es: "001A", en: "001A" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Cambiar un campo no lo guarda", en: "Changing a field does not save it" },
          text: {
            es: "acc ya dice Hot, pero la base de datos sigue como estaba. Si el código acabara aquí, el cambio se perdería.",
            en: "acc already says Hot, but the database is still as it was. If the code ended here, the change would be lost.",
          },
          at: [0, 11, 11],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" } },
                { name: "Name", value: { es: "'Nimbus'", en: "'Nimbus'" } },
                { name: "Rating", value: { es: "'Hot'", en: "'Hot'" }, fresh: true },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" } },
                { name: "Name", value: { es: "Nimbus", en: "Nimbus" } },
                { name: "Rating", value: { es: "null", en: "null" } },
              ],
            },
          ],
        },
        {
          title: { es: "update: ahora sí", en: "update: now it is saved" },
          text: {
            es: "Usa el Id para saber qué registro cambiar. Sin Id, falla, igual que en Data Loader.",
            en: "It uses the Id to know which record to change. With no Id it fails, just like in Data Loader.",
          },
          at: [0, 12, 12],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" } },
                { name: "Name", value: { es: "'Nimbus'", en: "'Nimbus'" } },
                { name: "Rating", value: { es: "'Hot'", en: "'Hot'" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" } },
                { name: "Name", value: { es: "Nimbus", en: "Nimbus" } },
                { name: "Rating", value: { es: "Hot", en: "Hot" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "upsert: crea o actualiza", en: "upsert: creates or updates" },
          text: {
            es: "Compara por el [[id-externo|External ID]]. C-1 ya existía y se actualiza; C-2 no estaba y se crea.",
            en: "It matches by [[id-externo|External ID]]. C-1 was already there and is updated; C-2 was not and is created.",
          },
          at: [1, 5, 5],
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" } },
                { name: "Name", value: { es: "'Nimbus'", en: "'Nimbus'" } },
                { name: "Rating", value: { es: "'Hot'", en: "'Hot'" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "C-1", value: { es: "Nimbus", en: "Nimbus" } },
                { name: "C-2", value: { es: "Aurora", en: "Aurora" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: después de borrar", en: "Your turn: after deleting" },
          text: {
            es: "delete manda la cuenta a la Papelera. ¿Qué imprime acc.Name?",
            en: "delete sends the account to the Recycle Bin. What does acc.Name print?",
          },
          at: [1, 7, 8],
          guess: {
            options: ["Nimbus", "null", "NullPointerException"],
            answer: 0,
            right: { es: "Eso es: delete borra en la base de datos. Lo que tenías en memoria sigue ahí hasta que el código termina.", en: "That is it: delete removes it from the database. What you had in memory is still there until the code ends." },
            wrong: { es: "Imprime Nimbus: delete borra en la base de datos, y lo que tenías en memoria sigue ahí.", en: "It prints Nimbus: delete removes it from the database, and what you had in memory is still there." },
          },
          objects: [
            {
              name: "Account",
              refs: ["acc"],
              fields: [
                { name: "Id", value: { es: "001A", en: "001A" } },
                { name: "Name", value: { es: "'Nimbus'", en: "'Nimbus'" } },
                { name: "Rating", value: { es: "'Hot'", en: "'Hot'" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "C-2", value: { es: "Aurora", en: "Aurora" } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "diagram",
      id: "m04-dml-ops",
      caption: {
        es: "Cada operación de Data Loader tiene su instrucción, y cada una necesita lo mismo que allí.",
        en: "Each Data Loader operation has its statement, and each needs the same as it does there.",
      },
    },
    {
      type: "h",
      text: { es: "update: cambiar", en: "update: change" },
    },
    {
      type: "p",
      text: {
        es: "update necesita el Id, igual que en Data Loader, porque así sabe qué registro cambiar. Lo habitual es consultar, modificar en memoria y actualizar. Pero si ya tienes el Id y solo quieres cambiar un campo, no hace falta consultar: basta un sObject con el Id y el campo, como un CSV de Data Loader con solo dos columnas.",
        en: "update needs the Id, just as in Data Loader, because that is how it knows which record to change. The usual flow is query, change in memory and update. But if you already have the Id and only want to change one field, you do not need to query: an sObject with the Id and the field is enough, like a Data Loader CSV with just two columns.",
      },
    },
    {
      type: "code",
      code: {
        es: `// Consultar → modificar → actualizar
List<Account> cold = [SELECT Id, Rating FROM Account WHERE Rating = 'Cold' AND Industry = 'Retail'];
for (Account a : cold) {
    a.Rating = 'Warm';
}
update cold;

// Sin consultar: solo el Id y lo que cambia
update new Account(Id = acc.Id, Rating = 'Hot');`,
        en: `// Query → change → update
List<Account> cold = [SELECT Id, Rating FROM Account WHERE Rating = 'Cold' AND Industry = 'Retail'];
for (Account a : cold) {
    a.Rating = 'Warm';
}
update cold;

// Without querying: just the Id and what changes
update new Account(Id = acc.Id, Rating = 'Hot');`,
      },
      caption: {
        es: "El bucle cambia los registros en memoria (referencias, Módulo 5); el update, fuera del bucle, los guarda todos de una vez.",
        en: "The loop changes the records in memory (references, Module 5); the update, outside the loop, saves them all at once.",
      },
    },
    {
      type: "h",
      text: { es: "delete y undelete: la Papelera", en: "delete and undelete: the Recycle Bin" },
    },
    {
      type: "code",
      code: {
        es: `List<Lead> junk = [SELECT Id FROM Lead WHERE Email = null AND CreatedDate < LAST_N_DAYS:365];
delete junk;        // van a la Papelera, como al borrar desde la interfaz

// Recuperar: ALL ROWS hace que la consulta vea también lo borrado
List<Lead> back = [SELECT Id FROM Lead WHERE IsDeleted = true AND LastName = 'Ortega' ALL ROWS];
undelete back;`,
        en: `List<Lead> junk = [SELECT Id FROM Lead WHERE Email = null AND CreatedDate < LAST_N_DAYS:365];
delete junk;        // they go to the Recycle Bin, as when deleting from the UI

// Restore: ALL ROWS makes the query see deleted records too
List<Lead> back = [SELECT Id FROM Lead WHERE IsDeleted = true AND LastName = 'Ortega' ALL ROWS];
undelete back;`,
      },
    },
    {
      type: "h",
      text: { es: "upsert: crear o actualizar", en: "upsert: create or update" },
    },
    {
      type: "p",
      text: {
        es: "Cuando cargas datos que vienen de otro sistema (un ERP, una tienda online) no sabes si cada cliente ya existe en Salesforce. En Data Loader usas Upsert con un campo marcado como [[id-externo|External ID]]: si el valor ya está, actualiza; si no, crea. En Apex es igual, indicando ese campo detrás de la lista.",
        en: "When you load data coming from another system (an ERP, an online shop) you do not know whether each customer already exists in Salesforce. In Data Loader you use Upsert with a field marked as [[id-externo|External ID]]: if the value is already there, it updates; if not, it creates. In Apex it is the same, naming that field after the list.",
      },
    },
    {
      type: "code",
      code: {
        es: `// ERP_Id__c es un campo de texto marcado como External ID
List<Account> fromErp = new List<Account>{
    new Account(ERP_Id__c = 'C-1001', Name = 'Nimbus Logistics'),
    new Account(ERP_Id__c = 'C-2040', Name = 'Aurora Foods')
};
upsert fromErp Account.Fields.ERP_Id__c;`,
        en: `// ERP_Id__c is a text field marked as External ID
List<Account> fromErp = new List<Account>{
    new Account(ERP_Id__c = 'C-1001', Name = 'Nimbus Logistics'),
    new Account(ERP_Id__c = 'C-2040', Name = 'Aurora Foods')
};
upsert fromErp Account.Fields.ERP_Id__c;`,
      },
      caption: {
        es: "Sin campo detrás, upsert usa el Id de Salesforce: los registros con Id se actualizan y los que no lo tienen se crean.",
        en: "With no field after it, upsert uses the Salesforce Id: records with an Id are updated and those without one are created.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Esto sí escribe de verdad", en: "This really writes" },
      text: {
        es: "Todo lo del Módulo 3 era lectura: podías equivocarte sin consecuencias. Un delete ejecutado en la ventana Execute Anonymous de producción borra registros reales, y un update de 5.000 filas dispara 5.000 veces tus flows. Practica siempre en tu Developer Org o en un sandbox. Es la misma regla que ya sigues con Data Loader.",
        en: "Everything in Module 3 was read-only: you could get it wrong with no consequences. A delete run in production's Execute Anonymous window deletes real records, and an update of 5,000 rows fires your flows 5,000 times. Always practise in your Developer Org or a sandbox. It is the same rule you already follow with Data Loader.",
      },
    },
    {
      type: "h",
      text: { es: "Tu código pasa por las mismas reglas que un usuario", en: "Your code goes through the same rules as a user" },
    },
    {
      type: "p",
      text: {
        es: "Un insert desde Apex no es una puerta trasera. El registro recorre el mismo guardado que cuando alguien pulsa Guardar en la pantalla: se ejecutan tus reglas de validación, tus flows desencadenados por registro y los triggers del objeto (Módulo 6). Si una regla de validación rechaza el registro, el insert lanza una DmlException con el mismo mensaje que vería el usuario. Tu código no se salta la configuración de la org: convive con ella.",
        en: "An insert from Apex is not a back door. The record goes through the same save as when someone clicks Save on screen: your validation rules, your record-triggered flows and the object's triggers (Module 6) all run. If a validation rule rejects the record, the insert throws a DmlException with the same message the user would see. Your code does not skip the org's configuration: it lives alongside it.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El «obligatorio» del formato de página no te protege aquí", en: "The page layout's «required» does not protect you here" },
      text: {
        es: "Esto me pilló en mi primera integración: un campo obligatorio solo en el formato de página se exige en la pantalla y en ningún sitio más, así que un insert desde código lo guarda vacío sin quejarse. Si un dato no puede faltar nunca, que lo exija la definición del campo (Required) o una regla de validación.",
        en: "This caught me out on my first integration: a field required only on the page layout is enforced on screen and nowhere else, so an insert from code saves it empty without complaint. If a value must never be missing, let the field definition (Required) or a validation rule demand it.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "El encargo de este módulo", en: "This module's assignment" },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Las seis piezas de la operación diaria", en: "The six pieces of the daily operation" },
      text: {
        es: "Vengo de la reunión con Northwind y estas son las seis piezas que quieren pasar a código: 1 · El alta de un cliente que acaba de firmar (Onboarding). 2 · La carga nocturna de leads del formulario web (Marketing). 3 · El cierre de trimestre, que marca como Hot las cuentas con negocio ganado. 4 · Una herramienta para medir cuánto gasta cada bloque. 5 · El alta de la pieza 1, ahora completa o inexistente. 6 · El escalado diario de casos de cuentas Hot (Soporte), que en los Módulos 6 y 7 se convertirá en un trigger.",
        en: "I have just come out of the Northwind meeting and these are the six pieces they want in code: 1 · Onboarding a customer who has just signed (Onboarding). 2 · The nightly load of web-form leads (Marketing). 3 · The quarter close, which marks accounts with won business as Hot. 4 · A tool to measure how much each block spends. 5 · Piece 1's onboarding, now complete or non-existent. 6 · The daily escalation of cases from Hot accounts (Support), which in Modules 6 and 7 will become a trigger.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "tip",
      fold: true,
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "En la capa de datos del libro, grabar es escribir el texto \"INSERT INTO productos values (\" + cod + \",'\" + wnom1 + \"',...)\", con los valores en la posición exacta de cada columna. Y su método Modificar de productos lanza \"UPDATE productos set nompro = ...\" sin WHERE: cambia todos los productos de la tabla con los datos de uno solo. En Apex no escribes texto: insert recibe objetos con sus campos por nombre, y update cambia exactamente los registros cuyos Ids le pasas, ni uno más. El error de la tabla entera no se puede cometer con una sola línea.",
        en: "In the book's data layer, saving means writing the text \"INSERT INTO productos values (\" + cod + \",'\" + wnom1 + \"',...)\", with the values in each column's exact position. And its products Modificar method fires \"UPDATE productos set nompro = ...\" with no WHERE: it changes every product in the table with the data of just one. In Apex you do not write text: insert takes objects with their fields by name, and update changes exactly the records whose Ids you pass, not one more. The whole-table mistake cannot be made in a single line.",
      },
    },
    {
      type: "h",
      text: { es: "Todo o nada, o lo que se pueda", en: "All or nothing, or whatever you can" },
    },
    {
      type: "p",
      text: {
        es: "Insertas 200 leads y uno tiene un correo mal formado, que el campo Email rechaza por sí solo. ¿Qué debería pasar con los otros 199? Depende del negocio, y Apex te deja elegir. La instrucción insert que acabas de ver elige por ti; los métodos de la clase Database te dejan decidir.",
        en: "You insert 200 leads and one has a malformed email, which the Email field rejects on its own. What should happen to the other 199? It depends on the business, and Apex lets you choose. The insert statement you have just seen chooses for you; the Database class methods let you decide.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Cuando yo cargaba 1.000 filas con Data Loader y 3 fallaban, al terminar tenía dos archivos: success.csv con las 997 guardadas (y sus Ids nuevos) y error.csv con las 3 rechazadas y el motivo de cada una. Data Loader guarda lo que puede y te cuenta el resto. Eso es exactamente Database.insert(lista, false).",
        en: "When I loaded 1,000 rows with Data Loader and 3 failed, at the end I had two files: success.csv with the 997 saved (and their new Ids) and error.csv with the 3 rejected and the reason for each. Data Loader saves what it can and tells you about the rest. That is exactly Database.insert(list, false).",
      },
      voice: "otter",
    },
    {
      type: "livecode",
      parts: [
        {
          file: { es: "Todo o nada", en: "All or nothing" },
          code: {
            es: `List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'Ruiz', Company = 'Acme'),
    new Lead(LastName = 'Kim', Company = 'Globex',
        Email = 'no-es-un-email'),
    new Lead(LastName = 'Silva', Company = 'Initech')
};
insert leads;`,
            en: `List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'Ruiz', Company = 'Acme'),
    new Lead(LastName = 'Kim', Company = 'Globex',
        Email = 'not-an-email'),
    new Lead(LastName = 'Silva', Company = 'Initech')
};
insert leads;`,
          },
        },
        {
          file: { es: "Lo que se pueda", en: "Whatever it can" },
          code: {
            es: `List<Database.SaveResult> results =
    Database.insert(leads, false);

for (Integer i = 0; i < results.size(); i++) {
    Database.SaveResult sr = results[i];
    if (!sr.isSuccess()) {
        System.debug(leads[i].LastName + ': '
            + sr.getErrors()[0].getMessage());
    }
}`,
            en: `List<Database.SaveResult> results =
    Database.insert(leads, false);

for (Integer i = 0; i < results.size(); i++) {
    Database.SaveResult sr = results[i];
    if (!sr.isSuccess()) {
        System.debug(leads[i].LastName + ': '
            + sr.getErrors()[0].getMessage());
    }
}`,
          },
        },
      ],
      panel: { es: "En la base de datos y en memoria", en: "In the database and in memory" },
      steps: [
        {
          title: { es: "Tres leads, uno con un fallo", en: "Three leads, one with a fault" },
          text: {
            es: "El campo Email rechaza por sí solo el correo de Kim. Ruiz y Silva están bien.",
            en: "The Email field rejects Kim's address all by itself. Ruiz and Silva are fine.",
          },
          at: [0, 3, 4],
          objects: [
            {
              name: "List<Lead>",
              refs: ["leads"],
              fields: [
                { name: "[0]", value: { es: "Ruiz", en: "Ruiz" } },
                { name: "[1]", value: { es: "Kim · correo malo", en: "Kim · bad email" } },
                { name: "[2]", value: { es: "Silva", en: "Silva" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: ¿cuántos se guardan?", en: "Your turn: how many are saved?" },
          text: {
            es: "Un insert de los de siempre, con dos leads buenos y uno malo.",
            en: "An ordinary insert, with two good leads and one bad.",
          },
          at: [0, 7, 7],
          guess: {
            options: ["0", "2", "3"],
            answer: 0,
            right: { es: "Eso es: insert es todo o nada. Salta una DmlException y no queda ninguno: perfecto para una factura y sus líneas.", en: "That is it: insert is all or nothing. It throws a DmlException and none is left: perfect for an invoice and its lines." },
            wrong: { es: "Se guardan 0: insert es todo o nada. Salta una DmlException y no queda ninguno.", en: "0 are saved: insert is all or nothing. It throws a DmlException and none is left." },
          },
          objects: [
            {
              name: "List<Lead>",
              refs: ["leads"],
              fields: [
                { name: "[0]", value: { es: "Ruiz", en: "Ruiz" } },
                { name: "[1]", value: { es: "Kim · correo malo", en: "Kim · bad email" } },
                { name: "[2]", value: { es: "Silva", en: "Silva" } },
              ],
            },
            {
              name: "Lead",
              db: true,
              fields: [],
              result: { es: "0 leads", en: "0 leads" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
        {
          title: { es: "Con false, lo que se pueda", en: "With false, whatever it can" },
          text: {
            es: "Esta es la otra forma de guardar los mismos leads. Los buenos entran, el malo se queda fuera y tu código no se detiene.",
            en: "This is the other way of saving the same leads. The good ones get in, the bad one stays out and your code does not stop.",
          },
          at: [1, 1, 2],
          objects: [
            {
              name: "List<Lead>",
              refs: ["leads"],
              fields: [
                { name: "[0]", value: { es: "Ruiz", en: "Ruiz" } },
                { name: "[1]", value: { es: "Kim · correo malo", en: "Kim · bad email" } },
                { name: "[2]", value: { es: "Silva", en: "Silva" } },
              ],
            },
            {
              name: "Lead",
              db: true,
              fields: [
                { name: "Ruiz", value: { es: "", en: "" }, fresh: true },
                { name: "Silva", value: { es: "", en: "" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Un resultado por lead", en: "One result per lead" },
          text: {
            es: "Vienen en el mismo orden: results[1] habla de leads[1]. Por eso el for con contador y no el for-each.",
            en: "They come in the same order: results[1] is about leads[1]. Hence the for with a counter and not the for-each.",
          },
          at: [1, 4, 5],
          objects: [
            {
              name: "List<Lead>",
              refs: ["leads"],
              fields: [
                { name: "[0]", value: { es: "Ruiz", en: "Ruiz" } },
                { name: "[1]", value: { es: "Kim · correo malo", en: "Kim · bad email" } },
                { name: "[2]", value: { es: "Silva", en: "Silva" } },
              ],
            },
            {
              name: "List<SaveResult>",
              refs: ["results"],
              fields: [
                { name: "[0]", value: { es: "guardado", en: "saved" } },
                { name: "[1]", value: { es: "error", en: "error" } },
                { name: "[2]", value: { es: "guardado", en: "saved" } },
              ],
            },
          ],
        },
        {
          title: { es: "Tu error.csv, fila a fila", en: "Your error.csv, row by row" },
          text: {
            es: "Si uno no se guardó, getErrors() te dice por qué. No te saltes nunca esta parte: sin ella, los fallos desaparecen en silencio.",
            en: "If one was not saved, getErrors() tells you why. Never skip this part: without it, failures vanish in silence.",
          },
          at: [1, 7, 8],
          objects: [
            {
              name: "List<SaveResult>",
              refs: ["results"],
              fields: [
                { name: "[0]", value: { es: "guardado", en: "saved" } },
                { name: "[1]", value: { es: "error", en: "error" } },
                { name: "[2]", value: { es: "guardado", en: "saved" } },
              ],
            },
            {
              name: "Debug",
              refs: ["log"],
              fields: [
                { name: "Kim:", value: { es: "correo no válido", en: "invalid email" } },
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
          es: "El segundo parámetro se llama allOrNone. true (o no ponerlo) se comporta como insert; false permite resultados parciales.",
          en: "The second parameter is called allOrNone. true (or leaving it out) behaves like insert; false allows partial results.",
        },
        {
          es: "Devuelve una lista de Database.SaveResult en el mismo orden que la lista de entrada. results[1] es el resultado de leads[1]: por eso el for con índice, del Módulo 2, y no el for-each.",
          en: "It returns a list of Database.SaveResult in the same order as the input list. results[1] is leads[1]'s result: hence the indexed for from Module 2, not the for-each.",
        },
        {
          es: "isSuccess() dice si se guardó; getId(), el Id nuevo; getErrors(), una lista de Database.Error con getMessage(), getStatusCode() y getFields(). Es tu error.csv, fila a fila.",
          en: "isSuccess() says whether it saved; getId(), the new Id; getErrors(), a list of Database.Error with getMessage(), getStatusCode() and getFields(). It is your error.csv, row by row.",
        },
        {
          es: "Existen igual Database.update, Database.upsert (con UpsertResult e isCreated()) y Database.delete (con DeleteResult).",
          en: "Database.update, Database.upsert (with UpsertResult and isCreated()) and Database.delete (with DeleteResult) work the same way.",
        },
      ],
    },
    {
      type: "h",
      text: { es: "¿Cuál uso?", en: "Which one do I use?" },
    },
    {
      type: "table",
      head: [
        { es: "Situación", en: "Situation" },
        { es: "Elige", en: "Choose" },
      ],
      rows: [
        [
          { es: "Una cuenta y su contacto principal: sin uno, el otro sobra", en: "An account and its main contact: without one, the other is pointless" },
          { es: "insert (todo o nada)", en: "insert (all or nothing)" },
        ],
        [
          { es: "Carga nocturna de leads de un formulario web", en: "Nightly load of leads from a web form" },
          { es: "Database.insert(lista, false) y registrar los fallos", en: "Database.insert(list, false) and log the failures" },
        ],
        [
          { es: "Actualizar la valoración de 500 cuentas independientes", en: "Updating the rating of 500 independent accounts" },
          { es: "Database.update(lista, false)", en: "Database.update(list, false)" },
        ],
        [
          { es: "Una factura y sus líneas", en: "An invoice and its lines" },
          { es: "Todo o nada (y en la lección 3, savepoints)", en: "All or nothing (and in lesson 3, savepoints)" },
        ],
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Parcial no significa ignorar", en: "Partial does not mean ignore" },
      text: {
        es: "El peor uso de Database.insert(lista, false) es no mirar los resultados: los fallos desaparecen en silencio y nadie se entera hasta que Ventas pregunta por qué faltan leads. Si eliges resultados parciales, recorre los SaveResult y haz algo con los errores: guardarlos en un registro de log, avisar por correo, devolverlos a quien llamó.",
        en: "The worst use of Database.insert(list, false) is not looking at the results: the failures vanish silently and nobody finds out until Sales asks why leads are missing. If you choose partial results, walk the SaveResults and do something with the errors: store them in a log record, send an email, return them to the caller.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "¿Y por qué no un Flow? Porque Marketing quiere la lista", en: "Why not a Flow? Because Marketing wants the list" },
      text: {
        es: "Desde Winter '25, Create Records puede guardar parcialmente: los leads buenos entran aunque haya uno malo. Pero el flow no recibe qué registros fallaron ni por qué, y Marketing quiere exactamente esa lista para corregirlos por la mañana. Con Database.insert(leads, false), cada SaveResult te dice cuál falló y su motivo, como el error.csv de Data Loader.",
        en: "Since Winter '25, Create Records can save partially: the good leads get in even if one is bad. But the flow does not receive which records failed or why, and Marketing wants exactly that list to fix them in the morning. With Database.insert(leads, false), each SaveResult tells you which one failed and its reason, like Data Loader's error.csv.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿qué tiene la variable acc después del insert que no tenía antes? ¿Qué necesita update que insert no necesita? Si insertas 50 registros con insert y el último falla, ¿cuántos se guardan? ¿Y con Database.insert(lista, false)?",
        en: "Without looking up: what does the acc variable have after the insert that it did not have before? What does update need that insert does not? If you insert 50 records with insert and the last one fails, how many are saved? And with Database.insert(list, false)?",
      },
    },
  ],
  quiz: [
    {
      id: "m04-l01-q1",
      kind: "single",
      prompt: { es: "¿Qué muestra la última línea?", en: "What does the last line print?" },
      code: {
        es: `Contact c = new Contact(LastName = 'Ortega');
insert c;
System.debug(c.Id == null);`,
        en: `Contact c = new Contact(LastName = 'Ortega');
insert c;
System.debug(c.Id == null);`,
      },
      options: [
        { es: "false", en: "false" },
        { es: "true", en: "true" },
        { es: "null", en: "null" },
      ],
      answer: 0,
      explain: {
        es: "El insert rellena el Id en la misma variable. Antes era null; después, un Id de 18 caracteres.",
        en: "The insert fills the Id into the same variable. Before it was null; afterwards, an 18-character Id.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m04-l01-q2",
      kind: "single",
      prompt: {
        es: "Con Data Loader, ¿qué columna es obligatoria para un Update? Y en Apex, ¿qué necesita un update?",
        en: "With Data Loader, which column is mandatory for an Update? And in Apex, what does an update need?",
      },
      options: [
        { es: "El Id, en los dos casos.", en: "The Id, in both cases." },
        { es: "El Name, en los dos casos.", en: "The Name, in both cases." },
        { es: "Nada: Apex lo encuentra solo.", en: "Nothing: Apex finds it on its own." },
      ],
      answer: 0,
      explain: {
        es: "Sin Id no hay forma de saber qué registro cambiar. Un update de un registro sin Id falla.",
        en: "Without the Id there is no way to know which record to change. An update of a record with no Id fails.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m04-l01-q3",
      kind: "single",
      prompt: {
        es: "Cada noche llegan clientes del ERP, algunos nuevos y otros ya existentes, con su código de cliente del ERP. ¿Cuál es la MEJOR opción?",
        en: "Every night customers arrive from the ERP, some new and some existing, with their ERP customer code. Which is the BEST option?",
      },
      options: [
        { es: "Un campo External ID con el código del ERP y upsert sobre ese campo.", en: "An External ID field holding the ERP code and upsert on that field." },
        {
          es: "Consultar uno a uno si existe y decidir entre insert y update en cada vuelta.",
          en: "Query one by one whether each exists and choose insert or update on each iteration.",
        },
        { es: "Borrar todas las cuentas y volver a insertarlas.", en: "Delete every account and insert them again." },
      ],
      answer: 0,
      explain: {
        es: "Upsert con Id externo decide por ti crear o actualizar, en una sola instrucción. La segunda gasta una consulta por cliente; la tercera destruye historial, actividades y relaciones.",
        en: "Upsert with an external Id decides create or update for you, in a single statement. The second spends one query per customer; the third destroys history, activities and relationships.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m04-l01-q4",
      kind: "single",
      prompt: {
        es: "Tu org tiene una regla de validación que exige el teléfono en las cuentas de tipo Customer. ¿Qué pasa con este código?",
        en: "Your org has a validation rule requiring a phone on Customer accounts. What happens with this code?",
      },
      code: { es: "insert new Account(Name = 'Aurora Foods', Type = 'Customer');", en: "insert new Account(Name = 'Aurora Foods', Type = 'Customer');" },
      options: [
        { es: "Falla con el mensaje de la regla de validación.", en: "It fails with the validation rule's message." },
        { es: "Se guarda: Apex se salta las reglas de validación.", en: "It saves: Apex skips validation rules." },
        { es: "Se guarda sin teléfono y la regla se ignora hasta el siguiente cambio.", en: "It saves without a phone and the rule is ignored until the next change." },
      ],
      answer: 0,
      explain: {
        es: "Apex no es una puerta trasera: valida igual que la pantalla o Data Loader. En el Módulo 8 aprenderás a capturar ese error.",
        en: "Apex is not a back door: it validates the same as the screen or Data Loader. In Module 8 you will learn to catch that error.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m04-l02-q1",
      kind: "single",
      prompt: {
        es: "Insertas 100 contactos con insert contacts; y el número 73 incumple una regla de validación. ¿Cuántos se guardan?",
        en: "You insert 100 contacts with insert contacts; and number 73 breaks a validation rule. How many are saved?",
      },
      options: [
        { es: "0", en: "0" },
        { es: "72", en: "72" },
        { es: "99", en: "99" },
      ],
      answer: 0,
      explain: {
        es: "La instrucción insert es todo o nada: un fallo deshace la operación entera y lanza DmlException.",
        en: "The insert statement is all or nothing: one failure undoes the whole operation and throws DmlException.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m04-l02-q2",
      kind: "single",
      prompt: { es: "¿Y con Database.insert(contacts, false)?", en: "And with Database.insert(contacts, false)?" },
      options: [
        { es: "99, y el resultado 72 (el del contacto 73) trae el error", en: "99, and result 72 (contact 73's) carries the error" },
        { es: "0", en: "0" },
        { es: "72, y se detiene en el fallo", en: "72, and it stops at the failure" },
      ],
      answer: 0,
      explain: {
        es: "Se guarda todo lo válido. Los índices empiezan en 0: el contacto número 73 es contacts[72], y su resultado es results[72].",
        en: "Everything valid is saved. Indexes start at 0: contact number 73 is contacts[72], and its result is results[72].",
      },
      tags: [
        "predict-output",
        "spaced",
      ],
      from: { es: "Repaso · M1 L8", en: "Review · M1 L8" },
    },
    {
      id: "m04-l02-q3",
      kind: "single",
      prompt: {
        es: "Tu código crea un pedido y después sus líneas. Si alguna línea falla, el pedido no debe quedar. ¿Cuál es la MEJOR opción para las líneas?",
        en: "Your code creates an order and then its lines. If any line fails, the order must not remain. Which is the BEST option for the lines?",
      },
      options: [
        { es: "Todo o nada, para que un fallo detenga la transacción entera.", en: "All or nothing, so a failure stops the whole transaction." },
        { es: "Database.insert(lines, false) y seguir adelante.", en: "Database.insert(lines, false) and carry on." },
        { es: "Insertar cada línea por separado dentro de un bucle.", en: "Insert each line separately inside a loop." },
      ],
      answer: 0,
      explain: {
        es: "Pedido y líneas solo tienen sentido juntos. Con resultados parciales quedaría un pedido a medias; en un bucle, además, gastas una instrucción DML por línea.",
        en: "Order and lines only make sense together. With partial results you would be left with a half order; in a loop, you also spend one DML statement per line.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m04-l02-q5",
      kind: "single",
      prompt: { es: "¿Qué tiene de malo este código?", en: "What is wrong with this code?" },
      code: {
        es: `Database.insert(leadsFromWebForm, false);
System.debug('Carga terminada');`,
        en: `Database.insert(leadsFromWebForm, false);
System.debug('Load finished');`,
      },
      options: [
        { es: "Ignora los resultados: los leads que fallen se pierden sin que nadie lo sepa.", en: "It ignores the results: failed leads are lost without anyone knowing." },
        { es: "No compila sin guardar el resultado.", en: "It does not compile without storing the result." },
        { es: "Nada, es la forma correcta.", en: "Nothing, it is the right way." },
      ],
      answer: 0,
      explain: {
        es: "Compila, pero es el error.csv tirado a la basura sin abrir. Guarda los SaveResult y trata los fallos.",
        en: "It compiles, but it is the error.csv thrown away unopened. Store the SaveResults and handle the failures.",
      },
      tags: [
        "find-error",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 1 DE 4 · Las dos primeras piezas de la operación diaria, que hoy se hacen a mano o con Data Loader. Parte 1: el alta de un cliente que acaba de firmar: Onboarding quiere la cuenta, sus dos contactos vinculados y la cuenta marcada como Hot. Parte 2: la carga nocturna de leads del formulario web: Marketing no quiere perder los buenos por culpa de uno malo, pero sí quiere saber cuántos entraron y por qué falló cada uno de los otros.",
      en: "TASK 1 OF 4 · The first two pieces of the daily operation, which today are done by hand or with Data Loader. Part 1: onboarding a customer who has just signed: Onboarding wants the account, its two linked contacts and the account marked as Hot. Part 2: the nightly load of web-form leads: Marketing does not want to lose the good ones because of a bad one, but does want to know how many got in and why each of the others failed.",
    },
    brief: [
      {
        es: "Inserta una cuenta acc llamada 'Nimbus Logistics' con Industry 'Transportation'.",
        en: "Insert an account acc called 'Nimbus Logistics' with Industry 'Transportation'.",
      },
      {
        es: "Crea una List<Contact> contacts con dos contactos (Ortega y Lindqvist) vinculados a la cuenta mediante AccountId, e insértala con una sola instrucción.",
        en: "Create a List<Contact> contacts with two contacts (Ortega and Lindqvist) linked to the account through AccountId, and insert it with a single statement.",
      },
      { es: "Cambia el Rating de la cuenta a 'Hot' y guárdalo.", en: "Change the account's Rating to 'Hot' and save it." },
      {
        es: "Inserta la lista leads con resultados parciales y guarda los resultados en results.",
        en: "Insert the leads list with partial results and store the results in results.",
      },
      {
        es: "Recorre los resultados con un for con índice. Cuenta cuántos se guardaron en una variable saved.",
        en: "Walk the results with an indexed for. Count how many were saved in a saved variable.",
      },
      {
        es: "Para cada fallo, añade a una List<String> errors un texto con el apellido del lead y el mensaje de error.",
        en: "For each failure, add to a List<String> errors a text with the lead's last name and the error message.",
      },
      { es: "Al final, muestra saved y errors.", en: "At the end, show saved and errors." },
    ],
    starter: {
      es: `// CASO: la operación diaria de Northwind, en código
// Tarea 1 de 4: el alta de un cliente y la carga nocturna de leads.

// Parte 1 · El alta de un cliente nuevo.

// 1. La cuenta


// 2. Sus dos contactos, vinculados


// 3. Marcar la cuenta como Hot


// Parte 2 · La carga nocturna de leads, guardando lo que se pueda.

List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'Ruiz',  Company = 'Acme',    Email = 'ruiz@acme.com'),
    new Lead(LastName = 'Kim',   Company = 'Globex',  Email = 'no-es-un-email'),
    new Lead(LastName = 'Silva', Company = 'Initech', Email = 'silva@initech.com')
};

insert leads;

`,
      en: `// CASE: Northwind's daily operation, in code
// Task 1 of 4: onboarding a customer and the nightly lead load.

// Part 1 · Onboarding a new customer.

// 1. The account


// 2. Its two contacts, linked


// 3. Mark the account as Hot


// Part 2 · The nightly lead load, saving whatever can be saved.

List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'Ruiz',  Company = 'Acme',    Email = 'ruiz@acme.com'),
    new Lead(LastName = 'Kim',   Company = 'Globex',  Email = 'not-an-email'),
    new Lead(LastName = 'Silva', Company = 'Initech', Email = 'silva@initech.com')
};

insert leads;

`,
    },
    hints: [
      {
        es: "Mira de qué parte es el check en rojo. En la 1 suele ser el orden: los contactos necesitan el Id de la cuenta, y la cuenta solo lo tiene después de su insert. En la 2, guardar con insert (todo o nada) o no mirar los resultados.",
        en: "Check which part the red check belongs to. In part 1 it is usually the order: the contacts need the account's Id, and the account only has it after its insert. In part 2, saving with insert (all or nothing) or not looking at the results.",
      },
      {
        es: "Parte 1: insert de la cuenta, después la lista de contactos con AccountId = acc.Id y un solo insert, y al final cambias Rating y haces update. Parte 2: Database.insert(leads, false) devuelve un SaveResult por lead, en el mismo orden; isSuccess() te dice si entró y getErrors() por qué no.",
        en: "Part 1: insert the account, then the list of contacts with AccountId = acc.Id and a single insert, and finally change Rating and update. Part 2: Database.insert(leads, false) returns one SaveResult per lead, in the same order; isSuccess() tells you whether it got in and getErrors() why not.",
      },
      {
        es: "Te dejo los moldes: insert acc; … new Contact(LastName = 'Ortega', AccountId = acc.Id) … insert contacts; acc.Rating = 'Hot'; update acc; y List<Database.SaveResult> results = Database.insert(leads, false); for (Integer i = 0; i < results.size(); i++) { if (results[i].isSuccess()) { … } }",
        en: "Here are the templates: insert acc; … new Contact(LastName = 'Ortega', AccountId = acc.Id) … insert contacts; acc.Rating = 'Hot'; update acc; and List<Database.SaveResult> results = Database.insert(leads, false); for (Integer i = 0; i < results.size(); i++) { if (results[i].isSuccess()) { … } }",
      },
    ],
    solution: {
      es: `// 1. La cuenta
Account acc = new Account(Name = 'Nimbus Logistics', Industry = 'Transportation');
insert acc;

// 2. Sus dos contactos, vinculados
List<Contact> contacts = new List<Contact>{
    new Contact(LastName = 'Ortega', AccountId = acc.Id),
    new Contact(LastName = 'Lindqvist', AccountId = acc.Id)
};
insert contacts;

// 3. Marcar la cuenta como Hot
acc.Rating = 'Hot';
update acc;

List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'Ruiz',  Company = 'Acme',    Email = 'ruiz@acme.com'),
    new Lead(LastName = 'Kim',   Company = 'Globex',  Email = 'no-es-un-email'),
    new Lead(LastName = 'Silva', Company = 'Initech', Email = 'silva@initech.com')
};

List<Database.SaveResult> results = Database.insert(leads, false);

Integer saved = 0;
List<String> errors = new List<String>();

for (Integer i = 0; i < results.size(); i++) {
    if (results[i].isSuccess()) {
        saved++;
    } else {
        for (Database.Error err : results[i].getErrors()) {
            errors.add(leads[i].LastName + ': ' + err.getMessage());
        }
    }
}

System.debug('Guardados: ' + saved);
System.debug('Errores: ' + errors);`,
      en: `// 1. The account
Account acc = new Account(Name = 'Nimbus Logistics', Industry = 'Transportation');
insert acc;

// 2. Its two contacts, linked
List<Contact> contacts = new List<Contact>{
    new Contact(LastName = 'Ortega', AccountId = acc.Id),
    new Contact(LastName = 'Lindqvist', AccountId = acc.Id)
};
insert contacts;

// 3. Mark the account as Hot
acc.Rating = 'Hot';
update acc;

List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'Ruiz',  Company = 'Acme',    Email = 'ruiz@acme.com'),
    new Lead(LastName = 'Kim',   Company = 'Globex',  Email = 'not-an-email'),
    new Lead(LastName = 'Silva', Company = 'Initech', Email = 'silva@initech.com')
};

List<Database.SaveResult> results = Database.insert(leads, false);

Integer saved = 0;
List<String> errors = new List<String>();

for (Integer i = 0; i < results.size(); i++) {
    if (results[i].isSuccess()) {
        saved++;
    } else {
        for (Database.Error err : results[i].getErrors()) {
            errors.add(leads[i].LastName + ': ' + err.getMessage());
        }
    }
}

System.debug('Saved: ' + saved);
System.debug('Errors: ' + errors);`,
    },
    checks: [
      {
        id: "m04-l01-c1",
        label: { es: "Se crea e inserta la cuenta Nimbus Logistics", en: "The Nimbus Logistics account is created and inserted" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Account\\s+acc\\s*=\\s*new\\s+Account\\([^;]*Name\\s*=\\s*'Nimbus Logistics'",
            },
            {
              op: "match",
              pattern: "Industry\\s*=\\s*'Transportation'",
            },
            {
              op: "match",
              pattern: "\\binsert\\s+acc\\s*;",
            },
          ],
        },
        onFail: {
          es: "Account acc = new Account(Name = 'Nimbus Logistics', Industry = 'Transportation'); insert acc;",
          en: "Account acc = new Account(Name = 'Nimbus Logistics', Industry = 'Transportation'); insert acc;",
        },
        otter: {
          es: "Primero la cuenta, como la primera carga de Data Loader: Account acc = new Account(Name = 'Nimbus Logistics', Industry = 'Transportation'); insert acc;",
          en: "The account first, like the first Data Loader load: Account acc = new Account(Name = 'Nimbus Logistics', Industry = 'Transportation'); insert acc;",
        },
      },
      {
        id: "m04-l01-c2",
        label: { es: "Los dos contactos se vinculan con AccountId = acc.Id", en: "Both contacts are linked with AccountId = acc.Id" },
        rule: {
          op: "all",
          of: [
            {
              op: "count",
              pattern: "AccountId\\s*=\\s*acc\\.Id",
              min: 2,
            },
            {
              op: "match",
              pattern: "LastName\\s*=\\s*'Ortega'",
            },
            {
              op: "match",
              pattern: "LastName\\s*=\\s*'Lindqvist'",
            },
          ],
        },
        onFail: {
          es: "Cada contacto necesita AccountId = acc.Id: es el campo de búsqueda que lo cuelga de la cuenta.",
          en: "Each contact needs AccountId = acc.Id: it is the lookup field that hangs it from the account.",
        },
        otter: {
          es: "Cada contacto necesita AccountId = acc.Id: es el campo de búsqueda que lo cuelga de la cuenta, la misma columna AccountId que mapearías en Data Loader.",
          en: "Each contact needs AccountId = acc.Id: it is the lookup field that hangs it off the account, the same AccountId column you would map in Data Loader.",
        },
      },
      {
        id: "m04-l01-c3",
        label: { es: "Los contactos se insertan con una sola instrucción sobre la lista", en: "The contacts are inserted with a single statement on the list" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "List\\s*<\\s*Contact\\s*>\\s+contacts\\b",
            },
            {
              op: "match",
              pattern: "\\binsert\\s+contacts\\s*;",
            },
            {
              op: "count",
              pattern: "(?<!\\.)\\binsert\\b",
              max: 2,
            },
          ],
        },
        onFail: { es: "Mete los dos contactos en la lista contacts y haz un único insert contacts;", en: "Put both contacts in the contacts list and do a single insert contacts;" },
        otter: {
          es: "Los dos contactos van en una sola carga, no en dos: mételos en la lista contacts y haz un único insert contacts;",
          en: "Both contacts go in a single load, not two: put them in the contacts list and run one insert contacts;",
        },
      },
      {
        id: "m04-l01-c4",
        label: { es: "La cuenta se actualiza a Hot después de insertarla", en: "The account is updated to Hot after inserting it" },
        rule: {
          op: "any",
          of: [
            {
              op: "match",
              pattern: "insert\\s+acc\\s*;[\\s\\S]*acc\\.Rating\\s*=\\s*'Hot'\\s*;[\\s\\S]*\\bupdate\\s+acc\\s*;",
            },
            {
              op: "match",
              pattern: "insert\\s+acc\\s*;[\\s\\S]*update\\s+new\\s+Account\\(\\s*Id\\s*=\\s*acc\\.Id\\s*,\\s*Rating\\s*=\\s*'Hot'\\s*\\)\\s*;",
            },
          ],
        },
        onFail: {
          es: "acc.Rating = 'Hot'; update acc; (o update new Account(Id = acc.Id, Rating = 'Hot');)",
          en: "acc.Rating = 'Hot'; update acc; (or update new Account(Id = acc.Id, Rating = 'Hot');)",
        },
        otter: {
          es: "Marcar la cuenta como Hot es un Update: necesita el Id, que la cuenta ya tiene después del insert. acc.Rating = 'Hot'; update acc;",
          en: "Marking the account Hot is an Update: it needs the Id, which the account already has after the insert. acc.Rating = 'Hot'; update acc;",
        },
        onPass: {
          es: "Tres instrucciones DML en total, da igual si fueran dos contactos o doscientos.",
          en: "Three DML statements in total, whether it were two contacts or two hundred.",
        },
      },
      {
        id: "m04-l02-c1",
        label: { es: "Database.insert con allOrNone en false, guardado en results", en: "Database.insert with allOrNone false, stored in results" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "List\\s*<\\s*Database\\.SaveResult\\s*>\\s+results\\s*=\\s*Database\\.insert\\(\\s*leads\\s*,\\s*false\\s*\\)\\s*;",
            },
            {
              op: "absent",
              pattern: "^\\s*insert\\s+leads\\s*;",
              flags: "im",
            },
          ],
        },
        onFail: {
          es: "Sustituye insert leads; por List<Database.SaveResult> results = Database.insert(leads, false);",
          en: "Replace insert leads; with List<Database.SaveResult> results = Database.insert(leads, false);",
        },
        otter: {
          es: "Para guardar lo que se pueda, como Data Loader, sustituye insert leads; por List<Database.SaveResult> results = Database.insert(leads, false);",
          en: "To save whatever can be saved, like Data Loader, replace insert leads; with List<Database.SaveResult> results = Database.insert(leads, false);",
        },
      },
      {
        id: "m04-l02-c2",
        label: { es: "Un for con índice recorre los resultados", en: "An indexed for walks the results" },
        rule: {
          op: "match",
          pattern: "for\\s*\\(\\s*Integer\\s+(\\w+)\\s*=\\s*0\\s*;\\s*\\1\\s*<\\s*results\\.size\\(\\s*\\)\\s*;",
        },
        onFail: {
          es: "for (Integer i = 0; i < results.size(); i++). El índice enlaza results[i] con leads[i].",
          en: "for (Integer i = 0; i < results.size(); i++) — the index links results[i] to leads[i].",
        },
        otter: {
          es: "results viene en el mismo orden que leads, igual que el error.csv respeta el orden de tu archivo: for (Integer i = 0; i < results.size(); i++) enlaza results[i] con leads[i].",
          en: "results comes in the same order as leads, just as error.csv keeps your file's order: for (Integer i = 0; i < results.size(); i++) links results[i] with leads[i].",
        },
      },
      {
        id: "m04-l02-c3",
        label: { es: "Cuenta los guardados con isSuccess()", en: "Counts the saved ones with isSuccess()" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Integer\\s+saved\\s*=\\s*0\\s*;",
            },
            {
              op: "match",
              pattern: "\\.isSuccess\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "saved\\s*\\+\\+|saved\\s*\\+=\\s*1|saved\\s*=\\s*saved\\s*\\+\\s*1",
            },
          ],
        },
        onFail: { es: "Integer saved = 0; y dentro del if (results[i].isSuccess()) { saved++; }", en: "Integer saved = 0; and inside if (results[i].isSuccess()) { saved++; }" },
        otter: {
          es: "Contar los guardados es tu success.csv: Integer saved = 0; y dentro del if (results[i].isSuccess()) { saved++; }",
          en: "Counting the saved ones is your success.csv: Integer saved = 0; and inside the if (results[i].isSuccess()) { saved++; }",
        },
      },
      {
        id: "m04-l02-c4",
        label: { es: "Cada fallo añade apellido y mensaje a errors", en: "Each failure adds last name and message to errors" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "List\\s*<\\s*String\\s*>\\s+errors\\s*=\\s*new\\s+List\\s*<\\s*String\\s*>\\s*\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "\\.getErrors\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "errors\\.add\\([^;]*leads\\s*\\[\\s*\\w+\\s*\\]\\.LastName[^;]*getMessage\\(\\s*\\)[^;]*\\)\\s*;",
            },
          ],
        },
        onFail: {
          es: "for (Database.Error err : results[i].getErrors()) { errors.add(leads[i].LastName + ': ' + err.getMessage()); }",
          en: "for (Database.Error err : results[i].getErrors()) { errors.add(leads[i].LastName + ': ' + err.getMessage()); }",
        },
        otter: {
          es: "Cada fallo es una fila de tu error.csv: for (Database.Error err : results[i].getErrors()) { errors.add(leads[i].LastName + ': ' + err.getMessage()); }",
          en: "Each failure is a row of your error.csv: for (Database.Error err : results[i].getErrors()) { errors.add(leads[i].LastName + ': ' + err.getMessage()); }",
        },
      },
      {
        id: "m04-l02-c5",
        label: { es: "Muestra saved y errors", en: "Shows saved and errors" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "System\\.debug\\([^;]*\\bsaved\\b[^;]*\\)",
            },
            {
              op: "match",
              pattern: "System\\.debug\\([^;]*\\berrors\\b[^;]*\\)",
            },
          ],
        },
        onFail: { es: "Termina con un System.debug de saved y otro de errors.", en: "Finish with one System.debug of saved and another of errors." },
        otter: {
          es: "Al final, el resumen para Marketing: un System.debug de saved y otro de errors.",
          en: "At the end, the summary for Marketing: one System.debug of saved and another of errors.",
        },
        onPass: {
          es: "Ruiz y Silva guardados, y el motivo del fallo de Kim listo para Marketing: tu propio error.csv.",
          en: "Ruiz and Silva saved, and the reason for Kim's failure ready for Marketing: your own error.csv.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Podrías haber puesto Rating = 'Hot' ya en el new Account y ahorrarte el update? ¿Cuándo tendría sentido hacerlo en dos pasos?",
        en: "Could you have set Rating = 'Hot' in the new Account and saved the update? When would two steps make sense?",
      },
      {
        es: "En lugar de un System.debug que nadie verá de noche, ¿dónde guardarías esos errores para que Marketing los encuentre por la mañana?",
        en: "Instead of a System.debug nobody will see at night, where would you store those errors so Marketing finds them in the morning?",
      },
    ],
    outro: {
      es: "Ya escribes en la base de datos con insert, update, delete y upsert, y eliges entre todo o nada y guardar lo que se pueda, leyendo cada SaveResult como un error.csv. En la tarea 2 llega el cierre de trimestre: 180 oportunidades ganadas de golpe, y un código que no aguanta.",
      en: "You now write to the database with insert, update, delete and upsert, and choose between all or nothing and saving what you can, reading each SaveResult like an error.csv. In task 2 the quarter close arrives: 180 won opportunities at once, and code that cannot take it.",
    },
    voice: "otter",
  },
};
