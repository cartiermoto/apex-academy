import type { Lesson } from "@/lib/types";

export const l11InternasEnums: Lesson = {
  id: "m05-l11",
  slug: "clases-internas-y-enums",
  n: 11,
  kind: "lesson",
  minutes: 22,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 10", en: "Remember? · Review of lesson 10" },
    prompt: { es: "Mañana el presupuesto cobra también una formación, con una clase nueva que implementa Billable. ¿Cuántas líneas del bucle que suma el subtotal cambian?", en: "Tomorrow the quote also charges for a training course, with a new class that implements Billable. How many lines of the loop that adds up the subtotal change?" },
    options: [
      { es: "Ninguna", en: "None" },
      { es: "Una por cada clase nueva", en: "One per new class" },
      { es: "Hay que reescribirlo", en: "It has to be rewritten" },
    ],
    answer: 0,
    explain: { es: "Ninguna: el bucle solo conoce el contrato. Añades la formación a la lista y listo.", en: "None: the loop only knows the contract. You add the training course to the list and that is it." },
  },
  title: { es: "Clases internas y Enums", en: "Inner classes and Enums" },
  summary: {
    es: "Un enum es una lista cerrada de valores que el compilador vigila. Una clase interna agrupa datos que solo tienen sentido junto a su clase, como una fila de informe con columnas de varios objetos.",
    en: "An enum is a closed list of values the compiler watches over. An inner class groups data that only makes sense next to its class, like a report row with columns from several objects.",
  },
  analogy: {
    es: "Un picklist restringido (enum) y una fila de informe con columnas de varios objetos (clase wrapper)",
    en: "A restricted picklist (enum) and a report row with columns from several objects (wrapper class)",
  },
  objectives: [
    {
      es: "Declarar un enum, usar sus valores y recorrerlo con switch.",
      en: "Declare an enum, use its values and route on it with switch.",
    },
    {
      es: "Escribir una clase interna y usarla desde fuera con Externa.Interna.",
      en: "Write an inner class and use it from outside as Outer.Inner.",
    },
    {
      es: "Reconocer el patrón wrapper: juntar en un objeto datos que vienen de sitios distintos.",
      en: "Recognise the wrapper pattern: gathering into one object data that comes from different places.",
    },
  ],

  theory: [
    {
      type: "lead",
      text: {
        es: "Dos herramientas pequeñas para cerrar el módulo, y las dos las verás en casi cualquier org. Los enums acaban con los errores de escribir mal un texto. Las clases internas mantienen juntas las piezas que solo existen para servir a una clase.",
        en: "Two small tools to close the module, and you will see both in almost any org. Enums put an end to mistyped-text bugs. Inner classes keep together the pieces that only exist to serve one class.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "Yo lo veo así: un picklist restringido solo acepta sus valores; nadie puede guardar 'Hgih' en Priority. Un enum es eso, pero lo vigila el compilador: si escribes un valor que no existe, la clase ni siquiera se guarda. Y una clase wrapper es como una fila de un informe con columnas de Account y de Opportunity: un objeto hecho a medida para llevar juntos datos de varios sitios.",
        en: "This is how I see it: a restricted picklist only accepts its values; nobody can save 'Hgih' in Priority. An enum is that, but the compiler guards it: write a value that does not exist and the class will not even save. And a wrapper class is like a report row with Account and Opportunity columns: an object made to measure to carry data from several places together.",
      },
      voice: "otter",
    },
    {
      type: "h",
      text: { es: "Enum: una lista cerrada de valores", en: "Enum: a closed list of values" },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Tier.cls",
          code: {
            es: `public enum Tier { STANDARD, PRIORITY, CRITICAL }`,
            en: `public enum Tier { STANDARD, PRIORITY, CRITICAL }`,
          },
        },
        {
          file: "Execute Anonymous",
          code: {
            es: `Tier current = Tier.CRITICAL;
System.debug(current.name());
System.debug(current.ordinal());

String asText = 'CRITCAL';
Tier typo = Tier.CRITCAL;`,
            en: `Tier current = Tier.CRITICAL;
System.debug(current.name());
System.debug(current.ordinal());

String asText = 'CRITCAL';
Tier typo = Tier.CRITCAL;`,
          },
        },
      ],
      steps: [
        {
          title: { es: "Una lista cerrada", en: "A closed list" },
          text: {
            es: "Tres valores y ni uno más, como un picklist restringido. Cada uno tiene su posición.",
            en: "Three values and not one more, like a restricted picklist. Each has its position.",
          },
          at: [0, 1, 1],
          objects: [
            {
              name: "Tier",
              fields: [
                { name: "0", value: { es: "STANDARD", en: "STANDARD" }, fresh: true },
                { name: "1", value: { es: "PRIORITY", en: "PRIORITY" }, fresh: true },
                { name: "2", value: { es: "CRITICAL", en: "CRITICAL" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Un valor de la lista", en: "A value from the list" },
          text: {
            es: "Se escribe con el nombre del enum delante y sin comillas. name() te lo da como texto.",
            en: "You write it with the enum's name in front and no quotes. name() gives it to you as text.",
          },
          at: [1, 1, 2],
          objects: [
            {
              name: "Tier",
              fields: [
                { name: "0", value: { es: "STANDARD", en: "STANDARD" } },
                { name: "1", value: { es: "PRIORITY", en: "PRIORITY" } },
                { name: "2", value: { es: "CRITICAL", en: "CRITICAL" } },
              ],
            },
            {
              name: "current",
              fields: [
                { name: "Tier", value: { es: "", en: "" } },
              ],
              result: { es: "CRITICAL", en: "CRITICAL" },
            },
          ],
        },
        {
          title: { es: "Te toca: su posición", en: "Your turn: its position" },
          text: {
            es: "¿Qué imprime ordinal()?",
            en: "What does ordinal() print?",
          },
          at: [1, 3, 3],
          guess: {
            options: ["1", "2", "3"],
            answer: 1,
            right: { es: "Eso es: imprime 2. Se cuenta desde 0, como en las listas.", en: "That is it: it prints 2. Counting starts at 0, as in lists." },
            wrong: { es: "Imprime 2. Se cuenta desde 0, como en las listas.", en: "It prints 2. Counting starts at 0, as in lists." },
          },
          objects: [
            {
              name: "current",
              fields: [
                { name: "Tier", value: { es: "", en: "" } },
              ],
              result: { es: "CRITICAL", en: "CRITICAL" },
            },
            {
              name: "Debug",
              fields: [],
              result: { es: "2", en: "2" },
              secret: { es: "?", en: "?" },
            },
          ],
        },
        {
          title: { es: "Con un texto, la errata se cuela", en: "With text, the typo slips in" },
          text: {
            es: "Falta una letra y Apex no dice nada. Lo descubrirás cuando un caso crítico no se trate como tal.",
            en: "A letter is missing and Apex says nothing. You will find out when a critical case is not treated as one.",
          },
          at: [1, 5, 5],
          objects: [
            {
              name: "asText",
              fields: [
                { name: "String", value: { es: "", en: "" } },
              ],
              result: { es: "'CRITCAL'", en: "'CRITCAL'" },
            },
          ],
        },
        {
          title: { es: "Con un enum, no", en: "With an enum, it does not" },
          text: {
            es: "La misma errata, y esta línea no compila: ese valor no está en la lista. El error lo ves tú, no tus usuarios.",
            en: "The same typo, and this line does not compile: that value is not in the list. You see the error, not your users.",
          },
          at: [1, 6, 6],
          objects: [
            {
              name: "Tier",
              fields: [
                { name: "0", value: { es: "STANDARD", en: "STANDARD" } },
                { name: "1", value: { es: "PRIORITY", en: "PRIORITY" } },
                { name: "2", value: { es: "CRITICAL", en: "CRITICAL" } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "p",
      text: {
        es: "Los enums encajan de maravilla con el switch del Módulo 2. Hay una particularidad: en los when se escribe solo el valor, sin el nombre del enum delante. Y como el compilador conoce todos los valores, un enum es mucho más seguro que repartir por textos.",
        en: "Enums fit Module 2's switch beautifully. There is one quirk: in the whens you write just the value, without the enum's name in front. And since the compiler knows every value, an enum is much safer than routing by text.",
      },
    },
    {
      type: "code",
      code: {
        es: `switch on current {
    when CRITICAL { slaHours = 4; }      // CRITICAL, no Tier.CRITICAL
    when PRIORITY { slaHours = 24; }
    when else     { slaHours = 72; }
}`,
        en: `switch on current {
    when CRITICAL { slaHours = 4; }      // CRITICAL, not Tier.CRITICAL
    when PRIORITY { slaHours = 24; }
    when else     { slaHours = 72; }
}`,
      },
    },
    {
      type: "h",
      text: { es: "Clases internas y el patrón wrapper", en: "Inner classes and the wrapper pattern" },
    },
    {
      type: "p",
      text: {
        es: "Una clase puede declarar otra dentro de sus llaves. Desde fuera se nombra como Externa.Interna. Se usa sobre todo para el patrón wrapper: un objeto pequeño que junta datos de varios registros (el nombre del caso, su nivel, sus horas de respuesta) y que solo tiene sentido para esa clase. Lo verás muchísimo cuando envíes datos a una pantalla con LWC.",
        en: "A class can declare another inside its braces. From outside it is named as Outer.Inner. It is used above all for the wrapper pattern: a small object gathering data from several records — the case's subject, its tier, its response hours — that only makes sense for that class. You will see it constantly when sending data to a screen with LWC.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "CaseRouter.cls",
          code: {
            es: `public class CaseRouter {
    public enum Tier { STANDARD, PRIORITY, CRITICAL }

    public class Assignment {
        public String caseSubject;
        public Tier tier;
        public Integer slaHours;
    }

    public static Assignment route(Case c) {
        Assignment result = new Assignment();
        result.caseSubject = c.Subject;
        result.tier = c.Priority == 'High'
            ? Tier.CRITICAL : Tier.STANDARD;
        result.slaHours =
            result.tier == Tier.CRITICAL ? 4 : 72;
        return result;
    }
}`,
            en: `public class CaseRouter {
    public enum Tier { STANDARD, PRIORITY, CRITICAL }

    public class Assignment {
        public String caseSubject;
        public Tier tier;
        public Integer slaHours;
    }

    public static Assignment route(Case c) {
        Assignment result = new Assignment();
        result.caseSubject = c.Subject;
        result.tier = c.Priority == 'High'
            ? Tier.CRITICAL : Tier.STANDARD;
        result.slaHours =
            result.tier == Tier.CRITICAL ? 4 : 72;
        return result;
    }
}`,
          },
        },
        {
          file: "Execute Anonymous",
          code: {
            es: `Case c = new Case(
    Subject = 'Portal caído', Priority = 'High');

CaseRouter.Assignment a = CaseRouter.route(c);
System.debug(a.slaHours);`,
            en: `Case c = new Case(
    Subject = 'Portal down', Priority = 'High');

CaseRouter.Assignment a = CaseRouter.route(c);
System.debug(a.slaHours);`,
          },
        },
      ],
      steps: [
        {
          title: { es: "Una clase dentro de otra", en: "A class inside another" },
          text: {
            es: "Assignment es una cajita con tres datos que nadie más tiene juntos. Solo le sirve a CaseRouter, así que vive dentro.",
            en: "Assignment is a little box with three pieces of data nobody else holds together. Only CaseRouter needs it, so it lives inside.",
          },
          at: [0, 4, 8],
          objects: [],
        },
        {
          title: { es: "Entra un caso", en: "A case comes in" },
          text: {
            es: "El registro de siempre, con sus campos.",
            en: "The usual record, with its fields.",
          },
          at: [1, 1, 2],
          objects: [
            {
              name: "Case",
              refs: ["c"],
              fields: [
                { name: "Subject", value: { es: "Portal caído", en: "Portal down" }, fresh: true },
                { name: "Priority", value: { es: "High", en: "High" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Se fabrica la cajita", en: "The little box is made" },
          text: {
            es: "Dentro de la clase basta con escribir Assignment. El asunto se copia del caso.",
            en: "Inside the class you just write Assignment. The subject is copied from the case.",
          },
          at: [0, 11, 12],
          objects: [
            {
              name: "Case",
              refs: ["c"],
              fields: [
                { name: "Subject", value: { es: "Portal caído", en: "Portal down" } },
                { name: "Priority", value: { es: "High", en: "High" } },
              ],
            },
            {
              name: "Assignment",
              refs: ["result"],
              fields: [
                { name: "caseSubject", value: { es: "Portal caído", en: "Portal down" }, fresh: true },
                { name: "tier", value: { es: "null", en: "null" } },
                { name: "slaHours", value: { es: "null", en: "null" } },
              ],
            },
          ],
        },
        {
          title: { es: "Un nivel que el caso no tiene", en: "A tier the case does not have" },
          text: {
            es: "No es un campo del caso: lo decide este código a partir de la prioridad.",
            en: "It is not a field on the case: this code decides it from the priority.",
          },
          at: [0, 13, 14],
          objects: [
            {
              name: "Case",
              refs: ["c"],
              fields: [
                { name: "Subject", value: { es: "Portal caído", en: "Portal down" } },
                { name: "Priority", value: { es: "High", en: "High" } },
              ],
            },
            {
              name: "Assignment",
              refs: ["result"],
              fields: [
                { name: "caseSubject", value: { es: "Portal caído", en: "Portal down" } },
                { name: "tier", value: { es: "CRITICAL", en: "CRITICAL" }, fresh: true },
                { name: "slaHours", value: { es: "null", en: "null" } },
              ],
            },
          ],
        },
        {
          title: { es: "Y las horas de respuesta", en: "And the response hours" },
          text: {
            es: "Critical son 4 horas. Lo demás, 72.",
            en: "Critical means 4 hours. Anything else, 72.",
          },
          at: [0, 15, 16],
          objects: [
            {
              name: "Case",
              refs: ["c"],
              fields: [
                { name: "Subject", value: { es: "Portal caído", en: "Portal down" } },
                { name: "Priority", value: { es: "High", en: "High" } },
              ],
            },
            {
              name: "Assignment",
              refs: ["result"],
              fields: [
                { name: "caseSubject", value: { es: "Portal caído", en: "Portal down" } },
                { name: "tier", value: { es: "CRITICAL", en: "CRITICAL" } },
                { name: "slaHours", value: { es: "4", en: "4" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Desde fuera, con apellido", en: "From outside, with its surname" },
          text: {
            es: "Fuera de la clase se escribe CaseRouter.Assignment. Un solo objeto trae las tres cosas juntas: eso es un wrapper.",
            en: "Outside the class you write CaseRouter.Assignment. A single object brings the three things together: that is a wrapper.",
          },
          at: [1, 4, 4],
          objects: [
            {
              name: "Assignment",
              refs: ["a"],
              fields: [
                { name: "caseSubject", value: { es: "Portal caído", en: "Portal down" } },
                { name: "tier", value: { es: "CRITICAL", en: "CRITICAL" } },
                { name: "slaHours", value: { es: "4", en: "4" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: ¿y si es Medium?", en: "Your turn: what if it is Medium?" },
          text: {
            es: "El mismo caso, pero con Priority = 'Medium'. ¿Cuántas horas saldrían?",
            en: "The same case, but with Priority = 'Medium'. How many hours would come out?",
          },
          at: [0, 15, 16],
          guess: {
            options: ["4", "24", "72"],
            answer: 2,
            right: { es: "Eso es: salen 72. Todo lo que no es High acaba en STANDARD.", en: "That is it: it comes out as 72. Anything that is not High ends up as STANDARD." },
            wrong: { es: "Salen 72. Todo lo que no es High acaba en STANDARD.", en: "It comes out as 72. Anything that is not High ends up as STANDARD." },
          },
          objects: [
            {
              name: "Assignment",
              refs: ["a"],
              fields: [
                { name: "tier", value: { es: "STANDARD", en: "STANDARD" }, secret: true },
                { name: "slaHours", value: { es: "72", en: "72" }, secret: true },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Dos límites de las clases internas", en: "Two limits of inner classes" },
      text: {
        es: "Solo hay un nivel: una clase interna no puede tener otra dentro. Y una clase interna no ve los atributos de instancia de la externa: son dos moldes distintos que comparten apellido, no una instancia dentro de otra.",
        en: "There is only one level: an inner class cannot contain another. And an inner class does not see the outer class's instance attributes: they are two different moulds sharing a surname, not one instance inside another.",
      },
    },
    {
      type: "h",
      text: { es: "El wrapper que verás en cualquier entrevista", en: "The wrapper you will see in any interview" },
    },
    {
      type: "p",
      text: {
        es: "El uso más famoso de una clase interna es el wrapper para pantallas: una tabla de cuentas con una casilla para seleccionar varias y actuar sobre ellas. Account no tiene ningún campo «seleccionado», y crear uno en el objeto solo para una pantalla sería ensuciar el modelo de datos. La solución es un wrapper que junta el registro y la casilla. Es tan habitual que en las entrevistas de desarrollador Salesforce se pregunta casi siempre.",
        en: "The most famous use of an inner class is the screen wrapper: a table of accounts with a checkbox to select several and act on them. Account has no “selected” field, and creating one on the object just for a screen would clutter the data model. The fix is a wrapper bundling the record and the checkbox. It is so common that Salesforce developer interviews ask about it almost every time.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "AccountPicker.cls",
          code: {
            es: `public class AccountPicker {
    public class Row {
        public Boolean selected = false;
        public Account record;

        public Row(Account record) {
            this.record = record;
        }
    }
}`,
            en: `public class AccountPicker {
    public class Row {
        public Boolean selected = false;
        public Account record;

        public Row(Account record) {
            this.record = record;
        }
    }
}`,
          },
        },
        {
          file: "Execute Anonymous",
          code: {
            es: `List<AccountPicker.Row> rows =
    new List<AccountPicker.Row>();
for (Account a : [
        SELECT Id, Name FROM Account LIMIT 20]) {
    rows.add(new AccountPicker.Row(a));
}

rows[1].selected = true;`,
            en: `List<AccountPicker.Row> rows =
    new List<AccountPicker.Row>();
for (Account a : [
        SELECT Id, Name FROM Account LIMIT 20]) {
    rows.add(new AccountPicker.Row(a));
}

rows[1].selected = true;`,
          },
        },
      ],
      steps: [
        {
          title: { es: "Registro y casilla, juntos", en: "Record and checkbox, together" },
          text: {
            es: "Row envuelve la cuenta entera y le pone al lado lo que le falta: si está marcada o no.",
            en: "Row wraps the whole account and puts what it lacks beside it: whether it is ticked or not.",
          },
          at: [0, 2, 4],
          objects: [],
        },
        {
          title: { es: "Una fila por cuenta", en: "One row per account" },
          text: {
            es: "Cada cuenta que devuelve la consulta se mete en su propia Row, sin marcar.",
            en: "Each account the query returns goes into its own Row, unticked.",
          },
          at: [1, 5, 5],
          objects: [
            {
              name: "Row",
              refs: ["rows[0]"],
              fields: [
                { name: "selected", value: { es: "false", en: "false" }, fresh: true },
                { name: "record →", value: { es: "Acme", en: "Acme" }, fresh: true },
              ],
            },
            {
              name: "Row",
              refs: ["rows[1]"],
              fields: [
                { name: "selected", value: { es: "false", en: "false" }, fresh: true },
                { name: "record →", value: { es: "Globex", en: "Globex" }, fresh: true },
              ],
            },
          ],
        },
        {
          title: { es: "Alguien marca la segunda", en: "Someone ticks the second" },
          text: {
            es: "En una pantalla de verdad esto lo hace el clic. La cuenta no cambia: cambia su envoltorio.",
            en: "On a real screen the click does this. The account does not change: its wrapper does.",
          },
          at: [1, 8, 8],
          objects: [
            {
              name: "Row",
              refs: ["rows[0]"],
              fields: [
                { name: "selected", value: { es: "false", en: "false" } },
                { name: "record →", value: { es: "Acme", en: "Acme" } },
              ],
            },
            {
              name: "Row",
              refs: ["rows[1]"],
              fields: [
                { name: "selected", value: { es: "true", en: "true" }, fresh: true },
                { name: "record →", value: { es: "Globex", en: "Globex" } },
              ],
            },
          ],
        },
        {
          title: { es: "Te toca: ¿y la primera?", en: "Your turn: and the first?" },
          text: {
            es: "¿Cuánto vale ahora rows[0].selected?",
            en: "What is rows[0].selected now?",
          },
          at: [1, 8, 8],
          guess: {
            options: ["true", "false"],
            answer: 1,
            right: { es: "Eso es: sigue en false. Cada Row es un objeto distinto, con su propia casilla.", en: "That is it: it is still false. Each Row is a different object, with its own checkbox." },
            wrong: { es: "Sigue en false. Cada Row es un objeto distinto, con su propia casilla.", en: "It is still false. Each Row is a different object, with its own checkbox." },
          },
          objects: [
            {
              name: "Row",
              refs: ["rows[0]"],
              fields: [
                { name: "selected", value: { es: "false", en: "false" }, secret: true },
                { name: "record →", value: { es: "Acme", en: "Acme" } },
              ],
            },
            {
              name: "Row",
              refs: ["rows[1]"],
              fields: [
                { name: "selected", value: { es: "true", en: "true" } },
                { name: "record →", value: { es: "Globex", en: "Globex" } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "Picklist restringido o enum: dónde vive la lista", en: "Restricted picklist or enum: where the list lives" },
      text: {
        es: "Esta distinción me costó: un picklist restringido protege los DATOS; nadie puede guardar un valor que no esté en la lista, ni siquiera por API. Un enum protege el CÓDIGO: nadie puede escribir un valor que no exista, porque no compila. Y hay una diferencia práctica: un Admin cambia los valores del picklist desde Setup cuando quiere; los de un enum solo cambian con un despliegue. Por eso los enums se usan para listas que son parte de la lógica (niveles de servicio, estados internos), no para las que decide el negocio cada trimestre.",
        en: "This distinction took me a while: a restricted picklist protects the DATA; nobody can save a value that is not in the list, not even through the API. An enum protects the CODE: nobody can write a value that does not exist, because it will not compile. And there is a practical difference: an Admin changes picklist values from Setup whenever they like; an enum's values only change with a deployment. That is why enums are used for lists that are part of the logic (service tiers, internal states), not for the ones the business decides every quarter.",
      },
      voice: "otter",
    },
    {
      type: "callout",
      fold: true,
      variant: "tip",
      title: { es: "📘 Del libro de Java a Apex", en: "📘 From the Java book to Apex" },
      text: {
        es: "El libro no cubre enums ni clases internas, así que si ves ejemplos de Java por internet, ojo: los enums de Java pueden tener atributos, constructores y métodos propios. Los de Apex son mucho más simples: una lista de valores con name(), ordinal() y values(). Si necesitas más, lo normal en Apex es una clase o Custom Metadata.",
        en: "The book does not cover enums or inner classes, so if you see Java examples online, beware: Java enums can have their own attributes, constructors and methods. Apex ones are much simpler: a list of values with name(), ordinal() and values(). If you need more, the usual Apex answer is a class or Custom Metadata.",
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿qué ventaja tiene Tier.CRITICAL sobre el texto 'CRITICAL'? ¿Cómo se escribe el tipo de la clase interna Assignment desde fuera de CaseRouter?",
        en: "Without looking up: what advantage does Tier.CRITICAL have over the text 'CRITICAL'? How do you write the Assignment inner class's type from outside CaseRouter?",
      },
    },
  ],

  quiz: [
    {
      id: "m05-l11-q1",
      kind: "single",
      prompt: {
        es: "Con public enum Tier { STANDARD, PRIORITY, CRITICAL }, ¿qué ocurre con Tier t = Tier.URGENT;?",
        en: "With public enum Tier { STANDARD, PRIORITY, CRITICAL }, what happens with Tier t = Tier.URGENT;?",
      },
      options: [
        { es: "No compila: URGENT no es un valor del enum.", en: "It does not compile: URGENT is not a value of the enum." },
        { es: "t queda en null.", en: "t is left null." },
        { es: "Lanza una excepción al ejecutarse.", en: "It throws an exception at runtime." },
      ],
      answer: 0,
      explain: {
        es: "Esa es la ventaja del enum: el error aparece al guardar, no delante de un usuario.",
        en: "That is the enum's advantage: the error shows up on save, not in front of a user.",
      },
      tags: ["find-error"],
    },
    {
      id: "m05-l11-q2",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `public enum Stage { LEAD, QUALIFIED, WON }
Stage s = Stage.WON;
System.debug(s.ordinal() + ' ' + s.name());`,
        en: `public enum Stage { LEAD, QUALIFIED, WON }
Stage s = Stage.WON;
System.debug(s.ordinal() + ' ' + s.name());`,
      },
      options: [
        { es: "2 WON", en: "2 WON" },
        { es: "3 WON", en: "3 WON" },
        { es: "2 Stage.WON", en: "2 Stage.WON" },
      ],
      answer: 0,
      explain: {
        es: "ordinal() cuenta desde 0, como los índices de una List: LEAD 0, QUALIFIED 1, WON 2. name() da el texto del valor.",
        en: "ordinal() counts from 0, like List indexes: LEAD 0, QUALIFIED 1, WON 2. name() gives the value's text.",
      },
      tags: ["predict-output", "spaced"],
      from: { es: "Repaso · M1 L8", en: "Review · M1 L8" },
    },
    {
      id: "m05-l11-q3",
      kind: "single",
      prompt: {
        es: "¿Cuál es la forma correcta de un when para un switch sobre un enum Tier?",
        en: "What is the correct form of a when for a switch on a Tier enum?",
      },
      options: [
        { es: "when CRITICAL { … }", en: "when CRITICAL { … }" },
        { es: "when Tier.CRITICAL { … }", en: "when Tier.CRITICAL { … }" },
        { es: "when 'CRITICAL' { … }", en: "when 'CRITICAL' { … }" },
      ],
      answer: 0,
      explain: {
        es: "En los when de un enum va solo el valor. Con comillas sería un String, que es otro tipo.",
        en: "In an enum's whens, only the value goes. With quotes it would be a String, a different type.",
      },
      tags: ["spaced", "interleaving"],
      from: { es: "Repaso · M2 L2", en: "Review · M2 L2" },
    },
    {
      id: "m05-l11-q4",
      kind: "text",
      prompt: {
        es: "Desde fuera de la clase CaseRouter, ¿cómo se escribe el tipo de su clase interna Assignment?",
        en: "From outside the CaseRouter class, how do you write the type of its Assignment inner class?",
      },
      accept: ["CaseRouter\\.Assignment"],
      placeholder: { es: "Externa.Interna", en: "Outer.Inner" },
      explain: {
        es: "CaseRouter.Assignment: el apellido de la clase externa, un punto y el nombre de la interna.",
        en: "CaseRouter.Assignment: the outer class's surname, a dot and the inner class's name.",
      },
      tags: ["recall"],
    },
    {
      id: "m05-l11-q5",
      kind: "multi",
      prompt: {
        es: "¿Qué afirmaciones son ciertas sobre las clases internas en Apex?",
        en: "Which statements about inner classes in Apex are true?",
      },
      options: [
        {
          es: "Solo hay un nivel: una clase interna no puede tener otra dentro.",
          en: "There is only one level: an inner class cannot contain another.",
        },
        {
          es: "Son la forma habitual de escribir wrappers.",
          en: "They are the usual way to write wrappers.",
        },
        {
          es: "Pueden leer directamente los atributos de instancia de la externa.",
          en: "They can read the outer class's instance attributes directly.",
        },
      ],
      answers: [0, 1],
      explain: {
        es: "La interna comparte nombre con la externa, pero no su instancia: no ve sus atributos.",
        en: "The inner class shares a name with the outer one, but not its instance: it does not see its attributes.",
      },
    },
    {
      id: "m05-l11-q6",
      kind: "single",
      prompt: {
        es: "¿Qué valor tiene hours?",
        en: "What value does hours hold?",
      },
      code: {
        es: `public enum Tier { STANDARD, PRIORITY, CRITICAL }
Tier t = Tier.PRIORITY;
Integer hours;
switch on t {
    when CRITICAL { hours = 4; }
    when PRIORITY { hours = 24; }
    when else     { hours = 72; }
}`,
        en: `public enum Tier { STANDARD, PRIORITY, CRITICAL }
Tier t = Tier.PRIORITY;
Integer hours;
switch on t {
    when CRITICAL { hours = 4; }
    when PRIORITY { hours = 24; }
    when else     { hours = 72; }
}`,
      },
      options: [
        { es: "24", en: "24" },
        { es: "4", en: "4" },
        { es: "72", en: "72" },
      ],
      answer: 0,
      explain: {
        es: "El switch sobre enum funciona igual que sobre texto, pero sin riesgo de mayúsculas ni erratas.",
        en: "A switch on an enum works just like one on text, but with no risk from case or typos.",
      },
      tags: ["predict-output"],
    },
  ],

  exercise: {
    draftVersion: 2,
    prompt: {
      es: "TAREA 11 DE 12 · Volvemos al presupuesto de la tarea 6. Ventas necesita saber en qué punto está cada uno (borrador, enviado o aceptado) y un Boolean ya no basta. Finanzas, además, quiere ver cada línea con su concepto, no solo el subtotal, sin que nadie de fuera pueda colar una línea ni cambiar las que hay.",
      en: "TASK 11 OF 12 · Back to task 6's quote. Sales needs to know where each one stands (draft, sent or accepted) and a Boolean is no longer enough. Finance also wants to see every line with its description, not just the subtotal, without anyone outside being able to slip a line in or change the existing ones.",
    },
    brief: [
      {
        es: "Dentro de RenewalQuote, un enum QuoteStatus con DRAFT, SENT y ACCEPTED, y una propiedad status de solo lectura que sustituye a isSent. El presupuesto nace en DRAFT.",
        en: "Inside RenewalQuote, an enum QuoteStatus with DRAFT, SENT and ACCEPTED, and a read-only property status that replaces isSent. The quote is born in DRAFT.",
      },
      {
        es: "Una clase interna Line con dos propiedades de solo lectura, label (texto) y amount (Decimal), y un constructor que las reciba.",
        en: "An inner class Line with two read-only properties, label (text) and amount (Decimal), and a constructor that takes them.",
      },
      {
        es: "Las líneas se guardan en una lista privada. addLine recibe ahora el concepto y el importe, crea la Line y suma; solo se puede añadir en DRAFT. markSent pasa a SENT.",
        en: "The lines are kept in a private list. addLine now takes the description and the amount, creates the Line and adds it up; adding is only allowed in DRAFT. markSent moves to SENT.",
      },
      {
        es: "getLines() devuelve una copia de la lista, y statusLabel() traduce el estado con un switch: Borrador, Enviado o Aceptado.",
        en: "getLines() returns a copy of the list, and statusLabel() translates the status with a switch: Draft, Sent or Accepted.",
      },
      {
        es: "Debajo: crea acmeQuote, añade 'Implantación' por 760, envíalo, guarda la primera línea en una variable de tipo RenewalQuote.Line y muestra su concepto y el estado.",
        en: "Below: create acmeQuote, add 'Implementation' for 760, send it, store the first line in a variable of type RenewalQuote.Line and show its description and the status.",
      },
    ],
    starter: {
      es: `// CASO: el presupuesto de renovación de Northwind Trading
// Ya resuelto (tareas 1-10): horas, renovación, precios, planes de soporte, descuentos, formato y Billable.
// Tarea 11 de 12: los estados del presupuesto y sus líneas.

// El presupuesto de la tarea 6 (en su archivo).
public class RenewalQuote {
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

// Uso.
`,
      en: `// CASE: Northwind Trading's renewal quote
// Already solved (tasks 1-10): hours, renewal, prices, support plans, discounts, format and Billable.
// Task 11 of 12: the quote's statuses and its lines.

// The quote from task 6 (in its own file).
public class RenewalQuote {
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

// Usage.
`,
    },
    hints: [
      {
        es: "Yo lo dividiría en tres cambios sobre la clase de la tarea 6: el checkbox isSent se convierte en un picklist (el enum), cada línea pasa a ser una pequeña fila con su concepto y su importe (la clase interna), y el estado se traduce a texto con un switch.",
        en: "I would split it into three changes to task 6's class: the isSent checkbox becomes a picklist (the enum), each line becomes a small row with its description and its amount (the inner class), and the status is translated to text with a switch.",
      },
      {
        es: "Lo que me ayudó: el enum y la clase Line van dentro de las llaves de RenewalQuote. La lista de líneas es private, y getLines() devuelve lines.clone() para que nadie de fuera pueda añadir una saltándose addLine. En los when, el valor va sin prefijo.",
        en: "What helped me: the enum and the Line class go inside RenewalQuote's braces. The list of lines is private, and getLines() returns lines.clone() so nobody outside can add one by skipping addLine. In the whens, the value goes without a prefix.",
      },
      {
        es: "Te dejo el esquema: public enum QuoteStatus { DRAFT, SENT, ACCEPTED } public class Line { public String label { get; private set; } … } public QuoteStatus status { get; private set; } private List<Line> lines; … lines.add(new Line(label, amount)); … return lines.clone(); … switch on status { when DRAFT { … } … }",
        en: "Here is the outline: public enum QuoteStatus { DRAFT, SENT, ACCEPTED } public class Line { public String label { get; private set; } … } public QuoteStatus status { get; private set; } private List<Line> lines; … lines.add(new Line(label, amount)); … return lines.clone(); … switch on status { when DRAFT { … } … }",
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

// Uso
RenewalQuote acmeQuote = new RenewalQuote();
acmeQuote.addLine('Implantación', 760);
acmeQuote.markSent();
RenewalQuote.Line firstLine = acmeQuote.getLines()[0];
System.debug(firstLine.label + ' · ' + acmeQuote.statusLabel());   // Implantación · Enviado`,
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

// Usage
RenewalQuote acmeQuote = new RenewalQuote();
acmeQuote.addLine('Implementation', 760);
acmeQuote.markSent();
RenewalQuote.Line firstLine = acmeQuote.getLines()[0];
System.debug(firstLine.label + ' · ' + acmeQuote.statusLabel());   // Implementation · Sent`,
    },
    checks: [
      {
        id: "m05-l11-c1",
        label: {
          es: "RenewalQuote declara el enum QuoteStatus con sus tres estados",
          en: "RenewalQuote declares the QuoteStatus enum with its three statuses",
        },
        rule: { op: "match", pattern: "public\\s+enum\\s+QuoteStatus\\s*\\{\\s*DRAFT\\s*,\\s*SENT\\s*,\\s*ACCEPTED\\s*\\}" },
        onFail: {
          es: "Dentro de la clase: public enum QuoteStatus { DRAFT, SENT, ACCEPTED }",
          en: "Inside the class: public enum QuoteStatus { DRAFT, SENT, ACCEPTED }",
        },
        otter: {
          es: "Es un picklist restringido que vigila el compilador: public enum QuoteStatus { DRAFT, SENT, ACCEPTED }, dentro de RenewalQuote.",
          en: "It is a restricted picklist that the compiler watches over: public enum QuoteStatus { DRAFT, SENT, ACCEPTED }, inside RenewalQuote.",
        },
      },
      {
        id: "m05-l11-c2",
        label: {
          es: "La clase interna Line guarda concepto e importe en solo lectura",
          en: "The inner class Line keeps the description and the amount read-only",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+class\\s+Line\\s*\\{" },
            { op: "match", pattern: "public\\s+String\\s+label\\s*\\{\\s*get\\s*;\\s*private\\s+set\\s*;\\s*\\}" },
            { op: "match", pattern: "public\\s+Decimal\\s+amount\\s*\\{\\s*get\\s*;\\s*private\\s+set\\s*;\\s*\\}" },
            { op: "match", pattern: "public\\s+Line\\s*\\(\\s*String\\s+\\w+\\s*,\\s*Decimal\\s+\\w+\\s*\\)" },
          ],
        },
        onFail: {
          es: "public class Line { public String label { get; private set; } public Decimal amount { get; private set; } public Line(String label, Decimal amount) { … } }",
          en: "public class Line { public String label { get; private set; } public Decimal amount { get; private set; } public Line(String label, Decimal amount) { … } }",
        },
        otter: {
          es: "Es como la fila de un informe: un objeto pequeño con su concepto y su importe, que se leen pero no se cambian. public class Line { public String label { get; private set; } … }, con su constructor.",
          en: "It is like a report row: a small object with its description and its amount, which can be read but not changed. public class Line { public String label { get; private set; } … }, with its constructor.",
        },
      },
      {
        id: "m05-l11-c3",
        label: {
          es: "status sustituye a isSent: nace en DRAFT y markSent lo pasa a SENT",
          en: "status replaces isSent: it starts in DRAFT and markSent moves it to SENT",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+QuoteStatus\\s+status\\s*\\{\\s*get\\s*;\\s*private\\s+set\\s*;\\s*\\}" },
            { op: "match", pattern: "status\\s*=\\s*QuoteStatus\\.DRAFT\\s*;" },
            { op: "match", pattern: "status\\s*=\\s*QuoteStatus\\.SENT\\s*;" },
            { op: "absent", pattern: "isSent" },
          ],
        },
        onFail: {
          es: "public QuoteStatus status { get; private set; }; en el constructor, status = QuoteStatus.DRAFT;, y en markSent(), status = QuoteStatus.SENT;. Ya no queda ningún isSent.",
          en: "public QuoteStatus status { get; private set; }; in the constructor, status = QuoteStatus.DRAFT;, and in markSent(), status = QuoteStatus.SENT;. No isSent is left.",
        },
        otter: {
          es: "El Boolean se queda corto, como un checkbox donde hace falta un picklist: public QuoteStatus status { get; private set; }, que empieza en QuoteStatus.DRAFT, y markSent() lo pasa a QuoteStatus.SENT. Quita isSent.",
          en: "The Boolean falls short, like a checkbox where a picklist is needed: public QuoteStatus status { get; private set; }, which starts at QuoteStatus.DRAFT, and markSent() moves it to QuoteStatus.SENT. Remove isSent.",
        },
      },
      {
        id: "m05-l11-c4",
        label: {
          es: "Las líneas viven en una lista privada y addLine solo añade en borrador",
          en: "The lines live in a private list and addLine only adds in draft",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "private\\s+List<\\s*Line\\s*>\\s+lines\\s*;" },
            { op: "match", pattern: "lines\\s*=\\s*new\\s+List<\\s*Line\\s*>\\s*\\(\\s*\\)" },
            { op: "match", pattern: "public\\s+Boolean\\s+addLine\\s*\\(\\s*String\\s+\\w+\\s*,\\s*Decimal\\s+\\w+\\s*\\)" },
            { op: "match", pattern: "lines\\.add\\s*\\(\\s*new\\s+Line\\s*\\(" },
            { op: "match", pattern: "status\\s*==\\s*QuoteStatus\\.DRAFT" },
            { op: "match", pattern: "return\\s+(this\\.)?lines\\.clone\\s*\\(\\s*\\)\\s*;" },
          ],
        },
        onFail: {
          es: "private List<Line> lines; (creada en el constructor). addLine(String label, Decimal amount) hace lines.add(new Line(label, amount));, canAdd exige status == QuoteStatus.DRAFT y getLines() devuelve lines.clone().",
          en: "private List<Line> lines; (created in the constructor). addLine(String label, Decimal amount) does lines.add(new Line(label, amount));, canAdd requires status == QuoteStatus.DRAFT and getLines() returns lines.clone().",
        },
        otter: {
          es: "La lista es privada y getLines() entrega una copia, como un informe que deja ver los registros sin editarlos: return lines.clone();. addLine crea la Line, y canAdd solo deja pasar en QuoteStatus.DRAFT.",
          en: "The list is private and getLines() hands over a copy, like a report that lets you see the records without editing them: return lines.clone();. addLine creates the Line, and canAdd only lets it through in QuoteStatus.DRAFT.",
        },
        onPass: {
          es: "Nadie de fuera puede colar una línea: la copia y las propiedades de solo lectura lo impiden.",
          en: "Nobody outside can slip a line in: the copy and the read-only properties prevent it.",
        },
      },
      {
        id: "m05-l11-c5",
        label: {
          es: "statusLabel() traduce el estado con un switch, sin prefijo en los when",
          en: "statusLabel() translates the status with a switch, with no prefix in the whens",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "public\\s+String\\s+statusLabel\\s*\\(\\s*\\)" },
            { op: "match", pattern: "switch\\s+on\\s+status" },
            { op: "match", pattern: "when\\s+DRAFT" },
            { op: "match", pattern: "when\\s+SENT" },
            { op: "absent", pattern: "when\\s+QuoteStatus\\." },
          ],
        },
        onFail: {
          es: "public String statusLabel() con switch on status { when DRAFT { … } when SENT { … } when else { … } }. En los when va el valor solo, sin QuoteStatus. delante.",
          en: "public String statusLabel() with switch on status { when DRAFT { … } when SENT { … } when else { … } }. The whens carry the bare value, with no QuoteStatus. in front.",
        },
        otter: {
          es: "Igual que con el enum de la teoría, en los when va el valor a secas: switch on status { when DRAFT { … } when SENT { … } when else { … } }.",
          en: "Just like the enum in the theory, the whens carry the bare value: switch on status { when DRAFT { … } when SENT { … } when else { … } }.",
        },
      },
      {
        id: "m05-l11-c6",
        label: {
          es: "El uso guarda una línea en una variable RenewalQuote.Line",
          en: "The usage stores a line in a RenewalQuote.Line variable",
        },
        rule: {
          op: "all",
          of: [
            { op: "match", pattern: "acmeQuote\\.addLine\\s*\\(\\s*'[^']+'\\s*,\\s*760\\s*\\)" },
            { op: "match", pattern: "RenewalQuote\\.Line\\s+\\w+\\s*=\\s*acmeQuote\\.getLines\\s*\\(\\s*\\)" },
            { op: "match", pattern: "acmeQuote\\.statusLabel\\s*\\(\\s*\\)" },
          ],
        },
        onFail: {
          es: "Desde fuera, la clase interna lleva el apellido: RenewalQuote.Line firstLine = acmeQuote.getLines()[0]; y después acmeQuote.statusLabel().",
          en: "From outside, the inner class carries its surname: RenewalQuote.Line firstLine = acmeQuote.getLines()[0]; and then acmeQuote.statusLabel().",
        },
        otter: {
          es: "Desde fuera, la clase interna se nombra con su apellido: RenewalQuote.Line firstLine = acmeQuote.getLines()[0];. Muestra firstLine.label y acmeQuote.statusLabel().",
          en: "From outside, the inner class is named with its surname: RenewalQuote.Line firstLine = acmeQuote.getLines()[0];. Show firstLine.label and acmeQuote.statusLabel().",
        },
        onPass: {
          es: "Dentro de RenewalQuote basta con Line; desde fuera, RenewalQuote.Line. Y un estado mal escrito ya no llega a producción: no compila.",
          en: "Inside RenewalQuote, Line is enough; from outside, RenewalQuote.Line. And a misspelt status no longer reaches production: it does not compile.",
        },
      },
    ],
    rubric: [
      {
        es: "Si getLines() devolviera la lista original en vez de una copia, ¿qué podría hacer alguien de fuera con un presupuesto ya enviado?",
        en: "If getLines() returned the original list instead of a copy, what could someone outside do with a quote that has already been sent?",
      },
    ],
    outro: {
      es: "Ya usas enums para los valores cerrados y clases internas para agrupar lo que solo sirve a una clase. En la tarea 12 llega la entrega: el presupuesto completo, que une las piezas de las once tareas sobre la oportunidad de renovación.",
      en: "You can now use enums for closed sets of values and inner classes to group what only serves one class. Task 12 is the delivery: the complete quote, bringing the pieces of the eleven tasks together on the renewal opportunity.",
    },
    voice: "otter",
  },
};
