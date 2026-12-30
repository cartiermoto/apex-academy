import type { Lesson } from "@/lib/types";

export const l03String: Lesson = {
  id: "m01-l03",
  slug: "string",
  n: 2,
  kind: "lesson",
  minutes: 30,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 1", en: "Remember? · Review of lesson 1" },
    prompt: { es: "Vas a guardar el importe de un contrato. ¿Qué tipo usas?", en: "You are going to store a contract amount. Which type do you use?" },
    options: [
      { es: "Decimal", en: "Decimal" },
      { es: "Double", en: "Double" },
      { es: "Integer", en: "Integer" },
    ],
    answer: 0,
    explain: {
      es: "Decimal, siempre para dinero, como un campo Currency: Double aproxima e Integer se come los céntimos.",
      en: "Decimal, always for money, like a Currency field: Double approximates and Integer eats the cents.",
    },
  },
  title: { es: "Texto, métodos y fechas", en: "Text, methods and dates" },
  summary: {
    es: "String y sus métodos (qué es un método, cómo se encadenan y se anidan) y los tres tipos de tiempo: Date, Time y Datetime, con sus cuentas y su zona horaria.",
    en: "String and its methods (what a method is, how they chain and nest) and the three time types: Date, Time and Datetime, with their arithmetic and their time zone.",
  },
  analogy: { es: "TRIM(), UPPER() y TODAY() de tus campos fórmula, escritos al derecho", en: "Your formula TRIM(), UPPER() and TODAY(), written the right way round" },
  objectives: [
    { es: "Explicar qué es un método y qué devuelve, sin recurrir a ejemplos.", en: "Explain what a method is and what it returns, without leaning on examples." },
    { es: "Usar los métodos de String más habituales para limpiar y componer texto.", en: "Use the common String methods to clean and compose text." },
    {
      es: "Encadenar y anidar métodos, y leer cualquier combinación paso a paso como lees una fórmula anidada.",
      en: "Chain and nest methods, and read any combination step by step the way you read a nested formula.",
    },
    {
      es: "Elegir entre Date, Time y Datetime según lo que realmente se necesita saber.",
      en: "Choose between Date, Time and Datetime based on what you actually need to know.",
    },
    { es: "Crear fechas y operar con ellas sin escribirlas como texto.", en: "Build dates and do arithmetic with them without writing them as text." },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "String es el tipo que guarda texto: un nombre, un correo, un código. Y además sabe hacer cosas con ese texto. Si alguna vez escribiste TRIM(LastName) o UPPER(Country) en un campo fórmula, ya has usado esas acciones, que en Apex se llaman métodos. La diferencia es de puntuación: donde la fórmula pone la función delante, Apex la pega detrás del dato.",
        en: "String is the type that holds text: a name, an email, a code. And it also knows how to do things with that text. If you ever wrote TRIM(LastName) or UPPER(Country) in a formula field, you have already used those actions, which Apex calls methods. The difference is punctuation: where the formula puts the function in front, Apex attaches it after the data.",
      },
    },
    {
      type: "h",
      text: { es: "Qué es un método", en: "What a method is" },
    },
    {
      type: "p",
      text: {
        es: "Un método es una acción con nombre que un dato sabe hacer consigo mismo. Se escribe pegado al dato con un punto, lleva paréntesis (siempre, aunque estén vacíos) y devuelve algo: un texto nuevo, un número, un sí o un no. Dentro de los paréntesis van los datos extra que necesita: trim() ninguno, replace('a', 'b') dos.",
        en: "A method is a named action a value knows how to perform on itself. You write it attached to the value with a dot, it always carries brackets (even empty ones) and it returns something: a new piece of text, a number, a yes or a no. Inside the brackets go the extra data it needs: trim() needs none, replace('a', 'b') needs two.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `String rawName = '  ana torres  ';

rawName.trim();
String cleanName = rawName.trim();

Integer nameLength = cleanName.length();
String code = cleanName.substring(0, 3).toUpperCase();

String lengthText = String.valueOf(rawName.trim().length());

cleanName.toUpperCase();
System.debug(cleanName);`,
            en: `String rawName = '  ana torres  ';

rawName.trim();
String cleanName = rawName.trim();

Integer nameLength = cleanName.length();
String code = cleanName.substring(0, 3).toUpperCase();

String lengthText = String.valueOf(rawName.trim().length());

cleanName.toUpperCase();
System.debug(cleanName);`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Un nombre tal como llega", en: "A name just as it arrives" },
          text: {
            es: "El texto va entre comillas simples. Este viene de un formulario, con dos espacios de más a cada lado.",
            en: "Text goes in single quotes. This one comes from a form, with two extra spaces on each side.",
          },
          at: [0, 1, 1],
          objects: [
            {
              name: "rawName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'  ana torres  '", en: "'  ana torres  '" },
            },
          ],
        },
        {
          title: { es: "Se calcula… y se tira", en: "Worked out… and thrown away" },
          text: {
            es: "trim() devuelve un texto nuevo sin esos espacios, pero nadie lo guarda. rawName sigue igual: un String es [[inmutable]], ningún método lo cambia por dentro.",
            en: "trim() returns a new text without those spaces, but nobody keeps it. rawName is unchanged: a String is [[inmutable|immutable]], no method changes it from inside.",
          },
          at: [0, 3, 3],
          objects: [
            {
              name: "rawName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'  ana torres  '", en: "'  ana torres  '" },
            },
            {
              name: "trim()",
              fields: [
                { name: { es: "se pierde", en: "lost" }, value: { es: "", en: "" } },
              ],
              result: { es: "'ana torres'", en: "'ana torres'" },
            },
          ],
        },
        {
          title: { es: "Ahora sí: guardar el resultado", en: "Now it counts: keeping the result" },
          text: {
            es: "El original se queda como estaba y el texto limpio tiene su propia variable.",
            en: "The original stays as it was and the clean text gets its own variable.",
          },
          at: [0, 4, 4],
          objects: [
            {
              name: "rawName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'  ana torres  '", en: "'  ana torres  '" },
            },
            {
              name: "cleanName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'ana torres'", en: "'ana torres'" },
            },
          ],
        },
        {
          title: { es: "Cada método devuelve su tipo", en: "Each method returns its own type" },
          text: {
            es: "trim() da un String, length() un Integer y contains() un Boolean. La variable que recibe tiene que ser de ese tipo.",
            en: "trim() gives a String, length() an Integer and contains() a Boolean. The variable that receives it has to be of that type.",
          },
          at: [0, 6, 6],
          objects: [
            {
              name: "cleanName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'ana torres'", en: "'ana torres'" },
            },
            {
              name: "nameLength",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "10", en: "10" },
            },
          ],
        },
        {
          title: { es: "Encadenar: un punto detrás de otro", en: "Chaining: one dot after another" },
          text: {
            es: "Se lee de izquierda a derecha: substring(0, 3) da 'ana', y a ese texto nuevo le pides toUpperCase().",
            en: "Read it from left to right: substring(0, 3) gives 'ana', and you ask that new text for toUpperCase().",
          },
          at: [0, 7, 7],
          objects: [
            {
              name: "cleanName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'ana torres'", en: "'ana torres'" },
            },
            {
              name: "nameLength",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "10", en: "10" },
            },
            {
              name: "code",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'ANA'", en: "'ANA'" },
            },
          ],
        },
        {
          title: { es: "Anidar: de dentro hacia fuera", en: "Nesting: from the inside out" },
          text: {
            es: "Aquí se lee como una fórmula: primero lo de dentro, rawName.trim().length(), que da 10. Después String.valueOf() convierte ese 10 en el texto '10'.",
            en: "This one reads like a formula: first the inside, rawName.trim().length(), which gives 10. Then String.valueOf() turns that 10 into the text '10'.",
          },
          at: [0, 9, 9],
          objects: [
            {
              name: "cleanName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'ana torres'", en: "'ana torres'" },
            },
            {
              name: "nameLength",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "10", en: "10" },
            },
            {
              name: "code",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'ANA'", en: "'ANA'" },
            },
            {
              name: "lengthText",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'10'", en: "'10'" },
            },
          ],
        },
        {
          title: { es: "Te toca: ¿qué imprime?", en: "Your turn: what does it print?" },
          text: {
            es: "Mira bien la primera de las dos líneas antes de responder.",
            en: "Take a good look at the first of the two lines before you answer.",
          },
          at: [0, 11, 12],
          guess: {
            options: ["ANA TORRES", "ana torres"],
            answer: 1,
            right: { es: "Eso es: toUpperCase() devolvió un texto nuevo y nadie lo guardó. cleanName no ha cambiado.", en: "That is it: toUpperCase() returned a new text and nobody kept it. cleanName has not changed." },
            wrong: { es: "Imprime ana torres: toUpperCase() devolvió un texto nuevo y nadie lo guardó.", en: "It prints ana torres: toUpperCase() returned a new text and nobody kept it." },
          },
          objects: [
            {
              name: "cleanName",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'ana torres'", en: "'ana torres'" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "scene3d",
      id: "m01-3d-string",
      caption: {
        es: "Aplica métodos al texto y mira cómo cambia la fila, con sus posiciones desde 0.",
        en: "Apply methods to the text and watch the row change, with positions from 0.",
      },
    },
    {
      type: "h",
      text: { es: "Escribir texto y los métodos de cada día", en: "Writing text and the everyday methods" },
    },
    {
      type: "p",
      text: {
        es: "El texto va entre comillas simples, no dobles; si necesitas una comilla dentro, se escribe con una barra invertida delante. Para unir textos se usa el signo más, igual que en una fórmula se usa el ampersand.",
        en: "Text goes in single quotes, not double; if you need a quote inside, put a backslash in front of it. To join pieces of text you use plus, the way a formula uses an ampersand.",
      },
    },
    {
      type: "code",
      code: {
        es: `String owner = 'María';
String note = 'Cuenta de ' + owner + ': Northwind';   // 'Cuenta de María: Northwind'
String quoted = 'El cliente dijo \\'sí\\' ayer';     // El cliente dijo 'sí' ayer`,
        en: `String owner = 'Maria';
String note = 'Account of ' + owner + ': Northwind';  // 'Account of Maria: Northwind'
String quoted = 'The client said \\'yes\\' today'; // The client said 'yes' today`,
      },
    },
    {
      type: "table",
      head: [
        { es: "Método", en: "Method" },
        { es: "Qué devuelve", en: "What it returns" },
        { es: "Su primo en fórmulas", en: "Its formula cousin" },
      ],
      rows: [
        [
          { es: "length()", en: "length()" },
          { es: "Integer: cuántos caracteres.", en: "Integer: how many characters." },
          { es: "LEN()", en: "LEN()" },
        ],
        [
          { es: "trim()", en: "trim()" },
          { es: "String sin espacios al principio ni al final.", en: "String with no leading or trailing spaces." },
          { es: "TRIM()", en: "TRIM()" },
        ],
        [
          { es: "toUpperCase() / toLowerCase()", en: "toUpperCase() / toLowerCase()" },
          { es: "String en mayúsculas o minúsculas.", en: "String in upper or lower case." },
          { es: "UPPER() / LOWER()", en: "UPPER() / LOWER()" },
        ],
        [
          { es: "contains('texto')", en: "contains('text')" },
          { es: "Boolean: si aparece dentro.", en: "Boolean: whether it appears inside." },
          { es: "CONTAINS()", en: "CONTAINS()" },
        ],
        [
          { es: "startsWith(…) / endsWith(…)", en: "startsWith(…) / endsWith(…)" },
          { es: "Boolean: si empieza o acaba así.", en: "Boolean: whether it starts or ends that way." },
          { es: "BEGINS()", en: "BEGINS()" },
        ],
        [
          { es: "substring(0, 3)", en: "substring(0, 3)" },
          { es: "String: un trozo, desde una posición hasta otra.", en: "String: a slice, from one position to another." },
          { es: "MID() / LEFT()", en: "MID() / LEFT()" },
        ],
        [
          { es: "replace('a', 'b')", en: "replace('a', 'b')" },
          { es: "String con todas las apariciones sustituidas.", en: "String with every occurrence swapped." },
          { es: "SUBSTITUTE()", en: "SUBSTITUTE()" },
        ],
        [
          { es: "capitalize()", en: "capitalize()" },
          {
            es: "String con la primera letra en mayúscula; el resto se queda tal cual estaba.",
            en: "String with the first letter capitalised; the rest is left exactly as it was.",
          },
          { es: "Sin equivalente directo", en: "None" },
        ],
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Las posiciones empiezan en 0", en: "Positions start at 0" },
      text: {
        es: "substring(0, 3) devuelve los tres primeros caracteres: empieza en la posición 0 y para justo antes de la 3. Choca de frente con MID(), que en fórmulas empieza en 1.",
        en: "substring(0, 3) returns the first three characters: it starts at position 0 and stops just before 3. It collides head-on with MID(), which starts at 1 in formulas.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Como anidar funciones en una fórmula, pero al derecho", en: "Like nesting formula functions, but the right way round" },
      text: {
        es: "Yo ya hacía esto en fórmulas: UPPER(LEFT(Company, 4)) primero recorta y luego pone en mayúsculas, aunque lo escribas de fuera hacia dentro. En Apex se escribe en el mismo orden en que ocurre, de izquierda a derecha. A mí me resultó más fácil de seguir.",
        en: "I was already doing this in formulas: UPPER(LEFT(Company, 4)) trims first and upper-cases after, even though you write it outside in. In Apex you write it in the same order it happens, left to right. I found it easier to follow.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Métodos que se le piden al tipo", en: "Methods you ask the type for" },
    },
    {
      type: "p",
      text: {
        es: "Hay métodos que no se le piden a un texto concreto sino al propio tipo String, y por eso llevan el dato dentro de los paréntesis. Dos te van a acompañar todo el curso: String.isBlank(), que funciona aunque el texto ni siquiera exista, y String.valueOf(), el TEXT() de tus fórmulas, que convierte un número o una fecha en texto.",
        en: "Some methods are not asked of a particular piece of text but of the String type itself, which is why they take the value inside the brackets. Two will be with you all course long: String.isBlank(), which works even when the text does not exist at all, and String.valueOf(), your formula TEXT(), which turns a number or a date into text.",
      },
    },
    {
      type: "code",
      code: {
        es: `String region = '   ';
Integer total = 42;

Boolean empty = String.isBlank(region);   // true: vacío, solo espacios o null
String a = total;                         // ✗ no compila: 42 es un número, no un texto
String b = String.valueOf(total);         // ✓ '42'
String c = 'Total: ' + total;             // ✓ al pegarlo con +, Apex lo convierte solo`,
        en: `String region = '   ';
Integer total = 42;

Boolean empty = String.isBlank(region);   // true: empty, only spaces or null
String a = total;                         // ✗ does not compile: 42 is a number, not text
String b = String.valueOf(total);         // ✓ '42'
String c = 'Total: ' + total;             // ✓ attached with +, Apex converts it for you`,
      },
      caption: {
        es: "Regla práctica: si el número va solo a una variable String, necesitas String.valueOf(); si lo pegas a un texto con +, no. La sub-lección de Casting vuelve a esto con calma.",
        en: "Rule of thumb: if the number goes on its own into a String variable, you need String.valueOf(); if you attach it to text with +, you do not. The Casting sub-lesson comes back to this calmly.",
      },
    },
    {
      type: "h",
      text: { es: "Comparar textos: la sorpresa de Apex", en: "Comparing text: the Apex surprise" },
    },
    {
      type: "p",
      text: {
        es: "En Apex, == entre textos no distingue mayúsculas: 'EMEA' == 'emea' es verdadero, casi al revés que en cualquier otro lenguaje. Si la mayúscula importa, usa equals(); si quieres dejar claro que no importa, equalsIgnoreCase().",
        en: "In Apex, == between strings ignores case: 'EMEA' == 'emea' is true, almost the opposite of any other language. If case matters, use equals(); to make it clear that it does not, equalsIgnoreCase().",
      },
    },
    {
      type: "code",
      code: {
        es: `Boolean loose  = 'EMEA' == 'emea';          // true
Boolean strict = 'EMEA'.equals('emea');     // false
Boolean same   = 'EMEA'.equalsIgnoreCase('emea'); // true, y se lee mejor que ==`,
        en: `Boolean loose  = 'EMEA' == 'emea';          // true
Boolean strict = 'EMEA'.equals('emea');     // false
Boolean same   = 'EMEA'.equalsIgnoreCase('emea'); // true, and it reads better than ==`,
      },
    },
    {
      type: "h",
      text: { es: "Fechas: Date, Time y Datetime", en: "Dates: Date, Time and Datetime" },
    },
    {
      type: "p",
      text: {
        es: "En el asistente de campos hay tres opciones distintas para el tiempo: Date, Time y Date/Time. Elegiste mal alguna vez y lo pagaste en un informe. Apex tiene exactamente los mismos tres tipos, con los mismos nombres y las mismas consecuencias.",
        en: "The field wizard offers three separate options for time: Date, Time and Date/Time. You picked the wrong one once and paid for it in a report. Apex has exactly those three types, with the same names and the same consequences.",
      },
    },
    {
      type: "list",
      items: [
        { es: "Date guarda un día: año, mes y día, sin hora.", en: "Date holds a day: year, month and day, with no time." },
        { es: "Time guarda una hora del día, sin fecha.", en: "Time holds a time of day, with no date." },
        { es: "Datetime guarda un instante exacto: fecha y hora juntas.", en: "Datetime holds an exact instant: date and time together." },
      ],
    },
    {
      type: "diagram",
      id: "m01-datetime",
      caption: {
        es: "La pregunta que decide el tipo: ¿necesito el día, el momento del día, o el instante exacto?",
        en: "The question that decides the type: do I need the day, the moment of the day, or the exact instant?",
      },
    },
    {
      type: "h",
      text: { es: "Crear una fecha", en: "Creating a date" },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `Date signed = Date.newInstance(2026, 1, 31);
Date today = Date.today();

Date renewal = signed.addMonths(1);
Integer days = signed.daysBetween(renewal);

Datetime meeting = Datetime.newInstance(2026, 3, 15, 14, 30, 0);
Time reminder = Time.newInstance(9, 0, 0, 0);

signed.addYears(1);
System.debug(signed.year());`,
            en: `Date signed = Date.newInstance(2026, 1, 31);
Date today = Date.today();

Date renewal = signed.addMonths(1);
Integer days = signed.daysBetween(renewal);

Datetime meeting = Datetime.newInstance(2026, 3, 15, 14, 30, 0);
Time reminder = Time.newInstance(9, 0, 0, 0);

signed.addYears(1);
System.debug(signed.year());`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Año, mes y día, sin comillas", en: "Year, month and day, no quotes" },
          text: {
            es: "Entre comillas sería un texto que parece una fecha, y un texto no sabe sumar días. El mes va de 1 a 12, como esperas.",
            en: "In quotes it would be text that looks like a date, and text cannot add days. The month goes from 1 to 12, as you would expect.",
          },
          at: [0, 1, 1],
          objects: [
            {
              name: "signed",
              fields: [
                { name: "Date", value: { es: "", en: "" } },
              ],
              result: { es: "2026-01-31", en: "2026-01-31" },
            },
          ],
        },
        {
          title: { es: "La fecha de hoy", en: "Today's date" },
          text: {
            es: "today() se le pide al tipo Date. Para el instante exacto, con hora, existe Datetime.now().",
            en: "today() is asked of the Date type itself. For the exact instant, with the time, there is Datetime.now().",
          },
          at: [0, 2, 2],
          objects: [
            {
              name: "signed",
              fields: [
                { name: "Date", value: { es: "", en: "" } },
              ],
              result: { es: "2026-01-31", en: "2026-01-31" },
            },
            {
              name: "today",
              fields: [
                { name: "Date", value: { es: "", en: "" } },
              ],
              result: { es: "hoy", en: "today" },
            },
          ],
        },
        {
          title: { es: "Un mes después", en: "One month later" },
          text: {
            es: "Febrero no tiene 31, así que Apex se queda en el último día del mes. Y signed no se mueve: las fechas también son inmutables.",
            en: "February has no 31st, so Apex settles on the last day of the month. And signed does not move: dates are immutable too.",
          },
          at: [0, 4, 4],
          objects: [
            {
              name: "signed",
              fields: [
                { name: "Date", value: { es: "", en: "" } },
              ],
              result: { es: "2026-01-31", en: "2026-01-31" },
            },
            {
              name: "today",
              fields: [
                { name: "Date", value: { es: "", en: "" } },
              ],
              result: { es: "hoy", en: "today" },
            },
            {
              name: "renewal",
              fields: [
                { name: "Date", value: { es: "", en: "" } },
              ],
              result: { es: "2026-02-28", en: "2026-02-28" },
            },
          ],
        },
        {
          title: { es: "Días entre dos fechas", en: "Days between two dates" },
          text: {
            es: "daysBetween() devuelve un Integer, no una fecha. Si la otra fecha es anterior, sale negativo.",
            en: "daysBetween() returns an Integer, not a date. If the other date is earlier, it comes out negative.",
          },
          at: [0, 5, 5],
          objects: [
            {
              name: "signed",
              fields: [
                { name: "Date", value: { es: "", en: "" } },
              ],
              result: { es: "2026-01-31", en: "2026-01-31" },
            },
            {
              name: "today",
              fields: [
                { name: "Date", value: { es: "", en: "" } },
              ],
              result: { es: "hoy", en: "today" },
            },
            {
              name: "renewal",
              fields: [
                { name: "Date", value: { es: "", en: "" } },
              ],
              result: { es: "2026-02-28", en: "2026-02-28" },
            },
            {
              name: "days",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "28", en: "28" },
            },
          ],
        },
        {
          title: { es: "Con hora, o solo la hora", en: "With a time, or only the time" },
          text: {
            es: "Datetime añade hora, minutos y segundos. Time guarda una hora sin día: hora, minutos, segundos y milisegundos.",
            en: "Datetime adds hours, minutes and seconds. Time keeps a time with no day: hours, minutes, seconds and milliseconds.",
          },
          at: [0, 7, 8],
          objects: [
            {
              name: "meeting",
              fields: [
                { name: "Datetime", value: { es: "", en: "" } },
              ],
              result: { es: "2026-03-15 14:30", en: "2026-03-15 14:30" },
            },
            {
              name: "reminder",
              fields: [
                { name: "Time", value: { es: "", en: "" } },
              ],
              result: { es: "09:00", en: "09:00" },
            },
          ],
        },
        {
          title: { es: "Te toca: ¿qué año imprime?", en: "Your turn: which year does it print?" },
          text: {
            es: "Se firmó en 2026 y alguien le suma un año.",
            en: "It was signed in 2026 and someone adds a year to it.",
          },
          at: [0, 10, 11],
          guess: {
            options: ["2027", "2026"],
            answer: 1,
            right: { es: "Eso es: addYears() devolvió una fecha nueva y nadie la guardó.", en: "That is it: addYears() returned a new date and nobody kept it." },
            wrong: { es: "Imprime 2026: addYears() devolvió una fecha nueva y nadie la guardó.", en: "It prints 2026: addYears() returned a new date and nobody kept it." },
          },
          objects: [
            {
              name: "signed",
              fields: [
                { name: "Date", value: { es: "", en: "" } },
              ],
              result: { es: "2026-01-31", en: "2026-01-31" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
      ],
    },
    {
      type: "h",
      text: { es: "Hacer cuentas con fechas", en: "Doing arithmetic with dates" },
    },
    {
      type: "table",
      head: [
        { es: "Método", en: "Method" },
        { es: "Qué devuelve", en: "What it returns" },
        { es: "Ejemplo", en: "Example" },
      ],
      rows: [
        [
          { es: "addDays(n) / addMonths(n) / addYears(n)", en: "addDays(n) / addMonths(n) / addYears(n)" },
          { es: "Date: una fecha nueva desplazada.", en: "Date: a new, shifted date." },
          { es: "closeDate.addMonths(12)", en: "closeDate.addMonths(12)" },
        ],
        [
          { es: "daysBetween(otraFecha)", en: "daysBetween(otherDate)" },
          { es: "Integer: días de diferencia (negativo si es anterior).", en: "Integer: difference in days (negative if earlier)." },
          { es: "today.daysBetween(closeDate)", en: "today.daysBetween(closeDate)" },
        ],
        [
          { es: "monthsBetween(otraFecha)", en: "monthsBetween(otherDate)" },
          {
            es: "Integer: diferencia de meses, sin mirar los días (del 31 de marzo al 1 de abril da 1).",
            en: "Integer: difference in months, ignoring the days (March 31 to April 1 gives 1).",
          },
          { es: "start.monthsBetween(end)", en: "start.monthsBetween(end)" },
        ],
        [
          { es: "year() / month() / day()", en: "year() / month() / day()" },
          { es: "Integer: la parte que pides.", en: "Integer: the part you ask for." },
          { es: "closeDate.year()", en: "closeDate.year()" },
        ],
        [
          { es: "addHours(n) sobre un Datetime", en: "addHours(n) on a Datetime" },
          { es: "Datetime: un instante nuevo, desplazado.", en: "Datetime: a new instant, shifted." },
          { es: "createdAt.addHours(2)", en: "createdAt.addHours(2)" },
        ],
        [
          { es: "format()", en: "format()" },
          { es: "String: la fecha lista para mostrar.", en: "String: the date ready to display." },
          { es: "createdAt.format()", en: "createdAt.format()" },
        ],
      ],
    },
    {
      type: "h",
      text: { es: "La zona horaria, de una vez por todas", en: "The time zone, once and for all" },
    },
    {
      type: "p",
      text: {
        es: "Un Datetime se guarda siempre en [[gmt]] y se muestra en la zona horaria del usuario que lo mira. Por eso una reunión creada a las 00:30 en Madrid puede aparecer como el día anterior para un compañero en Londres: el instante es el mismo, la etiqueta cambia.",
        en: "A Datetime is always stored in [[gmt]] and displayed in the time zone of whoever is looking at it. That is why a meeting created at 00:30 in Madrid can show up as the previous day for a colleague in London: the instant is identical, the label changes.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "La exportación que «estaba mal»", en: "The export that was “wrong”" },
      text: {
        es: "¿Te ha pasado con una exportación de Data Loader? Un pedido creado a última hora de la noche salía con fecha del día siguiente. A mí me pasó, y abrí un caso a soporte pensando que era un bug. No estaba mal: la exportación viene en GMT y yo miraba la pantalla en hora local. En Apex esa decisión la tomas tú, y de forma explícita: date() te da el día en la zona del usuario y dateGMT() te lo da en GMT.",
        en: "Has it happened to you with a Data Loader export? An order created late at night showed the next day's date. It happened to me, and I opened a support case thinking it was a bug. It was not wrong: the export comes in GMT and I was looking at the screen in local time. In Apex you make that decision yourself, explicitly: date() gives you the day in the user's zone and dateGMT() gives it to you in GMT.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Un Date no tiene zona horaria", en: "A Date has no time zone" },
      text: {
        es: "Y eso es una ventaja, no una carencia. Una fecha de cierre, un cumpleaños o un vencimiento son el mismo día en todo el mundo. Usar Datetime donde bastaba un Date es la forma más rápida de importar un problema que no tenías.",
        en: "And that is a feature, not a gap. A close date, a birthday or a due date are the same day everywhere. Using a Datetime where a Date would do is the quickest way to import a problem you did not have.",
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿por qué rawName.toUpperCase(); en una línea suelta no sirve para nada? En String.valueOf(name.trim().length()), ¿qué se ejecuta primero? ¿Y qué devuelve daysBetween(), un Date o un Integer?",
        en: "Without looking up: why is rawName.toUpperCase(); on a line of its own useless? In String.valueOf(name.trim().length()), what runs first? And what does daysBetween() return, a Date or an Integer?",
      },
    },
  ],
  quiz: [
    {
      id: "m01-l03-q1",
      kind: "single",
      prompt: { es: "¿Qué imprime este código?", en: "What does this code print?" },
      code: {
        es: `String city = '  Madrid  ';
city.trim();
System.debug(city.length());`,
        en: `String city = '  Madrid  ';
city.trim();
System.debug(city.length());`,
      },
      options: [
        { es: "10", en: "10" },
        { es: "6", en: "6" },
        { es: "8", en: "8" },
        { es: "null", en: "null" },
      ],
      answer: 0,
      explain: {
        es: "trim() devuelve un texto nuevo, pero nadie lo guardó, así que city sigue siendo '  Madrid  ': 6 letras más 4 espacios, 10 caracteres.",
        en: "trim() returns a new string, but nobody stored it, so city is still '  Madrid  ': 6 letters plus 4 spaces, 10 characters.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m01-l03-q2",
      kind: "single",
      prompt: { es: "¿Cuál es el valor de match?", en: "What is the value of match?" },
      code: {
        es: `String stored = 'Closed Won';
Boolean match = stored == 'closed won';`,
        en: `String stored = 'Closed Won';
Boolean match = stored == 'closed won';`,
      },
      options: [
        { es: "true", en: "true" },
        { es: "false", en: "false" },
        { es: "null", en: "null" },
        { es: "No compila.", en: "It does not compile." },
      ],
      answer: 0,
      explain: {
        es: "El operador == sobre Strings en Apex ignora mayúsculas y minúsculas. Para una comparación estricta hay que usar equals().",
        en: "The == operator on Strings in Apex ignores case. For a strict comparison you need equals().",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m01-l03-q4",
      kind: "single",
      prompt: {
        es: "Quieres quedarte con los cuatro primeros caracteres de un código de producto. ¿Cuál es correcto?",
        en: "You want the first four characters of a product code. Which one is right?",
      },
      options: [
        { es: "code.substring(0, 4)", en: "code.substring(0, 4)" },
        { es: "code.substring(1, 4)", en: "code.substring(1, 4)" },
        { es: "code.substring(4)", en: "code.substring(4)" },
        { es: "MID(code, 1, 4)", en: "MID(code, 1, 4)" },
      ],
      answer: 0,
      explain: {
        es: "Las posiciones empiezan en 0 y el segundo número marca dónde parar, sin incluirlo. MID(code, 1, 4) es sintaxis de fórmulas, que no existe en Apex.",
        en: "Positions start at 0 and the second number marks where to stop, exclusive. MID(code, 1, 4) is formula syntax, which does not exist in Apex.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m01-l03-q5",
      kind: "text",
      prompt: {
        es: "¿Qué método escribirías para comprobar si un texto está vacío, es solo espacios o ni siquiera existe? Escribe la llamada completa con la variable region dentro.",
        en: "Which method would you write to check whether a piece of text is empty, all spaces, or does not even exist? Write the full call with the variable region inside.",
      },
      accept: [
        "string\\.isblank\\(\\s*region\\s*\\)",
      ],
      placeholder: { es: "String…", en: "String…" },
      explain: {
        es: "String.isBlank(region). Se le pide al tipo, no al dato, precisamente porque tiene que funcionar aunque region no exista.",
        en: "String.isBlank(region). You ask the type, not the value, precisely because it has to work even when region does not exist.",
      },
      tags: [
        "recall",
      ],
    },
    {
      id: "m01-l03-q9",
      kind: "single",
      prompt: { es: "Una de estas líneas no compila. ¿Cuál?", en: "One of these lines does not compile. Which?" },
      options: [
        { es: "Integer n = name.length().toUpperCase();", en: "Integer n = name.length().toUpperCase();" },
        { es: "Integer n = name.trim().length();", en: "Integer n = name.trim().length();" },
        { es: "String s = name.trim().toUpperCase();", en: "String s = name.trim().toUpperCase();" },
        { es: "String s = String.valueOf(name.length());", en: "String s = String.valueOf(name.length());" },
      ],
      answer: 0,
      explain: {
        es: "length() devuelve un Integer, y un Integer no tiene toUpperCase(). Cada eslabón solo admite los métodos del tipo que le llega, igual que en Flow la salida de un elemento solo encaja donde se espera ese tipo.",
        en: "length() returns an Integer, and an Integer has no toUpperCase(). Each link only accepts the methods of the type it receives, just as in Flow an element's output only fits where that type is expected.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m01-l04-q1",
      kind: "single",
      prompt: {
        es: "Necesitas guardar la fecha de cierre prevista de una oportunidad. ¿Qué tipo eliges?",
        en: "You need to store an opportunity's expected close date. Which type do you pick?",
      },
      options: [
        { es: "Date", en: "Date" },
        { es: "Datetime", en: "Datetime" },
        { es: "Time", en: "Time" },
        { es: "String", en: "String" },
      ],
      answer: 0,
      explain: {
        es: "Un cierre es un día, no un instante. Usar Datetime añadiría una zona horaria que nadie pidió y que puede mover el día para otro usuario.",
        en: "A close is a day, not an instant. A Datetime would add a time zone nobody asked for, and one that can shift the day for another user.",
      },
    },
    {
      id: "m01-l04-q2",
      kind: "single",
      prompt: { es: "¿Cuál es el valor de renewal?", en: "What is the value of renewal?" },
      code: {
        es: `Date signed = Date.newInstance(2026, 1, 31);
Date renewal = signed.addMonths(1);`,
        en: `Date signed = Date.newInstance(2026, 1, 31);
Date renewal = signed.addMonths(1);`,
      },
      options: [
        { es: "2026-02-28", en: "2026-02-28" },
        { es: "2026-03-03", en: "2026-03-03" },
        { es: "2026-02-31", en: "2026-02-31" },
        { es: "Lanza un error.", en: "It throws an error." },
      ],
      answer: 0,
      explain: {
        es: "addMonths() ajusta al último día válido del mes destino. Sumar «30 días» a mano habría dado el 2 de marzo, que no es lo que significa «un mes después».",
        en: "addMonths() clamps to the last valid day of the target month. Adding “30 days” by hand would have given 2 March, which is not what “one month later” means.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m01-l04-q5",
      kind: "text",
      prompt: {
        es: "Escribe la expresión que calcula cuántos días faltan desde hoy hasta la variable renewal.",
        en: "Write the expression that calculates how many days remain from today until the variable renewal.",
      },
      accept: [
        "date\\.today\\(\\)\\.daysbetween\\(\\s*renewal\\s*\\)",
        "system\\.today\\(\\)\\.daysbetween\\(\\s*renewal\\s*\\)",
      ],
      placeholder: { es: "Date.today()…", en: "Date.today()…" },
      explain: {
        es: "Date.today().daysBetween(renewal). El orden importa: la fecha desde la que cuentas va delante, y si renewal ya pasó el resultado es negativo.",
        en: "Date.today().daysBetween(renewal). Order matters: the date you count from goes first, and if renewal is in the past the result is negative.",
      },
      tags: [
        "recall",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 2 DE 6 · Ventas pidió que la ficha muestre el nombre «bien escrito», y el contacto de Northwind llegó por el formulario web tal como lo teclea la gente: mayúsculas donde no tocan y espacios de sobra. Límpialo con métodos, pensando primero qué tienes, qué quieres y en qué orden hay que pedir las cosas. Después, la parte del calendario de la ficha: cuándo se firmó, cuándo toca renovar y cuántos días quedan, sin escribir ninguna fecha resultado a mano.",
      en: "TASK 2 OF 6 · Sales asked for the summary to show the name “properly written”, and Northwind's contact came through the web form the way people type: capitals where they do not belong and spare spaces. Clean it up with methods, thinking first about what you have, what you want and in which order to ask for things. Then the calendar part of the summary: when it was signed, when it renews and how many days are left, without typing any resulting date by hand.",
    },
    brief: [
      { es: "Parte de las dos líneas del código de partida. No cambies sus valores.", en: "Start from the two lines in the starter code. Do not change their values." },
      {
        es: "displayName: rawName sin espacios en los extremos y escrito como un nombre propio, es decir, solo la primera letra en mayúscula: 'Ana maría torres'.",
        en: "displayName: rawName without the outer spaces and written like a proper name, that is, only the first letter capitalised: 'Ana maría torres'.",
      },
      { es: "cleanEmail: rawEmail sin espacios en los extremos y todo en minúsculas.", en: "cleanEmail: rawEmail without the outer spaces and all in lower case." },
      { es: "isDotCom: Boolean que diga si cleanEmail acaba en '.com'.", en: "isDotCom: a Boolean saying whether cleanEmail ends in '.com'." },
      {
        es: "initial: la primera letra de cleanEmail, en mayúscula ('V'). Tiene que ser un String.",
        en: "initial: the first letter of cleanEmail, capitalised ('V'). It must be a String.",
      },
      {
        es: "lengthLabel: cuántos caracteres tiene cleanEmail, pero ya convertido a texto para poder mostrarlo.",
        en: "lengthLabel: how many characters cleanEmail has, already converted to text so it can be displayed.",
      },
      { es: "summary: displayName, un espacio, y cleanEmail entre los signos < y >.", en: "summary: displayName, a space, and cleanEmail between < and >." },
      {
        es: "signedDate: el contrato se firmó el 15 de marzo de 2026. Solo importa el día.",
        en: "signedDate: the contract was signed on 15 March 2026. Only the day matters.",
      },
      {
        es: "renewalDate: exactamente un año después de la firma. Calcúlalo desde signedDate.",
        en: "renewalDate: exactly one year after signing. Compute it from signedDate.",
      },
      {
        es: "daysUntilRenewal: cuántos días faltan desde hoy hasta la renovación. Elige el tipo correcto para un recuento de días.",
        en: "daysUntilRenewal: how many days remain from today until the renewal. Choose the right type for a count of days.",
      },
      { es: "renewalYear: el año de la renovación, como número.", en: "renewalYear: the renewal year, as a number." },
      {
        es: "reminderSentAt: el instante exacto en que se envía el aviso, que es ahora mismo.",
        en: "reminderSentAt: the exact instant the reminder is sent, which is right now.",
      },
      {
        es: "Todo se calcula con métodos: no escribas a mano ningún resultado, ni 'V', ni el 20, ni el nombre ya arreglado.",
        en: "Everything is computed with methods: do not type any result by hand — not 'V', not 20, not the tidied name.",
      },
    ],
    starter: {
      es: `// CASO: campaña de renovaciones · cliente Northwind Trading
// Tarea 2 de 6: el contacto, tal y como lo mandó el formulario web, y el calendario.
String rawName = '  ANA maría TORRES  ';
String rawEmail = ' Ventas@Northwind.COM ';

// Parte 1: seis valores de texto. Ninguno sale de un solo método.


// Parte 2: el calendario. Cinco valores: elige el tipo de cada uno.

`,
      en: `// CASE: renewals campaign · customer Northwind Trading
// Task 2 of 6: the contact, exactly as the web form sent it.
String rawName = '  ANA maría TORRES  ';
String rawEmail = ' Ventas@Northwind.COM ';

// Six values. Not one of them comes out of a single method.

`,
    },
    hints: [
      {
        es: "Yo empiezo por los checks en rojo y miro a qué parte pertenecen: texto o calendario. En el texto suele fallar el orden de los métodos o un resultado que no se guardó; en las fechas, el tipo (un día es Date, un recuento de días es Integer, un instante es Datetime).",
        en: "I start with the red checks and see which part they belong to: text or calendar. In the text part it is usually the order of the methods or a result that was not stored; in the dates, the type (a day is a Date, a count of days is an Integer, an instant is a Datetime).",
      },
      {
        es: "Un String no cambia nunca: cada método devuelve uno nuevo, así que encadénalos de izquierda a derecha y guarda el resultado. Para capitalizar bien, primero baja todo a minúsculas. Y en fechas, no escribas la renovación: pídesela a la firma con addYears(1); los días que faltan salen de Date.today().daysBetween(…).",
        en: "A String never changes: every method returns a new one, so chain them left to right and store the result. To capitalise properly, lower-case everything first. And for the dates, do not type the renewal: ask the signing date with addYears(1); the days left come from Date.today().daysBetween(…).",
      },
      {
        es: "Te dejo dos moldes: String displayName = rawName.trim().toLowerCase().capitalize(); y Date renewalDate = signedDate.addYears(1); El resto sigue el mismo patrón: el dato de partida, un punto, el método, y el resultado guardado en una variable del tipo correcto.",
        en: "Here are two templates: String displayName = rawName.trim().toLowerCase().capitalize(); and Date renewalDate = signedDate.addYears(1); The rest follows the same pattern: the starting value, a dot, the method, and the result stored in a variable of the right type.",
      },
    ],
    solution: {
      es: `String rawName = '  ANA maría TORRES  ';
String rawEmail = ' Ventas@Northwind.COM ';

String displayName = rawName.trim().toLowerCase().capitalize();
String cleanEmail = rawEmail.trim().toLowerCase();
Boolean isDotCom = cleanEmail.endsWith('.com');
String initial = cleanEmail.substring(0, 1).toUpperCase();
String lengthLabel = String.valueOf(cleanEmail.length());
String summary = displayName + ' <' + cleanEmail + '>';

Date signedDate = Date.newInstance(2026, 3, 15);
Date renewalDate = signedDate.addYears(1);
Integer daysUntilRenewal = Date.today().daysBetween(renewalDate);
Integer renewalYear = renewalDate.year();
Datetime reminderSentAt = Datetime.now();`,
      en: `String rawName = '  ANA maría TORRES  ';
String rawEmail = ' Ventas@Northwind.COM ';

String displayName = rawName.trim().toLowerCase().capitalize();
String cleanEmail = rawEmail.trim().toLowerCase();
Boolean isDotCom = cleanEmail.endsWith('.com');
String initial = cleanEmail.substring(0, 1).toUpperCase();
String lengthLabel = String.valueOf(cleanEmail.length());
String summary = displayName + ' <' + cleanEmail + '>';

Date signedDate = Date.newInstance(2026, 3, 15);
Date renewalDate = signedDate.addYears(1);
Integer daysUntilRenewal = Date.today().daysBetween(renewalDate);
Integer renewalYear = renewalDate.year();
Datetime reminderSentAt = Datetime.now();`,
    },
    checks: [
      {
        id: "l03-c1",
        label: { es: "displayName limpia, baja a minúsculas y capitaliza, en ese orden", en: "displayName trims, lower-cases and capitalises, in that order" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "rawName\\s*\\.\\s*trim\\s*\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "rawName\\s*\\.[^;]*toLowerCase\\s*\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "String\\s+displayName\\s*=[^;]*capitalize\\s*\\(\\s*\\)",
            },
            {
              op: "absent",
              pattern: "capitalize\\s*\\(\\s*\\)\\s*\\.\\s*toLowerCase\\s*\\(\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Son tres métodos encadenados sobre rawName. capitalize() solo cambia la primera letra: si llega 'ANA MARÍA TORRES', devuelve 'ANA MARÍA TORRES'. Hay que pasar a minúsculas ANTES de capitalizar.",
          en: "It is three methods chained on rawName. capitalize() only changes the first letter: if 'ANA MARÍA TORRES' arrives, it returns 'ANA MARÍA TORRES'. You must lower-case BEFORE capitalising.",
        },
        otter: {
          es: "displayName es como limpiar un dato antes de importarlo: quitar espacios, bajar todo a minúsculas y solo entonces capitalizar, en ese orden. capitalize() solo cambia la primera letra: si le llega 'ANA MARÍA TORRES', devuelve 'ANA MARÍA TORRES'.",
          en: "displayName is like cleaning data before an import: remove the spaces, lowercase everything and only then capitalize, in that order. capitalize() only changes the first letter: given 'ANA MARÍA TORRES', it returns 'ANA MARÍA TORRES'.",
        },
        onPass: {
          es: "Ese es el punto: en una cadena, cada método recibe lo que dejó el anterior, así que el orden cambia el resultado.",
          en: "That is the point: in a chain each method receives what the previous one left, so the order changes the result.",
        },
      },
      {
        id: "l03-c2",
        label: { es: "cleanEmail sale de rawEmail, sin espacios y en minúsculas", en: "cleanEmail comes from rawEmail, trimmed and lower-cased" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "String\\s+cleanEmail\\s*=\\s*rawEmail\\s*\\.",
            },
            {
              op: "match",
              pattern: "cleanEmail\\s*=[^;]*trim\\s*\\(\\s*\\)",
            },
            {
              op: "match",
              pattern: "cleanEmail\\s*=[^;]*toLowerCase\\s*\\(\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Un correo se compara y se guarda siempre en minúsculas. Aquí el orden da igual (trim() y toLowerCase() no se estorban), pero los dos tienen que estar, y partiendo de rawEmail.",
          en: "An email is always stored and compared in lower case. Here the order does not matter — trim() and toLowerCase() do not interfere — but both must be there, starting from rawEmail.",
        },
        otter: {
          es: "cleanEmail es la limpieza que harías en Excel antes de importar contactos: sin espacios y en minúsculas, porque un correo se compara siempre en minúsculas. Aquí el orden da igual, pero los dos métodos tienen que estar, partiendo de rawEmail.",
          en: "cleanEmail is the clean-up you would do in Excel before importing contacts: no spaces and lowercase, because an email is always compared in lowercase. The order does not matter here, but both methods must be there, starting from rawEmail.",
        },
      },
      {
        id: "l03-c3",
        label: { es: "isDotCom es Boolean y pregunta por el final del texto", en: "isDotCom is a Boolean and asks about the end of the text" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Boolean\\s+isDotCom\\s*=",
            },
            {
              op: "match",
              pattern: "isDotCom\\s*=[^;]*cleanEmail\\s*\\.\\s*endsWith\\s*\\(\\s*'\\.com'\\s*\\)",
              flags: "",
            },
          ],
        },
        onFail: {
          es: "«¿Acaba en algo?» es una pregunta de sí o no: el tipo es Boolean y el método es endsWith('.com'), pedido sobre cleanEmail. Sobre rawEmail fallaría por el espacio final y por las mayúsculas.",
          en: "“Does it end with something?” is a yes/no question: the type is Boolean and the method is endsWith('.com'), asked of cleanEmail. On rawEmail it would fail because of the trailing space and the capitals.",
        },
        otter: {
          es: "isDotCom es un checkbox: «¿acaba en .com?» es de sí o no, así que es Boolean. En una fórmula usarías RIGHT(Email, 4) = '.com'; en Apex es endsWith('.com'), pedido sobre cleanEmail: sobre rawEmail fallaría por el espacio final y las mayúsculas.",
          en: "isDotCom is a checkbox: «does it end in .com?» is yes or no, so it is a Boolean. In a formula you would use RIGHT(Email, 4) = '.com'; in Apex it is endsWith('.com'), asked of cleanEmail: on rawEmail it would fail because of the trailing space and the capitals.",
        },
      },
      {
        id: "l03-c4",
        label: { es: "initial recorta un carácter y lo pone en mayúscula", en: "initial slices one character and upper-cases it" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "String\\s+initial\\s*=",
            },
            {
              op: "match",
              pattern: "initial\\s*=[^;]*substring\\s*\\(\\s*0\\s*,\\s*1\\s*\\)",
            },
            {
              op: "match",
              pattern: "initial\\s*=[^;]*toUpperCase\\s*\\(\\s*\\)",
            },
            {
              op: "absent",
              pattern: "initial\\s*=\\s*'[Vv]'",
            },
          ],
        },
        onFail: {
          es: "Un solo carácter, el de la posición 0: substring(0, 1), porque el segundo número marca dónde parar sin incluirlo. Y después, en mayúscula. Escribir 'V' a mano funciona con este correo y con ninguno más.",
          en: "A single character, the one at position 0: substring(0, 1), because the second number marks where to stop, exclusive. And then upper-cased. Typing 'V' by hand works for this email and no other.",
        },
        otter: {
          es: "initial es como LEFT(Email, 1) en una fórmula, pero en Apex se dice substring(0, 1): se empieza a contar en 0 y el segundo número marca dónde parar sin incluirlo. Después, en mayúscula. Escribir 'V' a mano sirve para este correo y para ninguno más.",
          en: "initial is like LEFT(Email, 1) in a formula, but in Apex you say substring(0, 1): counting starts at 0 and the second number marks where to stop, without including it. Then uppercase it. Typing 'V' by hand works for this email and no other.",
        },
      },
      {
        id: "l03-c5",
        label: { es: "lengthLabel anida el recuento dentro de String.valueOf()", en: "lengthLabel nests the count inside String.valueOf()" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "String\\s+lengthLabel\\s*=[^;]*String\\s*\\.\\s*valueOf\\s*\\(",
            },
            {
              op: "match",
              pattern: "lengthLabel\\s*=[^;]*cleanEmail\\s*\\.\\s*length\\s*\\(\\s*\\)",
            },
            {
              op: "absent",
              pattern: "lengthLabel\\s*=\\s*'\\d",
            },
          ],
        },
        onFail: {
          es: "length() devuelve un Integer y lo que pides es un texto, así que el recuento va DENTRO de los paréntesis de String.valueOf(). Y se cuenta el correo ya limpio: rawEmail tiene dos caracteres de más.",
          en: "length() returns an Integer and what you want is text, so the count goes INSIDE String.valueOf()'s brackets. And it counts the clean email: rawEmail has two characters too many.",
        },
        otter: {
          es: "lengthLabel es el TEXT(LEN(…)) de las fórmulas: length() devuelve un número y tú quieres texto, así que el recuento va DENTRO de los paréntesis de String.valueOf(). Y se cuenta el correo ya limpio: rawEmail tiene dos caracteres de más.",
          en: "lengthLabel is the TEXT(LEN(…)) of formulas: length() returns a number and you want text, so the count goes INSIDE the brackets of String.valueOf(). And you count the email that is already clean: rawEmail has two characters too many.",
        },
        onPass: {
          es: "Anidado de libro: primero se resuelve lo de dentro, y su resultado entra en el método de fuera.",
          en: "Textbook nesting: the inside resolves first, and its result goes into the outer method.",
        },
      },
      {
        id: "l03-c6",
        label: { es: "summary se compone con las variables, no con el texto escrito a mano", en: "summary is composed from the variables, not from hand-typed text" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "String\\s+summary\\s*=[^;]*displayName",
            },
            {
              op: "match",
              pattern: "summary\\s*=[^;]*cleanEmail",
            },
            {
              op: "match",
              pattern: "summary\\s*=[^;]*'[^']*<",
            },
          ],
        },
        onFail: {
          es: "Los trozos fijos (el espacio y los signos < y >) van entre comillas; los que cambian son displayName y cleanEmail, unidos con el signo más. Si escribes el nombre dentro de las comillas, el resumen será el mismo para todos los contactos.",
          en: "The fixed bits — the space and the < > signs — go in quotes; the changing ones are displayName and cleanEmail, joined with plus. If you type the name inside the quotes, the summary will be identical for every contact.",
        },
        otter: {
          es: "summary es como una plantilla de email con campos de combinación: los trozos fijos (el espacio y los signos < y >) van entre comillas, y los que cambian son displayName y cleanEmail, unidos con el signo más. Si escribes el nombre dentro de las comillas, todos los contactos recibirían el mismo resumen.",
          en: "summary is like an email template with merge fields: the fixed bits (the space and the < and > signs) go in quotes, and the changing ones are displayName and cleanEmail, joined with the plus sign. Type the name inside the quotes and every contact would get the same summary.",
        },
      },
      {
        id: "l03-c7",
        label: { es: "No se descarta ninguna llamada a método", en: "No method call is thrown away" },
        rule: {
          op: "absent",
          pattern: "^\\s*\\w+\\s*\\.\\s*(trim|toUpperCase|toLowerCase|capitalize|substring)\\s*\\([^)]*\\)\\s*;\\s*$",
          flags: "im",
        },
        onFail: {
          es: "Hay una llamada a un método en su propia línea, sin asignar. Los String son inmutables: ese resultado se calcula y se descarta.",
          en: "There is a method call on its own line, unassigned. Strings are immutable: that result is computed and discarded.",
        },
        optional: true,
      },
      {
        id: "l04-c1",
        label: { es: "signedDate es un Date construido, no un texto", en: "signedDate is a built Date, not text" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Date\\s+signedDate\\s*=\\s*Date\\s*\\.\\s*newInstance\\s*\\(\\s*2026\\s*,\\s*3\\s*,\\s*15\\s*\\)",
            },
            {
              op: "absent",
              pattern: "signedDate\\s*=\\s*'",
            },
          ],
        },
        onFail: {
          es: "Una fecha entre comillas es texto: no sabe sumar años. Constrúyela con Date.newInstance(2026, 3, 15).",
          en: "A date in quotes is text: it cannot add years. Build it with Date.newInstance(2026, 3, 15).",
        },
        otter: {
          es: "Mira signedDate. Si la escribiste entre comillas, es como guardar una fecha en un campo de texto: se ve igual, pero no puedes sumarle días ni filtrar por rango en un informe. Constrúyela como una fecha de verdad: Date.newInstance(2026, 3, 15).",
          en: "Look at signedDate. If you wrote it in quotes, it is like storing a date in a text field: it looks the same, but you cannot add days to it or filter it by range in a report. Build it as a real date: Date.newInstance(2026, 3, 15).",
        },
      },
      {
        id: "l04-c2",
        label: { es: "renewalDate se calcula desde signedDate", en: "renewalDate is computed from signedDate" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Date\\s+renewalDate\\s*=\\s*signedDate\\s*\\.\\s*add(Years|Months)\\s*\\(",
            },
          ],
        },
        onFail: {
          es: "«Un año después» se calcula, no se escribe: signedDate.addYears(1). Si mañana cambia la fecha de firma, la renovación debe seguirla sola.",
          en: "“One year later” is computed, not typed: signedDate.addYears(1). If the signing date changes tomorrow, the renewal has to follow on its own.",
        },
        otter: {
          es: "renewalDate tiene que comportarse como un campo fórmula que depende de la firma: si cambia signedDate, la renovación se mueve sola. Si la escribes a mano, es como un campo que alguien tiene que acordarse de actualizar. Sácala de signedDate con addYears(1).",
          en: "renewalDate has to behave like a formula field based on the signing date: if signedDate changes, the renewal moves on its own. Typing it by hand is like a field someone has to remember to update. Derive it from signedDate with addYears(1).",
        },
        onPass: {
          es: "Derivar la fecha en vez de escribirla es lo que hace que el código siga siendo correcto el año que viene.",
          en: "Deriving the date instead of typing it is what keeps the code correct next year.",
        },
      },
      {
        id: "l04-c3",
        label: { es: "daysUntilRenewal es Integer y usa daysBetween()", en: "daysUntilRenewal is an Integer using daysBetween()" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Integer\\s+daysUntilRenewal\\s*=",
            },
            {
              op: "match",
              pattern: "daysBetween\\s*\\(\\s*renewalDate\\s*\\)",
            },
            {
              op: "match",
              pattern: "(Date|System)\\s*\\.\\s*today\\s*\\(\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Un recuento de días es un número entero, no una fecha. Y tiene que contarse desde hoy: Date.today().daysBetween(renewalDate).",
          en: "A count of days is a whole number, not a date. And it must count from today: Date.today().daysBetween(renewalDate).",
        },
        otter: {
          es: "daysUntilRenewal es un recuento, igual que el resultado de Renewal_Date__c - TODAY() en una fórmula: un Number, no un Date. Decláralo Integer y cuenta desde hoy, con hoy delante del punto: Date.today().daysBetween(renewalDate).",
          en: "daysUntilRenewal is a count, just like the result of Renewal_Date__c - TODAY() in a formula: a Number, not a Date. Declare it as an Integer and count from today, with today before the dot: Date.today().daysBetween(renewalDate).",
        },
      },
      {
        id: "l04-c4",
        label: { es: "renewalYear sale de la propia fecha", en: "renewalYear comes from the date itself" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Integer\\s+renewalYear\\s*=",
            },
            {
              op: "match",
              pattern: "renewalYear\\s*=\\s*renewalDate\\s*\\.\\s*year\\s*\\(\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Escribir 2027 a mano funciona hasta el primer contrato firmado en otra fecha. year() te lo da a partir de renewalDate.",
          en: "Typing 2027 by hand works until the first contract signed on another date. year() derives it from renewalDate.",
        },
        otter: {
          es: "Con renewalYear, piensa en YEAR(Renewal_Date__c) en una fórmula: nunca pondrías 2027 fijo, porque el siguiente contrato sería de otro año. Pídeselo a la propia fecha: renewalDate.year().",
          en: "For renewalYear, think of YEAR(Renewal_Date__c) in a formula: you would never hard-code 2027, because the next contract would be another year. Ask the date itself: renewalDate.year().",
        },
      },
      {
        id: "l04-c5",
        label: { es: "reminderSentAt es un Datetime del instante actual", en: "reminderSentAt is a Datetime of the current instant" },
        rule: {
          op: "match",
          pattern: "Datetime\\s+reminderSentAt\\s*=\\s*Datetime\\s*\\.\\s*now\\s*\\(\\s*\\)",
        },
        onFail: {
          es: "«El instante exacto» es lo único de este ejercicio que sí necesita hora y zona horaria: Datetime.now(). Date.today() perdería la hora.",
          en: "“The exact instant” is the only thing here that genuinely needs a time and a zone: Datetime.now(). Date.today() would drop the time.",
        },
        otter: {
          es: "reminderSentAt es el único dato que necesita la hora exacta: es la diferencia entre un campo Date y uno Date/Time. Datetime.now() guarda el instante con su hora; Date.today() la perdería.",
          en: "reminderSentAt is the only piece that needs the exact time: it is the difference between a Date field and a Date/Time one. Datetime.now() keeps the instant with its time; Date.today() would lose it.",
        },
      },
    ],
    rubric: [
      {
        es: "Dos preguntas para pensar: si el formulario enviara el correo vacío, ¿en qué punto exacto de tus cadenas reventaría? Y si mañana piden el dominio del correo (lo que va detrás de la arroba), ¿con qué método empezarías a buscarlo?",
        en: "Two questions to chew on: if the form sent an empty email, at which exact point in your chains would it blow up? And if tomorrow they ask for the email's domain — what comes after the @ — which method would you start looking with?",
      },
    ],
    outro: {
      es: "Ya limpias texto con métodos encadenados y anidados, y haces cuentas con fechas sin escribirlas a mano. En la tarea 3, todo lo que llevabas en variables sueltas entra donde de verdad vive: dentro de un registro. Y llega un Lead a medias.",
      en: "You now clean text with chained and nested methods, and do date arithmetic without typing dates by hand. In task 3, everything you carried in loose variables moves where it really lives: inside a record. And a half-filled Lead arrives.",
    },
    voice: "otter",
  },
};
