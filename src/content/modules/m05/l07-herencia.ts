import type { Lesson } from "@/lib/types";

export const l07Herencia: Lesson = {
  id: "m05-l07",
  slug: "herencia",
  n: 7,
  kind: "lesson",
  minutes: 22,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 6", en: "Remember? · Review of lesson 6" },
    prompt: { es: "Una propiedad public Decimal subtotal { get; private set; }, ¿quién puede cambiarla?", en: "A property public Decimal subtotal { get; private set; }: who can change it?" },
    options: [
      { es: "Cualquier clase", en: "Any class" },
      { es: "Solo el código de su propia clase", en: "Only the code in its own class" },
      { es: "Nadie", en: "Nobody" },
    ],
    answer: 1,
    explain: { es: "Leer, cualquiera; escribir, solo dentro. Es tu campo de solo lectura en la Field-Level Security.", en: "Anyone can read it; only the inside can write it. It is your read-only field in Field-Level Security." },
  },
  title: { es: "Herencia", en: "Inheritance" },
  summary: {
    es: "Una clase hija recibe todo lo de su clase padre y añade lo suyo. En Apex, además, el padre tiene que dar permiso para ser heredado.",
    en: "A child class receives everything from its parent class and adds its own. In Apex, the parent also has to give permission to be inherited from.",
  },
  analogy: {
    es: "Los campos estándar que todo objeto trae de serie, más los personalizados que añades tú",
    en: "The standard fields every object comes with, plus the custom ones you add",
  },
  objectives: [
    {
      es: "Crear una clase hija con extends a partir de una clase padre marcada virtual.",
      en: "Create a child class with extends from a parent class marked virtual.",
    },
    {
      es: "Llamar al constructor del padre con super(…) y usar protected para compartir con las hijas.",
      en: "Call the parent's constructor with super(…) and use protected to share with the children.",
    },
    {
      es: "Reconocer cuándo la relación «es un» justifica heredar.",
      en: "Recognise when an “is a” relationship justifies inheriting.",
    },
  ],

  theory: [
    {
      type: "lead",
      text: {
        es: "Imagina que tienes una clase Notification con destinatario, asunto y un método para previsualizarla. Ahora necesitas recordatorios de tareas: son notificaciones, pero con fecha de vencimiento. Copiar la clase entera y añadir un campo funcionaría… hasta que alguien arregle un fallo en una copia y no en la otra. La herencia evita esa copia.",
        en: "Imagine a Notification class with a recipient, a subject and a method to preview it. Now you need task reminders: they are notifications, but with a due date. Copying the whole class and adding a field would work… until someone fixes a bug in one copy and not in the other. Inheritance avoids that copy.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Cuando creé mi primer objeto personalizado me sorprendió que ya trajera Id, Name, OwnerId, CreatedDate y LastModifiedDate. No los defines: los hereda de lo que todo objeto de Salesforce tiene en común. Tú solo añades los campos que lo hacen distinto. Una clase hija es eso: todo lo del padre, más lo suyo.",
        en: "When I created my first custom object I was surprised it already had Id, Name, OwnerId, CreatedDate and LastModifiedDate. You do not define them: it inherits them from what every Salesforce object has in common. You only add the fields that make it different. A child class is exactly that: everything from the parent, plus its own.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Padre e hija", en: "Parent and child" },
    },
    {
      type: "livecode",
      parts: [
        {
          file: { es: "Notification · padre", en: "Notification · parent" },
          code: {
            es: `public virtual class Notification {
    protected String recipient;
    public String subject;

    public Notification(
            String recipient, String subject) {
        this.recipient = recipient;
        this.subject = subject;
    }

    public String preview() {
        return subject + ' → ' + recipient;
    }
}`,
            en: `public virtual class Notification {
    protected String recipient;
    public String subject;

    public Notification(
            String recipient, String subject) {
        this.recipient = recipient;
        this.subject = subject;
    }

    public String preview() {
        return subject + ' → ' + recipient;
    }
}`,
          },
        },
        {
          file: { es: "TaskReminder · hija", en: "TaskReminder · child" },
          code: {
            es: `public class TaskReminder extends Notification {
    public Date dueDate;

    public TaskReminder(String recipient,
            String subject, Date dueDate) {
        super(recipient, subject);
        this.dueDate = dueDate;
    }

    public Boolean isOverdue() {
        return dueDate < Date.today();
    }
}`,
            en: `public class TaskReminder extends Notification {
    public Date dueDate;

    public TaskReminder(String recipient,
            String subject, Date dueDate) {
        super(recipient, subject);
        this.dueDate = dueDate;
    }

    public Boolean isOverdue() {
        return dueDate < Date.today();
    }
}`,
          },
        },
        {
          file: { es: "Uso", en: "Usage" },
          code: {
            es: `TaskReminder reminder = new TaskReminder(
    'ana@acme.com', 'Llamar a Acme',
    Date.today().addDays(-1));
System.debug(reminder.preview());

Notification notice = reminder;
System.debug(notice.isOverdue());`,
            en: `TaskReminder reminder = new TaskReminder(
    'ana@acme.com', 'Call Acme',
    Date.today().addDays(-1));
System.debug(reminder.preview());

Notification notice = reminder;
System.debug(notice.isOverdue());`,
          },
        },
      ],
      steps: [
        {
          title: { es: "El padre da permiso", en: "The parent gives permission" },
          text: {
            es: "virtual quiere decir «de mí se puede heredar». Sin esa palabra, en Apex la hija no compila.",
            en: "virtual means “you may inherit from me”. Without that word, in Apex the child does not compile.",
          },
          at: [0, 1, 1],
          objects: [],
        },
        {
          title: { es: "La hija solo escribe lo suyo", en: "The child only writes what is its own" },
          text: {
            es: "Con extends recibe recipient, subject y preview(). Aquí solo añade la fecha.",
            en: "With extends it receives recipient, subject and preview(). Here it only adds the date.",
          },
          at: [1, 1, 2],
          objects: [],
        },
        {
          title: { es: "Un solo objeto, tres campos", en: "A single object, three fields" },
          text: {
            es: "No se crea un padre y una hija: nace un objeto que lo tiene todo, lo heredado y lo propio.",
            en: "There is no parent object and child object: one object is born with everything, inherited and its own.",
          },
          at: [2, 1, 3],
          objects: [
            {
              name: "TaskReminder",
              refs: [],
              fields: [
                { name: "recipient", value: { es: "null", en: "null" }, fresh: true },
                { name: "subject", value: { es: "null", en: "null" }, fresh: true },
                { name: "dueDate", value: { es: "null", en: "null" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "super: primero, la parte del padre", en: "super: the parent's part first" },
          text: {
            es: "Llama al constructor del padre y va en la primera línea. recipient es protected: la hija lo ve, el resto de la org no.",
            en: "It calls the parent's constructor and goes on the first line. recipient is protected: the child sees it, the rest of the org does not.",
          },
          at: [1, 6, 6],
          objects: [
            {
              name: "TaskReminder",
              refs: ["this"],
              fields: [
                { name: "recipient", value: { es: "ana@acme.com", en: "ana@acme.com" }, fresh: true },
                { name: "subject", value: { es: "Llamar a Acme", en: "Call Acme" }, fresh: true },
                { name: "dueDate", value: { es: "null", en: "null" } },
              ],
            },
          ],
        },
        {
          title: { es: "Luego, la suya", en: "Then its own" },
          text: {
            es: "El padre no sabe nada de fechas. Esa parte la pone la hija.",
            en: "The parent knows nothing about dates. The child fills in that part.",
          },
          at: [1, 7, 7],
          objects: [
            {
              name: "TaskReminder",
              refs: ["this"],
              fields: [
                { name: "recipient", value: { es: "ana@acme.com", en: "ana@acme.com" } },
                { name: "subject", value: { es: "Llamar a Acme", en: "Call Acme" } },
                { name: "dueDate", value: { es: "ayer", en: "yesterday" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Un método que no escribió", en: "A method it never wrote" },
          text: {
            es: "reminder.preview() ejecuta el código del padre. Si lo arreglas allí, queda arreglado en todas las hijas.",
            en: "reminder.preview() runs the parent's code. Fix it there and it is fixed in every child.",
          },
          at: [0, 11, 13],
          objects: [
            {
              name: "TaskReminder",
              refs: ["reminder"],
              fields: [
                { name: "recipient", value: { es: "ana@acme.com", en: "ana@acme.com" } },
                { name: "subject", value: { es: "Llamar a Acme", en: "Call Acme" } },
                { name: "dueDate", value: { es: "ayer", en: "yesterday" } },
              ],
            },
            {
              name: "Debug",
              fields: [
                { name: { es: "Llamar a Acme →", en: "Call Acme →" }, value: { es: "ana@acme.com", en: "ana@acme.com" } },
              ],
            },
          ],
        },
        {
          title: { es: "Una hija ES una notificación", en: "A child IS a notification" },
          text: {
            es: "Por eso cabe en una variable del padre. Es el mismo objeto, con dos nombres.",
            en: "That is why it fits in a variable of the parent's type. It is the same object, with two names.",
          },
          at: [2, 6, 6],
          objects: [
            {
              name: "TaskReminder",
              refs: ["reminder", "notice"],
              fields: [
                { name: "recipient", value: { es: "ana@acme.com", en: "ana@acme.com" } },
                { name: "subject", value: { es: "Llamar a Acme", en: "Call Acme" } },
                { name: "dueDate", value: { es: "ayer", en: "yesterday" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: ¿y esta línea?", en: "Your turn: and this line?" },
          text: {
            es: "El objeto tiene isOverdue(), pero notice es de tipo Notification. ¿Qué pasa?",
            en: "The object has isOverdue(), but notice is of type Notification. What happens?",
          },
          at: [2, 7, 7],
          guess: {
            options: ["true", { es: "No compila", en: "Does not compile" }],
            answer: 1,
            right: { es: "Eso es: no compila. El compilador mira el tipo de la variable, y una Notification no promete isOverdue().", en: "That is it: it does not compile. The compiler looks at the variable's type, and a Notification does not promise isOverdue()." },
            wrong: { es: "No compila. El compilador mira el tipo de la variable, y una Notification no promete isOverdue().", en: "It does not compile. The compiler looks at the variable's type, and a Notification does not promise isOverdue()." },
          },
          objects: [
            {
              name: "TaskReminder",
              refs: ["reminder", "notice"],
              fields: [
                { name: "recipient", value: { es: "ana@acme.com", en: "ana@acme.com" } },
                { name: "subject", value: { es: "Llamar a Acme", en: "Call Acme" } },
                { name: "dueDate", value: { es: "ayer", en: "yesterday" } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Hereda solo si «es un»", en: "Inherit only if it “is a”" },
      text: {
        es: "Un recordatorio de tarea es una notificación: hereda. Una factura tiene líneas, pero no es una línea: eso no es herencia, es un atributo (List<InvoiceLine>). Si al leer «Hija es un Padre» en voz alta suena raro, no heredes.",
        en: "A task reminder is a notification: inherit. An invoice has lines, but it is not a line: that is not inheritance, it is an attribute (List<InvoiceLine>). If “Child is a Parent” sounds odd when read aloud, do not inherit.",
      },
    },
    {
      type: "h",
      text: { es: "Lo que se hereda y lo que no", en: "What is inherited and what is not" },
    },
    {
      type: "p",
      text: {
        es: "La hija recibe los atributos y métodos públicos y protected del padre. Lo private del padre sigue existiendo dentro del objeto, pero la hija no puede tocarlo: por eso recipient es protected, para que TaskReminder pueda usarlo. Y hay algo que NO se hereda nunca: los constructores. Si el padre solo tiene un constructor con parámetros, la hija tiene que escribir el suyo y llamar al del padre con super(…) como primera línea. Es la forma de decir «primero construye la parte de notificación, y luego yo añado lo mío».",
        en: "The child receives the parent's public and protected attributes and methods. The parent's private parts still exist inside the object, but the child cannot touch them: that is why recipient is protected, so TaskReminder can use it. And there is something NEVER inherited: constructors. If the parent only has a constructor with parameters, the child must write its own and call the parent's with super(…) as its first line. It is the way of saying “first build the notification part, then I add mine”.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Un perfil base y lo que se añade encima", en: "A base profile and what is added on top" },
      text: {
        es: "Simplificación útil, la que yo usé: piensa en un perfil mínimo que todos comparten y en los permission sets que se suman encima para cada rol. El comercial tiene todo lo del perfil base y además lo suyo; si mañana arreglas algo en el perfil, lo reciben todos a la vez. La herencia funciona así: lo común se escribe una vez en el padre y cada hija añade lo que la hace distinta. (Donde la analogía falla: un usuario puede sumar varios permission sets, y en Apex una clase solo puede heredar de UNA.)",
        en: "A useful simplification, the one I used: think of a minimal profile everyone shares and the permission sets added on top for each role. The sales rep has everything from the base profile plus their own; if you fix something in the profile tomorrow, everyone gets it at once. Inheritance works like that: the common part is written once in the parent and each child adds what makes it different. (Where the analogy breaks: a user can stack several permission sets, and in Apex a class can inherit from only ONE.)",
      },
      voice: "otter",
    },
    {
      type: "callout",
      fold: true,
      variant: "tip",
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "El miPunto3D extends miPunto del libro es la misma idea, con dos diferencias importantes. Primera: en Java cualquier clase se puede heredar; en Apex el padre tiene que declararse virtual (o abstract). Segunda: el libro dibuja la herencia múltiple (una hija con dos padres); ni Java ni Apex la permiten con clases. Una clase Apex tiene un único padre, y para lo demás existen las interfaces, que verás en la lección 10.",
        en: "The book's miPunto3D extends miPunto is the same idea, with two important differences. First: in Java any class can be inherited from; in Apex the parent must be declared virtual (or abstract). Second: the book draws multiple inheritance (a child with two parents); neither Java nor Apex allows it with classes. An Apex class has a single parent, and for the rest there are interfaces, which you will see in lesson 10.",
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿qué dos palabras hacen falta, una en el padre y otra en la hija, para que la herencia compile en Apex? ¿Dónde va super(…)?",
        en: "Without looking up: which two words are needed, one on the parent and one on the child, for inheritance to compile in Apex? Where does super(…) go?",
      },
    },
  ],

  quiz: [
    {
      id: "m05-l07-q1",
      kind: "single",
      prompt: { es: "¿Por qué no compila la clase hija?", en: "Why does the child class not compile?" },
      code: {
        es: `public class Vehicle {
    public String plate;
}
public class Truck extends Vehicle {
    public Decimal maxLoad;
}`,
        en: `public class Vehicle {
    public String plate;
}
public class Truck extends Vehicle {
    public Decimal maxLoad;
}`,
      },
      options: [
        {
          es: "Vehicle no está marcada virtual (ni abstract), así que no se puede heredar.",
          en: "Vehicle is not marked virtual (or abstract), so it cannot be inherited from.",
        },
        { es: "Truck debería repetir el atributo plate.", en: "Truck should repeat the plate attribute." },
        { es: "Falta un constructor en Truck.", en: "Truck is missing a constructor." },
      ],
      answer: 0,
      explain: {
        es: "En Apex las clases son cerradas por defecto. public virtual class Vehicle da permiso para heredar.",
        en: "In Apex classes are closed by default. public virtual class Vehicle grants permission to inherit.",
      },
      tags: ["find-error"],
    },
    {
      id: "m05-l07-q2",
      kind: "text",
      prompt: {
        es: "¿Qué palabra clave se usa en la clase hija para indicar de qué clase hereda?",
        en: "Which keyword is used in the child class to say which class it inherits from?",
      },
      accept: ["extends"],
      placeholder: { es: "una palabra", en: "one word" },
      explain: {
        es: "extends. public class TaskReminder extends Notification { … }",
        en: "extends. public class TaskReminder extends Notification { … }",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l07-q3",
      kind: "single",
      prompt: {
        es: "Un atributo protected del padre, ¿desde dónde se puede usar?",
        en: "A parent's protected attribute — where can it be used from?",
      },
      options: [
        { es: "Desde el padre y sus clases hijas", en: "From the parent and its child classes" },
        { es: "Solo desde el padre", en: "Only from the parent" },
        { es: "Desde cualquier clase de la org", en: "From any class in the org" },
      ],
      answer: 0,
      explain: {
        es: "protected es el acceso «de familia»: la clase y las que heredan de ella. Es lo que dejó pendiente la lección anterior.",
        en: "protected is “family” access: the class and those inheriting from it. It is what the previous lesson left pending.",
      },
      tags: ["spaced"],
      from: { es: "Repaso · M5 L6", en: "Review · M5 L6" },
    },
    {
      id: "m05-l07-q4",
      kind: "single",
      prompt: {
        es: "¿Qué muestra este código, con las clases de la teoría?",
        en: "What does this code print, with the classes from the theory?",
      },
      code: {
        es: `TaskReminder r = new TaskReminder('luis@acme.com', 'Enviar contrato', Date.today().addDays(3));
System.debug(r.preview() + ' · ' + r.isOverdue());`,
        en: `TaskReminder r = new TaskReminder('luis@acme.com', 'Send contract', Date.today().addDays(3));
System.debug(r.preview() + ' · ' + r.isOverdue());`,
      },
      options: [
        {
          es: "Enviar contrato → luis@acme.com · false",
          en: "Send contract → luis@acme.com · false",
        },
        {
          es: "Enviar contrato → luis@acme.com · true",
          en: "Send contract → luis@acme.com · true",
        },
        {
          es: "No compila: preview() no está en TaskReminder",
          en: "It does not compile: preview() is not in TaskReminder",
        },
      ],
      answer: 0,
      explain: {
        es: "preview() se hereda del padre, y super(…) rellenó subject y recipient. La fecha es dentro de 3 días, así que aún no ha vencido.",
        en: "preview() is inherited from the parent, and super(…) filled in subject and recipient. The date is 3 days away, so it is not overdue yet.",
      },
      tags: ["predict-output", "spaced", "interleaving"],
      from: { es: "Repaso · M1 L4", en: "Review · M1 L4" },
    },
    {
      id: "m05-l07-q5",
      kind: "multi",
      prompt: {
        es: "¿En qué casos tiene sentido la herencia?",
        en: "In which cases does inheritance make sense?",
      },
      options: [
        {
          es: "SmsNotification a partir de Notification",
          en: "SmsNotification from Notification",
        },
        {
          es: "InvoiceLine a partir de Invoice",
          en: "InvoiceLine from Invoice",
        },
        {
          es: "PremiumSupportPlan a partir de SupportPlan",
          en: "PremiumSupportPlan from SupportPlan",
        },
        {
          es: "Account a partir de Contact",
          en: "Account from Contact",
        },
      ],
      answers: [0, 2],
      explain: {
        es: "Un SMS es una notificación y un plan premium es un plan de soporte. Una línea no es una factura, y una cuenta no es un contacto: son relaciones de «tiene», no de «es».",
        en: "An SMS is a notification and a premium plan is a support plan. A line is not an invoice, and an account is not a contact: those are “has” relationships, not “is” ones.",
      },
      tags: ["interleaving"],
    },
    {
      id: "m05-l07-q6",
      kind: "single",
      prompt: {
        es: "¿Cuántas clases padre puede tener directamente una clase Apex?",
        en: "How many parent classes can an Apex class have directly?",
      },
      options: [
        { es: "Una", en: "One" },
        { es: "Dos", en: "Two" },
        { es: "Las que quiera", en: "As many as it likes" },
      ],
      answer: 0,
      explain: {
        es: "Herencia simple: un solo extends. Si una clase necesita cumplir varios papeles, usará interfaces, que sí se pueden combinar.",
        en: "Single inheritance: one extends only. If a class needs to play several roles, it uses interfaces, which can be combined.",
      },
      tags: ["recall"],
    },
  ],

  exercise: {
    draftVersion: 2,
    prompt: {
      es: "TAREA 7 DE 12 · Acme quiere el soporte Premium para su renovación. Un plan Premium es un plan Gold con todo lo que tiene cualquier plan de soporte, más un gestor de cuenta dedicado que hace una revisión con el cliente a los tres meses del inicio. No copies SupportPlan: amplíalo.",
      en: "TASK 7 OF 12 · Acme wants Premium support for its renewal. A Premium plan is a Gold plan with everything any support plan has, plus a dedicated account manager who holds a review with the customer three months after the start. Do not copy SupportPlan: extend it.",
    },
    brief: [
      {
        es: "Marca SupportPlan para que se pueda heredar, y cambia startDate a protected: el resto de la org ya no la toca, pero las hijas sí la pueden leer.",
        en: "Mark SupportPlan so it can be inherited, and change startDate to protected: the rest of the org no longer touches it, but child classes can read it.",
      },
      {
        es: "PremiumSupportPlan hereda de SupportPlan y añade un atributo público accountManager (texto).",
        en: "PremiumSupportPlan inherits from SupportPlan and adds a public attribute accountManager (text).",
      },
      {
        es: "Su constructor recibe el gestor, deja que el padre monte un plan 'Gold' y después guarda el gestor.",
        en: "Its constructor takes the manager, lets the parent build a 'Gold' plan and then stores the manager.",
      },
      {
        es: "Un método firstReviewDate() que devuelva la fecha de inicio más tres meses.",
        en: "A method firstReviewDate() that returns the start date plus three months.",
      },
      {
        es: "Debajo: crea acmePremium con su gestora, Laura Gómez, y muestra sus horas (heredadas) y la fecha de su primera revisión.",
        en: "Below: create acmePremium with its manager, Laura Gómez, and show its hours (inherited) and the date of its first review.",
      },
    ],
    starter: {
      es: `// CASO: el presupuesto de renovación de Northwind Trading
// Ya resuelto (tareas 1-6): horas, renovación, precios, RenewalQuote y este plan de soporte.
// Tarea 7 de 12: el soporte Premium, sin copiar el plan de soporte.

// 1. El plan de soporte de la tarea 4 (en tu org, en su propio archivo).
public class SupportPlan {
    public String level;
    public Integer hoursIncluded;
    public Date startDate;
    public List<String> contacts;

    public SupportPlan(String level) {
        this.level = level;
        this.startDate = Date.today();
        this.contacts = new List<String>();
        switch on level {
            when 'Gold' {
                this.hoursIncluded = 40;
            }
            when 'Silver' {
                this.hoursIncluded = 20;
            }
            when else {
                this.hoursIncluded = 5;
            }
        }
    }

    public SupportPlan() {
        this('Basic');
    }
}

// 2. La clase hija PremiumSupportPlan.


// 3. Uso.
`,
      en: `// CASE: Northwind Trading's renewal quote
// Already solved (tasks 1-6): hours, renewal, prices, RenewalQuote and this support plan.
// Task 7 of 12: Premium support, without copying the support plan.

// 1. The support plan from task 4 (in your org, in its own file).
public class SupportPlan {
    public String level;
    public Integer hoursIncluded;
    public Date startDate;
    public List<String> contacts;

    public SupportPlan(String level) {
        this.level = level;
        this.startDate = Date.today();
        this.contacts = new List<String>();
        switch on level {
            when 'Gold' {
                this.hoursIncluded = 40;
            }
            when 'Silver' {
                this.hoursIncluded = 20;
            }
            when else {
                this.hoursIncluded = 5;
            }
        }
    }

    public SupportPlan() {
        this('Basic');
    }
}

// 2. The child class PremiumSupportPlan.


// 3. Usage.
`,
    },
    hints: [
      {
        es: "Yo empezaría por el padre: en Apex una clase no se puede heredar si no lo permite, y la fecha que la hija necesita leer tiene que estar a la vista de la familia, pero no del resto de la org.",
        en: "I would start with the parent: in Apex a class cannot be inherited unless it allows it, and the date the child needs to read has to be visible to the family, but not to the rest of the org.",
      },
      {
        es: "Lo que me ayudó: virtual en la cabecera del padre, protected delante de startDate, extends en la hija y super('Gold') como primera línea de su constructor. Las 40 horas no las escribes: llegan con el plan Gold.",
        en: "What helped me: virtual in the parent's header, protected in front of startDate, extends in the child and super('Gold') as the first line of its constructor. You do not write the 40 hours: they come with the Gold plan.",
      },
      {
        es: "Te dejo el esquema: public virtual class SupportPlan { … protected Date startDate; … } public class PremiumSupportPlan extends SupportPlan { public String accountManager; public PremiumSupportPlan(String accountManager) { super('Gold'); this.accountManager = accountManager; } public Date firstReviewDate() { return startDate.addMonths(3); } }",
        en: "Here is the outline: public virtual class SupportPlan { … protected Date startDate; … } public class PremiumSupportPlan extends SupportPlan { public String accountManager; public PremiumSupportPlan(String accountManager) { super('Gold'); this.accountManager = accountManager; } public Date firstReviewDate() { return startDate.addMonths(3); } }",
      },
    ],
    solution: {
      es: `public virtual class SupportPlan {
    public String level;
    public Integer hoursIncluded;
    protected Date startDate;
    public List<String> contacts;

    public SupportPlan(String level) {
        this.level = level;
        this.startDate = Date.today();
        this.contacts = new List<String>();
        switch on level {
            when 'Gold' {
                this.hoursIncluded = 40;
            }
            when 'Silver' {
                this.hoursIncluded = 20;
            }
            when else {
                this.hoursIncluded = 5;
            }
        }
    }

    public SupportPlan() {
        this('Basic');
    }
}

public class PremiumSupportPlan extends SupportPlan {
    public String accountManager;

    public PremiumSupportPlan(String accountManager) {
        super('Gold');
        this.accountManager = accountManager;
    }

    public Date firstReviewDate() {
        return startDate.addMonths(3);
    }
}

// Uso
PremiumSupportPlan acmePremium = new PremiumSupportPlan('Laura Gómez');
System.debug(acmePremium.hoursIncluded + ' h · revisión: ' + acmePremium.firstReviewDate());
SupportPlan anyPlan = acmePremium;   // un Premium ES un plan de soporte`,
      en: `public virtual class SupportPlan {
    public String level;
    public Integer hoursIncluded;
    protected Date startDate;
    public List<String> contacts;

    public SupportPlan(String level) {
        this.level = level;
        this.startDate = Date.today();
        this.contacts = new List<String>();
        switch on level {
            when 'Gold' {
                this.hoursIncluded = 40;
            }
            when 'Silver' {
                this.hoursIncluded = 20;
            }
            when else {
                this.hoursIncluded = 5;
            }
        }
    }

    public SupportPlan() {
        this('Basic');
    }
}

public class PremiumSupportPlan extends SupportPlan {
    public String accountManager;

    public PremiumSupportPlan(String accountManager) {
        super('Gold');
        this.accountManager = accountManager;
    }

    public Date firstReviewDate() {
        return startDate.addMonths(3);
    }
}

// Usage
PremiumSupportPlan acmePremium = new PremiumSupportPlan('Laura Gómez');
System.debug(acmePremium.hoursIncluded + ' h · review: ' + acmePremium.firstReviewDate());
SupportPlan anyPlan = acmePremium;   // a Premium plan IS a support plan`,
    },
    checks: [
      {
        id: "m05-l07-c1",
        label: {
          es: "SupportPlan es virtual y startDate pasa a protected",
          en: "SupportPlan is virtual and startDate becomes protected",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+virtual\\s+class\\s+SupportPlan\\s*\\{" },
            { op: "match", pattern: "protected\\s+Date\\s+startDate\\s*;" },
            { op: "absent", pattern: "public\\s+Date\\s+startDate" },
          ],
        },
        onFail: {
          es: "En Apex el padre da permiso para ser heredado: public virtual class SupportPlan { … }. Y protected Date startDate; deja la fecha a la vista solo de la familia.",
          en: "In Apex the parent gives permission to be inherited: public virtual class SupportPlan { … }. And protected Date startDate; keeps the date visible to the family only.",
        },
        otter: {
          es: "El padre tiene que dar permiso para tener hijas: public virtual class SupportPlan. Y protected Date startDate; es un campo visible solo para la «familia» de perfiles, no para toda la org.",
          en: "The parent has to give permission to have children: public virtual class SupportPlan. And protected Date startDate; is a field visible only to the «family» of profiles, not to the whole org.",
        },
      },
      {
        id: "m05-l07-c2",
        label: {
          es: "El padre conserva sus dos constructores",
          en: "The parent keeps its two constructors",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+SupportPlan\\s*\\(\\s*String\\s+level\\s*\\)" },
            { op: "match", pattern: "this\\.level\\s*=\\s*level\\s*;" },
            { op: "match", pattern: "public\\s+SupportPlan\\s*\\(\\s*\\)\\s*\\{\\s*this\\(\\s*'Basic'\\s*\\)\\s*;\\s*\\}" },
          ],
        },
        onFail: {
          es: "No toques lo que ya funcionaba: SupportPlan sigue con su constructor principal (this.level = level; …) y con el de this('Basic').",
          en: "Do not touch what already worked: SupportPlan keeps its main constructor (this.level = level; …) and the this('Basic') one.",
        },
        otter: {
          es: "Lo que ya funcionaba se queda igual: el constructor principal y el del plan Basic con this('Basic'). En el padre solo cambian la cabecera y la fecha.",
          en: "What already worked stays the same: the main constructor and the Basic plan's one with this('Basic'). In the parent only the header and the date change.",
        },
      },
      {
        id: "m05-l07-c3",
        label: {
          es: "PremiumSupportPlan hereda de SupportPlan y añade su gestor",
          en: "PremiumSupportPlan inherits from SupportPlan and adds its manager",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+class\\s+PremiumSupportPlan\\s+extends\\s+SupportPlan\\s*\\{" },
            { op: "match", pattern: "public\\s+String\\s+accountManager\\s*;" },
          ],
        },
        onFail: {
          es: "public class PremiumSupportPlan extends SupportPlan { public String accountManager; … }",
          en: "public class PremiumSupportPlan extends SupportPlan { public String accountManager; … }",
        },
        otter: {
          es: "Como un objeto nuevo que ya trae los campos estándar: public class PremiumSupportPlan extends SupportPlan, y tú solo añades lo suyo, public String accountManager;",
          en: "Like a new object that already comes with the standard fields: public class PremiumSupportPlan extends SupportPlan, and you only add its own, public String accountManager;",
        },
      },
      {
        id: "m05-l07-c4",
        label: {
          es: "El constructor de la hija llama a super('Gold') en la primera línea",
          en: "The child's constructor calls super('Gold') on its first line",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+PremiumSupportPlan\\s*\\(\\s*String\\s+accountManager\\s*\\)\\s*\\{\\s*super\\s*\\(\\s*'Gold'\\s*\\)\\s*;" },
            { op: "match", pattern: "this\\.accountManager\\s*=\\s*accountManager\\s*;" },
          ],
        },
        onFail: {
          es: "Primero el padre monta el plan Gold y después la hija guarda lo suyo: super('Gold'); y luego this.accountManager = accountManager;",
          en: "First the parent builds the Gold plan and then the child stores its own part: super('Gold'); and then this.accountManager = accountManager;",
        },
        otter: {
          es: "Primero se construye la parte de plan de soporte y luego la hija añade la suya: super('Gold'); como primera línea y después this.accountManager = accountManager;",
          en: "First the support plan part is built and then the child adds its own: super('Gold'); as the first line and then this.accountManager = accountManager;",
        },
      },
      {
        id: "m05-l07-c5",
        label: {
          es: "firstReviewDate() usa la fecha heredada y el uso la prueba",
          en: "firstReviewDate() uses the inherited date and the usage tries it",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+Date\\s+firstReviewDate\\s*\\(\\s*\\)" },
            { op: "match", pattern: "startDate\\.addMonths\\s*\\(\\s*3\\s*\\)" },
            { op: "match", pattern: "PremiumSupportPlan\\s+acmePremium\\s*=\\s*new\\s+PremiumSupportPlan\\s*\\(\\s*'[^']+'\\s*\\)" },
            { op: "match", pattern: "acmePremium\\.firstReviewDate\\s*\\(\\s*\\)" },
          ],
        },
        onFail: {
          es: "public Date firstReviewDate() { return startDate.addMonths(3); }. Y debajo: PremiumSupportPlan acmePremium = new PremiumSupportPlan('Laura Gómez'); y acmePremium.firstReviewDate();",
          en: "public Date firstReviewDate() { return startDate.addMonths(3); }. And below: PremiumSupportPlan acmePremium = new PremiumSupportPlan('Laura Gómez'); and acmePremium.firstReviewDate();",
        },
        otter: {
          es: "La hija lee la fecha que heredó, igual que una fórmula lee CreatedDate sin que tú lo hayas definido: return startDate.addMonths(3);. Después crea acmePremium con su gestora y pide su firstReviewDate().",
          en: "The child reads the date it inherited, just as a formula reads CreatedDate without you defining it: return startDate.addMonths(3);. Then create acmePremium with its manager and ask for its firstReviewDate().",
        },
        onPass: {
          es: "Un Premium tiene sus 40 horas sin haberlas escrito: las heredó del plan Gold.",
          en: "A Premium plan has its 40 hours without writing them: it inherited them from the Gold plan.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Por qué startDate es protected y no private? ¿Qué dejaría de compilar si fuera private?",
        en: "Why is startDate protected and not private? What would stop compiling if it were private?",
      },
    ],
    outro: {
      es: "Ya amplías una clase sin copiarla: la hija hereda todo y añade lo suyo, con super() como primer paso. En la tarea 8 llegan los descuentos del presupuesto: todos se aplican, pero cada uno a su manera.",
      en: "You can now extend a class without copying it: the child inherits everything and adds its own part, with super() as the first step. Task 8 brings the quote's discounts: they all get applied, but each in its own way.",
    },
    voice: "otter",
  },
};
