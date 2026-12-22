import type { Lesson } from "@/lib/types";

export const l01Variables: Lesson = {
  id: "m01-l01",
  slug: "variables",
  n: 1,
  kind: "lesson",
  minutes: 28,
  warmup: {
    title: { es: "Antes de empezar, una de Admin", en: "Before we start, an Admin one" },
    prompt: {
      es: "Cuando creas un campo nuevo en Object Manager, ¿qué es lo primero que Salesforce te obliga a elegir?",
      en: "When you create a new field in Object Manager, what is the first thing Salesforce makes you choose?",
    },
    options: [
      { es: "El nombre de API", en: "The API name" },
      { es: "El tipo de dato", en: "The data type" },
      { es: "El formato de página", en: "The page layout" },
    ],
    answer: 1,
    explain: {
      es: "El tipo va primero, antes que el nombre. En Apex pasa exactamente lo mismo, y es la idea de toda esta lección.",
      en: "The type comes first, before the name. Exactly the same happens in Apex, and it is the idea behind this whole lesson.",
    },
  },
  title: { es: "Variables y tipos de dato", en: "Variables and data types" },
  summary: {
    es: "Una variable es un espacio con nombre donde tu código guarda un dato mientras se ejecuta. Aprende a declararla y a elegir su tipo: Integer, Decimal, Boolean e Id.",
    en: "A variable is a named space where your code keeps a piece of data while it runs. Learn to declare one and pick its type: Integer, Decimal, Boolean and Id.",
  },
  analogy: {
    es: "Crear un campo: primero eliges el tipo (Number, Currency, Checkbox) y luego el nombre",
    en: "Creating a field: first you pick the type (Number, Currency, Checkbox), then the name",
  },
  objectives: [
    { es: "Explicar qué es una variable y en qué se diferencia de un campo.", en: "Explain what a variable is and how it differs from a field." },
    { es: "Declarar una variable eligiendo el tipo antes que el valor.", en: "Declare a variable by choosing the type before the value." },
    { es: "Nombrar variables como las nombra un equipo de desarrollo real.", en: "Name variables the way a real development team names them." },
    {
      es: "Elegir entre Integer, Long, Decimal y Double a partir del dato, no por costumbre.",
      en: "Choose between Integer, Long, Decimal and Double from the data, not from habit.",
    },
    { es: "Entender por qué una división entre enteros pierde los decimales.", en: "Understand why dividing two integers loses the decimals." },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "Una variable es un espacio con nombre donde tu código guarda un dato mientras se ejecuta. Imagínala como una caja con etiqueta: guardas algo dentro y, más adelante, lo pides por su nombre en lugar de volver a escribirlo.",
        en: "A variable is a named space where your code keeps a piece of data while it runs. Picture a labelled box: you put something in and, later on, you ask for it by name instead of writing it out again.",
      },
    },
    {
      type: "code",
      code: {
        es: `// Guarda 20 en la caja maxDiscount
Integer maxDiscount = 20;

// La pide por su nombre: también vale 20
Integer approvedDiscount = maxDiscount;`,
        en: `// Keeps 20 in the box maxDiscount
Integer maxDiscount = 20;

// Asks for it by name: also 20
Integer approvedDiscount = maxDiscount;`,
      },
      caption: {
        es: "Para eso sirve: si el descuento cambia, lo cambias en un solo sitio, y el resto del código usa el valor nuevo al leer la variable.",
        en: "That is what it is for: if the discount changes, you change it in one place, and the rest of the code gets the new value by reading the variable.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Ya las usaste: las variables de Flow", en: "You already used them: Flow variables" },
      text: {
        es: "Si creaste un recurso de tipo Variable en Flow Builder, ya conoces la idea: le das nombre y tipo de dato, guardas ahí un valor con un Assignment, lo usas más adelante y, cuando el flow termina, desaparece. Una variable de Apex funciona igual. Es un paralelo simplificado, porque Apex tiene más reglas sobre dónde se puede usar cada variable, que verás en módulos posteriores.",
        en: "If you have created a Variable resource in Flow Builder, you know the idea: you give it a name and a data type, keep a value there with an Assignment, use it later and, when the flow ends, it is gone. An Apex variable works the same way. This is a simplified parallel, because Apex has more rules about where each variable can be used, which later modules cover.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Una variable no es un campo", en: "A variable is not a field" },
    },
    {
      type: "table",
      head: [
        { es: "", en: "" },
        { es: "Campo", en: "Field" },
        { es: "Variable", en: "Variable" },
      ],
      rows: [
        [
          { es: "Dónde vive", en: "Where it lives" },
          { es: "En la base de datos", en: "In the database" },
          { es: "En la memoria, mientras corre el código", en: "In memory, while the code runs" },
        ],
        [
          { es: "Cuánto dura", en: "How long it lasts" },
          { es: "Hasta que alguien lo cambie", en: "Until someone changes it" },
          { es: "Desaparece cuando el código termina", en: "It is gone when the code ends" },
        ],
        [
          { es: "Quién lo ve", en: "Who sees it" },
          { es: "Los usuarios, en el registro", en: "Users, on the record" },
          { es: "Solo tu código", en: "Only your code" },
        ],
      ],
    },
    {
      type: "h",
      text: { es: "Las cuatro partes de una declaración", en: "The four parts of a declaration" },
    },
    {
      type: "p",
      text: {
        es: "Una declaración completa tiene el tipo, el nombre, el signo igual y el valor. Y termina en punto y coma, que en Apex significa «esta instrucción se ha acabado».",
        en: "A complete declaration has the type, the name, an equals sign and the value. And it ends in a semicolon, which in Apex means “this instruction is finished”.",
      },
    },
    {
      type: "diagram",
      id: "m01-variable-anatomy",
      caption: {
        es: "Cada parte responde a una pregunta distinta. Si te falta una, el código no compila.",
        en: "Each part answers a different question. Miss one and the code does not compile.",
      },
    },
    {
      type: "scene3d",
      id: "m01-3d-variable",
      caption: { es: "Mete un valor en la caja: solo entra si es del tipo de la etiqueta.", en: "Put a value in the box: it only goes in if it matches the label's type." },
    },
    {
      type: "code",
      code: {
        es: `// Declaración con valor inicial
Integer maxDiscount = 20;

// Declarar ahora, asignar después
String accountName;
accountName = 'Acme Corp';

// Reasignar: la caja es la misma, el contenido cambia
maxDiscount = 25;`,
        en: `// Declaration with an initial value
Integer maxDiscount = 20;

// Declare now, assign later
String accountName;
accountName = 'Acme Corp';

// Reassign: same box, different contents
maxDiscount = 25;`,
      },
      caption: {
        es: "El tipo solo se escribe la primera vez. Repetirlo al reasignar es un error de compilación.",
        en: "The type is written only the first time. Repeating it when reassigning is a compile error.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Declarar y asignar no son lo mismo", en: "Declaring and assigning are not the same" },
      text: {
        es: "Declarar es crear la caja. Asignar es meter algo dentro. Puedes declarar sin asignar (la variable existe y está vacía), pero no puedes asignar a algo que no has declarado: Apex no crea variables sobre la marcha.",
        en: "Declaring creates the box. Assigning puts something in it. You can declare without assigning (the variable exists and is empty), but you cannot assign to something you never declared: Apex does not invent variables on the fly.",
      },
    },
    {
      type: "h",
      text: { es: "El tipo es una promesa", en: "The type is a promise" },
    },
    {
      type: "p",
      text: {
        es: "Cuando escribes Integer delante de un nombre, le estás prometiendo a la plataforma que ahí solo habrá números enteros. Si más adelante intentas meter texto, el código ni siquiera llega a ejecutarse: falla al [[compilar]], igual que Salesforce te impide guardar «N/A» en un campo Number.",
        en: "When you write Integer before a name, you are promising the platform that only whole numbers will live there. If you later try to put text in, the code never even runs: it fails to [[compilar|compile]], just as Salesforce refuses to save “N/A” into a Number field.",
      },
    },
    {
      type: "h",
      text: { es: "Cómo se nombran las variables", en: "How variables are named" },
    },
    {
      type: "table",
      head: [
        { es: "Escribe esto", en: "Write this" },
        { es: "No esto", en: "Not this" },
        { es: "Por qué", en: "Why" },
      ],
      rows: [
        [
          { es: "totalAmount", en: "totalAmount" },
          { es: "ta / x / temp", en: "ta / x / temp" },
          { es: "El nombre es la documentación que nunca se desactualiza.", en: "The name is the one piece of documentation that never goes stale." },
        ],
        [
          { es: "isActive", en: "isActive" },
          { es: "active", en: "active" },
          { es: "Un Boolean se lee mejor como una pregunta de sí/no.", en: "A Boolean reads better as a yes/no question." },
        ],
        [
          { es: "accountName", en: "accountName" },
          { es: "AccountName", en: "AccountName" },
          { es: "La inicial mayúscula se reserva para clases y objetos.", en: "A leading capital is reserved for classes and objects." },
        ],
      ],
    },
    {
      type: "h",
      text: { es: "Variables que no cambian", en: "Variables that never change" },
    },
    {
      type: "p",
      text: {
        es: "Si un valor no debe cambiar nunca (un porcentaje fijo, un nombre de estado), se declara con final. Es el equivalente a un campo de solo lectura: intentar reasignarlo es un error de compilación, no una sorpresa en ejecución.",
        en: "If a value must never change — a fixed percentage, a status name — declare it final. It is the equivalent of a read-only field: trying to reassign it is a compile error, not a runtime surprise.",
      },
    },
    {
      type: "code",
      code: {
        es: `final Integer MAX_RETRIES = 3;
MAX_RETRIES = 5;   // ❌ no compila: es final`,
        en: `final Integer MAX_RETRIES = 3;
MAX_RETRIES = 5;   // ❌ does not compile: it is final`,
      },
      caption: {
        es: "Las constantes se escriben en MAYÚSCULAS_CON_GUIONES para que se vean de lejos.",
        en: "Constants are written in UPPER_SNAKE_CASE so they stand out at a glance.",
      },
    },
    {
      type: "h",
      text: { es: "Qué tipo elegir: contar, dinero y sí o no", en: "Which type to pick: counts, money and yes or no" },
    },
    {
      type: "diagram",
      id: "m01-number-types",
      caption: {
        es: "La pregunta no es «¿es un número?», sino «¿qué clase de número y para qué?».",
        en: "The question is not “is it a number?” but “what kind of number, and what for?”.",
      },
    },
    {
      type: "h",
      text: { es: "Integer y Long: contar cosas", en: "Integer and Long: counting things" },
    },
    {
      type: "p",
      text: {
        es: "Integer guarda números enteros entre unos -2.100 millones y +2.100 millones. Sirve para todo lo que se cuenta en unidades: contactos, días, intentos, posiciones. Cuando ese rango se queda corto (milisegundos desde 1970, identificadores de un sistema externo) se usa Long, que se escribe con una L al final.",
        en: "Integer holds whole numbers between roughly -2.1 billion and +2.1 billion. It covers everything counted in units: contacts, days, attempts, positions. When that range is not enough — milliseconds since 1970, identifiers from an external system — you use Long, written with a trailing L.",
      },
    },
    {
      type: "code",
      code: {
        es: `Integer daysOpen = 47;
Long externalRecordId = 9000000000L;   // la L es obligatoria`,
        en: `Integer daysOpen = 47;
Long externalRecordId = 9000000000L;   // the L is mandatory`,
      },
    },
    {
      type: "h",
      text: { es: "Decimal: el tipo del dinero", en: "Decimal: the money type" },
    },
    {
      type: "p",
      text: {
        es: "Decimal guarda decimales de forma exacta, cifra a cifra. Es el tipo que Salesforce te devuelve cuando lees un campo Currency, y es el único en el que deberías pensar cuando hay importes de por medio. Double también guarda decimales, pero de forma aproximada, en [[binario]]: perfecto para cálculos científicos y pésimo para facturas.",
        en: "Decimal stores decimals exactly, digit by digit. It is the type Salesforce hands you when you read a Currency field, and the only one you should consider when money is involved. Double also stores decimals, but approximately, in [[binario|binary]]: perfect for scientific maths and terrible for invoices.",
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Por qué Double y el dinero no se llevan bien", en: "Why Double and money do not get along" },
      text: {
        es: "Un Double guarda 0,1 como «lo más cerca de 0,1 que se puede llegar en binario». Sumando muchos de esos «casi» acabas con un total que se desvía un céntimo, y ese céntimo aparece en un informe que alguien firma. Decimal no tiene ese problema porque guarda el número tal cual lo escribiste.",
        en: "A Double stores 0.1 as “the closest thing to 0.1 binary can reach”. Add enough of those near-misses and the total drifts by a cent — and that cent shows up in a report someone signs. Decimal has no such problem, because it stores the number exactly as you wrote it.",
      },
    },
    {
      type: "code",
      code: {
        es: `Decimal unitPrice = 19.99;
Decimal taxRate = 0.21;
Decimal total = unitPrice * 3;    // 59.97, exacto

Double temperature = 36.6;        // medición, no dinero`,
        en: `Decimal unitPrice = 19.99;
Decimal taxRate = 0.21;
Decimal total = unitPrice * 3;    // 59.97, exact

Double temperature = 36.6;        // a measurement, not money`,
      },
    },
    {
      type: "h",
      text: { es: "La trampa de la división entre enteros", en: "The integer division trap" },
    },
    {
      type: "p",
      text: {
        es: "Cuando divides dos Integer, Apex responde con un Integer: se queda con la parte entera y tira los decimales sin avisar. No redondea, corta. Es un error muy común en quien viene de fórmulas, donde 7/2 siempre da 3,5.",
        en: "When you divide two Integers, Apex answers with an Integer: it keeps the whole part and throws the decimals away without warning. It does not round, it truncates. This is the number-one gotcha for anyone coming from formulas, where 7/2 always gives 3.5.",
      },
    },
    {
      type: "code",
      code: {
        es: `Integer won = 7;
Integer total = 2;

Decimal ratioA = won / total;                   // 3   ← ya se perdió antes de guardar
Decimal ratioB = Decimal.valueOf(won) / total;  // 3.5 ← uno de los dos es Decimal`,
        en: `Integer won = 7;
Integer total = 2;

Decimal ratioA = won / total;                   // 3   ← lost before it was ever stored
Decimal ratioB = Decimal.valueOf(won) / total;  // 3.5 ← one of the two is a Decimal`,
      },
      caption: {
        es: "Declarar el resultado como Decimal no salva nada: la división ya ocurrió entre enteros. Convertir uno de los dos antes de dividir tiene nombre (conversión de tipos) y está en la lección 4; por ahora quédate con el síntoma.",
        en: "Declaring the result as a Decimal saves nothing: the division already happened between integers. Converting one operand before dividing has a name — type conversion — and it is in lesson 4; for now, just note the symptom.",
      },
    },
    {
      type: "h",
      text: { es: "Boolean: el checkbox, con un matiz", en: "Boolean: the checkbox, with a twist" },
    },
    {
      type: "p",
      text: {
        es: "Boolean guarda true o false, igual que un checkbox. El matiz es que un Boolean declarado y no asignado no vale false: vale [[null]], que es un tercer estado («no se sabe») del que hablaremos en detalle más adelante. Un checkbox en la base de datos nunca está vacío; una variable Boolean en memoria sí puede estarlo.",
        en: "Boolean holds true or false, like a checkbox. The twist is that a Boolean that was declared but never assigned is not false: it is [[null]], a third state meaning “unknown”, which gets its own sub-lesson later. A checkbox in the database is never empty; a Boolean variable in memory can be.",
      },
    },
    {
      type: "code",
      code: {
        es: `Boolean isRenewal = true;
Boolean hasDiscount;        // null, no false`,
        en: `Boolean isRenewal = true;
Boolean hasDiscount;        // null, not false`,
      },
    },
    {
      type: "h",
      text: { es: "Id: el tipo que solo existe aquí", en: "Id: the type that only exists here" },
    },
    {
      type: "p",
      text: {
        es: "Id guarda el identificador de un registro: esa cadena de 15 o 18 caracteres que ves en la URL cuando abres una cuenta. Podrías guardarlo en un String y funcionaría, pero al declararlo como Id la plataforma valida el formato por ti y rechaza una cadena inventada en el momento de asignarla.",
        en: "Id holds a record identifier: that 15- or 18-character string you see in the URL when you open an account. You could keep it in a String and it would work, but declaring it as an Id makes the platform validate the format for you and reject a made-up string the moment you assign it.",
      },
    },
    {
      type: "h",
      text: { es: "Cómo vamos a trabajar: un solo caso, troceado", en: "How we will work: one case, cut into pieces" },
    },
    {
      type: "p",
      text: {
        es: "Los talleres de este módulo no son seis ejercicios sueltos: son un mismo encargo real, partido en seis trozos, como hace un desarrollador al salir de una reunión con Ventas. Cada taller empieza donde acabó el anterior, y en el checkpoint verás el problema entero por primera vez y descubrirás que ya lo habías resuelto por partes.",
        en: "This module's workshops are not six separate exercises: they are one real assignment cut into six pieces, the way a developer works after a meeting with Sales. Each workshop starts where the previous one ended, and at the checkpoint you will see the whole problem for the first time and find you had already solved it piece by piece.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El encargo de Ventas, tal cual lo dijeron", en: "The Sales request, word for word" },
      text: {
        es: "Vengo de la reunión con Ventas y esto es lo que pidieron, tal cual: «Para la campaña de renovaciones de primavera queremos una ficha por oportunidad que nos diga: de qué cuenta es y con el nombre bien escrito, cuánto vale con impuestos y si necesita aprobación, cuándo se firmó y cuántos días faltan para la renovación, en qué región cae el cliente (y si no la sabemos, que ponga algo), qué cuota tiene esa región, y todo listo para mostrarlo en pantalla». A mí también me asustó la primera vez. Entero, todavía no lo puedes escribir: te faltan cuatro lecciones. Pero el primer trozo sí, y lo hacemos juntos.",
        en: "I have just come out of the meeting with Sales, and this is what they asked for, word for word: «For the spring renewals campaign we want a sheet per opportunity telling us which account it belongs to, with the name spelled properly, what it is worth with tax and whether it needs approval, when it was signed and how many days are left until renewal, which region the customer falls in — and if we don't know, show something —, what quota that region has, and all of it ready to show on screen». It scared me the first time too. You cannot write all of it yet: four lessons are still missing. But the first piece you can, and we will do it together.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿en qué se diferencia una variable de un campo? ¿Qué tipo eliges para el importe de una factura, y qué le pasa a 7/2 si los dos son Integer?",
        en: "Without looking up: how does a variable differ from a field? Which type do you pick for an invoice amount, and what happens to 7/2 when both are Integers?",
      },
    },
  ],
  quiz: [
    {
      id: "m01-l01-q6",
      kind: "single",
      prompt: { es: "¿Qué pasa con el valor de una variable cuando el código termina de ejecutarse?", en: "What happens to a variable's value when the code finishes running?" },
      options: [
        { es: "Desaparece, salvo que lo hayas guardado en otro sitio, como un campo", en: "It is gone, unless you saved it somewhere else, such as a field" },
        { es: "Se guarda sola en la base de datos", en: "It saves itself to the database" },
        { es: "Aparece en el registro, como un campo", en: "It shows up on the record, like a field" },
        { es: "Queda disponible para la siguiente ejecución", en: "It stays available for the next run" },
      ],
      answer: 0,
      explain: {
        es: "Una variable vive en la memoria mientras corre el código. Es la gran diferencia con un campo, que permanece en la base de datos.",
        en: "A variable lives in memory while the code runs. That is the big difference from a field, which stays in the database.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m01-l01-q2",
      kind: "single",
      prompt: { es: "¿Qué ocurre al ejecutar este código?", en: "What happens when this code runs?" },
      code: {
        es: `Integer opportunityCount = 4;
Integer opportunityCount = 7;`,
        en: `Integer opportunityCount = 4;
Integer opportunityCount = 7;`,
      },
      options: [
        { es: "No compila: la variable ya estaba declarada.", en: "It does not compile: the variable was already declared." },
        { es: "Compila y la variable vale 7.", en: "It compiles and the variable is 7." },
        { es: "Compila y la variable vale 4.", en: "It compiles and the variable is 4." },
        { es: "Compila pero deja la variable vacía.", en: "It compiles but leaves the variable empty." },
      ],
      answer: 0,
      explain: {
        es: "El tipo solo se escribe al declarar. La segunda línea intenta crear otra vez el mismo campo; para cambiar el valor bastaba con opportunityCount = 7;",
        en: "The type is written only when declaring. The second line tries to create the same field again; to change the value, opportunityCount = 7; was enough.",
      },
      tags: [
        "find-error",
        "predict-output",
      ],
    },
    {
      id: "m01-l01-q4",
      kind: "text",
      prompt: {
        es: "¿Qué palabra clave declara una variable cuyo valor no puede cambiar después de asignarse?",
        en: "Which keyword declares a variable whose value cannot change after being assigned?",
      },
      accept: [
        "final",
      ],
      placeholder: { es: "una palabra", en: "one word" },
      explain: {
        es: "final. Es el equivalente en código a un campo de solo lectura, y se suele combinar con nombres en MAYÚSCULAS.",
        en: "final. It is the code equivalent of a read-only field, and usually pairs with UPPER_SNAKE_CASE names.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m01-l01-q5",
      kind: "single",
      prompt: {
        es: "Un compañero dice: «declaro la variable y le pongo el tipo cuando sepa qué va a guardar». ¿Qué le responderías?",
        en: "A colleague says: “I declare the variable and set its type once I know what it will hold.” What do you tell them?",
      },
      options: [
        {
          es: "Que en Apex el tipo se decide al declarar, igual que al crear un campo en Setup.",
          en: "That in Apex the type is decided when declaring, just like when creating a field in Setup.",
        },
        { es: "Que puede usar var y decidirlo luego.", en: "That they can use var and decide later." },
        { es: "Que el tipo solo importa si la variable se guarda en la base de datos.", en: "That the type only matters if the variable is saved to the database." },
        { es: "Que Apex deduce el tipo del primer valor asignado.", en: "That Apex infers the type from the first assigned value." },
      ],
      answer: 0,
      explain: {
        es: "Apex es de [[tipado-estatico|tipado estático]]: el tipo forma parte de la declaración y no se deduce. Esa rigidez es lo que convierte errores de ejecución en errores de compilación.",
        en: "Apex is [[tipado-estatico|statically typed]]: the type is part of the declaration and is never inferred. That rigidity is what turns runtime errors into compile-time errors.",
      },
      tags: [
        "interleaving",
      ],
    },
    {
      id: "m01-l02-q1",
      kind: "single",
      prompt: { es: "Un campo Currency de Salesforce, leído desde Apex, llega como…", en: "A Salesforce Currency field, read from Apex, arrives as…" },
      options: [
        { es: "Decimal", en: "Decimal" },
        { es: "Double", en: "Double" },
        { es: "Integer", en: "Integer" },
        { es: "String", en: "String" },
      ],
      answer: 0,
      explain: {
        es: "Decimal: exacto, sin la deriva binaria de Double. Es el tipo que debes usar siempre que haya importes.",
        en: "Decimal: exact, with none of Double's binary drift. It is the type to use whenever money is involved.",
      },
    },
    {
      id: "m01-l02-q2",
      kind: "single",
      prompt: { es: "¿Qué imprime este código?", en: "What does this code print?" },
      code: {
        es: `Integer closedWon = 9;
Integer totalOpps = 4;
Decimal winRate = closedWon / totalOpps;
System.debug(winRate);`,
        en: `Integer closedWon = 9;
Integer totalOpps = 4;
Decimal winRate = closedWon / totalOpps;
System.debug(winRate);`,
      },
      options: [
        { es: "2", en: "2" },
        { es: "2.25", en: "2.25" },
        { es: "2.3", en: "2.3" },
        { es: "No compila.", en: "It does not compile." },
      ],
      answer: 0,
      explain: {
        es: "Los dos operandos son Integer, así que la división ocurre entre enteros y se queda en 2 antes de guardarse. Declarar winRate como Decimal llega tarde: para arreglarlo hay que convertir uno de los dos antes de dividir.",
        en: "Both operands are Integers, so the division happens between whole numbers and lands on 2 before anything is stored. Declaring winRate as a Decimal comes too late: to fix it you convert one operand before dividing.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m01-l02-q3",
      kind: "single",
      prompt: { es: "¿Cuál es el valor de hasRenewal justo después de esta línea?", en: "What is hasRenewal's value right after this line?" },
      code: { es: "Boolean hasRenewal;", en: "Boolean hasRenewal;" },
      options: [
        { es: "null", en: "null" },
        { es: "false", en: "false" },
        { es: "true", en: "true" },
        { es: "Da error de compilación.", en: "It is a compile error." },
      ],
      answer: 0,
      explain: {
        es: "Una variable declarada y no asignada vale null. Un Boolean en Apex tiene tres estados posibles, no dos, y esa diferencia con el checkbox de la base de datos causa errores reales.",
        en: "A declared-but-unassigned variable is null. A Boolean in Apex has three possible states, not two, and that difference from the database checkbox causes real bugs.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m01-l02-q4",
      kind: "multi",
      prompt: { es: "Ventas te describe cuatro datos. ¿Cuáles pedirían un Decimal?", en: "Sales describes four values. Which ones call for a Decimal?" },
      options: [
        { es: "El importe anual del contrato.", en: "The annual contract amount." },
        { es: "El número de contactos asociados.", en: "The number of related contacts." },
        { es: "El porcentaje de descuento aplicado.", en: "The applied discount percentage." },
        { es: "Si el cliente aceptó los términos.", en: "Whether the client accepted the terms." },
      ],
      answers: [0, 2],
      explain: {
        es: "Importes y porcentajes tienen decimales y exigen exactitud. Contar contactos es Integer, y una aceptación es Boolean.",
        en: "Amounts and percentages have decimals and demand exactness. Counting contacts is an Integer, and an acceptance is a Boolean.",
      },
      tags: [
        "interleaving",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 1 DE 6 · Campaña de renovaciones. De toda la ficha que pidió Ventas, hoy haces lo primero que hace cualquier desarrollador: apuntar los datos que ya te han dado, cada uno con su tipo. Ventas dice: «El cliente es Northwind Trading, tiene 12 contactos, es cliente estratégico, y el descuento máximo autorizado este año es 15 y no debe poder cambiarse». Y del contrato llegan los números: aquí el tipo cambia el resultado, porque en un Double los céntimos acaban descuadrando. Te dan la descripción de cada dato, no el tipo: elígelo tú.",
      en: "TASK 1 OF 6 · Renewals campaign. Of the whole summary Sales asked for, today you do what any developer does first: write down the data you have already been given, each with its type. Sales says: “The customer is Northwind Trading, it has 12 contacts, it is a strategic client, and the maximum authorised discount this year is 15 and must not be changeable.” And the contract figures arrive too: here the type changes the result, because in a Double the cents end up drifting. You get a description of each value, not its type: choose it yourself.",
    },
    brief: [
      { es: "Una variable de texto llamada accountName con el valor 'Northwind Trading'.", en: "A text variable named accountName holding 'Northwind Trading'." },
      { es: "Una variable de número entero llamada contactCount con el valor 12.", en: "A whole-number variable named contactCount holding 12." },
      { es: "Una variable de sí/no llamada isStrategic con el valor verdadero.", en: "A yes/no variable named isStrategic holding true." },
      { es: "Una constante que no se pueda reasignar, llamada MAX_DISCOUNT, con el valor 15.", en: "A constant that cannot be reassigned, named MAX_DISCOUNT, holding 15." },
      { es: "contractAmount: el importe firmado del contrato, 24500.75. Es dinero.", en: "contractAmount: the signed contract amount, 24500.75. This is money." },
      { es: "employeeCount: cuántos empleados tiene la cuenta, 340.", en: "employeeCount: how many employees the account has, 340." },
      { es: "isKeyAccount: si la cuenta es estratégica. Sí lo es.", en: "isKeyAccount: whether the account is strategic. It is." },
      {
        es: "accountRecordId: el identificador del registro de la cuenta, '0015g00000AbCdEfGHI'. Usa el tipo que valida el formato.",
        en: "accountRecordId: the account record identifier, '0015g00000AbCdEfGHI'. Use the type that validates the format.",
      },
      {
        es: "amountWithTax: el importe anterior multiplicado por 1.21. Calcúlalo a partir de contractAmount, no escribas el resultado a mano.",
        en: "amountWithTax: the previous amount multiplied by 1.21. Compute it from contractAmount — do not type the result by hand.",
      },
      {
        es: "Tú eliges el tipo de cada una a partir de la descripción: la nota no te lo dice.",
        en: "You choose each type from the description: the note does not tell you.",
      },
    ],
    starter: {
      es: `// CASO: campaña de renovaciones · cliente Northwind Trading
// Tarea 1 de 6: apuntar los datos que Ventas ya te ha dado.

// Primero, el cliente: cuatro variables. Piensa qué tipo pide cada frase.


// Después, los números del contrato: cinco variables más.

`,
      en: `// CASE: renewals campaign · customer Northwind Trading
// Task 1 of 6: write down the data Sales has already given you.

// First, the customer: four variables. Think which type each sentence asks for.


// Then, the contract figures: five more variables.

`,
    },
    hints: [
      {
        es: "Yo lo repaso como reviso un campo antes de guardarlo: línea por línea. Cada declaración necesita tipo, nombre, un igual y el valor, y termina en punto y coma. Mira los checks en rojo: ¿falla el tipo o falla la forma de la línea?",
        en: "I go over it the way I check a field before saving it: line by line. Every declaration needs a type, a name, an equals sign and the value, and ends with a semicolon. Look at the red checks: is it the type that fails, or the shape of the line?",
      },
      {
        es: "El tipo sale de la frase, como cuando eliges el tipo de un campo: «nombre» es texto (String), «cuántos» es un entero (Integer), «si es…» es tu checkbox (Boolean), el dinero va en Decimal y el identificador de un registro en Id. «No debe poder cambiarse» pide final. Y el importe con IVA se calcula desde contractAmount, no se escribe a mano.",
        en: "The type comes out of the sentence, just like when you pick a field type: «name» is text (String), «how many» is a whole number (Integer), «whether it is…» is your checkbox (Boolean), money goes in a Decimal and a record identifier in an Id. «Must not be changeable» calls for final. And the amount with tax is computed from contractAmount, not typed by hand.",
      },
      {
        es: "Te dejo el molde: Tipo nombreVariable = valor; Para la constante, final Integer MAX_DISCOUNT = 15; y para el cálculo, Decimal amountWithTax = contractAmount * 1.21;",
        en: "Here is the template: Type variableName = value; For the constant, final Integer MAX_DISCOUNT = 15; and for the calculation, Decimal amountWithTax = contractAmount * 1.21;",
      },
    ],
    solution: {
      es: `String accountName = 'Northwind Trading';
Integer contactCount = 12;
Boolean isStrategic = true;
final Integer MAX_DISCOUNT = 15;

Decimal contractAmount = 24500.75;
Integer employeeCount = 340;
Boolean isKeyAccount = true;
Id accountRecordId = '0015g00000AbCdEfGHI';
Decimal amountWithTax = contractAmount * 1.21;`,
      en: `String accountName = 'Northwind Trading';
Integer contactCount = 12;
Boolean isStrategic = true;
final Integer MAX_DISCOUNT = 15;

Decimal contractAmount = 24500.75;
Integer employeeCount = 340;
Boolean isKeyAccount = true;
Id accountRecordId = '0015g00000AbCdEfGHI';
Decimal amountWithTax = contractAmount * 1.21;`,
    },
    checks: [
      {
        id: "l01-c1",
        label: { es: "accountName es String y guarda 'Northwind Trading'", en: "accountName is a String holding 'Northwind Trading'" },
        rule: {
          op: "match",
          pattern: "String\\s+accountName\\s*=\\s*'[^']*'\\s*;",
        },
        onFail: {
          es: "Un nombre de cuenta es texto, así que el tipo es String y el valor va entre comillas simples. Comprueba también el punto y coma.",
          en: "An account name is text, so the type is String and the value goes in single quotes. Check the semicolon too.",
        },
        otter: {
          es: "accountName es como un campo de tipo Text: guarda letras, así que el tipo es String y el valor va entre comillas simples. Revisa también que la línea termine en punto y coma.",
          en: "accountName is like a Text field: it holds letters, so the type is String and the value goes in single quotes. Also check that the line ends with a semicolon.",
        },
      },
      {
        id: "l01-c2",
        label: { es: "contactCount es Integer y vale 12", en: "contactCount is an Integer holding 12" },
        rule: {
          op: "match",
          pattern: "Integer\\s+contactCount\\s*=\\s*12\\s*;",
        },
        onFail: {
          es: "«Cuántos contactos» se cuenta en unidades enteras: no hay medio contacto. El tipo es Integer y el valor va sin comillas.",
          en: "“How many contacts” is counted in whole units: there is no half contact. The type is Integer and the value takes no quotes.",
        },
        otter: {
          es: "contactCount es como un campo Number sin decimales: no existe medio contacto. En Apex eso es Integer, y el 12 va sin comillas; con comillas sería un texto que dice 12.",
          en: "contactCount is like a Number field with no decimals: there is no such thing as half a contact. In Apex that is an Integer, and the 12 goes without quotes; in quotes it would be text that says 12.",
        },
      },
      {
        id: "l01-c3",
        label: { es: "isStrategic es Boolean y vale true", en: "isStrategic is a Boolean holding true" },
        rule: {
          op: "match",
          pattern: "Boolean\\s+isStrategic\\s*=\\s*true\\s*;",
        },
        onFail: {
          es: "«Si es cliente estratégico» solo admite dos respuestas: es el checkbox de Salesforce, y en Apex se llama Boolean con valor true (sin comillas).",
          en: "“Whether it is a strategic client” has only two answers: it is the Salesforce checkbox, and in Apex that is a Boolean with value true (no quotes).",
        },
        otter: {
          es: "isStrategic es tu checkbox de toda la vida: marcado o desmarcado. En Apex se llama Boolean y vale true, sin comillas: 'true' entre comillas sería un texto.",
          en: "isStrategic is your good old checkbox: ticked or not. In Apex it is called Boolean and it is true, with no quotes: 'true' in quotes would be text.",
        },
      },
      {
        id: "l01-c4",
        label: { es: "MAX_DISCOUNT es una constante final con valor 15", en: "MAX_DISCOUNT is a final constant holding 15" },
        rule: {
          op: "match",
          pattern: "final\\s+Integer\\s+MAX_DISCOUNT\\s*=\\s*15\\s*;",
        },
        onFail: {
          es: "«No debe poder cambiarse» es exactamente lo que hace final. Declárala como final Integer y en MAYÚSCULAS, que es la convención para constantes.",
          en: "“Must not be changeable” is exactly what final does. Declare it as a final Integer in UPPER_SNAKE_CASE, the convention for constants.",
        },
        otter: {
          es: "MAX_DISCOUNT es como un campo de solo lectura: se le da valor una vez y nadie lo cambia después. Eso lo consigue final. Declárala final Integer y en MAYÚSCULAS, que es como los developers marcan las constantes.",
          en: "MAX_DISCOUNT is like a read-only field: it gets its value once and nobody changes it afterwards. That is what final does. Declare it final Integer and in CAPITALS, which is how developers mark constants.",
        },
        onPass: {
          es: "Usar final donde el valor es fijo convierte un posible bug en un error de compilación. Es gratis y evita disgustos.",
          en: "Using final where the value is fixed turns a possible bug into a compile error. It is free, and it saves grief.",
        },
      },
      {
        id: "l01-c5",
        label: { es: "Sin redeclaraciones ni tipos repetidos", en: "No redeclarations or repeated types" },
        rule: {
          op: "all",
          of: [
            {
              op: "count",
              pattern: "String\\s+accountName",
              max: 1,
            },
            {
              op: "count",
              pattern: "Integer\\s+contactCount",
              max: 1,
            },
          ],
        },
        onFail: {
          es: "Cada variable se declara una sola vez. Si querías cambiar el valor, escribe solo nombre = valor; sin repetir el tipo.",
          en: "Each variable is declared once. If you wanted to change the value, write just name = value; without repeating the type.",
        },
        optional: true,
      },
      {
        id: "l02-c1",
        label: { es: "contractAmount es Decimal (no Double ni Integer)", en: "contractAmount is a Decimal (not Double or Integer)" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Decimal\\s+contractAmount\\s*=\\s*24500\\.75\\s*;",
            },
            {
              op: "absent",
              pattern: "(Double|Integer)\\s+contractAmount",
            },
          ],
        },
        onFail: {
          es: "Un importe firmado es dinero, y el dinero va en Decimal: es el único tipo decimal que guarda la cifra tal cual, sin desviarse un céntimo al acumular.",
          en: "A signed amount is money, and money goes in a Decimal: the only decimal type that stores the figure exactly, without drifting a cent as it accumulates.",
        },
        otter: {
          es: "contractAmount es dinero, como un campo Currency. En Apex el dinero va en Decimal: Double aproxima y puede desviarse un céntimo al acumular, e Integer se come los decimales directamente.",
          en: "contractAmount is money, like a Currency field. In Apex money goes in Decimal: Double approximates and can drift by a cent as it adds up, and Integer simply swallows the decimals.",
        },
        onPass: {
          es: "Decimal para el dinero. Suena obvio hasta que ves un informe cuadrado al céntimo gracias a esa decisión.",
          en: "Decimal for money. It sounds obvious until you see a report balance to the cent because of that one decision.",
        },
      },
      {
        id: "l02-c2",
        label: { es: "employeeCount es Integer y vale 340", en: "employeeCount is an Integer holding 340" },
        rule: {
          op: "match",
          pattern: "Integer\\s+employeeCount\\s*=\\s*340\\s*;",
        },
        onFail: {
          es: "Los empleados se cuentan en unidades enteras. Integer, sin comillas y sin decimales.",
          en: "Employees are counted in whole units. Integer, no quotes and no decimals.",
        },
        otter: {
          es: "employeeCount es un recuento, como el campo Employees de la cuenta: un número entero. Integer, sin comillas y sin decimales, con valor 340.",
          en: "employeeCount is a count, like the account's Employees field: a whole number. Integer, no quotes and no decimals, with the value 340.",
        },
      },
      {
        id: "l02-c3",
        label: { es: "isKeyAccount es Boolean y vale true", en: "isKeyAccount is a Boolean holding true" },
        rule: {
          op: "match",
          pattern: "Boolean\\s+isKeyAccount\\s*=\\s*true\\s*;",
        },
        onFail: {
          es: "«Si la cuenta es estratégica» es el checkbox de siempre: Boolean con true, sin comillas.",
          en: "“Whether the account is strategic” is the familiar checkbox: a Boolean set to true, no quotes.",
        },
        otter: { es: "isKeyAccount vuelve a ser un checkbox: Boolean con true, sin comillas.", en: "isKeyAccount is a checkbox again: Boolean with true, no quotes." },
      },
      {
        id: "l02-c4",
        label: { es: "accountRecordId usa el tipo Id", en: "accountRecordId uses the Id type" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Id\\s+accountRecordId\\s*=\\s*'[^']+'\\s*;",
            },
            {
              op: "absent",
              pattern: "String\\s+accountRecordId",
            },
          ],
        },
        onFail: {
          es: "En un String cabría cualquier cosa. Declarándolo como Id, la plataforma comprueba el formato en el momento de asignarlo y te avisa antes de que ese valor llegue a una consulta.",
          en: "A String would swallow anything. Declared as an Id, the platform checks the format at assignment time and warns you before that value reaches a query.",
        },
        otter: {
          es: "accountRecordId es el Id del registro, el de 18 caracteres que ves en la URL. Si lo guardas como String cabe cualquier cosa; con el tipo Id, la plataforma comprueba el formato al asignarlo y te avisa antes de que llegue a una consulta.",
          en: "accountRecordId is the record Id, the 18-character one you see in the URL. Stored as a String, anything fits; with the Id type, the platform checks the format on assignment and warns you before it reaches a query.",
        },
      },
      {
        id: "l02-c5",
        label: { es: "amountWithTax se calcula a partir de contractAmount", en: "amountWithTax is computed from contractAmount" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Decimal\\s+amountWithTax\\s*=\\s*contractAmount\\s*\\*\\s*1\\.21\\s*;",
            },
          ],
        },
        onFail: {
          es: "El valor tiene que salir de la multiplicación, no escrito a mano: si mañana cambia contractAmount, el total debe cambiar solo.",
          en: "The value must come from the multiplication, not be typed in: if contractAmount changes tomorrow, the total has to follow on its own.",
        },
        otter: {
          es: "amountWithTax tiene que comportarse como un campo fórmula: contractAmount * 1.21. Si lo escribes a mano, es un número muerto que nadie actualiza cuando cambia el importe.",
          en: "amountWithTax has to behave like a formula field: contractAmount * 1.21. Typed by hand, it is a dead number nobody updates when the amount changes.",
        },
      },
    ],
    rubric: [
      {
        es: "¿Se entiende qué guarda cada variable sin leer la nota de Ventas? Ese es el listón.",
        en: "Can you tell what each variable holds without re-reading the Sales note? That is the bar.",
      },
    ],
    outro: {
      es: "Ya apuntas los datos del cliente con su tipo correcto, y sabes por qué el dinero va siempre en Decimal. En la tarea 2 el contacto llega del formulario web con el nombre hecho un desastre, y además toca la parte del calendario: firma, renovación y días que faltan.",
      en: "You can now jot down the customer's data with the right type, and you know why money always goes in a Decimal. In task 2 the contact arrives from the web form with the name in a mess, and the calendar part is due too: signing, renewal and days left.",
    },
    voice: "otter",
  },
};
