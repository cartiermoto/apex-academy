import type { Lesson } from "@/lib/types";

export const l12Checkpoint: Lesson = {
  id: "m05-l12",
  slug: "checkpoint",
  n: 12,
  kind: "checkpoint",
  minutes: 50,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 11", en: "Remember? · Review of lesson 11" },
    prompt: { es: "¿Qué diferencia hay entre un picklist restringido y un enum?", en: "What is the difference between a restricted picklist and an enum?" },
    options: [
      { es: "Ninguna", en: "None" },
      { es: "El picklist protege los datos y el enum protege el código", en: "The picklist protects the data and the enum protects the code" },
      { es: "El enum se cambia desde Setup", en: "The enum is changed from Setup" },
    ],
    answer: 1,
    explain: { es: "El picklist lo cambia un Admin desde Setup; el enum solo cambia con un despliegue, y lo vigila el compilador.", en: "An Admin changes the picklist from Setup; the enum only changes with a deployment, and the compiler guards it." },
  },
  title: { es: "Checkpoint del Módulo 5", en: "Module 5 Checkpoint" },
  summary: {
    es: "Las once piezas de la programación orientada a objetos trabajando juntas en el presupuesto de renovación de Northwind, y tu primera clase guardada en una org real.",
    en: "The eleven pieces of object-oriented programming working together in Northwind's renewal quote, and your first class saved in a real org.",
  },
  analogy: {
    es: "Diseñar un modelo de datos completo en Object Manager, pero con comportamiento",
    en: "Designing a complete data model in Object Manager, but with behaviour",
  },
  objectives: [
    {
      es: "Traducir cada concepto de la POO a su equivalente de Admin y de vuelta.",
      en: "Translate each OOP concept to its Admin equivalent and back.",
    },
    {
      es: "Unir en una sola clase piezas hechas en tareas distintas: interfaz, clase abstracta, static, propiedades y enum.",
      en: "Bring pieces built in different tasks together in a single class: interface, abstract class, static, properties and enum.",
    },
    {
      es: "Guardar y ejecutar una clase en una Developer Org de verdad.",
      en: "Save and run a class in a real Developer Org.",
    },
  ],

  theory: [
    {
      type: "lead",
      text: {
        es: "Con este módulo has cruzado la línea que separa escribir instrucciones de diseñar código. Todo lo que sigue en el curso (triggers, handlers, asíncrono, tests) está hecho de clases, y ahora ya sabes leerlas y escribirlas.",
        en: "With this module you have crossed the line between writing instructions and designing code. Everything that follows in the course — triggers, handlers, async, tests — is made of classes, and now you know how to read and write them.",
      },
    },
    {
      type: "h",
      text: { es: "Lo que has aprendido, sub-lección a sub-lección", en: "What you learned, sub-lesson by sub-lesson" },
    },
    {
      type: "p",
      text: {
        es: "1 · Clases y objetos. Una clase es la definición de un objeto en Object Manager; una instancia es un registro. Los atributos son sus campos y los métodos sus acciones, con tipo de retorno, parámetros y return. new fabrica instancias y el punto entra en ellas.",
        en: "1 · Classes and objects. A class is an object's definition in Object Manager; an instance is a record. Attributes are its fields and methods its actions, with a return type, parameters and return. new produces instances and the dot goes into them.",
      },
    },
    {
      type: "p",
      text: {
        es: "2 · Referencias. Una variable de objeto guarda el enlace, no el objeto: dos variables pueden ser dos pestañas del mismo registro. Por eso un bucle o un método pueden cambiar registros, y por eso clone() existe. === pregunta si es el mismo objeto.",
        en: "2 · References. An object variable holds the link, not the object: two variables can be two tabs of the same record. That is why a loop or a method can change records, and why clone() exists. === asks whether it is the same object.",
      },
    },
    {
      type: "p",
      text: {
        es: "3 · Constructores. Los valores por defecto al pulsar New: mismo nombre que la clase, sin tipo de retorno, se ejecuta en cada new. Crea las listas vacías para que nada empiece en null. Si escribes uno con parámetros, el vacío desaparece.",
        en: "3 · Constructors. The default values when you click New: same name as the class, no return type, runs on every new. It creates the empty lists so nothing starts as null. Write one with parameters and the empty one disappears.",
      },
    },
    {
      type: "p",
      text: {
        es: "4 · this. El $Record de la clase: this.level distingue el atributo del parámetro del mismo nombre, y this(…) encadena constructores para no repetir lógica. level = level; compila y no hace nada.",
        en: "4 · this. The class's $Record: this.level tells the attribute from a same-named parameter, and this(…) chains constructors so logic is not repeated. level = level; compiles and does nothing.",
      },
    },
    {
      type: "p",
      text: {
        es: "5 · Static. Lo de cada registro frente a lo de toda la org, como un campo frente a un Custom Setting. Los métodos estáticos se llaman con el nombre de la clase (ya usabas Date.today()) y no tienen this. En Apex, una variable estática vive una transacción.",
        en: "5 · Static. What belongs to each record versus what belongs to the whole org, like a field versus a Custom Setting. Static methods are called through the class name — you already used Date.today() — and have no this. In Apex, a static variable lives for one transaction.",
      },
    },
    {
      type: "p",
      text: {
        es: "6 · Access modifiers. Field-Level Security para el código: private (por defecto), protected, public y global. Las propiedades { get; private set; } dejan leer sin dejar escribir, y los métodos que validan son las reglas de validación de tu clase.",
        en: "6 · Access modifiers. Field-Level Security for code: private (the default), protected, public and global. { get; private set; } properties allow reading without allowing writing, and validating methods are your class's validation rules.",
      },
    },
    {
      type: "p",
      text: {
        es: "7 · Herencia. extends da a la hija todo lo del padre, como los campos estándar que todo objeto trae de serie. En Apex el padre tiene que ser virtual o abstract, la hija llama a super(…) en la primera línea y solo hay un padre. Hereda solo si «es un».",
        en: "7 · Inheritance. extends gives the child everything from the parent, like the standard fields every object comes with. In Apex the parent must be virtual or abstract, the child calls super(…) on its first line, and there is only one parent. Inherit only if it “is a”.",
      },
    },
    {
      type: "p",
      text: {
        es: "8 · virtual, abstract y override. virtual permite cambiar, abstract obliga a implementar, override es la hija haciéndolo a su manera, y super.método() amplía en vez de sustituir. Una clase abstracta, como Activity, no se instancia.",
        en: "8 · virtual, abstract and override. virtual allows changing, abstract requires implementing, override is the child doing it its own way, and super.method() extends instead of replacing. An abstract class, like Activity, is never instantiated.",
      },
    },
    {
      type: "p",
      text: {
        es: "9 · Sobrecarga y sobrescritura. Sobrecarga: mismo nombre y distintos parámetros en una clase, elegido al compilar. Sobrescritura: mismos parámetros en una hija, elegida al ejecutar por el objeto real.",
        en: "9 · Overloading and overriding. Overloading: same name and different parameters in one class, chosen at compile time. Overriding: same parameters in a child, chosen at runtime by the real object.",
      },
    },
    {
      type: "p",
      text: {
        es: "10 · Interfaces y polimorfismo. Un contrato de firmas (como Schedulable para aparecer en Schedule Apex) que cualquier clase puede cumplir, varias a la vez. Una lista de objetos distintos con el mismo contrato se recorre igual, y añadir uno nuevo no toca el bucle.",
        en: "10 · Interfaces and polymorphism. A contract of signatures — like Schedulable for appearing in Schedule Apex — that any class can meet, several at once. A list of different objects with the same contract is walked the same way, and adding a new one does not touch the loop.",
      },
    },
    {
      type: "p",
      text: {
        es: "11 · Clases internas y enums. Un enum es un picklist restringido que vigila el compilador; en un switch, sus when van sin prefijo. Una clase interna agrupa lo que solo sirve a su clase, y el wrapper junta datos de varios registros en un objeto a medida.",
        en: "11 · Inner classes and enums. An enum is a restricted picklist the compiler enforces; in a switch, its whens take no prefix. An inner class groups what only serves its class, and the wrapper gathers data from several records into a tailored object.",
      },
    },
    {
      type: "diagram",
      id: "m05-cp-map",
      caption: {
        es: "Todo lo que ya sabías como Admin tenía un nombre en programación orientada a objetos.",
        en: "Everything you already knew as an Admin had a name in object-oriented programming.",
      },
    },
    {
      type: "h",
      text: { es: "Ahora en tu Developer Org", en: "Now in your Developer Org" },
    },
    {
      type: "p",
      text: {
        es: "Hasta aquí el curso ha validado tu código leyéndolo. A partir de este módulo también vas a guardarlo en Salesforce, que es donde se aprende a leer errores de verdad. Solo necesitas una Developer Edition gratuita, que no caduca.",
        en: "So far the course has validated your code by reading it. From this module on you will also save it in Salesforce, which is where you learn to read real errors. All you need is a free Developer Edition, which never expires.",
      },
    },
    {
      type: "list",
      ordered: true,
      items: [
        {
          es: "Crea la org en developer.salesforce.com/signup (si ya tienes una de Trailhead, también sirve).",
          en: "Create the org at developer.salesforce.com/signup (a Trailhead one works too).",
        },
        {
          es: "Setup → Apex Classes → New. Pega solo una clase (por ejemplo la PricingUtils de la lección 5) y pulsa Save. Si hay un error, Salesforce te dice la línea: es el compilador que llevas cinco módulos imaginando.",
          en: "Setup → Apex Classes → New. Paste a single class — for example PricingUtils from lesson 5 — and click Save. If there is an error, Salesforce tells you the line: it is the compiler you have been imagining for five modules.",
        },
        {
          es: "Abre la Developer Console (menú del engranaje) → Debug → Open Execute Anonymous Window. Pega el código de uso, marca Open Log y pulsa Execute.",
          en: "Open the Developer Console (gear menu) → Debug → Open Execute Anonymous Window. Paste the usage code, tick Open Log and click Execute.",
        },
        {
          es: "En el log, marca Debug Only: ahí están tus System.debug. Ese es el resultado real, calculado por Salesforce.",
          en: "In the log, tick Debug Only: your System.debug lines are there. That is the real result, computed by Salesforce.",
        },
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Una clase por archivo", en: "One class per file" },
      text: {
        es: "En los ejercicios escribes varias clases seguidas y el código de uso debajo. En la org, cada clase de primer nivel va en su propio archivo (su propio New), y el código de uso va en Execute Anonymous. Las clases internas y los enums sí viajan dentro de su clase.",
        en: "In the exercises you write several classes in a row with the usage code below. In the org, each top-level class goes in its own file (its own New), and the usage code goes in Execute Anonymous. Inner classes and enums do travel inside their class.",
      },
    },
    {
      type: "h",
      text: { es: "El mapa completo: POO en lenguaje de Admin", en: "The full map: OOP in Admin language" },
    },
    {
      type: "table",
      head: [
        { es: "Concepto", en: "Concept" },
        { es: "Lo que ya conocías", en: "What you already knew" },
        { es: "Para qué lo usarás", en: "What you will use it for" },
      ],
      rows: [
        [{ es: "Clase / objeto", en: "Class / object" }, { es: "Objeto de Object Manager / registro", en: "Object Manager object / record" }, { es: "Todo el código a partir de aquí", en: "All code from here on" }],
        [{ es: "Referencia", en: "Reference" }, { es: "El mismo contacto en dos related lists", en: "The same contact in two related lists" }, { es: "Cambiar registros dentro de bucles y servicios", en: "Changing records inside loops and services" }],
        [{ es: "Constructor", en: "Constructor" }, { es: "Acción rápida con valores predefinidos", en: "Quick action with predefined values" }, { es: "Objetos que nacen válidos", en: "Objects born valid" }],
        [{ es: "this", en: "this" }, { es: "$Record en un flow", en: "$Record in a flow" }, { es: "Constructores de los procesos asíncronos (M9)", en: "Constructors of asynchronous jobs (M9)" }],
        [{ es: "static", en: "static" }, { es: "Custom Setting de toda la org", en: "Org-wide custom setting" }, { es: "Servicios y guardias de triggers (M7)", en: "Services and trigger guards (M7)" }],
        [{ es: "private / get; private set;", en: "private / get; private set;" }, { es: "Field-Level Security y reglas de validación", en: "Field-level security and validation rules" }, { es: "Clases que no se pueden usar mal", en: "Classes that cannot be misused" }],
        [{ es: "Herencia / abstract", en: "Inheritance / abstract" }, { es: "Activity → Task y Event", en: "Activity → Task and Event" }, { es: "Excepciones personalizadas (M8)", en: "Custom exceptions (M8)" }],
        [{ es: "Interfaz", en: "Interface" }, { es: "El contrato de un subflow", en: "A subflow's contract" }, { es: "Schedulable, Queueable, Batchable (M9)", en: "Schedulable, Queueable, Batchable (M9)" }],
        [{ es: "Enum / wrapper", en: "Enum / wrapper" }, { es: "Picklist restringido / fila de informe", en: "Restricted picklist / report row" }, { es: "Resultados de servicios y moldes de JSON (M11)", en: "Service results and JSON moulds (M11)" }],
      ],
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "¿Y por qué no un Flow? Porque el presupuesto crece por piezas", en: "Why not a Flow? Because the quote grows piece by piece" },
      text: {
        es: "En Flow podrías calcular un presupuesto sencillo: una fórmula para el IVA y un Decision para cada tipo de descuento. El problema llega con las piezas nuevas: cada cosa que se cobre (formación, licencias) y cada descuento que invente Ventas sería otra rama en un flow que al final nadie se atreve a tocar. Con Billable y Discount, una pieza nueva es una clase nueva que cumple el contrato, y RenewalQuote no cambia ni una línea.",
        en: "In Flow you could work out a simple quote: a formula for VAT and a Decision for each kind of discount. The trouble comes with new pieces: everything new that gets charged (training, licences) and every discount Sales invents would be one more branch in a flow that in the end nobody dares to touch. With Billable and Discount, a new piece is a new class that meets the contract, and RenewalQuote does not change a single line.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes del quiz", en: "Before the quiz" },
      text: {
        es: "Sin mirar el diagrama: ¿qué concepto de la POO es el Custom Setting? ¿Y el Record Type que sustituye el layout? ¿Y Activity?",
        en: "Without looking at the diagram: which OOP concept is the Custom Setting? And the Record Type replacing the layout? And Activity?",
      },
    },
  ],

  quiz: [
    {
      id: "m05-l12-q1",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `Contact a = new Contact(LastName = 'Ruiz');
Contact b = a;
Contact c = a.clone();
b.LastName = 'Kim';
System.debug(a.LastName + ' · ' + c.LastName);`,
        en: `Contact a = new Contact(LastName = 'Ruiz');
Contact b = a;
Contact c = a.clone();
b.LastName = 'Kim';
System.debug(a.LastName + ' · ' + c.LastName);`,
      },
      options: [
        { es: "Kim · Ruiz", en: "Kim · Ruiz" },
        { es: "Ruiz · Ruiz", en: "Ruiz · Ruiz" },
        { es: "Kim · Kim", en: "Kim · Kim" },
      ],
      answer: 0,
      explain: {
        es: "b es otra pestaña del mismo registro que a. c es una copia hecha antes del cambio: no se entera.",
        en: "b is another tab of the same record as a. c is a copy made before the change: it never finds out.",
      },
      tags: ["predict-output", "spaced"],
      from: { es: "Repaso · M5 L2", en: "Review · M5 L2" },
    },
    {
      id: "m05-l12-q2",
      kind: "single",
      prompt: {
        es: "¿Qué concepto de la POO se parece más a un Custom Setting de organización?",
        en: "Which OOP concept is most like an org-level Custom Setting?",
      },
      options: [
        { es: "Un miembro static", en: "A static member" },
        { es: "Un atributo de instancia", en: "An instance attribute" },
        { es: "Un constructor", en: "A constructor" },
        { es: "Una clase interna", en: "An inner class" },
      ],
      answer: 0,
      explain: {
        es: "Un único valor compartido por toda la org, que no pertenece a ningún registro concreto. (Aunque recuerda: una variable static solo vive una transacción.)",
        en: "A single value shared by the whole org, belonging to no specific record. (But remember: a static variable only lives for one transaction.)",
      },
      tags: ["interleaving", "spaced"],
      from: { es: "Repaso · M5 L5", en: "Review · M5 L5" },
    },
    {
      id: "m05-l12-q3",
      kind: "single",
      prompt: {
        es: "¿Qué le pasa a este constructor?",
        en: "What is wrong with this constructor?",
      },
      code: {
        es: `public class Territory {
    public String region;
    public Territory(String region) {
        region = region;
    }
}`,
        en: `public class Territory {
    public String region;
    public Territory(String region) {
        region = region;
    }
}`,
      },
      options: [
        {
          es: "Compila, pero el atributo region se queda en null: falta this.",
          en: "It compiles, but the region attribute stays null: this is missing.",
        },
        { es: "No compila: falta void.", en: "It does not compile: void is missing." },
        { es: "Funciona correctamente.", en: "It works correctly." },
      ],
      answer: 0,
      explain: {
        es: "El parámetro tapa al atributo. this.region = region; es lo que quería decir.",
        en: "The parameter hides the attribute. this.region = region; is what was meant.",
      },
      tags: ["find-error", "spaced"],
      from: { es: "Repaso · M5 L4", en: "Review · M5 L4" },
    },
    {
      id: "m05-l12-q4",
      kind: "multi",
      prompt: {
        es: "¿Qué hace falta para que una clase Apex pueda sustituir un método de su padre?",
        en: "What is needed for an Apex class to replace a method of its parent?",
      },
      options: [
        { es: "Que el padre sea virtual o abstract.", en: "The parent is virtual or abstract." },
        { es: "Que el método del padre sea virtual o abstract.", en: "The parent's method is virtual or abstract." },
        { es: "Que la hija escriba override.", en: "The child writes override." },
        { es: "Que la hija sea static.", en: "The child is static." },
      ],
      answers: [0, 1, 2],
      explain: {
        es: "Tres permisos explícitos: clase abierta, método abierto y la hija declarando que lo sustituye.",
        en: "Three explicit permissions: an open class, an open method and the child declaring it replaces it.",
      },
      tags: ["spaced"],
      from: { es: "Repaso · M5 L8", en: "Review · M5 L8" },
    },
    {
      id: "m05-l12-q5",
      kind: "single",
      prompt: {
        es: "Varias clases de reglas de validación no comparten código, pero todas tienen que ofrecer Boolean isValid(Account a). ¿Qué usas?",
        en: "Several validation-rule classes share no code, but all must offer Boolean isValid(Account a). What do you use?",
      },
      options: [
        { es: "Una interfaz", en: "An interface" },
        { es: "Una clase abstracta", en: "An abstract class" },
        { es: "Un enum", en: "An enum" },
      ],
      answer: 0,
      explain: {
        es: "Solo comparten una capacidad, no código: interfaz. Si compartieran código, clase abstracta.",
        en: "They share only a capability, not code: interface. If they shared code, an abstract class.",
      },
      tags: ["interleaving"],
    },
    {
      id: "m05-l12-q6",
      kind: "text",
      prompt: {
        es: "¿Qué palabra clave llama al constructor del padre desde el constructor de la hija?",
        en: "Which keyword calls the parent's constructor from the child's constructor?",
      },
      accept: ["super", "super\\(\\)"],
      placeholder: { es: "una palabra", en: "one word" },
      explain: {
        es: "super(…), en la primera línea. this(…) llama a otro constructor de la misma clase.",
        en: "super(…), on the first line. this(…) calls another constructor of the same class.",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l12-q7",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `public virtual class Base {
    public virtual String who() { return 'base'; }
    public String greet() { return 'soy ' + who(); }
}
public class Child extends Base {
    public override String who() { return 'hija'; }
}
Base x = new Child();
System.debug(x.greet());`,
        en: `public virtual class Base {
    public virtual String who() { return 'base'; }
    public String greet() { return 'I am ' + who(); }
}
public class Child extends Base {
    public override String who() { return 'child'; }
}
Base x = new Child();
System.debug(x.greet());`,
      },
      options: [
        { es: "soy hija / I am child", en: "I am child" },
        { es: "soy base / I am base", en: "I am base" },
        { es: "No compila", en: "It does not compile" },
      ],
      answer: 0,
      explain: {
        es: "greet() está en el padre, pero llama a who(), y el objeto real es un Child: se ejecuta la versión sobrescrita. Es polimorfismo incluso desde dentro del padre.",
        en: "greet() lives in the parent, but it calls who(), and the real object is a Child: the overridden version runs. It is polymorphism even from inside the parent.",
      },
      tags: ["predict-output", "interleaving"],
    },
    {
      id: "m05-l12-q8",
      kind: "single",
      prompt: {
        es: "Declaras private Decimal margin; en una clase. ¿Qué ocurre con obj.margin desde otra clase?",
        en: "You declare private Decimal margin; in a class. What happens with obj.margin from another class?",
      },
      options: [
        { es: "No compila: margin es invisible fuera de su clase.", en: "It does not compile: margin is invisible outside its class." },
        { es: "Devuelve null.", en: "It returns null." },
        { es: "Funciona solo para leer.", en: "It works for reading only." },
      ],
      answer: 0,
      explain: {
        es: "private es un campo oculto para todos los perfiles. Para leer sí pero escribir no, la herramienta es { get; private set; }.",
        en: "private is a field hidden from every profile. For read-yes-write-no, the tool is { get; private set; }.",
      },
      tags: ["spaced"],
      from: { es: "Repaso · M5 L6", en: "Review · M5 L6" },
    },
    {
      id: "m05-l12-q9",
      kind: "single",
      prompt: {
        es: "Tienes 200 oportunidades y una List<CommissionRule> con 3 reglas. Recorres las oportunidades y, dentro, las reglas. ¿Cuántas llamadas a las reglas se hacen, y es un problema?",
        en: "You have 200 opportunities and a List<CommissionRule> with 3 rules. You walk the opportunities and, inside, the rules. How many rule calls are made, and is it a problem?",
      },
      options: [
        {
          es: "600: es un anidado, pero pequeño y acotado por diseño; no es el anidado de búsqueda que hay que evitar.",
          en: "600: it is a nesting, but a small one bounded by design; it is not the search nesting to avoid.",
        },
        {
          es: "40.000, y hay que sustituirlo por un Map.",
          en: "40,000, and it must be replaced by a Map.",
        },
        {
          es: "203, porque las reglas se ejecutan una sola vez.",
          en: "203, because the rules run only once.",
        },
      ],
      answer: 0,
      explain: {
        es: "200 × 3. El problema del Módulo 2 era cruzar dos listas grandes para buscar coincidencias. Aplicar un puñado fijo de reglas a cada registro es exactamente para lo que sirve el polimorfismo.",
        en: "200 × 3. Module 2's problem was crossing two big lists to look for matches. Applying a small, fixed set of rules to each record is exactly what polymorphism is for.",
      },
      tags: ["interleaving", "spaced"],
      from: { es: "Repaso · M2 L7", en: "Review · M2 L7" },
    },
    {
      id: "m05-l12-q10",
      kind: "single",
      prompt: {
        es: "En tu Developer Org, pegas dos clases de primer nivel en la misma ventana de Apex Classes → New y guardas. ¿Qué pasa?",
        en: "In your Developer Org, you paste two top-level classes into the same Apex Classes → New window and save. What happens?",
      },
      options: [
        {
          es: "Error: cada clase de primer nivel va en su propio archivo.",
          en: "Error: each top-level class goes in its own file.",
        },
        { es: "Se guardan las dos.", en: "Both are saved." },
        { es: "Se guarda solo la primera.", en: "Only the first one is saved." },
      ],
      answer: 0,
      explain: {
        es: "Una clase por archivo. Las internas y los enums viajan dentro de la suya; las de primer nivel, cada una con su New.",
        en: "One class per file. Inner classes and enums travel inside theirs; top-level ones, each with its own New.",
      },
      tags: ["recall"],
    },
  ],

  exercise: {
    draftVersion: 2,
    prompt: {
      es: "TAREA 12 DE 12 · La entrega del presupuesto de renovación. Ejercicio integrador. Cuando Ventas gana una oportunidad, RenewalQuote tiene que preparar la del año siguiente y montar el presupuesto con todo lo que se cobra (horas, soporte o lo que venga mañana), aplicar el descuento pactado y el IVA, presentar el total en el formato de Finanzas y, cuando el cliente acepte, dejar el importe en la oportunidad de renovación. Todas las piezas ya existen: tu trabajo es unirlas.",
      en: "TASK 12 OF 12 · Delivering the renewal quote. Wrap-up exercise. When Sales wins an opportunity, RenewalQuote has to prepare next year's and build the quote with everything that is charged (hours, support or whatever comes tomorrow), apply the agreed discount and VAT, present the total in Finance's format and, when the customer accepts, leave the amount on the renewal opportunity. Every piece already exists: your job is to bring them together.",
    },
    brief: [
      {
        es: "El constructor recibe la oportunidad ganada y la tarifa por hora. Guarda la tarifa y prepara en renewal (una propiedad de solo lectura desde fuera) una copia de la ganada, con etapa 'Prospecting' y fecha de cierre un año después.",
        en: "The constructor takes the won opportunity and the hourly rate. It stores the rate and prepares in renewal (a property that is read-only from outside) a copy of the won one, with stage 'Prospecting' and a close date one year later.",
      },
      {
        es: "add(String label, Billable item) añade una línea con el coste del item a la tarifa del presupuesto, reutilizando addLine.",
        en: "add(String label, Billable item) adds a line with the item's cost at the quote's rate, reusing addLine.",
      },
      {
        es: "setDiscount(Discount discount) guarda un descuento cualquiera, de porcentaje o fijo, en un atributo privado.",
        en: "setDiscount(Discount discount) stores any discount, percentage or fixed, in a private attribute.",
      },
      {
        es: "total() aplica el descuento, si lo hay, y después el IVA con PricingUtils. summary() devuelve el total con MoneyFormatter, seguido del estado.",
        en: "total() applies the discount, if there is one, and then VAT with PricingUtils. summary() returns the total with MoneyFormatter, followed by the status.",
      },
      {
        es: "accept() solo funciona con el presupuesto enviado: lo pasa a ACCEPTED y deja el total en el importe de la renovación.",
        en: "accept() only works once the quote has been sent: it moves it to ACCEPTED and leaves the total in the renewal's amount.",
      },
      {
        es: "Debajo: acmeQuote, a 95 la hora, con las horas de implantación (8 horas facturables) y el plan Premium de Laura Gómez, un descuento fijo de fidelidad de 500, enviado y aceptado.",
        en: "Below: acmeQuote, at 95 an hour, with the implementation hours (8 billable hours) and Laura Gómez's Premium plan, a fixed loyalty discount of 500, sent and accepted.",
      },
    ],
    starter: {
      es: `// CASO: el presupuesto de renovación de Northwind Trading
// Ya resuelto (tareas 1-11), cada clase en su archivo de tu org:
//   WorkTicket           cost(Decimal hourlyRate) · implements Billable
//   SupportPlan          new SupportPlan(level), describe(), cost(hourlyRate) · implements Billable
//   PremiumSupportPlan   new PremiumSupportPlan(accountManager) · extends SupportPlan
//   Billable             interfaz: Decimal cost(Decimal hourlyRate)
//   PricingUtils         withVat(amount), applyDiscount(amount, percent)
//   Discount             abstracta: apply(amount), describe() · PercentDiscount, FixedDiscount
//   MoneyFormatter       format(amount), format(amount, currencyCode)
// Tarea 12 de 12 · La entrega: el presupuesto completo, sobre la oportunidad de renovación.

// El presupuesto de la tarea 11: complétalo.
public class RenewalQuote {
    public enum QuoteStatus { DRAFT, SENT, ACCEPTED }

    public class Line {
        public String label { get; private set; }
        public Decimal amount { get; private set; }

        public Line(String label, Decimal amount) {
            this.label = label;
            this.amount = amount;
        }
    }

    public QuoteStatus status { get; private set; }
    public Decimal subtotal { get; private set; }
    private List<Line> lines;

    public RenewalQuote() {
        this.status = QuoteStatus.DRAFT;
        this.subtotal = 0;
        this.lines = new List<Line>();
    }

    public Boolean addLine(String label, Decimal amount) {
        if (!canAdd(amount)) {
            return false;
        }
        lines.add(new Line(label, amount));
        subtotal += amount;
        return true;
    }

    public void markSent() {
        status = QuoteStatus.SENT;
    }

    public List<Line> getLines() {
        return lines.clone();
    }

    public String statusLabel() {
        String text;
        switch on status {
            when DRAFT {
                text = 'Borrador';
            }
            when SENT {
                text = 'Enviado';
            }
            when else {
                text = 'Aceptado';
            }
        }
        return text;
    }

    private Boolean canAdd(Decimal amount) {
        return status == QuoteStatus.DRAFT && amount != null && amount > 0;
    }
}

// Uso: el presupuesto de Acme.
`,
      en: `// CASE: Northwind Trading's renewal quote
// Already solved (tasks 1-11), each class in its own file in your org:
//   WorkTicket           cost(Decimal hourlyRate) · implements Billable
//   SupportPlan          new SupportPlan(level), describe(), cost(hourlyRate) · implements Billable
//   PremiumSupportPlan   new PremiumSupportPlan(accountManager) · extends SupportPlan
//   Billable             interface: Decimal cost(Decimal hourlyRate)
//   PricingUtils         withVat(amount), applyDiscount(amount, percent)
//   Discount             abstract: apply(amount), describe() · PercentDiscount, FixedDiscount
//   MoneyFormatter       format(amount), format(amount, currencyCode)
// Task 12 of 12 · The delivery: the complete quote, on the renewal opportunity.

// The quote from task 11: complete it.
public class RenewalQuote {
    public enum QuoteStatus { DRAFT, SENT, ACCEPTED }

    public class Line {
        public String label { get; private set; }
        public Decimal amount { get; private set; }

        public Line(String label, Decimal amount) {
            this.label = label;
            this.amount = amount;
        }
    }

    public QuoteStatus status { get; private set; }
    public Decimal subtotal { get; private set; }
    private List<Line> lines;

    public RenewalQuote() {
        this.status = QuoteStatus.DRAFT;
        this.subtotal = 0;
        this.lines = new List<Line>();
    }

    public Boolean addLine(String label, Decimal amount) {
        if (!canAdd(amount)) {
            return false;
        }
        lines.add(new Line(label, amount));
        subtotal += amount;
        return true;
    }

    public void markSent() {
        status = QuoteStatus.SENT;
    }

    public List<Line> getLines() {
        return lines.clone();
    }

    public String statusLabel() {
        String text;
        switch on status {
            when DRAFT {
                text = 'Draft';
            }
            when SENT {
                text = 'Sent';
            }
            when else {
                text = 'Accepted';
            }
        }
        return text;
    }

    private Boolean canAdd(Decimal amount) {
        return status == QuoteStatus.DRAFT && amount != null && amount > 0;
    }
}

// Usage: Acme's quote.
`,
    },
    hints: [
      {
        es: "Yo lo vería como montar un proceso de aprobación con piezas que ya existen: no reescribas ninguna clase de las tareas anteriores, úsalas por su nombre. RenewalQuote es la única que cambia: un constructor nuevo, tres atributos y cinco métodos pequeños.",
        en: "I would see it as building an approval process out of pieces that already exist: do not rewrite any class from the earlier tasks, use them by name. RenewalQuote is the only one that changes: a new constructor, three attributes and five small methods.",
      },
      {
        es: "Lo que me ayudó: la renovación sale de won.clone(), como en la tarea 2. add() recibe un Billable y llama a item.cost(hourlyRate) sin saber qué es. El descuento se guarda con el tipo Discount. El IVA y el formato salen de PricingUtils.withVat y MoneyFormatter.format, sin new.",
        en: "What helped me: the renewal comes from won.clone(), as in task 2. add() takes a Billable and calls item.cost(hourlyRate) without knowing what it is. The discount is stored with the Discount type. VAT and formatting come from PricingUtils.withVat and MoneyFormatter.format, with no new.",
      },
      {
        es: "Te dejo el esquema: public RenewalQuote(Opportunity won, Decimal hourlyRate) { this.renewal = won.clone(); … } public Boolean add(String label, Billable item) { return addLine(label, item.cost(hourlyRate)); } public Decimal total() { Decimal net = discount == null ? subtotal : discount.apply(subtotal); return PricingUtils.withVat(net); } public Boolean accept() { si no está enviado → return false; … renewal.Amount = total(); … }",
        en: "Here is the outline: public RenewalQuote(Opportunity won, Decimal hourlyRate) { this.renewal = won.clone(); … } public Boolean add(String label, Billable item) { return addLine(label, item.cost(hourlyRate)); } public Decimal total() { Decimal net = discount == null ? subtotal : discount.apply(subtotal); return PricingUtils.withVat(net); } public Boolean accept() { if not sent → return false; … renewal.Amount = total(); … }",
      },
    ],
    solution: {
      es: `public class RenewalQuote {
    public enum QuoteStatus { DRAFT, SENT, ACCEPTED }

    public class Line {
        public String label { get; private set; }
        public Decimal amount { get; private set; }

        public Line(String label, Decimal amount) {
            this.label = label;
            this.amount = amount;
        }
    }

    public QuoteStatus status { get; private set; }
    public Decimal subtotal { get; private set; }
    public Opportunity renewal { get; private set; }
    private List<Line> lines;
    private Decimal hourlyRate;
    private Discount discount;

    public RenewalQuote(Opportunity won, Decimal hourlyRate) {
        this.renewal = won.clone();
        this.renewal.StageName = 'Prospecting';
        this.renewal.CloseDate = won.CloseDate.addYears(1);
        this.hourlyRate = hourlyRate;
        this.status = QuoteStatus.DRAFT;
        this.subtotal = 0;
        this.lines = new List<Line>();
    }

    public Boolean add(String label, Billable item) {
        return addLine(label, item.cost(hourlyRate));
    }

    public Boolean addLine(String label, Decimal amount) {
        if (!canAdd(amount)) {
            return false;
        }
        lines.add(new Line(label, amount));
        subtotal += amount;
        return true;
    }

    public void setDiscount(Discount discount) {
        this.discount = discount;
    }

    public Decimal total() {
        Decimal net = discount == null ? subtotal : discount.apply(subtotal);
        return PricingUtils.withVat(net);
    }

    public String summary() {
        return MoneyFormatter.format(total()) + ' · ' + statusLabel();
    }

    public void markSent() {
        status = QuoteStatus.SENT;
    }

    public Boolean accept() {
        if (status != QuoteStatus.SENT) {
            return false;
        }
        status = QuoteStatus.ACCEPTED;
        renewal.Amount = total();
        return true;
    }

    public List<Line> getLines() {
        return lines.clone();
    }

    public String statusLabel() {
        String text;
        switch on status {
            when DRAFT {
                text = 'Borrador';
            }
            when SENT {
                text = 'Enviado';
            }
            when else {
                text = 'Aceptado';
            }
        }
        return text;
    }

    private Boolean canAdd(Decimal amount) {
        return status == QuoteStatus.DRAFT && amount != null && amount > 0;
    }
}

// Uso
Opportunity won = new Opportunity(
    Name = 'Acme · 2026',
    StageName = 'Closed Won',
    Amount = 50000,
    CloseDate = Date.newInstance(2026, 12, 31)
);
RenewalQuote acmeQuote = new RenewalQuote(won, 95);

WorkTicket setup = new WorkTicket();
setup.subject = 'Configuración de CPQ';
setup.hoursSpent = 8;
setup.isBillable = true;
PremiumSupportPlan premium = new PremiumSupportPlan('Laura Gómez');

acmeQuote.add(setup.subject, setup);          // 760
acmeQuote.add(premium.describe(), premium);   // 3800
acmeQuote.setDiscount(new FixedDiscount('Fidelidad', 500));
acmeQuote.markSent();
acmeQuote.accept();

System.debug(acmeQuote.summary());        // EUR 4912.60 · Aceptado
System.debug(acmeQuote.renewal.Amount);   // 4912.60`,
      en: `public class RenewalQuote {
    public enum QuoteStatus { DRAFT, SENT, ACCEPTED }

    public class Line {
        public String label { get; private set; }
        public Decimal amount { get; private set; }

        public Line(String label, Decimal amount) {
            this.label = label;
            this.amount = amount;
        }
    }

    public QuoteStatus status { get; private set; }
    public Decimal subtotal { get; private set; }
    public Opportunity renewal { get; private set; }
    private List<Line> lines;
    private Decimal hourlyRate;
    private Discount discount;

    public RenewalQuote(Opportunity won, Decimal hourlyRate) {
        this.renewal = won.clone();
        this.renewal.StageName = 'Prospecting';
        this.renewal.CloseDate = won.CloseDate.addYears(1);
        this.hourlyRate = hourlyRate;
        this.status = QuoteStatus.DRAFT;
        this.subtotal = 0;
        this.lines = new List<Line>();
    }

    public Boolean add(String label, Billable item) {
        return addLine(label, item.cost(hourlyRate));
    }

    public Boolean addLine(String label, Decimal amount) {
        if (!canAdd(amount)) {
            return false;
        }
        lines.add(new Line(label, amount));
        subtotal += amount;
        return true;
    }

    public void setDiscount(Discount discount) {
        this.discount = discount;
    }

    public Decimal total() {
        Decimal net = discount == null ? subtotal : discount.apply(subtotal);
        return PricingUtils.withVat(net);
    }

    public String summary() {
        return MoneyFormatter.format(total()) + ' · ' + statusLabel();
    }

    public void markSent() {
        status = QuoteStatus.SENT;
    }

    public Boolean accept() {
        if (status != QuoteStatus.SENT) {
            return false;
        }
        status = QuoteStatus.ACCEPTED;
        renewal.Amount = total();
        return true;
    }

    public List<Line> getLines() {
        return lines.clone();
    }

    public String statusLabel() {
        String text;
        switch on status {
            when DRAFT {
                text = 'Draft';
            }
            when SENT {
                text = 'Sent';
            }
            when else {
                text = 'Accepted';
            }
        }
        return text;
    }

    private Boolean canAdd(Decimal amount) {
        return status == QuoteStatus.DRAFT && amount != null && amount > 0;
    }
}

// Usage
Opportunity won = new Opportunity(
    Name = 'Acme · 2026',
    StageName = 'Closed Won',
    Amount = 50000,
    CloseDate = Date.newInstance(2026, 12, 31)
);
RenewalQuote acmeQuote = new RenewalQuote(won, 95);

WorkTicket setup = new WorkTicket();
setup.subject = 'CPQ setup';
setup.hoursSpent = 8;
setup.isBillable = true;
PremiumSupportPlan premium = new PremiumSupportPlan('Laura Gómez');

acmeQuote.add(setup.subject, setup);          // 760
acmeQuote.add(premium.describe(), premium);   // 3800
acmeQuote.setDiscount(new FixedDiscount('Loyalty', 500));
acmeQuote.markSent();
acmeQuote.accept();

System.debug(acmeQuote.summary());        // EUR 4912.60 · Accepted
System.debug(acmeQuote.renewal.Amount);   // 4912.60`,
    },
    checks: [
      {
        id: "m05-l12-c1",
        label: {
          es: "El constructor recibe la oportunidad ganada y la tarifa, y la renovación es una copia",
          en: "The constructor takes the won opportunity and the rate, and the renewal is a copy",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+RenewalQuote\\s*\\(\\s*Opportunity\\s+\\w+\\s*,\\s*Decimal\\s+hourlyRate\\s*\\)" },
            { op: "match", pattern: "renewal\\s*=\\s*\\w+\\.clone\\s*\\(\\s*\\)\\s*;" },
            { op: "match", pattern: "renewal\\.StageName\\s*=\\s*'Prospecting'" },
            { op: "match", pattern: "renewal\\.CloseDate\\s*=\\s*\\w+\\.CloseDate\\.addYears\\s*\\(\\s*1\\s*\\)" },
            { op: "match", pattern: "this\\.hourlyRate\\s*=\\s*hourlyRate\\s*;" },
          ],
        },
        onFail: {
          es: "public RenewalQuote(Opportunity won, Decimal hourlyRate) { this.renewal = won.clone(); this.renewal.StageName = 'Prospecting'; this.renewal.CloseDate = won.CloseDate.addYears(1); this.hourlyRate = hourlyRate; … }",
          en: "public RenewalQuote(Opportunity won, Decimal hourlyRate) { this.renewal = won.clone(); this.renewal.StageName = 'Prospecting'; this.renewal.CloseDate = won.CloseDate.addYears(1); this.hourlyRate = hourlyRate; … }",
        },
        otter: {
          es: "La renovación nace del botón «Clonar», como en la tarea 2: this.renewal = won.clone();, con etapa 'Prospecting' y cierre un año después. Y guarda la tarifa con this.hourlyRate = hourlyRate;",
          en: "The renewal is born from the «Clone» button, as in task 2: this.renewal = won.clone();, with stage 'Prospecting' and a close date one year later. And store the rate with this.hourlyRate = hourlyRate;",
        },
      },
      {
        id: "m05-l12-c2",
        label: {
          es: "renewal se lee desde fuera, pero solo lo asigna el presupuesto",
          en: "renewal can be read from outside, but only the quote assigns it",
        },
        rule: { op: "match", pattern: "public\\s+Opportunity\\s+renewal\\s*\\{\\s*get\\s*;\\s*private\\s+set\\s*;\\s*\\}" },
        onFail: {
          es: "public Opportunity renewal { get; private set; }",
          en: "public Opportunity renewal { get; private set; }",
        },
        otter: {
          es: "Un campo de solo lectura en el layout: public Opportunity renewal { get; private set; }. Desde fuera se ve la renovación, pero nadie la sustituye por otra.",
          en: "A read-only field on the layout: public Opportunity renewal { get; private set; }. From outside the renewal can be seen, but nobody swaps it for another.",
        },
      },
      {
        id: "m05-l12-c3",
        label: {
          es: "add() acepta cualquier Billable y reutiliza addLine",
          en: "add() accepts any Billable and reuses addLine",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+Boolean\\s+add\\s*\\(\\s*String\\s+\\w+\\s*,\\s*Billable\\s+\\w+\\s*\\)" },
            { op: "match", pattern: "return\\s+(this\\.)?addLine\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\.cost\\s*\\(\\s*(this\\.)?hourlyRate\\s*\\)\\s*\\)\\s*;" },
          ],
        },
        onFail: {
          es: "public Boolean add(String label, Billable item) { return addLine(label, item.cost(hourlyRate)); }",
          en: "public Boolean add(String label, Billable item) { return addLine(label, item.cost(hourlyRate)); }",
        },
        otter: {
          es: "add() solo conoce el contrato: public Boolean add(String label, Billable item) { return addLine(label, item.cost(hourlyRate)); }. Horas, soporte o una formación futura entran por la misma puerta, y addLine sigue validando.",
          en: "add() only knows the contract: public Boolean add(String label, Billable item) { return addLine(label, item.cost(hourlyRate)); }. Hours, support or a future training course come in through the same door, and addLine keeps validating.",
        },
      },
      {
        id: "m05-l12-c4",
        label: {
          es: "El descuento se guarda con el tipo abstracto Discount",
          en: "The discount is stored with the abstract Discount type",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "private\\s+Discount\\s+discount\\s*;" },
            { op: "match", pattern: "public\\s+void\\s+setDiscount\\s*\\(\\s*Discount\\s+\\w+\\s*\\)" },
            { op: "match", pattern: "this\\.discount\\s*=\\s*\\w+\\s*;" },
          ],
        },
        onFail: {
          es: "private Discount discount; y public void setDiscount(Discount discount) { this.discount = discount; }. Vale cualquier hija: porcentaje o fijo.",
          en: "private Discount discount; and public void setDiscount(Discount discount) { this.discount = discount; }. Any child will do: percentage or fixed.",
        },
        otter: {
          es: "Como Activity, que nunca creas a secas: el atributo es de tipo Discount y en él cabe cualquier hija. private Discount discount;, con public void setDiscount(Discount discount).",
          en: "Like Activity, which you never create on its own: the attribute is of type Discount and any child fits in it. private Discount discount;, with public void setDiscount(Discount discount).",
        },
      },
      {
        id: "m05-l12-c5",
        label: {
          es: "total() aplica el descuento y el IVA con PricingUtils, sin new",
          en: "total() applies the discount and VAT with PricingUtils, with no new",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+Decimal\\s+total\\s*\\(\\s*\\)" },
            { op: "match", pattern: "discount\\.apply\\s*\\(\\s*(this\\.)?subtotal\\s*\\)" },
            { op: "match", pattern: "PricingUtils\\.withVat\\s*\\(" },
            { op: "absent", pattern: "new\\s+PricingUtils" },
          ],
        },
        onFail: {
          es: "public Decimal total() { Decimal net = discount == null ? subtotal : discount.apply(subtotal); return PricingUtils.withVat(net); }",
          en: "public Decimal total() { Decimal net = discount == null ? subtotal : discount.apply(subtotal); return PricingUtils.withVat(net); }",
        },
        otter: {
          es: "Primero el descuento, si lo hay, y después el IVA de siempre, el de la clase de utilidades, que se usa sin new: discount.apply(subtotal) y PricingUtils.withVat(net).",
          en: "First the discount, if there is one, and then the usual VAT, from the utility class, which is used with no new: discount.apply(subtotal) and PricingUtils.withVat(net).",
        },
      },
      {
        id: "m05-l12-c6",
        label: {
          es: "summary() presenta el total con MoneyFormatter y el estado",
          en: "summary() presents the total with MoneyFormatter and the status",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+String\\s+summary\\s*\\(\\s*\\)" },
            { op: "match", pattern: "MoneyFormatter\\.format\\s*\\(\\s*(this\\.)?total\\s*\\(\\s*\\)\\s*\\)" },
            { op: "count", pattern: "statusLabel\\s*\\(\\s*\\)", min: 2 },
          ],
        },
        onFail: {
          es: "public String summary() { return MoneyFormatter.format(total()) + ' · ' + statusLabel(); }",
          en: "public String summary() { return MoneyFormatter.format(total()) + ' · ' + statusLabel(); }",
        },
        otter: {
          es: "El formato de Finanzas ya existe, y su versión corta pone EUR por ti: return MoneyFormatter.format(total()) + ' · ' + statusLabel();",
          en: "Finance's format already exists, and its short version adds EUR for you: return MoneyFormatter.format(total()) + ' · ' + statusLabel();",
        },
      },
      {
        id: "m05-l12-c7",
        label: {
          es: "accept() exige el envío, pasa a ACCEPTED y deja el total en la renovación",
          en: "accept() requires the quote to be sent, moves to ACCEPTED and leaves the total on the renewal",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+(Boolean|void)\\s+accept\\s*\\(\\s*\\)" },
            { op: "match", pattern: "status\\s*(!=|==)\\s*QuoteStatus\\.SENT" },
            { op: "match", pattern: "status\\s*=\\s*QuoteStatus\\.ACCEPTED\\s*;" },
            { op: "match", pattern: "renewal\\.Amount\\s*=\\s*(this\\.)?total\\s*\\(\\s*\\)\\s*;" },
          ],
        },
        onFail: {
          es: "public Boolean accept() { if (status != QuoteStatus.SENT) { return false; } status = QuoteStatus.ACCEPTED; renewal.Amount = total(); return true; }",
          en: "public Boolean accept() { if (status != QuoteStatus.SENT) { return false; } status = QuoteStatus.ACCEPTED; renewal.Amount = total(); return true; }",
        },
        otter: {
          es: "Aceptar es como cerrar una aprobación: solo vale si el presupuesto ya se envió (status != QuoteStatus.SENT → false). Después, status = QuoteStatus.ACCEPTED; y el importe acordado pasa a la oportunidad: renewal.Amount = total();",
          en: "Accepting is like closing an approval: it only counts if the quote has already been sent (status != QuoteStatus.SENT → false). Then status = QuoteStatus.ACCEPTED; and the agreed amount goes onto the opportunity: renewal.Amount = total();",
        },
      },
      {
        id: "m05-l12-c8",
        label: {
          es: "El uso monta el presupuesto de Acme: horas, plan Premium y descuento, enviado y aceptado",
          en: "The usage builds Acme's quote: hours, Premium plan and discount, sent and accepted",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "RenewalQuote\\s+acmeQuote\\s*=\\s*new\\s+RenewalQuote\\s*\\(\\s*\\w+\\s*,\\s*95\\s*\\)" },
            { op: "match", pattern: "new\\s+WorkTicket\\s*\\(\\s*\\)" },
            { op: "match", pattern: "new\\s+PremiumSupportPlan\\s*\\(" },
            { op: "count", pattern: "acmeQuote\\.add\\s*\\(", min: 2 },
            { op: "match", pattern: "acmeQuote\\.setDiscount\\s*\\(\\s*new\\s+(FixedDiscount|PercentDiscount)\\s*\\(" },
            { op: "match", pattern: "acmeQuote\\.markSent\\s*\\(\\s*\\)[\\s\\S]*acmeQuote\\.accept\\s*\\(\\s*\\)" },
          ],
        },
        onFail: {
          es: "RenewalQuote acmeQuote = new RenewalQuote(won, 95); dos acmeQuote.add(…) (las horas y el plan Premium), acmeQuote.setDiscount(new FixedDiscount('Fidelidad', 500)); y después acmeQuote.markSent(); y acmeQuote.accept();",
          en: "RenewalQuote acmeQuote = new RenewalQuote(won, 95); two acmeQuote.add(…) calls (the hours and the Premium plan), acmeQuote.setDiscount(new FixedDiscount('Loyalty', 500)); and then acmeQuote.markSent(); and acmeQuote.accept();",
        },
        otter: {
          es: "Es la prueba de punta a punta, como probar un proceso de aprobación entero: crea acmeQuote a 95 la hora, añade las horas y el plan Premium, el descuento de fidelidad, envíalo y acéptalo.",
          en: "It is the end-to-end test, like trying out a whole approval process: create acmeQuote at 95 an hour, add the hours and the Premium plan, the loyalty discount, send it and accept it.",
        },
        onPass: {
          es: "Once piezas hechas por separado, un solo presupuesto: EUR 4912.60, ya en la renovación de Acme.",
          en: "Eleven pieces made separately, one single quote: EUR 4912.60, already on Acme's renewal.",
        },
      },
    ],
    rubric: [
      {
        es: "Guarda las clases en tu Developer Org, cada una en su archivo y en este orden: Billable, WorkTicket, SupportPlan, PremiumSupportPlan, PricingUtils, Discount y sus dos hijas, MoneyFormatter y RenewalQuote. Ejecuta el uso en Execute Anonymous: ¿el log dice EUR 4912.60 · Aceptado?",
        en: "Save the classes in your Developer Org, each in its own file and in this order: Billable, WorkTicket, SupportPlan, PremiumSupportPlan, PricingUtils, Discount and its two children, MoneyFormatter and RenewalQuote. Run the usage in Execute Anonymous: does the log say EUR 4912.60 · Accepted?",
      },
      {
        es: "renewal es { get; private set; } y aun así accept() cambia su importe. ¿Qué protege exactamente private set: qué oportunidad es, o sus campos?",
        en: "renewal is { get; private set; } and yet accept() changes its amount. What exactly does private set protect: which opportunity it is, or its fields?",
      },
      {
        es: "Si mañana Ventas quiere cobrar una formación, ¿qué clases tocas y cuáles no?",
        en: "If tomorrow Sales wants to charge for a training course, which classes do you touch and which do you not?",
      },
    ],
    outro: {
      es: "¡Entregaste el presupuesto de renovación de Northwind! Las piezas de once tareas (clases, constructores, static, propiedades, herencia, abstractas, sobrecarga, interfaz y enum) trabajan juntas sin que ninguna sepa cómo está hecha la otra: así es el código de una org bien diseñada. En el Módulo 6 llegan los triggers: Northwind migra sus flows a Apex, y lo que aprendiste aquí mantendrá ese código ordenado.",
      en: "You delivered Northwind's renewal quote! The pieces from eleven tasks (classes, constructors, static, properties, inheritance, abstract classes, overloading, interface and enum) work together without any of them knowing how the others are built: that is what the code of a well-designed org looks like. Module 6 brings triggers: Northwind migrates its flows to Apex, and what you learned here will keep that code tidy.",
    },
    voice: "otter",
  },
};
