import type { Lesson } from "@/lib/types";

export const l06AccessModifiers: Lesson = {
  id: "m05-l06",
  slug: "access-modifiers",
  n: 6,
  kind: "lesson",
  minutes: 22,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 5", en: "Remember? · Review of lesson 5" },
    prompt: { es: "¿Cómo llamas a un método static withVat de la clase PricingUtils?", en: "How do you call a static withVat method of the PricingUtils class?" },
    options: [
      { es: "new PricingUtils().withVat(100)", en: "new PricingUtils().withVat(100)" },
      { es: "PricingUtils.withVat(100)", en: "PricingUtils.withVat(100)" },
      { es: "withVat.PricingUtils(100)", en: "withVat.PricingUtils(100)" },
    ],
    answer: 1,
    explain: { es: "Con el nombre de la clase, sin new: lo static no pertenece a ningún objeto, como leer un Custom Setting.", en: "With the class name, no new: static things belong to no object, like reading a Custom Setting." },
  },
  title: { es: "Access Modifiers", en: "Access Modifiers" },
  summary: {
    es: "private, public, protected y global deciden quién ve cada pieza de una clase. Encapsular es exponer acciones seguras en lugar de campos que cualquiera puede romper.",
    en: "private, public, protected and global decide who sees each piece of a class. Encapsulating means exposing safe actions instead of fields anyone can break.",
  },
  analogy: {
    es: "Field-Level Security: oculto, solo lectura o editable",
    en: "Field-Level Security: hidden, read-only or editable",
  },
  objectives: [
    {
      es: "Elegir el modificador de acceso adecuado para cada atributo y método.",
      en: "Choose the right access modifier for each attribute and method.",
    },
    {
      es: "Usar propiedades con { get; private set; } para exponer un valor en solo lectura.",
      en: "Use properties with { get; private set; } to expose a value as read-only.",
    },
    {
      es: "Proteger el estado de un objeto con métodos que validan, como una regla de validación.",
      en: "Protect an object's state with methods that validate, like a validation rule.",
    },
  ],

  theory: [
    {
      type: "lead",
      text: {
        es: "Hasta ahora todo era public: cualquiera podía escribir ticket.hoursSpent = -40; y nadie lo impedía. En un equipo real, tu clase la usarán otras personas y otros procesos. Los modificadores de acceso deciden qué pueden tocar desde fuera, y eso es lo que mantiene los datos coherentes.",
        en: "Until now everything was public: anyone could write ticket.hoursSpent = -40; and nothing stopped them. In a real team, your class will be used by other people and other processes. Access modifiers decide what they can touch from outside, and that is what keeps the data consistent.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Yo lo relaciono con dos cosas que configuras a diario: con Field-Level Security decides, campo a campo, si un perfil no lo ve, lo ve en solo lectura o lo puede editar. Y aunque un campo sea editable, una regla de validación impide guardar valores absurdos. Los modificadores de acceso hacen lo primero; los métodos que validan antes de cambiar un atributo hacen lo segundo.",
        en: "I link it to two things you configure every day: with Field-Level Security you decide, field by field, whether a profile cannot see it, sees it read-only or can edit it. And even when a field is editable, a validation rule stops absurd values being saved. Access modifiers do the first; methods that validate before changing an attribute do the second.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Los cuatro niveles", en: "The four levels" },
    },
    {
      type: "table",
      head: [
        { es: "Modificador", en: "Modifier" },
        { es: "Quién lo ve", en: "Who sees it" },
        { es: "En Salesforce sería…", en: "In Salesforce it would be…" },
      ],
      rows: [
        [
          { es: "private", en: "private" },
          { es: "Solo la propia clase", en: "Only the class itself" },
          { es: "Un campo oculto para todos los perfiles", en: "A field hidden from every profile" },
        ],
        [
          { es: "protected", en: "protected" },
          { es: "La clase y las que heredan de ella", en: "The class and those inheriting from it" },
          { es: "Visible solo para una «familia» de perfiles", en: "Visible only to a “family” of profiles" },
        ],
        [
          { es: "public", en: "public" },
          { es: "Todo el código de tu org", en: "All the code in your org" },
          { es: "Visible para todos los usuarios internos", en: "Visible to every internal user" },
        ],
        [
          { es: "global", en: "global" },
          { es: "También código de fuera: paquetes, integraciones", en: "Code from outside too: packages, integrations" },
          { es: "Publicado en una API para terceros", en: "Published on an API for third parties" },
        ],
      ],
    },
    {
      type: "p",
      text: {
        es: "Si no escribes nada delante de un atributo o método, Apex lo trata como private. La clase en sí, si es de primer nivel, tiene que ser public o global para que alguien la pueda usar. protected tendrá sentido en la próxima lección, con la herencia; global solo lo necesitarás si publicas un paquete o una API.",
        en: "If you write nothing in front of an attribute or method, Apex treats it as private. The class itself, if it is top-level, has to be public or global for anyone to use it. protected will make sense next lesson, with inheritance; you will only need global if you publish a package or an API.",
      },
    },
    {
      type: "diagram",
      id: "m05-access",
      caption: {
        es: "Cuanto más fuera está quien pregunta, menos piezas de la clase puede ver.",
        en: "The further outside the caller is, the fewer pieces of the class it can see.",
      },
    },
    {
      type: "h",
      text: { es: "Propiedades: leer sí, escribir no", en: "Properties: read yes, write no" },
    },
    {
      type: "p",
      text: {
        es: "A menudo quieres que un valor se pueda leer desde fuera pero solo lo cambie la propia clase, como un campo de solo lectura en el page layout que sí actualiza la automatización. Apex tiene una forma corta para eso: la propiedad. public Decimal balance { get; private set; } se lee desde cualquier sitio, pero solo se asigna dentro de la clase.",
        en: "Often you want a value readable from outside but changed only by the class itself, like a read-only field on the page layout that automation does update. Apex has a short form for that: the property. public Decimal balance { get; private set; } can be read from anywhere, but only assigned inside the class.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: { es: "CreditLine: datos", en: "CreditLine: data" },
          code: {
            es: `public class CreditLine {
    public Decimal creditLimit { get; private set; }
    public Decimal usedAmount { get; private set; }

    public CreditLine(Decimal creditLimit) {
        this.creditLimit = creditLimit;
        this.usedAmount = 0;
    }
    // …
}`,
            en: `public class CreditLine {
    public Decimal creditLimit { get; private set; }
    public Decimal usedAmount { get; private set; }

    public CreditLine(Decimal creditLimit) {
        this.creditLimit = creditLimit;
        this.usedAmount = 0;
    }
    // …
}`,
          },
        },
        {
          file: { es: "CreditLine: métodos", en: "CreditLine: methods" },
          code: {
            es: `// la misma clase, más abajo
    public Boolean charge(Decimal amount) {
        if (!fits(amount)) {
            return false;
        }
        usedAmount += amount;
        return true;
    }

    private Boolean fits(Decimal amount) {
        return amount != null && amount > 0
            && usedAmount + amount <= creditLimit;
    }`,
            en: `// the same class, further down
    public Boolean charge(Decimal amount) {
        if (!fits(amount)) {
            return false;
        }
        usedAmount += amount;
        return true;
    }

    private Boolean fits(Decimal amount) {
        return amount != null && amount > 0
            && usedAmount + amount <= creditLimit;
    }`,
          },
        },
        {
          file: "Execute Anonymous",
          code: {
            es: `CreditLine line = new CreditLine(5000);
Boolean first = line.charge(3000);
Boolean second = line.charge(4000);

System.debug(line.usedAmount);
line.usedAmount = 0;`,
            en: `CreditLine line = new CreditLine(5000);
Boolean first = line.charge(3000);
Boolean second = line.charge(4000);

System.debug(line.usedAmount);
line.usedAmount = 0;`,
          },
        },
      ],
      steps: [
        {
          title: { es: "Leer sí, escribir no", en: "Read yes, write no" },
          text: {
            es: "get abierto y set private: cualquiera puede leer el valor, pero solo esta clase lo cambia. Es un campo de solo lectura.",
            en: "get is open and set is private: anyone can read the value, but only this class changes it. It is a read-only field.",
          },
          at: [0, 2, 3],
          objects: [],
        },
        {
          title: { es: "Nace con su límite", en: "Born with its limit" },
          text: {
            es: "El constructor sí puede escribir: está dentro de la clase.",
            en: "The constructor can write: it is inside the class.",
          },
          at: [2, 1, 1],
          objects: [
            {
              name: "CreditLine",
              refs: ["line"],
              fields: [
                { name: "creditLimit", value: { es: "5000", en: "5000" }, fresh: true },
                { name: "usedAmount", value: { es: "0", en: "0" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "La única puerta", en: "The only door" },
          text: {
            es: "Para gastar hay que pasar por charge, y lo primero que hace es comprobar.",
            en: "To spend you have to go through charge, and the first thing it does is check.",
          },
          at: [1, 2, 5],
          objects: [
            {
              name: "CreditLine",
              refs: ["line"],
              fields: [
                { name: "creditLimit", value: { es: "5000", en: "5000" } },
                { name: "usedAmount", value: { es: "0", en: "0" } },
              ],
            },
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "3000", en: "3000" },
            },
          ],
        },
        {
          title: { es: "Un ayudante private", en: "A private helper" },
          text: {
            es: "fits solo se puede llamar desde aquí dentro. 0 + 3000 no pasa de 5000: true.",
            en: "fits can only be called from in here. 0 + 3000 is not over 5000: true.",
          },
          at: [1, 11, 12],
          objects: [
            {
              name: "CreditLine",
              refs: ["line"],
              fields: [
                { name: "creditLimit", value: { es: "5000", en: "5000" } },
                { name: "usedAmount", value: { es: "0", en: "0" } },
              ],
            },
            {
              name: "amount",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "3000", en: "3000" },
            },
          ],
        },
        {
          title: { es: "Cabe, así que se apunta", en: "It fits, so it is recorded" },
          text: {
            es: "Ahora sí cambia usedAmount, y charge devuelve true.",
            en: "Now usedAmount does change, and charge returns true.",
          },
          at: [1, 6, 7],
          objects: [
            {
              name: "CreditLine",
              refs: ["line"],
              fields: [
                { name: "creditLimit", value: { es: "5000", en: "5000" } },
                { name: "usedAmount", value: { es: "3000", en: "3000" }, fresh: true },
              ],
            },
            {
              name: "first",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "true", en: "true" },
            },
          ],
        },
        {
          title: { es: "Te toca: otros 4000", en: "Your turn: another 4000" },
          text: {
            es: "¿Cuánto vale usedAmount después de esta línea?",
            en: "What is usedAmount after this line?",
          },
          at: [2, 3, 3],
          guess: {
            options: ["7000", "5000", "3000"],
            answer: 2,
            right: { es: "Eso es: sigue en 3000. Los 7000 pasarían del límite, así que charge devuelve false y no toca nada.", en: "That is it: it is still 3000. 7000 would go over the limit, so charge returns false and touches nothing." },
            wrong: { es: "Sigue en 3000. Los 7000 pasarían del límite, así que charge devuelve false y no toca nada.", en: "It is still 3000. 7000 would go over the limit, so charge returns false and touches nothing." },
          },
          objects: [
            {
              name: "CreditLine",
              refs: ["line"],
              fields: [
                { name: "creditLimit", value: { es: "5000", en: "5000" } },
                { name: "usedAmount", value: { es: "3000", en: "3000" }, secret: true },
              ],
            },
            {
              name: "second",
              fields: [
                { name: "Boolean", value: { es: "", en: "" } },
              ],
              result: { es: "false", en: "false" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
        {
          title: { es: "¿Y saltarse la puerta?", en: "What about skipping the door?" },
          text: {
            es: "Leer funciona. Escribir desde fuera no compila: la clase no se puede usar mal ni queriendo.",
            en: "Reading works. Writing from outside does not compile: the class cannot be misused even on purpose.",
          },
          at: [2, 5, 6],
          objects: [
            {
              name: "CreditLine",
              refs: ["line"],
              fields: [
                { name: "creditLimit", value: { es: "5000", en: "5000" } },
                { name: "usedAmount", value: { es: "3000", en: "3000" } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: { es: "La regla práctica", en: "The rule of thumb" },
      text: {
        es: "Empieza con todo private y abre solo lo que otros necesitan de verdad. Es más fácil hacer public algo mañana que convertir en private algo de lo que ya dependen diez clases.",
        en: "Start with everything private and open only what others really need. It is easier to make something public tomorrow than to make private something ten classes already depend on.",
      },
    },
    {
      type: "h",
      text: { es: "Encapsular: la regla vive dentro, no fuera", en: "Encapsulation: the rule lives inside, not outside" },
    },
    {
      type: "p",
      text: {
        es: "La razón de fondo para hacer private un atributo no es esconder datos por gusto: es que la regla que lo protege esté en un solo sitio. Si usedAmount fuera public, cada trozo de código que carga un importe tendría que acordarse de comprobar el límite antes; basta que uno lo olvide para que el crédito se supere. Con usedAmount de solo lectura y un único método charge() que comprueba, es imposible saltarse la regla, venga la llamada de donde venga. Eso se llama encapsular.",
        en: "The deep reason to make an attribute private is not hiding data for the sake of it: it is keeping the rule that protects it in a single place. If usedAmount were public, every piece of code that charges an amount would have to remember to check the limit first; one forgetting is enough for the credit to be exceeded. With usedAmount read-only and a single charge() method that checks, the rule cannot be skipped, wherever the call comes from. That is called encapsulation.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Una regla de validación dentro del objeto", en: "A validation rule inside the object" },
      text: {
        es: "Piensa en por qué confías en tus reglas de validación: se aplican igual si el registro se guarda desde la pantalla, desde una importación o desde la API, y nadie se las puede saltar. Un atributo privado con un método que comprueba es lo mismo en código: la regla viaja con el objeto. La diferencia es que en Apex la regla puede ser tan compleja como quieras, y el método puede devolver true o false en vez de mostrar un error.",
        en: "Think about why you trust your validation rules: they apply the same whether the record is saved from the screen, an import or the API, and nobody can skip them. A private attribute with a method that checks is the same thing in code: the rule travels with the object. The difference is that in Apex the rule can be as complex as you like, and the method can return true or false instead of showing an error.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      fold: true,
      variant: "admin",
      title: { es: "global y los paquetes que instalas", en: "global and the packages you install" },
      text: {
        es: "Esto lo vi instalando paquetes de AppExchange: desde tu org solo puedes usar las clases y métodos que el fabricante marcó como global; todo lo demás es invisible, aunque exista. Por eso en tu propio código casi nunca escribirás global: es la puerta que se deja abierta hacia fuera del paquete, y una vez publicada ya no se puede cerrar.",
        en: "I saw this installing AppExchange packages: from your org you can only use the classes and methods the vendor marked as global; everything else is invisible, even though it exists. That is why you will almost never write global in your own code: it is the door left open out of the package, and once published it can no longer be closed.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      fold: true,
      variant: "tip",
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "La idea de encapsulamiento del libro (restringir y controlar el uso de la clase, como su ejemplo del saldo del Padre que la Visita no puede ver) es la misma. Cambian los detalles: en Java, sin modificador, el miembro es visible en todo su package; en Apex es private. Apex añade global, que Java no tiene, y las propiedades { get; set; } sustituyen a los métodos getSaldo()/setSaldo() que verás en código Java.",
        en: "The book's idea of encapsulation — restricting and controlling the class's use, like its example of the Parent's balance the Visitor cannot see — is the same. The details change: in Java, with no modifier, a member is visible across its package; in Apex it is private. Apex adds global, which Java lacks, and { get; set; } properties replace the getSaldo()/setSaldo() methods you will see in Java code.",
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿qué modificador tiene un método que no lleva ninguno? ¿Cómo expones un valor para leer pero no para escribir?",
        en: "Without looking up: which modifier does a method with none written have? How do you expose a value for reading but not for writing?",
      },
    },
  ],

  quiz: [
    {
      id: "m05-l06-q1",
      kind: "single",
      prompt: {
        es: "Dentro de una clase escribes Decimal margin; sin ningún modificador. ¿Quién puede usarlo?",
        en: "Inside a class you write Decimal margin; with no modifier. Who can use it?",
      },
      options: [
        { es: "Solo la propia clase: es private", en: "Only the class itself: it is private" },
        { es: "Todo el código de la org: es public", en: "All the code in the org: it is public" },
        { es: "La clase y sus subclases", en: "The class and its subclasses" },
      ],
      answer: 0,
      explain: {
        es: "En Apex, sin modificador significa private. Es el valor más seguro por defecto.",
        en: "In Apex, no modifier means private. It is the safest default.",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l06-q2",
      kind: "single",
      prompt: {
        es: "¿Qué pasa con la última línea?",
        en: "What happens with the last line?",
      },
      code: {
        es: `public class Invoice {
    public Decimal total { get; private set; }
    public Invoice(Decimal total) {
        this.total = total;
    }
}
Invoice inv = new Invoice(900);
inv.total = 0;`,
        en: `public class Invoice {
    public Decimal total { get; private set; }
    public Invoice(Decimal total) {
        this.total = total;
    }
}
Invoice inv = new Invoice(900);
inv.total = 0;`,
      },
      options: [
        {
          es: "No compila: total solo se puede asignar dentro de la clase.",
          en: "It does not compile: total can only be assigned inside the class.",
        },
        { es: "total pasa a valer 0.", en: "total becomes 0." },
        { es: "Lanza una excepción al ejecutarse.", en: "It throws an exception at runtime." },
      ],
      answer: 0,
      explain: {
        es: "private set: leer desde fuera sí, asignar no. Y como es un error de compilación, nunca llega a un usuario.",
        en: "private set: reading from outside yes, assigning no. And since it is a compile error, it never reaches a user.",
      },
      tags: ["find-error", "predict-output"],
    },
    {
      id: "m05-l06-q3",
      kind: "single",
      prompt: {
        es: "Un método auxiliar que solo usa la propia clase para calcular algo interno, ¿qué modificador debería llevar?",
        en: "A helper method used only by the class itself to work out something internal — which modifier should it have?",
      },
      options: [
        { es: "private", en: "private" },
        { es: "public", en: "public" },
        { es: "global", en: "global" },
      ],
      answer: 0,
      explain: {
        es: "Lo que nadie de fuera necesita, no se expone. Así puedes cambiarlo mañana sin romper a nadie.",
        en: "What nobody outside needs is not exposed. That way you can change it tomorrow without breaking anyone.",
      },
    },
    {
      id: "m05-l06-q4",
      kind: "text",
      prompt: {
        es: "¿Qué modificador hace visible una clase también para código de fuera de tu org, como un paquete gestionado?",
        en: "Which modifier makes a class visible to code outside your org too, such as a managed package?",
      },
      accept: ["global"],
      placeholder: { es: "una palabra", en: "one word" },
      explain: {
        es: "global. Es el más abierto de todos y el que menos usarás: una vez publicado, es muy difícil de retirar.",
        en: "global. It is the most open of all and the one you will use least: once published, it is very hard to take back.",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l06-q5",
      kind: "single",
      prompt: {
        es: "Con la clase CreditLine de la teoría, ¿qué muestra esto?",
        en: "With the CreditLine class from the theory, what does this print?",
      },
      code: {
        es: `CreditLine line = new CreditLine(1000);
Boolean first = line.charge(700);
Boolean second = line.charge(400);
System.debug(second + ' · ' + line.usedAmount);`,
        en: `CreditLine line = new CreditLine(1000);
Boolean first = line.charge(700);
Boolean second = line.charge(400);
System.debug(second + ' · ' + line.usedAmount);`,
      },
      options: [
        { es: "false · 700", en: "false · 700" },
        { es: "true · 1100", en: "true · 1100" },
        { es: "false · 1100", en: "false · 1100" },
      ],
      answer: 0,
      explain: {
        es: "700 + 400 superaría el límite de 1000, así que fits() devuelve false y charge() no toca usedAmount. La validación vive dentro de la clase.",
        en: "700 + 400 would exceed the 1000 limit, so fits() returns false and charge() does not touch usedAmount. The validation lives inside the class.",
      },
      tags: ["predict-output", "interleaving"],
    },
    {
      id: "m05-l06-q6",
      kind: "multi",
      prompt: {
        es: "¿Qué ventajas tiene exponer charge() en lugar de hacer public usedAmount?",
        en: "What are the advantages of exposing charge() instead of making usedAmount public?",
      },
      options: [
        {
          es: "La validación no se puede saltar: toda modificación pasa por ella.",
          en: "The validation cannot be skipped: every change goes through it.",
        },
        {
          es: "Si cambia la regla del límite, solo se toca la clase.",
          en: "If the limit rule changes, only the class is touched.",
        },
        {
          es: "El código se ejecuta más rápido.",
          en: "The code runs faster.",
        },
      ],
      answers: [0, 1],
      explain: {
        es: "Encapsular no va de velocidad: va de que el estado del objeto sea siempre válido y de poder cambiar la regla en un solo sitio.",
        en: "Encapsulation is not about speed: it is about the object's state always being valid, and being able to change the rule in one place.",
      },
      tags: ["interleaving"],
    },
  ],

  exercise: {
    draftVersion: 2,
    prompt: {
      es: "TAREA 6 DE 12 · Nace el presupuesto en sí. Finanzas exige que nadie lo pueda falsear: el subtotal se consulta desde cualquier sitio, pero solo cambia al añadir una línea con un importe válido, y una vez enviado al cliente ya no admite líneas nuevas, como un registro bloqueado por un proceso de aprobación.",
      en: "TASK 6 OF 12 · The quote itself is born. Finance insists nobody must be able to tamper with it: the subtotal can be read from anywhere, but it only changes by adding a line with a valid amount, and once sent to the customer it accepts no new lines, like a record locked by an approval process.",
    },
    brief: [
      {
        es: "Clase RenewalQuote con dos propiedades que se leen desde fuera pero solo cambia la propia clase: subtotal (Decimal) e isSent (Boolean).",
        en: "A RenewalQuote class with two properties that can be read from outside but only the class itself changes: subtotal (Decimal) and isSent (Boolean).",
      },
      {
        es: "Un constructor sin parámetros que deje subtotal en 0 e isSent en false.",
        en: "A parameterless constructor that leaves subtotal at 0 and isSent at false.",
      },
      {
        es: "Un método privado canAdd(Decimal amount) que solo dé el visto bueno si el presupuesto no se ha enviado y el importe no está vacío y es mayor que 0.",
        en: "A private method canAdd(Decimal amount) that only gives the go-ahead if the quote has not been sent and the amount is not empty and is greater than 0.",
      },
      {
        es: "Dos métodos públicos: addLine(Decimal amount), que suma el importe solo si canAdd lo permite y devuelve true o false, y markSent(), que marca el presupuesto como enviado.",
        en: "Two public methods: addLine(Decimal amount), which adds the amount only if canAdd allows it and returns true or false, and markSent(), which marks the quote as sent.",
      },
      {
        es: "Debajo: crea acmeQuote, añade la línea de implantación de la tarea 1 (760), márcalo como enviado y guarda en lateLine el resultado de intentar añadir 500 después.",
        en: "Below: create acmeQuote, add the implementation line from task 1 (760), mark it as sent and store in lateLine the result of trying to add 500 afterwards.",
      },
    ],
    starter: {
      es: `// CASO: el presupuesto de renovación de Northwind Trading
// Ya resuelto (tareas 1-5): horas (WorkTicket), renovación, plan de soporte y PricingUtils.
// Tarea 6 de 12: un presupuesto que nadie pueda falsear.

// 1. Clase RenewalQuote.


// 2. Uso.
`,
      en: `// CASE: Northwind Trading's renewal quote
// Already solved (tasks 1-5): hours (WorkTicket), renewal, support plan and PricingUtils.
// Task 6 of 12: a quote nobody can tamper with.

// 1. RenewalQuote class.


// 2. Usage.
`,
    },
    hints: [
      {
        es: "Yo lo veo como un registro con campos de solo lectura y una regla de validación: los valores se leen desde fuera, pero solo cambian por las «puertas» que tú abres (addLine y markSent), y la comprobación vive en un método que nadie más ve.",
        en: "I see it as a record with read-only fields and a validation rule: the values are read from outside, but they only change through the «doors» you open (addLine and markSent), and the check lives in a method nobody else sees.",
      },
      {
        es: "Lo que me ayudó: public Decimal subtotal { get; private set; } se lee desde cualquier sitio y solo se asigna dentro. canAdd es private y devuelve un Boolean: no enviado, importe no nulo y mayor que 0. addLine pregunta a canAdd antes de sumar.",
        en: "What helped me: public Decimal subtotal { get; private set; } is read from anywhere and only assigned inside. canAdd is private and returns a Boolean: not sent, amount not null and greater than 0. addLine asks canAdd before adding.",
      },
      {
        es: "Te dejo el esquema: public Boolean addLine(Decimal amount) { if (!canAdd(amount)) { return false; } subtotal += amount; return true; } public void markSent() { isSent = true; } private Boolean canAdd(Decimal amount) { return !isSent && amount != null && amount > 0; }",
        en: "Here is the outline: public Boolean addLine(Decimal amount) { if (!canAdd(amount)) { return false; } subtotal += amount; return true; } public void markSent() { isSent = true; } private Boolean canAdd(Decimal amount) { return !isSent && amount != null && amount > 0; }",
      },
    ],
    solution: {
      es: `public class RenewalQuote {
    public Decimal subtotal { get; private set; }
    public Boolean isSent { get; private set; }

    public RenewalQuote() {
        this.subtotal = 0;
        this.isSent = false;
    }

    public Boolean addLine(Decimal amount) {
        if (!canAdd(amount)) {
            return false;
        }
        subtotal += amount;
        return true;
    }

    public void markSent() {
        isSent = true;
    }

    private Boolean canAdd(Decimal amount) {
        return !isSent && amount != null && amount > 0;
    }
}

// Uso
RenewalQuote acmeQuote = new RenewalQuote();
acmeQuote.addLine(760);
acmeQuote.markSent();
Boolean lateLine = acmeQuote.addLine(500);              // false
System.debug(lateLine + ' · ' + acmeQuote.subtotal);   // false · 760`,
      en: `public class RenewalQuote {
    public Decimal subtotal { get; private set; }
    public Boolean isSent { get; private set; }

    public RenewalQuote() {
        this.subtotal = 0;
        this.isSent = false;
    }

    public Boolean addLine(Decimal amount) {
        if (!canAdd(amount)) {
            return false;
        }
        subtotal += amount;
        return true;
    }

    public void markSent() {
        isSent = true;
    }

    private Boolean canAdd(Decimal amount) {
        return !isSent && amount != null && amount > 0;
    }
}

// Usage
RenewalQuote acmeQuote = new RenewalQuote();
acmeQuote.addLine(760);
acmeQuote.markSent();
Boolean lateLine = acmeQuote.addLine(500);              // false
System.debug(lateLine + ' · ' + acmeQuote.subtotal);   // false · 760`,
    },
    checks: [
      {
        id: "m05-l06-c1",
        label: {
          es: "subtotal e isSent son propiedades de solo lectura desde fuera",
          en: "subtotal and isSent are read-only properties from outside",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+Decimal\\s+subtotal\\s*\\{\\s*get\\s*;\\s*private\\s+set\\s*;\\s*\\}" },
            { op: "match", pattern: "public\\s+Boolean\\s+isSent\\s*\\{\\s*get\\s*;\\s*private\\s+set\\s*;\\s*\\}" },
          ],
        },
        onFail: {
          es: "Las dos se leen desde fuera y solo cambian dentro: public Decimal subtotal { get; private set; } y public Boolean isSent { get; private set; }",
          en: "Both are read from outside and only change inside: public Decimal subtotal { get; private set; } and public Boolean isSent { get; private set; }",
        },
        otter: {
          es: "Son campos de solo lectura en el layout que solo actualiza la automatización: public Decimal subtotal { get; private set; } y public Boolean isSent { get; private set; }",
          en: "They are read-only fields on the layout that only automation updates: public Decimal subtotal { get; private set; } and public Boolean isSent { get; private set; }",
        },
      },
      {
        id: "m05-l06-c2",
        label: {
          es: "El constructor deja subtotal en 0 y el presupuesto sin enviar",
          en: "The constructor leaves subtotal at 0 and the quote unsent",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+RenewalQuote\\s*\\(\\s*\\)\\s*\\{" },
            { op: "match", pattern: "(this\\.)?subtotal\\s*=\\s*0\\s*;" },
            { op: "match", pattern: "(this\\.)?isSent\\s*=\\s*false\\s*;" },
          ],
        },
        onFail: {
          es: "Un constructor sin parámetros: public RenewalQuote() { this.subtotal = 0; this.isSent = false; }. Sin él, subtotal empezaría en null y la primera suma fallaría.",
          en: "A parameterless constructor: public RenewalQuote() { this.subtotal = 0; this.isSent = false; }. Without it, subtotal would start as null and the first addition would fail.",
        },
        otter: {
          es: "Son los valores por defecto al pulsar New: public RenewalQuote() { this.subtotal = 0; this.isSent = false; }. Si subtotal empezara en null, la primera suma fallaría.",
          en: "They are the default values when you click New: public RenewalQuote() { this.subtotal = 0; this.isSent = false; }. If subtotal started as null, the first addition would fail.",
        },
      },
      {
        id: "m05-l06-c3",
        label: {
          es: "canAdd es privado y comprueba el envío y el importe",
          en: "canAdd is private and checks the sending and the amount",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "private\\s+Boolean\\s+canAdd\\s*\\(\\s*Decimal\\s+\\w+\\s*\\)" },
            { op: "match", pattern: "!\\s*isSent|isSent\\s*==\\s*false|isSent\\s*!=\\s*true" },
            { op: "match", pattern: "\\w+\\s*!=\\s*null" },
            { op: "match", pattern: "\\w+\\s*>\\s*0" },
          ],
        },
        onFail: {
          es: "La regla vive en un método que nadie de fuera ve: private Boolean canAdd(Decimal amount) { return !isSent && amount != null && amount > 0; }",
          en: "The rule lives in a method nobody outside sees: private Boolean canAdd(Decimal amount) { return !isSent && amount != null && amount > 0; }",
        },
        otter: {
          es: "Es tu regla de validación, y nadie de fuera la toca ni se la salta: private Boolean canAdd(Decimal amount), que solo da el visto bueno si no se ha enviado, el importe no está vacío y es mayor que 0.",
          en: "It is your validation rule, and nobody outside touches it or skips it: private Boolean canAdd(Decimal amount), which only gives the go-ahead if it has not been sent, the amount is not empty and it is greater than 0.",
        },
      },
      {
        id: "m05-l06-c4",
        label: {
          es: "addLine y markSent son las únicas puertas para cambiar el presupuesto",
          en: "addLine and markSent are the only doors for changing the quote",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+Boolean\\s+addLine\\s*\\(\\s*Decimal\\s+\\w+\\s*\\)" },
            { op: "match", pattern: "canAdd\\s*\\(\\s*\\w+\\s*\\)" },
            { op: "match", pattern: "subtotal\\s*\\+=\\s*\\w+|subtotal\\s*=\\s*(this\\.)?subtotal\\s*\\+\\s*\\w+" },
            { op: "match", pattern: "public\\s+void\\s+markSent\\s*\\(\\s*\\)" },
            { op: "match", pattern: "isSent\\s*=\\s*true\\s*;" },
          ],
        },
        onFail: {
          es: "addLine pregunta a canAdd antes de sumar y devuelve true o false; markSent() solo hace isSent = true;",
          en: "addLine asks canAdd before adding and returns true or false; markSent() just does isSent = true;",
        },
        otter: {
          es: "Como un botón de acción que valida antes de guardar: public Boolean addLine(Decimal amount) pregunta a canAdd y solo entonces suma. Y public void markSent() bloquea el presupuesto con isSent = true;",
          en: "Like an action button that validates before saving: public Boolean addLine(Decimal amount) asks canAdd and only then adds. And public void markSent() locks the quote with isSent = true;",
        },
        onPass: {
          es: "Nadie puede tocar el subtotal sin pasar por tu regla, venga la llamada de donde venga.",
          en: "Nobody can touch the subtotal without going through your rule, wherever the call comes from.",
        },
      },
      {
        id: "m05-l06-c5",
        label: {
          es: "El uso añade 760, envía y guarda el intento tardío en lateLine",
          en: "The usage adds 760, sends and stores the late attempt in lateLine",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "RenewalQuote\\s+acmeQuote\\s*=\\s*new\\s+RenewalQuote\\s*\\(\\s*\\)" },
            { op: "match", pattern: "acmeQuote\\.addLine\\s*\\(\\s*760\\s*\\)" },
            { op: "match", pattern: "acmeQuote\\.markSent\\s*\\(\\s*\\)[\\s\\S]*Boolean\\s+lateLine\\s*=\\s*acmeQuote\\.addLine\\s*\\(\\s*500\\s*\\)" },
            { op: "absent", pattern: "\\b(?!this\\b)\\w+\\.(subtotal|isSent)\\s*=(?!=)" },
          ],
        },
        onFail: {
          es: "Debajo de la clase: RenewalQuote acmeQuote = new RenewalQuote(); acmeQuote.addLine(760); acmeQuote.markSent(); y después Boolean lateLine = acmeQuote.addLine(500);. Nunca asignes subtotal ni isSent desde fuera.",
          en: "Below the class: RenewalQuote acmeQuote = new RenewalQuote(); acmeQuote.addLine(760); acmeQuote.markSent(); and then Boolean lateLine = acmeQuote.addLine(500);. Never assign subtotal or isSent from outside.",
        },
        otter: {
          es: "Pruébalo como probarías un registro bloqueado: crea acmeQuote, añade los 760, márcalo como enviado y después intenta Boolean lateLine = acmeQuote.addLine(500);. Tiene que dar false.",
          en: "Test it the way you would test a locked record: create acmeQuote, add the 760, mark it as sent and then try Boolean lateLine = acmeQuote.addLine(500);. It has to give false.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Qué pasaría si subtotal fuera un atributo public normal? ¿Quién podría saltarse el bloqueo del envío?",
        en: "What would happen if subtotal were an ordinary public attribute? Who could get around the sent lock?",
      },
    ],
    outro: {
      es: "Ya proteges el estado de un objeto: se lee desde fuera, pero solo cambia por las puertas que tú abres, como un registro bloqueado por aprobación. En la tarea 7, Acme quiere el soporte Premium: todo lo de un plan de soporte y algo más.",
      en: "You can now protect an object's state: it can be read from outside, but it only changes through the doors you open, like a record locked by an approval. In task 7, Acme wants Premium support: everything a support plan has, and a bit more.",
    },
    voice: "otter",
  },
};
