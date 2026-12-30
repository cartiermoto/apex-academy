import type { Lesson } from "@/lib/types";

export const l01ClasesObjetos: Lesson = {
  id: "m05-l01",
  slug: "clases-y-objetos",
  n: 1,
  kind: "lesson",
  minutes: 24,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso del Módulo 4", en: "Remember? · Review of Module 4" },
    prompt: { es: "¿Qué hace Database.update(escalated, false) si uno de 200 casos no se puede actualizar?", en: "What does Database.update(escalated, false) do if one of 200 cases cannot be updated?" },
    options: [
      { es: "Actualiza los otros 199 y deja el fallo en su SaveResult", en: "It updates the other 199 and leaves the failure in its SaveResult" },
      { es: "No actualiza ninguno", en: "It updates none" },
      { es: "Se detiene en ese caso", en: "It stops at that case" },
    ],
    answer: 0,
    explain: { es: "Guarda lo que puede, como Data Loader. Hoy cambias de tema: vas a crear tus propios «objetos» en código.", en: "It saves what it can, like Data Loader. Today you change subject: you are going to create your own «objects» in code." },
  },
  title: { es: "Clases y objetos", en: "Classes and objects" },
  summary: {
    es: "Una clase es la definición de un objeto en Object Manager; un objeto es un registro. Ahora vas a crear tus propias definiciones, con sus campos y sus acciones.",
    en: "A class is an object's definition in Object Manager; an object is a record. Now you will create your own definitions, with their fields and their actions.",
  },
  analogy: {
    es: "Definir un objeto personalizado (campos + acciones) y crear registros con él",
    en: "Defining a custom object (fields + actions) and creating records with it",
  },
  objectives: [
    {
      es: "Escribir una clase con atributos y un método que devuelve un valor.",
      en: "Write a class with attributes and a method that returns a value.",
    },
    {
      es: "Crear instancias con new y leer o cambiar sus atributos con el punto.",
      en: "Create instances with new and read or change their attributes with the dot.",
    },
    {
      es: "Explicar por qué cada instancia tiene sus propios valores.",
      en: "Explain why each instance has its own values.",
    },
  ],

  theory: [
    {
      type: "lead",
      text: {
        es: "Hasta ahora has usado objetos que Salesforce ya había definido: Account, Opportunity, Case. En el Módulo 1 viste que Account es un molde y que new Account() fabrica una fila nueva. Esta lección da el paso siguiente: escribir tus propios moldes. Eso es una [[clase]], y es la base de todo el código Apex que existe en una org.",
        en: "Until now you have used objects Salesforce had already defined: Account, Opportunity, Case. In Module 1 you saw that Account is a mould and new Account() produces a fresh row. This lesson takes the next step: writing your own moulds. That is a [[clase|class]], and it is the basis of all the Apex code in an org.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Así lo entendí yo: cuando creas un objeto personalizado en Object Manager, defines sus campos y, con botones y acciones, lo que se puede hacer con él. Todavía no existe ningún registro: solo la definición. Después, cada registro que alguien crea tiene sus propios valores en esos campos. Clase = la definición. Objeto o [[instancia]] = un registro.",
        en: "This is how I understood it: when you create a custom object in Object Manager, you define its fields and, with buttons and actions, what can be done with it. No record exists yet: only the definition. Later, every record someone creates has its own values in those fields. Class = the definition. Object or [[instancia]] = a record.",
      },
      voice: "otter",
    },
    {
      type: "livecode",
      parts: [
        {
          file: "ServiceTicket.cls",
          code: {
            es: `public class ServiceTicket {
    public String subject;
    public Decimal hoursSpent;
    public Boolean isBillable;

    public Decimal cost(Decimal hourlyRate) {
        if (isBillable != true || hoursSpent == null) {
            return 0;
        }
        return hoursSpent * hourlyRate;
    }
}`,
            en: `public class ServiceTicket {
    public String subject;
    public Decimal hoursSpent;
    public Boolean isBillable;

    public Decimal cost(Decimal hourlyRate) {
        if (isBillable != true || hoursSpent == null) {
            return 0;
        }
        return hoursSpent * hourlyRate;
    }
}`,
          },
        },
        {
          file: "Execute Anonymous",
          code: {
            es: `ServiceTicket migration = new ServiceTicket();
migration.subject = 'Migración de datos';
migration.hoursSpent = 6;
migration.isBillable = true;

ServiceTicket training = new ServiceTicket();
training.subject = 'Formación interna';
training.hoursSpent = 3;
training.isBillable = false;

System.debug(migration.cost(80));
System.debug(training.cost(80));`,
            en: `ServiceTicket migration = new ServiceTicket();
migration.subject = 'Data migration';
migration.hoursSpent = 6;
migration.isBillable = true;

ServiceTicket training = new ServiceTicket();
training.subject = 'Internal training';
training.hoursSpent = 3;
training.isBillable = false;

System.debug(migration.cost(80));
System.debug(training.cost(80));`,
          },
        },
      ],
      steps: [
        {
          title: { es: "El nombre del molde", en: "The mould's name" },
          text: {
            es: "public class ServiceTicket declara la clase. Es como crear un objeto personalizado y ponerle nombre. Empieza por mayúscula, como Account, porque es un tipo.",
            en: "public class ServiceTicket declares the class. It is like creating a custom object and naming it. It starts with a capital, like Account, because it is a type.",
          },
          at: [0, 1, 1],
          objects: [],
        },
        {
          title: { es: "Sus campos: los atributos", en: "Its fields: the attributes" },
          text: {
            es: "Aquí solo dices qué dato guarda cada uno: un texto, un número, un sí o no. Todavía no tienen valor: cada objeto pondrá el suyo.",
            en: "Here you only say what each one stores: a text, a number, a yes or no. They have no value yet: each object will set its own.",
          },
          at: [0, 2, 4],
          objects: [],
        },
        {
          title: { es: "Lo que sabe hacer: un método", en: "What it can do: a method" },
          text: {
            es: "Lee la línea por partes: devuelve un Decimal, se llama cost y necesita recibir una tarifa. Si no devolviera nada, en lugar de Decimal pondría void.",
            en: "Read the line in pieces: it returns a Decimal, it is called cost and it needs to receive a rate. If it returned nothing, it would say void instead of Decimal.",
          },
          at: [0, 6, 6],
          objects: [],
        },
        {
          title: { es: "Cómo calcula", en: "How it works it out" },
          text: {
            es: "Si el parte no es facturable o no tiene horas, devuelve 0. Si no, horas por tarifa. return entrega el resultado y termina el método.",
            en: "If the ticket is not billable or has no hours, it returns 0. Otherwise, hours times rate. return hands back the result and ends the method.",
          },
          at: [0, 7, 10],
          objects: [],
        },
        {
          title: { es: "Fabricar un objeto con new", en: "Making an object with new" },
          text: {
            es: "Ahora otro archivo: el código que usa el molde. new crea un objeto en memoria, con todos sus campos en [[null]]. Míralo aparecer.",
            en: "Now another file: the code that uses the mould. new creates an object in memory, with all its fields set to [[null]]. Watch it appear.",
          },
          at: [1, 1, 1],
          objects: [
            {
              name: "migration",
              fields: [
                { name: "subject", value: { es: "null", en: "null" }, fresh: true },
                { name: "hoursSpent", value: { es: "null", en: "null" }, fresh: true },
                { name: "isBillable", value: { es: "null", en: "null" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Rellenarlo con el punto", en: "Filling it in with the dot" },
          text: {
            es: "El punto entra en el objeto: migration.hoursSpent es el campo hoursSpent de migration, y de ningún otro.",
            en: "The dot goes into the object: migration.hoursSpent is the hoursSpent field of migration, and of no other.",
          },
          at: [1, 2, 4],
          objects: [
            {
              name: "migration",
              fields: [
                { name: "subject", value: { es: "Migración de datos", en: "Data migration" }, fresh: true },
                { name: "hoursSpent", value: { es: "6", en: "6" }, fresh: true },
                { name: "isBillable", value: { es: "true", en: "true" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Otro new, otro objeto", en: "Another new, another object" },
          text: {
            es: "Mismo molde, valores distintos. Cambiar training no toca migration, igual que editar un registro no cambia los demás.",
            en: "Same mould, different values. Changing training does not touch migration, just as editing one record does not change the others.",
          },
          at: [1, 6, 9],
          objects: [
            {
              name: "migration",
              fields: [
                { name: "subject", value: { es: "Migración de datos", en: "Data migration" } },
                { name: "hoursSpent", value: { es: "6", en: "6" } },
                { name: "isBillable", value: { es: "true", en: "true" } },
              ],
            },
            {
              name: "training",
              fields: [
                { name: "subject", value: { es: "Formación interna", en: "Internal training" }, fresh: true },
                { name: "hoursSpent", value: { es: "3", en: "3" }, fresh: true },
                { name: "isBillable", value: { es: "false", en: "false" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Pedirle su coste", en: "Asking for its cost" },
          text: {
            es: "migration.cost(80) ejecuta el método con las horas de migration. Es como un campo fórmula: una sola definición y un resultado por registro.",
            en: "migration.cost(80) runs the method with migration's hours. It is like a formula field: a single definition and one result per record.",
          },
          at: [1, 11, 11],
          objects: [
            {
              name: "migration",
              fields: [
                { name: "subject", value: { es: "Migración de datos", en: "Data migration" } },
                { name: "hoursSpent", value: { es: "6", en: "6" }, fresh: true },
                { name: "isBillable", value: { es: "true", en: "true" }, fresh: true },
              ],
              result: { es: "6 × 80 = 480", en: "6 × 80 = 480" },
            },
            {
              name: "training",
              fields: [
                { name: "subject", value: { es: "Formación interna", en: "Internal training" } },
                { name: "hoursSpent", value: { es: "3", en: "3" } },
                { name: "isBillable", value: { es: "false", en: "false" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: ¿qué devuelve?", en: "Your turn: what does it return?" },
          text: {
            es: "Mira los valores de training antes de responder. ¿Cuánto da training.cost(80)?",
            en: "Look at training's values before you answer. What does training.cost(80) give?",
          },
          at: [1, 12, 12],
          guess: {
            options: ["480", "240", "0"],
            answer: 2,
            right: {
              es: "Eso es. Tiene 3 horas, pero no es facturable: el if devuelve 0 antes de multiplicar.",
              en: "That is it. It has 3 hours, but it is not billable: the if returns 0 before multiplying.",
            },
            wrong: {
              es: "Es 0. Tiene 3 horas, pero isBillable es false, y el if devuelve 0 antes de multiplicar.",
              en: "It is 0. It has 3 hours, but isBillable is false, and the if returns 0 before multiplying.",
            },
          },
          objects: [
            {
              name: "migration",
              fields: [
                { name: "subject", value: { es: "Migración de datos", en: "Data migration" } },
                { name: "hoursSpent", value: { es: "6", en: "6" } },
                { name: "isBillable", value: { es: "true", en: "true" } },
              ],
              result: { es: "6 × 80 = 480", en: "6 × 80 = 480" },
            },
            {
              name: "training",
              fields: [
                { name: "subject", value: { es: "Formación interna", en: "Internal training" } },
                { name: "hoursSpent", value: { es: "3", en: "3" }, fresh: true },
                { name: "isBillable", value: { es: "false", en: "false" }, fresh: true },
              ],
              result: { es: "cost(80) = 0", en: "cost(80) = 0" },
              secret: { es: "cost(80) = ?", en: "cost(80) = ?" },
            },
          ],
        },
      ],
    },
    {
      type: "h",
      text: { es: "Una clase no es un objeto personalizado", en: "A class is not a custom object" },
    },
    {
      type: "p",
      text: {
        es: "Es la confusión número uno de un Admin que empieza con Apex. Un objeto personalizado crea una tabla: sus registros se guardan y salen en vistas de lista e informes. Una clase no crea nada de eso: es un molde que vive en el código, y sus objetos existen en memoria mientras dura la transacción. Si quieres que algo quede guardado, pasas los datos a un sObject y haces DML, como en el Módulo 4.",
        en: "It is an Admin's number-one confusion when starting with Apex. A custom object creates a table: its records are saved and show up in list views and reports. A class creates none of that: it is a mould living in the code, and its objects exist in memory for as long as the transaction lasts. If you want something to stay saved, you move the data into an sObject and do DML, as in Module 4.",
      },
    },
    {
      type: "table",
      head: [
        { es: "En Object Manager", en: "In Object Manager" },
        { es: "En una clase de Apex", en: "In an Apex class" },
        { es: "La diferencia", en: "The difference" },
      ],
      rows: [
        [
          { es: "Campos", en: "Fields" },
          { es: "Atributos", en: "Attributes" },
          { es: "Los atributos no se guardan solos en la base de datos.", en: "Attributes do not save themselves to the database." },
        ],
        [
          { es: "Campo fórmula", en: "Formula field" },
          { es: "Método que calcula y devuelve", en: "A method that computes and returns" },
          { es: "El método puede hacer mucho más que una fórmula: bucles, consultas, otros objetos.", en: "The method can do far more than a formula: loops, queries, other objects." },
        ],
        [
          { es: "Registro", en: "Record" },
          { es: "Objeto (instancia)", en: "Object (instance)" },
          { es: "La instancia vive en memoria; el registro, en la base de datos.", en: "The instance lives in memory; the record, in the database." },
        ],
        [
          { es: "Vista de lista, informe, layout", en: "List view, report, layout" },
          { es: "Sin equivalente", en: "—" },
          { es: "El usuario no ve tus objetos hasta que los muestras en una pantalla o los guardas.", en: "Users do not see your objects until you show them on a screen or save them." },
        ],
      ],
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Entonces, ¿para qué sirve una clase?", en: "So what is a class for?" },
      text: {
        es: "Yo me lo pregunté también. Sirve para todo lo que no merece una tabla: un cálculo que se repite en varios sitios, un resultado intermedio que junta datos de tres objetos, una regla de negocio con nombre propio. Piensa en las veces que creaste un campo fórmula o un campo oculto solo para que un flow pudiera hacer una cuenta: con Apex, eso vive en una clase y no ensucia el modelo de datos que ven los usuarios.",
        en: "I asked myself the same. It is for everything that does not deserve a table: a calculation repeated in several places, an intermediate result joining data from three objects, a business rule with its own name. Think of the times you created a formula field or a hidden field just so a flow could do a sum: with Apex, that lives in a class and does not clutter the data model users see.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "tip",
      fold: true,
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "Todo lo que el libro dice de clase, objeto, instancia, atributos y el operador punto vale igual en Apex. La diferencia práctica: en tu org, cada clase se guarda en su propio archivo (Setup → Apex Classes, o VS Code) y Salesforce la compila al guardarla. En los ejercicios de este módulo escribirás la clase y, debajo, el código que la usa, como si ya la hubieras guardado y la probaras en Execute Anonymous.",
        en: "Everything the book says about class, object, instance, attributes and the dot operator holds in Apex. The practical difference: in your org, each class is saved in its own file (Setup → Apex Classes, or VS Code) and Salesforce compiles it on save. In this module's exercises you will write the class and, below it, the code that uses it, as if you had already saved it and were trying it in Execute Anonymous.",
      },
    },
    {
      type: "h",
      text: { es: "El encargo de este módulo", en: "This module's assignment" },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Las doce piezas, en el orden en que se construyen", en: "The twelve pieces, in the order they are built" },
      text: {
        es: "Salgo de la reunión con Northwind con un único encargo: cuando Ventas gana una oportunidad, quiere tener listo el presupuesto de renovación del año siguiente. Lo construiremos en doce piezas, en este orden: el coste de las horas de implantación · la oportunidad de renovación, sin estropear la de este año · el plan de soporte que nace completo · ese mismo plan, limpio · los precios calculados igual en todas partes · un presupuesto que nadie puede falsear · el soporte Premium · los descuentos · las cifras y las descripciones para Finanzas · todo lo que se cobra, sumado en un solo bucle · los estados del presupuesto y sus líneas · y la entrega, que une todas las piezas. Es como diseñar una app en Object Manager: primero los objetos sencillos, luego los que se apoyan en ellos.",
        en: "I am coming out of the Northwind meeting with a single request: when Sales wins an opportunity, they want next year's renewal quote ready. We will build it in twelve pieces, in this order: the cost of the implementation hours · the renewal opportunity, without spoiling this year's · the support plan born complete · that same plan, cleaned up · prices calculated the same everywhere · a quote nobody can tamper with · Premium support · the discounts · the figures and descriptions for Finance · everything that is charged, added up in a single loop · the quote's statuses and its lines · and the delivery, which brings every piece together. It is like designing an app in Object Manager: first the simple objects, then the ones that build on them.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "admin",
      fold: true,
      title: { es: "¿Y por qué no un Flow? Porque en Flow no hay clases", en: "Why not a Flow? Because Flow has no classes" },
      text: {
        es: "Con franqueza: este módulo es de fundamentos, como el 1 y el 2. Flow no tiene clases, herencia ni interfaces; lo más parecido son los subflows, y cada uno vive por su cuenta. Lo aprendes porque todo lo que viene está hecho de clases: el handler de un trigger, un proceso nocturno, un test. Donde el presupuesto sí choca con Flow (piezas que cambian cada trimestre) te lo señalo en su lección.",
        en: "Frankly: this module is foundations, like 1 and 2. Flow has no classes, inheritance or interfaces; the closest thing is subflows, and each one lives on its own. You learn it because everything ahead is made of classes: a trigger's handler, a nightly job, a test. Where the quote does clash with Flow (pieces that change every quarter) I point it out in its lesson.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿qué es la clase y qué es la instancia en «el objeto Case» y «el caso 00001234»? ¿Y qué pieza de un método indica lo que devuelve?",
        en: "Without looking up: in “the Case object” and “case 00001234”, which is the class and which is the instance? And which piece of a method says what it returns?",
      },
    },
  ],

  quiz: [
    {
      id: "m05-l01-q1",
      kind: "single",
      prompt: {
        es: "En Salesforce, ¿qué equivale a una instancia de una clase?",
        en: "In Salesforce, what is the equivalent of an instance of a class?",
      },
      options: [
        { es: "Un registro concreto, como la cuenta «Acme»", en: "A specific record, like the “Acme” account" },
        { es: "La definición del objeto en Object Manager", en: "The object's definition in Object Manager" },
        { es: "Un campo del objeto", en: "A field on the object" },
        { es: "Un page layout", en: "A page layout" },
      ],
      answer: 0,
      explain: {
        es: "La definición es la clase; cada registro fabricado con ella es una instancia con sus propios valores.",
        en: "The definition is the class; every record made from it is an instance with its own values.",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l01-q2",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `ServiceTicket a = new ServiceTicket();
a.hoursSpent = 2;
a.isBillable = true;
ServiceTicket b = new ServiceTicket();
b.hoursSpent = 5;
b.isBillable = true;
System.debug(a.cost(100));`,
        en: `ServiceTicket a = new ServiceTicket();
a.hoursSpent = 2;
a.isBillable = true;
ServiceTicket b = new ServiceTicket();
b.hoursSpent = 5;
b.isBillable = true;
System.debug(a.cost(100));`,
      },
      options: [
        { es: "200", en: "200" },
        { es: "500", en: "500" },
        { es: "700", en: "700" },
        { es: "0", en: "0" },
      ],
      answer: 0,
      explain: {
        es: "cost() lee el hoursSpent de la instancia sobre la que se llama: a tiene 2 horas. Lo que tenga b no le afecta.",
        en: "cost() reads the hoursSpent of the instance it is called on: a has 2 hours. Whatever b holds does not affect it.",
      },
      tags: ["predict-output"],
    },
    {
      id: "m05-l01-q3",
      kind: "single",
      prompt: {
        es: "Este método no compila. ¿Por qué?",
        en: "This method does not compile. Why?",
      },
      code: {
        es: `public Decimal discountedPrice(Decimal price) {
    Decimal result = price * 0.9;
}`,
        en: `public Decimal discountedPrice(Decimal price) {
    Decimal result = price * 0.9;
}`,
      },
      options: [
        {
          es: "Promete devolver un Decimal y no tiene return.",
          en: "It promises to return a Decimal and has no return.",
        },
        {
          es: "Los parámetros no pueden ser Decimal.",
          en: "Parameters cannot be Decimal.",
        },
        {
          es: "Falta la palabra void.",
          en: "The word void is missing.",
        },
      ],
      answer: 0,
      explain: {
        es: "El tipo de retorno es una promesa, como el tipo de una variable. Si dices Decimal, tiene que haber un return result;. Si no quisieras devolver nada, el tipo sería void.",
        en: "The return type is a promise, like a variable's type. If you say Decimal, there must be a return result;. If you did not want to return anything, the type would be void.",
      },
      tags: ["find-error", "spaced"],
      from: { es: "Repaso · M1 L1", en: "Review · M1 L1" },
    },
    {
      id: "m05-l01-q4",
      kind: "text",
      prompt: {
        es: "¿Qué palabra clave fabrica una instancia nueva de una clase?",
        en: "Which keyword produces a new instance of a class?",
      },
      accept: ["new"],
      placeholder: { es: "una palabra", en: "one word" },
      explain: {
        es: "new. La misma que ya usabas con new Account() o new List<String>().",
        en: "new. The same one you already used with new Account() or new List<String>().",
      },
      tags: ["recall", "spaced"],
      from: { es: "Repaso · M1 L5", en: "Review · M1 L5" },
    },
    {
      id: "m05-l01-q5",
      kind: "multi",
      prompt: {
        es: "¿Qué afirmaciones son ciertas sobre una clase?",
        en: "Which statements about a class are true?",
      },
      options: [
        {
          es: "Define qué atributos y métodos tendrá cada instancia.",
          en: "It defines which attributes and methods every instance will have.",
        },
        {
          es: "Por sí sola no guarda los valores de ningún registro concreto.",
          en: "On its own it does not hold the values of any specific record.",
        },
        {
          es: "Solo se puede fabricar una instancia de cada clase.",
          en: "Only one instance of each class can be made.",
        },
        {
          es: "Su nombre se escribe con inicial mayúscula porque es un tipo.",
          en: "Its name is written with a leading capital because it is a type.",
        },
      ],
      answers: [0, 1, 3],
      explain: {
        es: "De una clase salen tantas instancias como necesites, igual que de un objeto salen tantos registros como quieras.",
        en: "A class yields as many instances as you need, just as an object yields as many records as you want.",
      },
    },
    {
      id: "m05-l01-q6",
      kind: "single",
      prompt: {
        es: "Un método que envía un aviso y no devuelve nada, ¿qué tipo de retorno lleva?",
        en: "A method that sends a notice and returns nothing — what return type does it have?",
      },
      options: [
        { es: "void", en: "void" },
        { es: "null", en: "null" },
        { es: "Boolean", en: "Boolean" },
        { es: "Ninguno: se deja vacío", en: "None: it is left blank" },
      ],
      answer: 0,
      explain: {
        es: "void significa «no devuelvo nada». El tipo de retorno nunca se deja vacío; solo los constructores, que verás en dos lecciones, no llevan.",
        en: "void means “I return nothing”. The return type is never left blank; only constructors, which you will see in two lessons, have none.",
      },
      tags: ["interleaving"],
    },
  ],

  exercise: {
    draftVersion: 2,
    prompt: {
      es: "TAREA 1 DE 12 · La primera línea del presupuesto. Cada renovación de Northwind incluye horas de implantación de Servicios Profesionales, y Finanzas quiere saber cuánto cuestan antes de facturarlas. Define la clase de los partes de trabajo y úsala para dos partes: uno facturable y uno interno.",
      en: "TASK 1 OF 12 · The quote's first line. Every Northwind renewal includes Professional Services implementation hours, and Finance wants to know what they cost before invoicing them. Define the work ticket class and use it for two tickets: one billable and one internal.",
    },
    brief: [
      {
        es: "Una clase pública WorkTicket con tres atributos públicos: subject (texto), hoursSpent (número con decimales) e isBillable (sí/no).",
        en: "A public class WorkTicket with three public attributes: subject (text), hoursSpent (number with decimals) and isBillable (yes/no).",
      },
      {
        es: "Un método público cost que reciba la tarifa por hora (Decimal hourlyRate) y devuelva un Decimal: horas × tarifa si es facturable, y 0 si no lo es.",
        en: "A public method cost that takes the hourly rate (Decimal hourlyRate) and returns a Decimal: hours × rate if billable, and 0 otherwise.",
      },
      {
        es: "Debajo de la clase, crea dos instancias: billableTicket (8 horas, facturable) e internalTicket (3 horas, no facturable), y guarda el coste de cada una con una tarifa de 95.",
        en: "Below the class, create two instances: billableTicket (8 hours, billable) and internalTicket (3 hours, not billable), and store each one's cost at a rate of 95.",
      },
    ],
    starter: {
      es: `// CASO: el presupuesto de renovación de Northwind Trading
// Tarea 1 de 12: la primera clase del presupuesto, el parte de trabajo.

// 1. Define la clase WorkTicket.


// 2. Uso (como en Execute Anonymous): crea las dos instancias y calcula su coste.
`,
      en: `// CASE: Northwind Trading's renewal quote
// Task 1 of 12: the quote's first class, the work ticket.

// 1. Define the WorkTicket class.


// 2. Usage (as in Execute Anonymous): create both instances and work out their cost.
`,
    },
    hints: [
      {
        es: "Yo lo veo como definir un objeto y luego crear registros: son dos piezas, la clase (con sus atributos y su método) y, fuera de sus llaves, el código que la usa. Revisa que el método tenga tipo de retorno, parámetro y return en todas sus ramas.",
        en: "I see it as defining an object and then creating records: two pieces, the class (with its attributes and its method) and, outside its braces, the code that uses it. Check that the method has a return type, a parameter and a return in every branch.",
      },
      {
        es: "Lo que me ayudó: los atributos son como los campos, String, Decimal y Boolean. En el método, si no es facturable devuelve 0; si lo es, devuelve hoursSpent * hourlyRate. Para usarla creas un «registro»: WorkTicket x = new WorkTicket(); y después x.hoursSpent = 8; …",
        en: "What helped me: attributes are like fields, String, Decimal and Boolean. In the method, if it is not billable return 0; if it is, return hoursSpent * hourlyRate. To use it you create a «record»: WorkTicket x = new WorkTicket(); and then x.hoursSpent = 8; …",
      },
      {
        es: "Te dejo el esquema: public class WorkTicket { public String subject; public Decimal hoursSpent; public Boolean isBillable; public Decimal cost(Decimal hourlyRate) { si no facturable → return 0; return hoursSpent * hourlyRate; } }",
        en: "Here is the outline: public class WorkTicket { public String subject; public Decimal hoursSpent; public Boolean isBillable; public Decimal cost(Decimal hourlyRate) { if not billable → return 0; return hoursSpent * hourlyRate; } }",
      },
    ],
    solution: {
      es: `public class WorkTicket {
    public String subject;
    public Decimal hoursSpent;
    public Boolean isBillable;

    public Decimal cost(Decimal hourlyRate) {
        if (isBillable != true || hoursSpent == null) {
            return 0;
        }
        return hoursSpent * hourlyRate;
    }
}

// Uso
WorkTicket billableTicket = new WorkTicket();
billableTicket.subject = 'Configuración de CPQ';
billableTicket.hoursSpent = 8;
billableTicket.isBillable = true;

WorkTicket internalTicket = new WorkTicket();
internalTicket.subject = 'Reunión de equipo';
internalTicket.hoursSpent = 3;
internalTicket.isBillable = false;

Decimal billableCost = billableTicket.cost(95);   // 760
Decimal internalCost = internalTicket.cost(95);   // 0`,
      en: `public class WorkTicket {
    public String subject;
    public Decimal hoursSpent;
    public Boolean isBillable;

    public Decimal cost(Decimal hourlyRate) {
        if (isBillable != true || hoursSpent == null) {
            return 0;
        }
        return hoursSpent * hourlyRate;
    }
}

// Usage
WorkTicket billableTicket = new WorkTicket();
billableTicket.subject = 'CPQ setup';
billableTicket.hoursSpent = 8;
billableTicket.isBillable = true;

WorkTicket internalTicket = new WorkTicket();
internalTicket.subject = 'Team meeting';
internalTicket.hoursSpent = 3;
internalTicket.isBillable = false;

Decimal billableCost = billableTicket.cost(95);   // 760
Decimal internalCost = internalTicket.cost(95);   // 0`,
    },
    checks: [
      {
        id: "m05-l01-c1",
        label: { es: "Se declara public class WorkTicket", en: "public class WorkTicket is declared" },
        rule: { op: "match", pattern: "public\\s+class\\s+WorkTicket\\s*\\{" },
        onFail: {
          es: "La clase empieza así: public class WorkTicket { … }. Con mayúscula inicial, porque es un tipo.",
          en: "The class starts like this: public class WorkTicket { … } — with a leading capital, because it is a type.",
        },
        otter: {
          es: "Es la definición de tu «objeto»: public class WorkTicket { … }, con mayúscula inicial porque es un tipo, como el nombre de un objeto.",
          en: "It is the definition of your «object»: public class WorkTicket { … }, with a capital letter because it is a type, like an object's name.",
        },
      },
      {
        id: "m05-l01-c2",
        label: {
          es: "Tiene los tres atributos con su tipo",
          en: "It has the three attributes with their types",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+String\\s+subject\\s*;" },
            { op: "match", pattern: "public\\s+Decimal\\s+hoursSpent\\s*;" },
            { op: "match", pattern: "public\\s+Boolean\\s+isBillable\\s*;" },
          ],
        },
        onFail: {
          es: "Texto, número con decimales y sí/no: public String subject; public Decimal hoursSpent; public Boolean isBillable;",
          en: "Text, number with decimals and yes/no: public String subject; public Decimal hoursSpent; public Boolean isBillable;",
        },
        otter: {
          es: "Los atributos son los campos de tu objeto, cada uno con su tipo: texto, número con decimales y checkbox. public String subject; public Decimal hoursSpent; public Boolean isBillable;",
          en: "The attributes are your object's fields, each with its type: text, a decimal number and a checkbox. public String subject; public Decimal hoursSpent; public Boolean isBillable;",
        },
      },
      {
        id: "m05-l01-c3",
        label: {
          es: "El método cost recibe la tarifa y devuelve un Decimal",
          en: "The cost method takes the rate and returns a Decimal",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+Decimal\\s+cost\\s*\\(\\s*Decimal\\s+hourlyRate\\s*\\)\\s*\\{" },
            { op: "match", pattern: "return\\s+0\\s*;" },
            { op: "match", pattern: "return\\s+hoursSpent\\s*\\*\\s*hourlyRate\\s*;|return\\s+hourlyRate\\s*\\*\\s*hoursSpent\\s*;" },
          ],
        },
        onFail: {
          es: "public Decimal cost(Decimal hourlyRate) { … } con dos return: 0 si no es facturable y hoursSpent * hourlyRate si lo es.",
          en: "public Decimal cost(Decimal hourlyRate) { … } with two returns: 0 if not billable and hoursSpent * hourlyRate if it is.",
        },
        otter: {
          es: "El método es como un campo fórmula que recibe un dato de fuera: public Decimal cost(Decimal hourlyRate) { … }, con dos return: 0 si no es facturable y hoursSpent * hourlyRate si lo es.",
          en: "The method is like a formula field that takes a value from outside: public Decimal cost(Decimal hourlyRate) { … }, with two returns: 0 if it is not billable and hoursSpent * hourlyRate if it is.",
        },
      },
      {
        id: "m05-l01-c4",
        label: {
          es: "Crea las dos instancias con new",
          en: "Creates both instances with new",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "WorkTicket\\s+billableTicket\\s*=\\s*new\\s+WorkTicket\\s*\\(\\s*\\)" },
            { op: "match", pattern: "WorkTicket\\s+internalTicket\\s*=\\s*new\\s+WorkTicket\\s*\\(\\s*\\)" },
          ],
        },
        onFail: {
          es: "Cada parte es una instancia: WorkTicket billableTicket = new WorkTicket(); y lo mismo para internalTicket.",
          en: "Each ticket is an instance: WorkTicket billableTicket = new WorkTicket(); and the same for internalTicket.",
        },
        otter: {
          es: "Cada parte de trabajo es un registro nuevo hecho con el molde: WorkTicket billableTicket = new WorkTicket(); y lo mismo para internalTicket.",
          en: "Each work ticket is a new record made from the mould: WorkTicket billableTicket = new WorkTicket(); and the same for internalTicket.",
        },
      },
      {
        id: "m05-l01-c5",
        label: {
          es: "Rellena los valores de cada instancia y llama a cost(95)",
          en: "Fills in each instance's values and calls cost(95)",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "billableTicket\\.hoursSpent\\s*=\\s*8\\s*;" },
            { op: "match", pattern: "billableTicket\\.isBillable\\s*=\\s*true\\s*;" },
            { op: "match", pattern: "internalTicket\\.hoursSpent\\s*=\\s*3\\s*;" },
            { op: "match", pattern: "internalTicket\\.isBillable\\s*=\\s*false\\s*;" },
            { op: "match", pattern: "billableTicket\\.cost\\(\\s*95\\s*\\)" },
            { op: "match", pattern: "internalTicket\\.cost\\(\\s*95\\s*\\)" },
          ],
        },
        onFail: {
          es: "Con el punto entras en cada instancia: billableTicket.hoursSpent = 8; billableTicket.isBillable = true; … y después billableTicket.cost(95).",
          en: "The dot takes you into each instance: billableTicket.hoursSpent = 8; billableTicket.isBillable = true; … and then billableTicket.cost(95).",
        },
        otter: {
          es: "Con el punto rellenas los campos de cada registro: billableTicket.hoursSpent = 8; billableTicket.isBillable = true; … y después pides billableTicket.cost(95).",
          en: "With the dot you fill in each record's fields: billableTicket.hoursSpent = 8; billableTicket.isBillable = true; … and then you ask for billableTicket.cost(95).",
        },
        onPass: {
          es: "Un método, dos resultados: 760 y 0. Cada instancia responde con sus propios valores.",
          en: "One method, two results: 760 and 0. Each instance answers with its own values.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Qué devuelve tu método si alguien crea un WorkTicket y nunca rellena isBillable? ¿Falla o devuelve 0?",
        en: "What does your method return if someone creates a WorkTicket and never fills in isBillable? Does it fail or return 0?",
      },
    ],
    outro: {
      es: "Ya defines tus propias clases, con sus atributos y métodos, y creas instancias con new, como registros de un objeto que tú diseñas. No pierdas de vista WorkTicket: vuelve en la tarea 10. En la tarea 2 toca la base del presupuesto, la oportunidad de renovación… y con ella el error más desconcertante de Apex.",
      en: "You can now define your own classes, with their attributes and methods, and create instances with new, like records of an object you design. Keep an eye on WorkTicket: it comes back in task 10. Task 2 is the quote's foundation, the renewal opportunity… and with it Apex's most baffling mistake.",
    },
    voice: "otter",
  },
};
