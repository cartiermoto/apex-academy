import type { Lesson } from "@/lib/types";

export const l03Relaciones: Lesson = {
  id: "m03-l03",
  slug: "consultas-de-relacion",
  n: 2,
  kind: "lesson",
  minutes: 38,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 1", en: "Remember? · Review of lesson 1" },
    prompt: { es: "¿En qué orden van estas cláusulas en una consulta?", en: "In which order do these clauses go in a query?" },
    options: [
      { es: "LIMIT, WHERE, ORDER BY", en: "LIMIT, WHERE, ORDER BY" },
      { es: "ORDER BY, WHERE, LIMIT", en: "ORDER BY, WHERE, LIMIT" },
      { es: "WHERE, ORDER BY, LIMIT", en: "WHERE, ORDER BY, LIMIT" },
    ],
    answer: 2,
    explain: {
      es: "Primero filtras las filas, luego las ordenas y al final recortas, como en el informe: filtros, orden y «Mostrar las 10 primeras».",
      en: "First you filter the rows, then you sort them and finally you trim, as in the report: filters, sort and «Show the first 10».",
    },
  },
  title: { es: "Relaciones y subconsultas", en: "Relationships and subqueries" },
  summary: {
    es: "Subir al padre con un punto, bajar a los hijos con una subconsulta (con su propio filtro, orden y límite) y filtrar los padres por sus hijos con IN y NOT IN. Todo en una sola consulta.",
    en: "Go up to the parent with a dot, down to the children with a subquery (with its own filter, order and limit), and filter parents by their children with IN and NOT IN. All in a single query.",
  },
  analogy: { es: "Una fórmula entre objetos hacia arriba, una related list hacia abajo", en: "A cross-object formula going up, a related list going down" },
  objectives: [
    {
      es: "Leer campos del registro padre con la notación de punto (Account.Name, Owner.Email).",
      en: "Read parent-record fields with dot notation (Account.Name, Owner.Email).",
    },
    {
      es: "Traer los registros hijos con una subconsulta y recorrerlos con un bucle anidado.",
      en: "Bring back child records with a subquery and loop them with a nested loop.",
    },
    {
      es: "Encontrar el nombre de la relación hija en Object Manager y escribirlo bien en el FROM de la subconsulta.",
      en: "Find the child relationship name in Object Manager and write it correctly in the subquery's FROM.",
    },
    {
      es: "Filtrar, ordenar y limitar DENTRO de la subconsulta, sabiendo que cada padre recibe su propio resultado.",
      en: "Filter, order and limit INSIDE the subquery, knowing each parent gets its own result.",
    },
    {
      es: "Combinar en una misma consulta traer los hijos y filtrar los padres por sus hijos.",
      en: "Combine, in one query, bringing the children back and filtering the parents by their children.",
    },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "Los datos de Salesforce no viven sueltos: un contacto pertenece a una cuenta, una oportunidad tiene propietario, una factura tiene líneas. Como Admin ya diseñaste esas relaciones con campos de búsqueda y maestro-detalle. Esta lección enseña a recorrerlas desde una consulta, en las dos direcciones.",
        en: "Salesforce data does not live on its own: a contact belongs to an account, an opportunity has an owner, an invoice has lines. As an Admin you already designed those relationships with lookup and master-detail fields. This lesson teaches you to walk them from a query, in both directions.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: { es: "Al padre", en: "Parent" },
          code: {
            es: `List<Contact> contacts = [
    SELECT LastName, Account.Name
    FROM Contact
    WHERE Account.Industry = 'Retail'
];

Contact c = contacts[0];
String company = c.Account.Name;`,
            en: `List<Contact> contacts = [
    SELECT LastName, Account.Name
    FROM Contact
    WHERE Account.Industry = 'Retail'
];

Contact c = contacts[0];
String company = c.Account.Name;`,
          },
        },
        {
          file: { es: "A los hijos", en: "Children" },
          code: {
            es: `List<Account> accounts = [
    SELECT Name,
        (SELECT LastName FROM Contacts)
    FROM Account
];

Integer ofAcme = accounts[0].Contacts.size();
Integer ofGlobex = accounts[1].Contacts.size();`,
            en: `List<Account> accounts = [
    SELECT Name,
        (SELECT LastName FROM Contacts)
    FROM Account
];

Integer ofAcme = accounts[0].Contacts.size();
Integer ofGlobex = accounts[1].Contacts.size();`,
          },
        },
        {
          file: "IN / NOT IN",
          code: {
            es: `List<Account> withContacts = [
    SELECT Name FROM Account
    WHERE Id IN (SELECT AccountId FROM Contact)
];

List<Account> withoutContacts = [
    SELECT Name FROM Account
    WHERE Id NOT IN (SELECT AccountId FROM Contact)
];`,
            en: `List<Account> withContacts = [
    SELECT Name FROM Account
    WHERE Id IN (SELECT AccountId FROM Contact)
];

List<Account> withoutContacts = [
    SELECT Name FROM Account
    WHERE Id NOT IN (SELECT AccountId FROM Contact)
];`,
          },
        },
      ],
      panel: { es: "En la base de datos y en memoria", en: "In the database and in memory" },
      steps: [
        {
          title: { es: "Un hijo sabe quién es su padre", en: "A child knows its parent" },
          text: {
            es: "Cada contacto lleva el Id de su cuenta en AccountId, tu campo de búsqueda. Partimos de Contact.",
            en: "Every contact carries its account's Id in AccountId, your lookup field. We start from Contact.",
          },
          at: [0, 3, 3],
          objects: [
            {
              name: "Contact",
              db: true,
              fields: [
                { name: "Ruiz →", value: { es: "Acme", en: "Acme" } },
                { name: "Vega →", value: { es: "Acme", en: "Acme" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Globex", value: { es: "Banking", en: "Banking" } },
              ],
            },
          ],
        },
        {
          title: { es: "Un punto sube al padre", en: "One dot goes up to the parent" },
          text: {
            es: "Es el mismo Account.Name que escribirías en una fórmula de Contacto. Puedes subir hasta cinco niveles.",
            en: "It is the same Account.Name you would write in a Contact formula. You can go up as many as five levels.",
          },
          at: [0, 2, 2],
          objects: [
            {
              name: "Contact",
              db: true,
              fields: [
                { name: "Ruiz →", value: { es: "Acme", en: "Acme" } },
                { name: "Vega →", value: { es: "Acme", en: "Acme" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Globex", value: { es: "Banking", en: "Banking" } },
              ],
            },
            {
              name: "contacts",
              fields: [
                { name: "[0]", value: { es: "Ruiz · Acme", en: "Ruiz · Acme" } },
                { name: "[1]", value: { es: "Vega · Acme", en: "Vega · Acme" } },
              ],
            },
          ],
        },
        {
          title: { es: "También sirve para filtrar", en: "It works for filtering too" },
          text: {
            es: "Como un filtro de informe sobre un campo de la cuenta: solo contactos de cuentas Retail.",
            en: "Like a report filter on an account field: only contacts of Retail accounts.",
          },
          at: [0, 4, 4],
          objects: [
            {
              name: "Contact",
              db: true,
              fields: [
                { name: "Ruiz →", value: { es: "Acme", en: "Acme" } },
                { name: "Vega →", value: { es: "Acme", en: "Acme" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Globex", value: { es: "Banking", en: "Banking" } },
              ],
            },
            {
              name: "contacts",
              fields: [
                { name: "[0]", value: { es: "Ruiz · Acme", en: "Ruiz · Acme" } },
                { name: "[1]", value: { es: "Vega · Acme", en: "Vega · Acme" } },
              ],
            },
          ],
        },
        {
          title: { es: "Y así lo lees después", en: "And this is how you read it" },
          text: {
            es: "Si un contacto pudiera no tener cuenta, usa c.Account?.Name: con el punto normal saltaría un NullPointerException.",
            en: "If a contact might have no account, use c.Account?.Name: with the plain dot it would throw a NullPointerException.",
          },
          at: [0, 7, 8],
          objects: [
            {
              name: "contacts",
              fields: [
                { name: "[0]", value: { es: "Ruiz · Acme", en: "Ruiz · Acme" } },
                { name: "[1]", value: { es: "Vega · Acme", en: "Vega · Acme" } },
              ],
            },
            {
              name: "company",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'Acme'", en: "'Acme'" },
            },
          ],
        },
        {
          title: { es: "Entre paréntesis, bajas a los hijos", en: "In parentheses, you go down" },
          text: {
            es: "Es la related list: cada cuenta llega con sus contactos colgando. En el FROM va el nombre de la relación, en plural: Contacts.",
            en: "It is the related list: each account arrives with its contacts attached. The FROM takes the relationship name, in the plural: Contacts.",
          },
          at: [1, 3, 3],
          objects: [
            {
              name: "Contact",
              db: true,
              fields: [
                { name: "Ruiz →", value: { es: "Acme", en: "Acme" } },
                { name: "Vega →", value: { es: "Acme", en: "Acme" } },
              ],
            },
            {
              name: "List<Account>",
              refs: ["accounts"],
              fields: [
                { name: "[0]", value: { es: "Acme: Ruiz, Vega", en: "Acme: Ruiz, Vega" } },
                { name: "[1]", value: { es: "Globex: lista vacía", en: "Globex: empty list" } },
              ],
            },
          ],
        },
        {
          title: { es: "IN: solo los que tienen", en: "IN: only those that have some" },
          text: {
            es: "Ahora la subconsulta decide qué cuentas entran, no qué cuelga de ellas. Es el filtro cruzado «Cuentas CON contactos».",
            en: "Now the subquery decides which accounts get in, not what hangs from them. It is the cross filter “Accounts WITH contacts”.",
          },
          at: [2, 1, 3],
          objects: [
            {
              name: "Contact",
              db: true,
              fields: [
                { name: "Ruiz →", value: { es: "Acme", en: "Acme" } },
                { name: "Vega →", value: { es: "Acme", en: "Acme" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Globex", value: { es: "Banking", en: "Banking" } },
              ],
            },
            {
              name: "withContacts",
              fields: [
                { name: "[0]", value: { es: "Acme", en: "Acme" } },
              ],
            },
          ],
        },
        {
          title: { es: "NOT IN: solo los que no", en: "NOT IN: only those that do not" },
          text: {
            es: "El filtro cruzado «SIN». Globex no aparece en ningún contacto, así que es la que sale.",
            en: "The “WITHOUT” cross filter. No contact mentions Globex, so that is the one that comes out.",
          },
          at: [2, 6, 8],
          objects: [
            {
              name: "Contact",
              db: true,
              fields: [
                { name: "Ruiz →", value: { es: "Acme", en: "Acme" } },
                { name: "Vega →", value: { es: "Acme", en: "Acme" } },
              ],
            },
            {
              name: "Account",
              db: true,
              fields: [
                { name: "Acme", value: { es: "Retail", en: "Retail" } },
                { name: "Globex", value: { es: "Banking", en: "Banking" } },
              ],
            },
            {
              name: "withoutContacts",
              fields: [
                { name: "[0]", value: { es: "Globex", en: "Globex" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: una cuenta sin hijos", en: "Your turn: an account with no children" },
          text: {
            es: "Volvemos a la consulta de antes. Globex no tiene contactos. ¿Qué vale ofGlobex?",
            en: "Back to the earlier query. Globex has no contacts. What is ofGlobex?",
          },
          at: [1, 7, 8],
          guess: {
            options: ["0", "null", "NullPointerException"],
            answer: 0,
            right: { es: "Eso es: la lista de hijos llega vacía, no null, y puedes recorrerla sin miedo.", en: "That is it: the list of children arrives empty, not null, and you can loop over it safely." },
            wrong: { es: "Vale 0: la lista de hijos llega vacía, no null, y puedes recorrerla sin miedo.", en: "It is 0: the list of children arrives empty, not null, and you can loop over it safely." },
          },
          objects: [
            {
              name: "ofAcme",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "2", en: "2" },
            },
            {
              name: "ofGlobex",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "h",
      text: { es: "Hacia arriba: del hijo al padre", en: "Upwards: from child to parent" },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Cuando yo creaba una fórmula en Contacto que mostraba el sector de su cuenta, escribía Account.Industry: con un punto subía por el campo de búsqueda hasta el padre. En SOQL es exactamente el mismo punto, y funciona igual: puedes subir hasta cinco niveles, como en Account.Owner.Manager.Name.",
        en: "When I created a formula on Contact showing its account's industry, I wrote Account.Industry: with a dot I went up the lookup field to the parent. In SOQL it is exactly the same dot, and it works the same way: you can go up to five levels, as in Account.Owner.Manager.Name.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "El padre puede no existir", en: "The parent may not exist" },
      text: {
        es: "Un contacto sin cuenta es legal en Salesforce. En ese caso c.Account es null, y c.Account.Name lanza NullPointerException. Si puede faltar, usa el operador seguro del Módulo 1: c.Account?.Name.",
        en: "A contact with no account is legal in Salesforce. In that case c.Account is null, and c.Account.Name throws NullPointerException. If it may be missing, use the safe operator from Module 1: c.Account?.Name.",
      },
    },
    {
      type: "h",
      text: { es: "__c o __r: el campo o el camino", en: "__c or __r: the field or the path" },
    },
    {
      type: "p",
      text: {
        es: "En objetos estándar el nombre de la relación coincide con el del campo sin «Id»: AccountId guarda el Id, Account es el camino. En objetos personalizados la regla es la misma con otro sufijo: el campo de búsqueda Customer__c guarda el Id de la cuenta, y Customer__r es el camino para subir a ella.",
        en: "On standard objects the relationship name matches the field name without “Id”: AccountId stores the Id, Account is the path. On custom objects the rule is the same with another suffix: the lookup field Customer__c stores the account's Id, and Customer__r is the path to climb to it.",
      },
    },
    {
      type: "table",
      head: [
        { es: "Quieres…", en: "You want…" },
        { es: "Estándar (Contact → Account)", en: "Standard (Contact → Account)" },
        { es: "Personalizado (Invoice__c → Account)", en: "Custom (Invoice__c → Account)" },
      ],
      rows: [
        [
          { es: "el Id del padre", en: "the parent's Id" },
          { es: "AccountId", en: "AccountId" },
          { es: "Customer__c", en: "Customer__c" },
        ],
        [
          { es: "un campo del padre", en: "a parent field" },
          { es: "Account.Name", en: "Account.Name" },
          { es: "Customer__r.Name", en: "Customer__r.Name" },
        ],
      ],
    },
    {
      type: "h",
      text: { es: "Hacia abajo: del padre a los hijos", en: "Downwards: from parent to children" },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Yo la entendí pensando en la página de una cuenta: la related list de Contactos te enseña todos sus hijos debajo del registro. Una subconsulta hace lo mismo: dentro del SELECT de la cuenta, entre paréntesis, pides los contactos, y cada cuenta llega con su propia lista de contactos colgando.",
        en: "I understood it by thinking of an account's page: the Contacts related list shows you all its children under the record. A subquery does the same: inside the account's SELECT, in brackets, you ask for the contacts, and each account arrives with its own list of contacts hanging off it.",
      },
      voice: "otter",
    },
    {
      type: "list",
      items: [
        {
          es: "En el FROM de la [[subconsulta]] no va el nombre del objeto (Contact) sino el nombre de la relación hija, en plural: Contacts, Opportunities, Cases.",
          en: "The [[subconsulta|subquery]]'s FROM does not take the object name (Contact) but the child relationship name, in plural: Contacts, Opportunities, Cases.",
        },
        {
          es: "En objetos personalizados es el «Child Relationship Name» que pusiste al crear la búsqueda, con __r: (SELECT Id FROM Invoices__r).",
          en: "On custom objects it is the “Child Relationship Name” you set when creating the lookup, with __r: (SELECT Id FROM Invoices__r).",
        },
        {
          es: "La subconsulta admite su propio WHERE, ORDER BY y LIMIT, como el filtro y el orden de una related list.",
          en: "The subquery takes its own WHERE, ORDER BY and LIMIT, like a related list's filter and sort.",
        },
        {
          es: "Una cuenta sin contactos llega con a.Contacts vacía, no null: puedes recorrerla sin miedo.",
          en: "An account with no contacts arrives with an empty a.Contacts, not null: you can loop it without fear.",
        },
      ],
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Lo configuraste tú al crear el campo", en: "You set it yourself when you created the field" },
      text: {
        es: "Está en Object Manager → el objeto HIJO → Fields & Relationships → el campo que apunta al padre → «Child Relationship Name». Es el nombre que elegiste en el asistente al crear la relación, junto a la etiqueta de la related list. Con __r detrás, es lo que va en el FROM.",
        en: "It is in Object Manager → the CHILD object → Fields & Relationships → the field pointing at the parent → «Child Relationship Name». It is the name you chose in the wizard when you created the relationship, next to the related list label. With __r after it, it is what goes in the FROM.",
      },
      voice: "otter",
    },
    {
      type: "table",
      head: [
        { es: "Objeto hijo", en: "Child object" },
        { es: "Campo que apunta al padre", en: "Field pointing at the parent" },
        { es: "En el FROM de la subconsulta", en: "In the subquery's FROM" },
      ],
      rows: [
        [
          { es: "Contact", en: "Contact" },
          { es: "AccountId", en: "AccountId" },
          { es: "Contacts", en: "Contacts" },
        ],
        [
          { es: "Opportunity", en: "Opportunity" },
          { es: "AccountId", en: "AccountId" },
          { es: "Opportunities", en: "Opportunities" },
        ],
        [
          { es: "Case", en: "Case" },
          { es: "AccountId", en: "AccountId" },
          { es: "Cases", en: "Cases" },
        ],
        [
          { es: "OpportunityLineItem", en: "OpportunityLineItem" },
          { es: "OpportunityId", en: "OpportunityId" },
          { es: "OpportunityLineItems", en: "OpportunityLineItems" },
        ],
        [
          { es: "Renewal_Line__c (personalizado)", en: "Renewal_Line__c (custom)" },
          { es: "Contract__c", en: "Contract__c" },
          { es: "Renewal_Lines__r (el que pusieras al crearlo)", en: "Renewal_Lines__r — whatever you named it" },
        ],
      ],
    },
    {
      type: "h",
      text: { es: "La subconsulta, con su propio filtro", en: "The subquery, with its own filter" },
    },
    {
      type: "p",
      text: {
        es: "Dentro de los paréntesis de una subconsulta caben las mismas cláusulas que ya conoces. Y aquí está la idea que más cuesta al principio: se aplican a los hijos DE CADA PADRE por separado. LIMIT 3 dentro de la subconsulta no significa «tres oportunidades en total», significa «como mucho tres oportunidades por cuenta».",
        en: "Inside a subquery's brackets fit the same clauses you already know. And here is the idea that costs most at first: they apply to EACH PARENT's children separately. LIMIT 3 inside the subquery does not mean “three opportunities in total”, it means “at most three opportunities per account”.",
      },
    },
    {
      type: "code",
      code: {
        es: `List<Account> accounts = [
    SELECT Name,
        (SELECT Name, Amount
         FROM Opportunities
         WHERE IsClosed = false
         ORDER BY Amount DESC
         LIMIT 3)
    FROM Account
    WHERE Industry = 'Technology'
];
// 10 cuentas → hasta 30 oportunidades: las 3 mayores DE CADA UNA`,
        en: `List<Account> accounts = [
    SELECT Name,
        (SELECT Name, Amount
         FROM Opportunities
         WHERE IsClosed = false
         ORDER BY Amount DESC
         LIMIT 3)
    FROM Account
    WHERE Industry = 'Technology'
];
// 10 accounts → up to 30 opportunities: the top 3 OF EACH ONE`,
      },
      caption: {
        es: "El WHERE de dentro elige qué hijos vuelven. El WHERE de fuera elige qué padres. Son dos filtros distintos.",
        en: "The inner WHERE picks which children come back. The outer WHERE picks which parents. They are two different filters.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "El WHERE de dentro no quita padres", en: "The inner WHERE does not remove parents" },
      text: {
        es: "Si una cuenta no tiene ninguna oportunidad abierta, la consulta de arriba la devuelve IGUALMENTE, con la lista de oportunidades vacía. El filtro de la subconsulta solo decide qué hijos cuelgan de cada padre; nunca saca a un padre del resultado. Para eso hace falta la otra herramienta: IN, que viene dos apartados más abajo.",
        en: "If an account has no open opportunities, the query above returns it ANYWAY, with an empty opportunities list. The subquery's filter only decides which children hang off each parent; it never takes a parent out of the result. For that you need the other tool: IN, two sections further down.",
      },
    },
    {
      type: "p",
      text: {
        es: "Cada cuenta trae sus hijos en una propiedad con el nombre de la relación (a.Opportunities, a.Contacts): una List normal que recorres con el for de siempre. Si no hay hijos llega vacía, no null, y el bucle no da ninguna vuelta.",
        en: "Every account carries its children in a property named after the relationship (a.Opportunities, a.Contacts): a normal List you loop with the usual for. With no children it arrives empty, not null, and the loop does not go round.",
      },
    },
    {
      type: "code",
      code: {
        es: `for (Account a : accounts) {
    System.debug(a.Name + ' tiene ' + a.Opportunities.size() + ' abiertas');

    for (Opportunity o : a.Opportunities) {
        System.debug('   ' + o.Name + ' · ' + o.Amount);
    }
}`,
        en: `for (Account a : accounts) {
    System.debug(a.Name + ' has ' + a.Opportunities.size() + ' open');

    for (Opportunity o : a.Opportunities) {
        System.debug('   ' + o.Name + ' · ' + o.Amount);
    }
}`,
      },
    },
    {
      type: "h",
      text: { es: "Filtrar los padres por sus hijos: IN y NOT IN", en: "Filtering parents by their children: IN and NOT IN" },
    },
    {
      type: "p",
      text: {
        es: "Cuando lo que quieres es decidir QUÉ padres entran según sus hijos, la subconsulta va en el WHERE, detrás de IN o NOT IN, y devuelve una lista de Ids. Es exactamente el filtro cruzado de los informes: «Cuentas CON casos abiertos» es IN; «Cuentas SIN oportunidades» es NOT IN.",
        en: "When what you want is to decide WHICH parents get in based on their children, the subquery goes in the WHERE, after IN or NOT IN, and returns a list of Ids. It is exactly the report cross filter: “Accounts WITH open cases” is IN; “Accounts WITHOUT opportunities” is NOT IN.",
      },
    },
    {
      type: "code",
      code: {
        es: `// Filtro cruzado «CON»: cuentas que tienen algún caso abierto
List<Account> withOpenCases = [
    SELECT Name FROM Account
    WHERE Id IN (SELECT AccountId FROM Case WHERE IsClosed = false)
];

// Filtro cruzado «SIN»: cuentas que nunca han tenido una oportunidad
List<Account> neverSold = [
    SELECT Name FROM Account
    WHERE Id NOT IN (SELECT AccountId FROM Opportunity)
];`,
        en: `// "WITH" cross filter: accounts that have some open case
List<Account> withOpenCases = [
    SELECT Name FROM Account
    WHERE Id IN (SELECT AccountId FROM Case WHERE IsClosed = false)
];

// "WITHOUT" cross filter: accounts that never had an opportunity
List<Account> neverSold = [
    SELECT Name FROM Account
    WHERE Id NOT IN (SELECT AccountId FROM Opportunity)
];`,
      },
    },
    {
      type: "list",
      items: [
        {
          es: "A la izquierda del IN va el Id o un campo que apunta a otro registro (AccountId, OwnerId), y sin puntos: Account.Id no vale.",
          en: "Left of the IN goes the Id or a field pointing at another record (AccountId, OwnerId), with no dots: Account.Id is not allowed.",
        },
        {
          es: "La subconsulta selecciona UN solo campo, que también apunta a un registro, y tampoco puede llevar puntos.",
          en: "The subquery selects ONE field, which also points at a record, and it cannot use dots either.",
        },
        {
          es: "Los dos lados tienen que hablar del mismo objeto: Id de Account a la izquierda, AccountId a la derecha.",
          en: "Both sides must talk about the same object: an Account Id on the left, AccountId on the right.",
        },
      ],
    },
    {
      type: "h",
      text: { es: "Los límites que hay que saberse", en: "The limits you need to know" },
    },
    {
      type: "table",
      head: [
        { es: "Regla", en: "Rule" },
        { es: "Límite", en: "Limit" },
        { es: "Qué significa en la práctica", en: "What it means in practice" },
      ],
      rows: [
        [
          { es: "Hacia abajo (subconsulta)", en: "Downwards (subquery)" },
          { es: "1 nivel", en: "1 level" },
          {
            es: "No se anida una subconsulta dentro de otra: cuentas → oportunidades sí; cuentas → oportunidades → productos, no.",
            en: "No subquery inside another: accounts → opportunities yes; accounts → opportunities → products, no.",
          },
        ],
        [
          { es: "Hacia arriba (punto)", en: "Upwards (dot)" },
          { es: "5 niveles", en: "5 levels" },
          { es: "Contact.Account.Owner.Manager.Name es válido.", en: "Contact.Account.Owner.Manager.Name is valid." },
        ],
        [
          { es: "IN / NOT IN con subconsulta", en: "IN / NOT IN with a subquery" },
          { es: "2 por consulta", en: "2 per query" },
          {
            es: "«Con casos abiertos Y sin oportunidades» cabe; una tercera condición así, no.",
            en: "“With open cases AND without opportunities” fits; a third such condition does not.",
          },
        ],
        [
          { es: "Filas devueltas", en: "Rows returned" },
          { es: "50.000 por transacción", en: "50,000 per transaction" },
          {
            es: "Los hijos cuentan: 200 cuentas con 10 contactos cada una son 2.200 filas, no 200.",
            en: "Children count: 200 accounts with 10 contacts each are 2,200 rows, not 200.",
          },
        ],
      ],
    },
    {
      type: "diagram",
      id: "m03-subquery-cost",
      caption: {
        es: "Los mismos datos, dos maneras de pedirlos. Las filas son idénticas; lo que cambia es cuántas veces preguntas. Esto es el Módulo 4 asomando la cabeza.",
        en: "The same data, two ways of asking for it. The rows are identical; what changes is how many times you ask. This is Module 4 peeking in.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "¿Y por qué no un Flow? Porque «las que nunca compraron» no se puede preguntar", en: "Why not a Flow? Because «the ones that never bought» cannot be asked" },
      text: {
        es: "«Cuentas con negocio abierto» sale en Flow con dos Get Records y un Loop que copia los AccountId para el operador In. Pero «las que nunca han tenido una oportunidad» obliga a traer al flow todas las oportunidades de la historia solo para saber qué cuentas tienen alguna, y en una org con años de datos ese Get Records revienta en «Too many query rows: 50001». Con NOT IN (SELECT AccountId FROM Opportunity), el cruce lo hace la base de datos y a tu código solo llegan las cuentas.",
        en: "«Accounts with open business» comes out of Flow with two Get Records and a Loop that copies the AccountIds for the In operator. But «the ones that never had an opportunity» forces you to bring every opportunity in history into the flow just to learn which accounts have one, and in an org with years of data that Get Records blows up with «Too many query rows: 50001». With NOT IN (SELECT AccountId FROM Opportunity), the database does the match and only the accounts reach your code.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "tip",
      fold: true,
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "El formulario de facturas del libro busca el cliente con una consulta, y luego, cada vez que pulsas «Agregar», abre otra conexión y lanza otra consulta para cada producto. En SQL clásico, unir tablas se hace con JOIN; en SOQL no existe JOIN. En su lugar, recorres las relaciones que ya definiste en Object Manager: el punto hacia el padre y la subconsulta hacia los hijos. Una factura con todas sus líneas y el nombre del cliente sale en una sola consulta: [SELECT Name, Customer__r.Name, (SELECT Product__r.Name, Quantity__c FROM Lines__r) FROM Invoice__c WHERE Id = :invoiceId]. Una consulta en lugar de una por línea: en el Módulo 4 verás por qué eso es cuestión de supervivencia.",
        en: "The book's invoice form finds the customer with one query, and then, every time you press “Add”, opens another connection and fires another query for each product. In classic SQL, joining tables is done with JOIN; SOQL has no JOIN. Instead, you walk the relationships you already defined in Object Manager: the dot towards the parent and the subquery towards the children. An invoice with all its lines and the customer's name comes out of a single query: [SELECT Name, Customer__r.Name, (SELECT Product__r.Name, Quantity__c FROM Lines__r) FROM Invoice__c WHERE Id = :invoiceId]. One query instead of one per line: in Module 4 you will see why that is a matter of survival.",
      },
    },
    {
      type: "h",
      text: { es: "Las tres formas, una al lado de otra", en: "The three ways, side by side" },
    },
    {
      type: "p",
      text: {
        es: "Bajar a los hijos, subir al padre y filtrar por los hijos se escriben parecido y devuelven cosas MUY distintas. Cambia de pestaña en el diagrama y fíjate en dos columnas: cuántas filas vuelven y de qué objeto son. Es el error más común al empezar: pedir contactos y recibir cuentas, o al revés.",
        en: "Going down to the children, up to the parent and filtering by the children look similar and return VERY different things. Switch tabs in the diagram and watch two things: how many rows come back and which object they belong to. It is the most common beginner mistake: asking for contacts and receiving accounts, or the other way round.",
      },
    },
    {
      type: "diagram",
      id: "m03-subquery",
      caption: {
        es: "Los mismos cinco registros de la org, consultados de tres maneras. Fíjate en el recuento de filas de cada pestaña.",
        en: "The same five org records, queried three ways. Watch the row count on each tab.",
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: desde Opportunity, ¿cómo pides el sector de su cuenta? Desde Account, ¿qué va en el FROM de la subconsulta para traer sus oportunidades? ¿Qué significa LIMIT 3 dentro de una subconsulta? ¿Y una cuenta sin hijos que cumplan su WHERE, sale o no sale?",
        en: "Without looking up: from Opportunity, how do you ask for its account's industry? From Account, what goes in the subquery's FROM to bring its opportunities? What does LIMIT 3 inside a subquery mean? And does an account with no children matching its WHERE come back or not?",
      },
    },
  ],
  quiz: [
    {
      id: "m03-l03-q1",
      kind: "single",
      prompt: {
        es: "Desde una consulta a Opportunity, ¿cómo pides el nombre del propietario de su cuenta?",
        en: "From a query on Opportunity, how do you ask for the name of its account's owner?",
      },
      options: [
        { es: "Account.Owner.Name", en: "Account.Owner.Name" },
        { es: "AccountId.OwnerId.Name", en: "AccountId.OwnerId.Name" },
        { es: "(SELECT Name FROM Owner)", en: "(SELECT Name FROM Owner)" },
        { es: "Owner.Account.Name", en: "Owner.Account.Name" },
      ],
      answer: 0,
      explain: {
        es: "Subes de Opportunity a Account y de Account a su Owner: dos puntos, dos niveles. Los campos Id (AccountId) guardan el valor; el camino es sin «Id».",
        en: "You climb from Opportunity to Account and from Account to its Owner: two dots, two levels. The Id fields (AccountId) store the value; the path is without “Id”.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m03-l03-q2",
      kind: "single",
      prompt: { es: "Esta subconsulta no compila. ¿Por qué?", en: "This subquery does not compile. Why?" },
      code: { es: "[SELECT Name, (SELECT LastName FROM Contact) FROM Account]", en: "[SELECT Name, (SELECT LastName FROM Contact) FROM Account]" },
      options: [
        { es: "Dentro de la subconsulta va el nombre de la relación en plural: Contacts.", en: "Inside the subquery goes the relationship name in plural: Contacts." },
        { es: "Las subconsultas no pueden pedir LastName.", en: "Subqueries cannot ask for LastName." },
        { es: "Falta un WHERE en la subconsulta.", en: "The subquery is missing a WHERE." },
      ],
      answer: 0,
      explain: {
        es: "Contact es el objeto; Contacts es la relación de la cuenta hacia sus contactos, el nombre de la related list.",
        en: "Contact is the object; Contacts is the account's relationship to its contacts, the related list's name.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m03-l03-q3",
      kind: "single",
      prompt: {
        es: "Invoice__c tiene un campo de búsqueda Customer__c hacia Account. ¿Cómo pides el nombre del cliente?",
        en: "Invoice__c has a lookup field Customer__c to Account. How do you ask for the customer's name?",
      },
      options: [
        { es: "Customer__r.Name", en: "Customer__r.Name" },
        { es: "Customer__c.Name", en: "Customer__c.Name" },
        { es: "Account.Name", en: "Account.Name" },
      ],
      answer: 0,
      explain: {
        es: "Customer__c guarda el Id; Customer__r es el camino hasta el registro. El nombre del objeto padre (Account) no se usa aquí: se usa el de la relación.",
        en: "Customer__c stores the Id; Customer__r is the path to the record. The parent object's name (Account) is not used here: the relationship's name is.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m03-l03-q5",
      kind: "single",
      prompt: {
        es: "Marketing quiere las cuentas que NO tienen ninguna oportunidad, para una campaña de captación. ¿Cuál es la MEJOR consulta?",
        en: "Marketing wants the accounts that have NO opportunity at all, for an acquisition campaign. Which is the BEST query?",
      },
      options: [
        { es: "WHERE Id NOT IN (SELECT AccountId FROM Opportunity)", en: "WHERE Id NOT IN (SELECT AccountId FROM Opportunity)" },
        {
          es: "Traer todas las cuentas con (SELECT Id FROM Opportunities) y quedarte en Apex con las que tienen la lista vacía",
          en: "Bring all accounts with (SELECT Id FROM Opportunities) and keep in Apex the ones with an empty list",
        },
        { es: "WHERE Opportunities = null", en: "WHERE Opportunities = null" },
      ],
      answer: 0,
      explain: {
        es: "Es el filtro cruzado «Cuentas sin Oportunidades»: la base de datos decide y solo viajan las cuentas que buscas. La segunda funciona pero trae todas las cuentas y sus hijos; la tercera no es SOQL válido.",
        en: "It is the “Accounts without Opportunities” cross filter: the database decides and only the accounts you want travel. The second works but brings every account and its children; the third is not valid SOQL.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m03-l08-q1",
      kind: "single",
      prompt: {
        es: "Hay 10 cuentas de Technology y cada una tiene 8 oportunidades abiertas. ¿Cuántas oportunidades devuelve esta consulta en total?",
        en: "There are 10 Technology accounts and each has 8 open opportunities. How many opportunities does this query return in total?",
      },
      code: {
        es: `[SELECT Name,
    (SELECT Name FROM Opportunities
     WHERE IsClosed = false ORDER BY Amount DESC LIMIT 3)
 FROM Account WHERE Industry = 'Technology']`,
        en: `[SELECT Name,
    (SELECT Name FROM Opportunities
     WHERE IsClosed = false ORDER BY Amount DESC LIMIT 3)
 FROM Account WHERE Industry = 'Technology']`,
      },
      options: [
        { es: "30", en: "30" },
        { es: "3", en: "3" },
        { es: "80", en: "80" },
        { es: "10", en: "10" },
      ],
      answer: 0,
      explain: {
        es: "El LIMIT de la subconsulta se aplica a los hijos de CADA cuenta por separado: 3 por cuenta × 10 cuentas = 30.",
        en: "The subquery's LIMIT applies to EACH account's children separately: 3 per account × 10 accounts = 30.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m03-l08-q3",
      kind: "single",
      prompt: {
        es: "Una cuenta de Technology no tiene ninguna oportunidad abierta. ¿Qué pasa con ella en la consulta de la pregunta 1?",
        en: "A Technology account has no open opportunities. What happens to it in the query from question 1?",
      },
      options: [
        { es: "Aparece en el resultado, con la lista de oportunidades vacía.", en: "It appears in the result, with an empty opportunities list." },
        { es: "No aparece: el WHERE de la subconsulta la descarta.", en: "It does not appear: the subquery's WHERE discards it." },
        { es: "Aparece con a.Opportunities igual a null.", en: "It appears with a.Opportunities equal to null." },
        { es: "La consulta lanza una excepción.", en: "The query throws an exception." },
      ],
      answer: 0,
      explain: {
        es: "El WHERE de dentro solo elige qué hijos cuelgan de cada padre; nunca quita padres. La lista llega vacía (no null), así que recorrerla es seguro. Para quitar esa cuenta haría falta un IN en el WHERE de fuera.",
        en: "The inner WHERE only picks which children hang off each parent; it never removes parents. The list arrives empty — not null — so looping it is safe. Removing that account would take an IN in the outer WHERE.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m03-l08-q4",
      kind: "single",
      prompt: {
        es: "Quieres cada cuenta con sus oportunidades, y dentro de cada oportunidad sus productos. ¿Qué pasa con esta consulta?",
        en: "You want each account with its opportunities, and inside each opportunity its products. What happens with this query?",
      },
      code: {
        es: `[SELECT Name,
    (SELECT Name,
        (SELECT Quantity FROM OpportunityLineItems)
     FROM Opportunities)
 FROM Account]`,
        en: `[SELECT Name,
    (SELECT Name,
        (SELECT Quantity FROM OpportunityLineItems)
     FROM Opportunities)
 FROM Account]`,
      },
      options: [
        {
          es: "No compila: hacia abajo solo se baja un nivel, no se anida una subconsulta dentro de otra.",
          en: "It does not compile: you only go one level down, a subquery cannot nest inside another.",
        },
        { es: "Funciona y trae los tres niveles.", en: "It works and brings all three levels." },
        { es: "Compila, pero ignora la subconsulta de productos.", en: "It compiles, but ignores the products subquery." },
        { es: "Funciona solo si se añade LIMIT a cada subconsulta.", en: "It works only if LIMIT is added to each subquery." },
      ],
      answer: 0,
      explain: {
        es: "Hacia arriba se suben hasta cinco niveles con puntos; hacia abajo, uno solo. La salida habitual es consultar desde el nivel del medio: SELECT Name, Account.Name, (SELECT Quantity FROM OpportunityLineItems) FROM Opportunity.",
        en: "Upwards you climb up to five levels with dots; downwards, only one. The usual way out is to query from the middle level: SELECT Name, Account.Name, (SELECT Quantity FROM OpportunityLineItems) FROM Opportunity.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m03-l08-q6",
      kind: "single",
      prompt: {
        es: "Una consulta trae las cuentas con sus contactos y sus oportunidades, con dos subconsultas en el SELECT. ¿Cuántas de las 100 consultas SOQL de la transacción gasta?",
        en: "A query brings accounts with their contacts and opportunities, using two subqueries in the SELECT. How many of the transaction's 100 SOQL queries does it use?",
      },
      options: [
        { es: "1", en: "1" },
        { es: "3", en: "3" },
        { es: "Una por cada cuenta devuelta", en: "One per account returned" },
        { es: "2", en: "2" },
      ],
      answer: 0,
      explain: {
        es: "Es una sola sentencia SOQL, traiga los hijos que traiga. Las filas sí cuentan todas para el tope de 50.000: cuentas, contactos y oportunidades.",
        en: "It is a single SOQL statement, however many children it brings. The rows do all count towards the 50,000 cap: accounts, contacts and opportunities.",
      },
      tags: [
        "recall",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 2 DE 4 · La revisión cruza objetos. Parte 1: el responsable de cuentas de Retail quiere, antes de su ronda de visitas, cada cuenta de Retail con su propietario y sus contactos, en una sola consulta. Parte 2: para la reunión del lunes, dos listas más: las cuentas de Retail con negocio abierto (cada una con su propietario y sus tres oportunidades abiertas más grandes) y, aparte, las de Retail que nunca han tenido una oportunidad.",
      en: "TASK 2 OF 4 · The review crosses objects. Part 1: the Retail account manager wants, before the round of visits, each Retail account with its owner and its contacts, in a single query. Part 2: for Monday's meeting, two more lists: the Retail accounts with open business (each with its owner and its three largest open opportunities) and, separately, the Retail ones that have never had an opportunity.",
    },
    brief: [
      {
        es: "Una List<Account> llamada accounts con Id, Name y el nombre del propietario (Owner).",
        en: "A List<Account> called accounts with Id, Name and the owner's name (Owner).",
      },
      {
        es: "Dentro de la misma consulta, los contactos de cada cuenta con LastName y Email, ordenados por apellido.",
        en: "Inside the same query, each account's contacts with LastName and Email, sorted by last name.",
      },
      { es: "Solo cuentas cuyo Industry sea 'Retail'.", en: "Only accounts whose Industry is 'Retail'." },
      { es: "Recorre las cuentas mostrando nombre y propietario, y dentro, cada contacto.", en: "Loop the accounts showing name and owner, and inside, each contact." },
      {
        es: "pipeline: una List<Account> con el nombre de la cuenta y el nombre de su propietario.",
        en: "pipeline: a List<Account> with the account name and its owner's name.",
      },
      {
        es: "Dentro de la misma consulta, de cada cuenta, sus oportunidades ABIERTAS con Name, Amount y StageName: solo las tres de mayor importe.",
        en: "In that same query, for each account, its OPEN opportunities with Name, Amount and StageName: only the three largest by amount.",
      },
      {
        es: "En pipeline solo entran cuentas de Retail que tengan AL MENOS una oportunidad abierta. Una cuenta sin negocio abierto no debe aparecer con la lista vacía.",
        en: "pipeline only takes Retail accounts with AT LEAST one open opportunity. An account with no open business must not show up with an empty list.",
      },
      {
        es: "Recorre pipeline mostrando cada cuenta con su propietario y, debajo, cada una de sus oportunidades.",
        en: "Loop pipeline showing each account with its owner and, beneath it, each of its opportunities.",
      },
      {
        es: "noPipeline: las cuentas de Retail que no tienen ninguna oportunidad, ni abierta ni cerrada.",
        en: "noPipeline: the Retail accounts with no opportunity at all, open or closed.",
      },
      { es: "toAssign: cuántas cuentas hay en noPipeline, calculado.", en: "toAssign: how many accounts are in noPipeline, computed." },
      { es: "«Abierta» es IsClosed = false. Y ninguna consulta dentro de un bucle.", en: "“Open” is IsClosed = false. And no query inside a loop." },
    ],
    starter: {
      es: `// CASO: la revisión trimestral de cartera del equipo de cuentas
// Tarea 2 de 4: cuentas con su propietario, sus contactos y su negocio abierto.

// Parte 1 · Cuentas con su propietario y sus contactos, en una consulta.

List<Account> accounts = [
    SELECT Id, Name
    FROM Account
];

for (Account a : accounts) {

}


// Parte 2 · La cartera con negocio abierto, y la que nunca ha comprado.

// Revisión de cartera de Retail · reunión del lunes
// Dos consultas: la cartera con negocio abierto y las cuentas sin estrenar.

`,
      en: `// CASE: the account team's quarterly portfolio review
// Task 2 of 4: accounts with their owner, their contacts and their open business.

// Part 1 · Accounts with their owner and contacts, in one query.

List<Account> accounts = [
    SELECT Id, Name
    FROM Account
];

for (Account a : accounts) {

}


// Part 2 · The portfolio with open business, and the part that never bought.

// Retail portfolio review · Monday's meeting
// Two queries: the portfolio with open business and the untouched accounts.

`,
    },
    hints: [
      {
        es: "Mira de qué parte es el check en rojo. En la 1 suele ser el FROM de la subconsulta (va el nombre de la relación, en plural) o leer los hijos sin recorrerlos. En la 2, confundir traer hijos con filtrar padres por sus hijos.",
        en: "Check which part the red check belongs to. In part 1 it is usually the subquery's FROM (it takes the relationship name, in plural) or reading the children without looping them. In part 2, mixing up bringing children with filtering parents by their children.",
      },
      {
        es: "Hacia el padre, un punto: Owner.Name. Hacia los hijos, una subconsulta en el SELECT, con su propio WHERE, ORDER BY y LIMIT, que se aplican a los hijos de cada padre. Para decidir qué padres entran, la subconsulta va en el WHERE: Id IN (…) para «con» y Id NOT IN (…) para «sin».",
        en: "To the parent, a dot: Owner.Name. To the children, a subquery in the SELECT, with its own WHERE, ORDER BY and LIMIT, applied to each parent's children. To decide which parents get in, the subquery goes in the WHERE: Id IN (…) for “with” and Id NOT IN (…) for “without”.",
      },
      {
        es: "Te dejo los moldes: (SELECT LastName, Email FROM Contacts ORDER BY LastName) en el SELECT; for (Contact c : a.Contacts) { … } para recorrerlos; y WHERE Industry = 'Retail' AND Id NOT IN (SELECT AccountId FROM Opportunity) para las que nunca compraron.",
        en: "Here are the templates: (SELECT LastName, Email FROM Contacts ORDER BY LastName) in the SELECT; for (Contact c : a.Contacts) { … } to loop them; and WHERE Industry = 'Retail' AND Id NOT IN (SELECT AccountId FROM Opportunity) for the ones that never bought.",
      },
    ],
    solution: {
      es: `List<Account> accounts = [
    SELECT Id, Name, Owner.Name,
           (SELECT LastName, Email FROM Contacts ORDER BY LastName)
    FROM Account
    WHERE Industry = 'Retail'
];

for (Account a : accounts) {
    System.debug(a.Name + ' · propietario: ' + a.Owner.Name);
    for (Contact c : a.Contacts) {
        System.debug('   · ' + c.LastName + ' <' + c.Email + '>');
    }
}

List<Account> pipeline = [
    SELECT Id, Name, Owner.Name,
        (SELECT Name, Amount, StageName
         FROM Opportunities
         WHERE IsClosed = false
         ORDER BY Amount DESC
         LIMIT 3)
    FROM Account
    WHERE Industry = 'Retail'
      AND Id IN (SELECT AccountId FROM Opportunity WHERE IsClosed = false)
];

for (Account a : pipeline) {
    System.debug(a.Name + ' · ' + a.Owner.Name);
    for (Opportunity o : a.Opportunities) {
        System.debug('   ' + o.Name + ' · ' + o.Amount + ' · ' + o.StageName);
    }
}

List<Account> noPipeline = [
    SELECT Id, Name
    FROM Account
    WHERE Industry = 'Retail'
      AND Id NOT IN (SELECT AccountId FROM Opportunity)
];
Integer toAssign = noPipeline.size();`,
      en: `List<Account> accounts = [
    SELECT Id, Name, Owner.Name,
           (SELECT LastName, Email FROM Contacts ORDER BY LastName)
    FROM Account
    WHERE Industry = 'Retail'
];

for (Account a : accounts) {
    System.debug(a.Name + ' · owner: ' + a.Owner.Name);
    for (Contact c : a.Contacts) {
        System.debug('   · ' + c.LastName + ' <' + c.Email + '>');
    }
}

List<Account> pipeline = [
    SELECT Id, Name, Owner.Name,
        (SELECT Name, Amount, StageName
         FROM Opportunities
         WHERE IsClosed = false
         ORDER BY Amount DESC
         LIMIT 3)
    FROM Account
    WHERE Industry = 'Retail'
      AND Id IN (SELECT AccountId FROM Opportunity WHERE IsClosed = false)
];

for (Account a : pipeline) {
    System.debug(a.Name + ' · ' + a.Owner.Name);
    for (Opportunity o : a.Opportunities) {
        System.debug('   ' + o.Name + ' · ' + o.Amount + ' · ' + o.StageName);
    }
}

List<Account> noPipeline = [
    SELECT Id, Name
    FROM Account
    WHERE Industry = 'Retail'
      AND Id NOT IN (SELECT AccountId FROM Opportunity)
];
Integer toAssign = noPipeline.size();`,
    },
    checks: [
      {
        id: "m03-l03-c1",
        label: { es: "Pide el nombre del propietario con Owner.Name", en: "Asks for the owner's name with Owner.Name" },
        rule: {
          op: "match",
          pattern: "SELECT[^\\]]*\\bOwner\\.Name\\b[^\\]]*FROM\\s+Account\\b",
        },
        onFail: { es: "Sube al propietario con un punto en el SELECT: Owner.Name.", en: "Climb to the owner with a dot in the SELECT: Owner.Name." },
        otter: {
          es: "El propietario es el padre, así que subes con un punto, igual que en una fórmula entre objetos: Owner.Name en el SELECT.",
          en: "The owner is the parent, so you go up with a dot, just as in a cross-object formula: Owner.Name in the SELECT.",
        },
      },
      {
        id: "m03-l03-c2",
        label: { es: "Una subconsulta trae LastName y Email de Contacts", en: "A subquery brings LastName and Email from Contacts" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "\\(\\s*SELECT[^)]*\\bLastName\\b[^)]*FROM\\s+Contacts\\b",
            },
            {
              op: "match",
              pattern: "\\(\\s*SELECT[^)]*\\bEmail\\b[^)]*FROM\\s+Contacts\\b",
            },
          ],
        },
        onFail: {
          es: "Dentro del SELECT: (SELECT LastName, Email FROM Contacts ...). Ojo: Contacts, en plural.",
          en: "Inside the SELECT: (SELECT LastName, Email FROM Contacts ...). Careful: Contacts, plural.",
        },
        otter: {
          es: "Los contactos son la related list de la cuenta: una subconsulta dentro del SELECT, (SELECT LastName, Email FROM Contacts ...). Ojo: Contacts, en plural, el nombre de la relación.",
          en: "The contacts are the account's related list: a subquery inside the SELECT, (SELECT LastName, Email FROM Contacts ...). Careful: Contacts, plural, the relationship name.",
        },
      },
      {
        id: "m03-l03-c3",
        label: { es: "Los contactos van ordenados por apellido", en: "Contacts are sorted by last name" },
        rule: {
          op: "match",
          pattern: "FROM\\s+Contacts\\s+ORDER\\s+BY\\s+LastName\\b",
        },
        onFail: {
          es: "El orden de la related list va dentro de la subconsulta: FROM Contacts ORDER BY LastName.",
          en: "The related list's sort goes inside the subquery: FROM Contacts ORDER BY LastName.",
        },
        otter: {
          es: "El orden de la related list va dentro de la subconsulta: FROM Contacts ORDER BY LastName.",
          en: "The related list's order goes inside the subquery: FROM Contacts ORDER BY LastName.",
        },
      },
      {
        id: "m03-l03-c4",
        label: { es: "Filtra las cuentas de Retail", en: "Filters Retail accounts" },
        rule: {
          op: "match",
          pattern: "FROM\\s+Account\\s+WHERE\\s+Industry\\s*=\\s*'Retail'",
        },
        onFail: { es: "Después de FROM Account: WHERE Industry = 'Retail'.", en: "After FROM Account: WHERE Industry = 'Retail'." },
        otter: {
          es: "Es el filtro de tu informe: después de FROM Account, WHERE Industry = 'Retail'.",
          en: "It is your report filter: after FROM Account, WHERE Industry = 'Retail'.",
        },
      },
      {
        id: "m03-l03-c5",
        label: { es: "Un bucle anidado recorre a.Contacts", en: "A nested loop walks a.Contacts" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "for\\s*\\(\\s*Contact\\s+\\w+\\s*:\\s*\\w+\\.Contacts\\s*\\)",
            },
            {
              op: "match",
              pattern: "System\\.debug\\([^;]*\\.Owner\\.Name\\b[^;]*\\)",
            },
          ],
        },
        onFail: {
          es: "Muestra a.Owner.Name en el for de cuentas, y dentro recorre for (Contact c : a.Contacts).",
          en: "Show a.Owner.Name in the accounts loop, and inside walk for (Contact c : a.Contacts).",
        },
        otter: {
          es: "Primero la cuenta y su propietario, luego su related list: muestra a.Owner.Name en el for de cuentas y, dentro, recorre for (Contact c : a.Contacts).",
          en: "First the account and its owner, then its related list: show a.Owner.Name in the account for and, inside it, walk for (Contact c : a.Contacts).",
        },
        onPass: {
          es: "Una consulta, tres niveles de información: cuenta, propietario y contactos. Así piensa SOQL.",
          en: "One query, three levels of information: account, owner and contacts. That is how SOQL thinks.",
        },
      },
      {
        id: "l08-c1",
        label: { es: "pipeline trae el propietario subiendo al padre", en: "pipeline brings the owner by going up to the parent" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "List\\s*<\\s*Account\\s*>\\s+pipeline\\s*=\\s*\\[",
            },
            {
              op: "match",
              pattern: "Owner\\s*\\.\\s*Name",
            },
          ],
        },
        onFail: {
          es: "El propietario es el padre de la cuenta: se sube con un punto, Owner.Name, dentro del SELECT de pipeline.",
          en: "The owner is the account's parent: you go up with a dot, Owner.Name, in pipeline's SELECT.",
        },
        otter: {
          es: "El propietario es el padre de la cuenta, como en una fórmula entre objetos: se sube con un punto, Owner.Name, dentro del SELECT de pipeline.",
          en: "The owner is the account's parent, as in a cross-object formula: you go up with a dot, Owner.Name, inside pipeline's SELECT.",
        },
      },
      {
        id: "l08-c2",
        label: { es: "La subconsulta trae las tres oportunidades mayores de cada cuenta", en: "The subquery brings each account's three largest opportunities" },
        rule: {
          op: "match",
          pattern: "\\(\\s*SELECT[^()]*FROM\\s+Opportunities\\b[^()]*ORDER\\s+BY\\s+Amount\\s+DESC[^()]*LIMIT\\s+3\\s*\\)",
        },
        onFail: {
          es: "Dentro de los paréntesis: FROM Opportunities (el nombre de la relación, en plural), ORDER BY Amount DESC y LIMIT 3. Ese LIMIT se aplica a cada cuenta por separado, que es justo lo que pide Ventas.",
          en: "Inside the brackets: FROM Opportunities (the relationship name, plural), ORDER BY Amount DESC and LIMIT 3. That LIMIT applies to each account separately, which is exactly what Sales asks for.",
        },
        otter: {
          es: "Las tres mayores de cada cuenta son su related list ordenada y recortada: dentro de los paréntesis, FROM Opportunities (el nombre de la relación, en plural), ORDER BY Amount DESC y LIMIT 3. Ese LIMIT se aplica a cada cuenta por separado.",
          en: "Each account's three biggest are its related list, sorted and trimmed: inside the brackets, FROM Opportunities (the relationship name, plural), ORDER BY Amount DESC and LIMIT 3. That LIMIT applies to each account separately.",
        },
        onPass: {
          es: "LIMIT dentro de la subconsulta = como mucho tres POR CUENTA, no tres en total.",
          en: "LIMIT inside the subquery = at most three PER ACCOUNT, not three in total.",
        },
      },
      {
        id: "l08-c3",
        label: { es: "Solo entran cuentas con negocio abierto (IN en el WHERE de fuera)", en: "Only accounts with open business get in (IN in the outer WHERE)" },
        rule: {
          op: "match",
          pattern: "\\bId\\s+IN\\s*\\(\\s*SELECT\\s+AccountId\\s+FROM\\s+Opportunity\\s+WHERE\\s+IsClosed\\s*=\\s*false\\s*\\)",
        },
        onFail: {
          es: "El WHERE de la subconsulta del SELECT no quita cuentas: una cuenta sin oportunidades abiertas saldría igualmente, con la lista vacía. Para dejarla fuera hace falta Id IN (SELECT AccountId FROM Opportunity WHERE IsClosed = false) en el WHERE de fuera.",
          en: "The SELECT subquery's WHERE removes no accounts: an account with no open opportunities would still come back, with an empty list. Keeping it out takes Id IN (SELECT AccountId FROM Opportunity WHERE IsClosed = false) in the outer WHERE.",
        },
        otter: {
          es: "Aquí caí yo: el WHERE de la subconsulta decide qué oportunidades viajan, pero no quita cuentas. Una cuenta sin negocio abierto saldría igual, con la lista vacía. Es tu filtro cruzado «Cuentas con Oportunidades»: Id IN (SELECT AccountId FROM Opportunity WHERE IsClosed = false) en el WHERE de fuera.",
          en: "This is where I fell: the subquery's WHERE decides which opportunities travel, but it removes no accounts. An account with no open business would still come out, with an empty list. It is your «Accounts with Opportunities» cross filter: Id IN (SELECT AccountId FROM Opportunity WHERE IsClosed = false) in the outer WHERE.",
        },
        onPass: {
          es: "Ese es el punto difícil del ejercicio: IsClosed = false aparece dos veces porque son dos filtros distintos (qué cuentas entran y qué oportunidades viajan con ellas).",
          en: "That is the hard part of the exercise: IsClosed = false appears twice because they are two different filters — which accounts get in, and which opportunities travel with them.",
        },
      },
      {
        id: "l08-c4",
        label: { es: "Las dos listas se quedan en Retail", en: "Both lists stay in Retail" },
        rule: {
          op: "count",
          pattern: "Industry\\s*=\\s*'Retail'",
          min: 2,
        },
        onFail: {
          es: "Cada consulta tiene su propio WHERE: las dos necesitan Industry = 'Retail'. Si la segunda no lo lleva, prospección recibiría cuentas de toda la org.",
          en: "Each query has its own WHERE: both need Industry = 'Retail'. If the second lacks it, prospecting would receive accounts from the whole org.",
        },
        otter: {
          es: "Cada consulta es un informe distinto, con sus propios filtros: las dos necesitan Industry = 'Retail'. Si la segunda no lo lleva, prospección recibiría cuentas de toda la org.",
          en: "Each query is a different report, with its own filters: both need Industry = 'Retail'. If the second one lacks it, prospecting would get accounts from the whole org.",
        },
      },
      {
        id: "l08-c5",
        label: { es: "Recorre las cuentas y, dentro, sus oportunidades", en: "Loops the accounts and, inside, their opportunities" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "for\\s*\\(\\s*Account\\s+(\\w+)\\s*:\\s*pipeline\\s*\\)",
            },
            {
              op: "match",
              pattern: "for\\s*\\(\\s*Opportunity\\s+\\w+\\s*:\\s*\\w+\\s*\\.\\s*Opportunities\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Un for por las cuentas de pipeline y, dentro, otro por a.Opportunities: los hijos viajan en una propiedad con el nombre de la relación.",
          en: "One for over pipeline's accounts and, inside, another over a.Opportunities: the children travel in a property named after the relationship.",
        },
        otter: {
          es: "Como leer la página de cada cuenta con su related list: un for por las cuentas de pipeline y, dentro, otro por a.Opportunities.",
          en: "Like reading each account's page with its related list: a for over pipeline's accounts and, inside it, another over a.Opportunities.",
        },
      },
      {
        id: "l08-c6",
        label: { es: "noPipeline usa NOT IN contra todas las oportunidades", en: "noPipeline uses NOT IN against every opportunity" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "List\\s*<\\s*Account\\s*>\\s+noPipeline\\s*=\\s*\\[",
            },
            {
              op: "match",
              pattern: "\\bId\\s+NOT\\s+IN\\s*\\(\\s*SELECT\\s+AccountId\\s+FROM\\s+Opportunity\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "«Nunca ha tenido una oportunidad» es el filtro cruzado SIN: Id NOT IN (SELECT AccountId FROM Opportunity). Sin filtro dentro: si le pones IsClosed = false, entrarían cuentas que sí tuvieron negocio, aunque ya esté cerrado.",
          en: "“Never had an opportunity” is the WITHOUT cross filter: Id NOT IN (SELECT AccountId FROM Opportunity). With no filter inside: add IsClosed = false and accounts that did have business, now closed, would get in.",
        },
        otter: {
          es: "«Nunca ha tenido una oportunidad» es tu filtro cruzado «Cuentas sin Oportunidades», sin condiciones: Id NOT IN (SELECT AccountId FROM Opportunity). Si le pones IsClosed = false, entrarían cuentas que sí tuvieron negocio, aunque ya esté cerrado.",
          en: "«Has never had an opportunity» is your «Accounts without Opportunities» cross filter, with no conditions: Id NOT IN (SELECT AccountId FROM Opportunity). Add IsClosed = false and accounts that did have business, even if it is already closed, would get in.",
        },
      },
      {
        id: "l08-c7",
        label: { es: "toAssign se calcula con size()", en: "toAssign is computed with size()" },
        rule: {
          op: "match",
          pattern: "Integer\\s+toAssign\\s*=\\s*noPipeline\\s*\\.\\s*size\\s*\\(\\s*\\)",
        },
        onFail: { es: "Cuántas hay en una lista lo dice size(), y es un Integer.", en: "How many a list holds is size(), and it is an Integer." },
        otter: {
          es: "Cuántas cuentas hay que asignar es el Record Count de esa lista: size(), que es un Integer.",
          en: "How many accounts need assigning is that list's Record Count: size(), which is an Integer.",
        },
      },
      {
        id: "l08-c8",
        label: { es: "Exactamente tres consultas: ninguna dentro de un bucle", en: "Exactly three queries: none inside a loop" },
        rule: {
          op: "count",
          pattern: "\\[\\s*SELECT\\b",
          min: 3,
          max: 3,
        },
        onFail: {
          es: "Son tres listas y hacen falta tres consultas: la de la parte 1 y las dos de la parte 2. Si hay más, lo normal es que una esté dentro de un bucle, preguntando por los hijos de cada cuenta: eso es exactamente lo que la subconsulta evita, y con 200 cuentas revienta el límite de 100 consultas.",
          en: "There are three lists and three queries are needed: the one in part 1 and the two in part 2. If there are more, usually one sits inside a loop asking for each account's children: exactly what the subquery avoids, and with 200 accounts it blows the 100-query limit.",
        },
        otter: {
          es: "Tres listas, tres consultas. Si hay más, seguro que una está dentro de un bucle, preguntando por cada cuenta: es el Get Records dentro de un Loop que tanto se desaconseja en Flow, y con 200 cuentas revienta el límite de 100 consultas.",
          en: "Three lists, three queries. If there are more, one is surely inside a loop, asking about each account: it is the Get Records inside a Loop that Flow best practice warns against, and with 200 accounts it blows the 100-query limit.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Cuántas consultas harías si trajeras las cuentas primero y luego, dentro del bucle, los contactos de cada una? ¿Qué pasaría con 150 cuentas?",
        en: "How many queries would you run if you fetched the accounts first and then, inside the loop, each one's contacts? What would happen with 150 accounts?",
      },
      {
        es: "Si mañana Ventas pide además «y que no tengan ningún caso abierto», ¿cabe en la primera consulta? Cuenta cuántos IN y NOT IN llevarías y compáralo con el límite.",
        en: "If tomorrow Sales also asks “and with no open cases”, does it fit in the first query? Count how many IN and NOT IN you would carry and compare it with the limit.",
      },
    ],
    outro: {
      es: "Ya subes al padre con un punto, bajas a los hijos con una subconsulta y filtras padres por sus hijos con IN y NOT IN. En la tarea 3, Soporte entra en la revisión con un buscador que tiene un agujero de seguridad, y el comité quiere totales en vez de filas.",
      en: "You now go up to the parent with a dot, down to the children with a subquery, and filter parents by their children with IN and NOT IN. In task 3, Support joins the review with a search box that has a security hole, and the committee wants totals instead of rows.",
    },
    voice: "otter",
  },
};
