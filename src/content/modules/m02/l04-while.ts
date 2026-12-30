import type { Lesson } from "@/lib/types";

export const l04While: Lesson = {
  id: "m02-l04",
  slug: "while",
  n: 2,
  kind: "lesson",
  minutes: 40,
  warmup: {
    title: { es: "¿Te acuerdas? · Repaso de la lección 1", en: "Remember? · Review of lesson 1" },
    prompt: {
      es: "¿Cuál de estas líneas es una expresión (calcula un valor) y no una sentencia?",
      en: "Which of these lines is an expression (it calculates a value) rather than a statement?",
    },
    options: [
      { es: "update opp;", en: "update opp;" },
      { es: "opp.Amount >= 50000", en: "opp.Amount >= 50000" },
      { es: "System.debug(opp);", en: "System.debug(opp);" },
    ],
    answer: 1,
    explain: {
      es: "La comparación calcula un Boolean, como un campo fórmula. update y System.debug actúan, como elementos de Flow.",
      en: "The comparison calculates a Boolean, like a formula field. update and System.debug act, like Flow elements.",
    },
  },
  title: { es: "Repetir: while, for, break y bucles anidados", en: "Repeating: while, for, break and nested loops" },
  summary: {
    es: "El elemento Loop de Flow escrito en código: while cuando no sabes cuántas vueltas, for para recorrer una colección, break y continue para saltar o parar, y cómo cambiar un bucle dentro de otro por un Set.",
    en: "Flow's Loop element written as code: while when you do not know how many passes, for to walk a collection, break and continue to skip or stop, and how to swap a loop inside a loop for a Set.",
  },
  analogy: { es: "El elemento Loop de Flow, con su variable de elemento actual", en: "Flow's Loop element, with its current-item variable" },
  objectives: [
    {
      es: "Escribir un while que se detenga solo porque su cuerpo acerca la condición a false.",
      en: "Write a while that stops on its own because its body moves the condition towards false.",
    },
    { es: "Recorrer una List, un Set o los valores de un Map con un for-each.", en: "Walk through a List, a Set or a Map's values with a for-each." },
    { es: "Escribir un for clásico con sus tres partes cuando lo que cuentas son vueltas.", en: "Write a classic for with its three parts when what you count is passes." },
    { es: "Usar continue para saltarse los registros que no aplican sin anidar más if.", en: "Use continue to skip records that do not apply without nesting more ifs." },
    { es: "Sustituir un bucle anidado por dos bucles seguidos y un Set o Map intermedio.", en: "Replace a nested loop with two loops in a row and a Set or Map in between." },
  ],
  theory: [
    {
      type: "lead",
      text: {
        es: "Hasta ahora cada línea se ejecutaba como mucho una vez. Un bucle repite un bloque. while es el más sencillo: «mientras la condición sea cierta, vuelve a hacer esto». Es el bucle para cuando no sabes cuántas vueltas hacen falta, solo cuándo parar.",
        en: "Until now each line ran at most once. A loop repeats a block. while is the simplest: “as long as the condition is true, do this again.” It is the loop for when you do not know how many passes are needed, only when to stop.",
      },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "En Flow yo conectaba un elemento de vuelta a un Decision anterior: Decision → Assignment → otra vez el Decision, hasta que el Decision mandaba por la salida de «terminado». Ese circuito es un while. El Decision es la condición y lo que hay en el circuito es el cuerpo del bucle.",
        en: "In Flow I used to connect an element back to an earlier Decision: Decision → Assignment → the Decision again, until the Decision sent it down the «done» outcome. That circuit is a while. The Decision is the condition and whatever sits in the circuit is the body of the loop.",
      },
      voice: "otter",
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `Decimal debt = 4000;
Integer payments = 0;

while (debt > 0) {
    debt = debt - 1500;
    payments++;
}
System.debug(payments);`,
            en: `Decimal debt = 4000;
Integer payments = 0;

while (debt > 0) {
    debt = debt - 1500;
    payments++;
}
System.debug(payments);`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Antes de empezar", en: "Before it starts" },
          text: {
            es: "Una deuda de 4000 y cero pagos. No sabemos cuántos pagos harán falta: solo cuándo parar.",
            en: "A debt of 4000 and zero payments. We do not know how many payments it will take: only when to stop.",
          },
          at: [0, 1, 2],
          objects: [
            {
              name: "debt",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "4000", en: "4000" },
            },
            {
              name: "payments",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
          ],
        },
        {
          title: { es: "Primero, la pregunta", en: "First, the question" },
          text: {
            es: "¿4000 es mayor que 0? Sí, así que entra. Si fuera false ya la primera vez, el cuerpo no se ejecutaría nunca.",
            en: "Is 4000 greater than 0? Yes, so it goes in. Were it false the very first time, the body would never run.",
          },
          at: [0, 4, 4],
          objects: [
            {
              name: "debt",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "4000", en: "4000" },
            },
            {
              name: "payments",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
          ],
        },
        {
          title: { es: "Primera vuelta", en: "First lap" },
          text: {
            es: "La deuda baja y payments++ suma 1: es la forma corta de payments = payments + 1.",
            en: "The debt goes down and payments++ adds 1: it is short for payments = payments + 1.",
          },
          at: [0, 5, 6],
          objects: [
            {
              name: "debt",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "2500", en: "2500" },
            },
            {
              name: "payments",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "1", en: "1" },
            },
          ],
        },
        {
          title: { es: "Te toca: ¿cuántos pagos en total?", en: "Your turn: how many payments in all?" },
          text: {
            es: "Vuelve arriba a preguntar: quedan 2500, así que sigue. ¿Cuánto valdrá payments al final?",
            en: "Back to the top to ask again: 2500 left, so it goes on. What will payments be at the end?",
          },
          at: [0, 4, 7],
          guess: {
            options: ["2", "3", "4"],
            answer: 1,
            right: { es: "Eso es: 2500, 1000 y -500. Pulsa Siguiente y míralo vuelta a vuelta.", en: "That is it: 2500, 1000 and -500. Press Next and watch it lap by lap." },
            wrong: { es: "Serán 3: la deuda pasa por 2500, 1000 y -500. Pulsa Siguiente y míralo vuelta a vuelta.", en: "It will be 3: the debt goes through 2500, 1000 and -500. Press Next and watch it lap by lap." },
          },
          objects: [
            {
              name: "debt",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "2500", en: "2500" },
            },
            {
              name: "payments",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "1", en: "1" },
            },
          ],
        },
        {
          title: { es: "Segunda vuelta", en: "Second lap" },
          text: {
            es: "Quedan 1000. La condición sigue siendo true.",
            en: "1000 left. The condition is still true.",
          },
          at: [0, 5, 6],
          objects: [
            {
              name: "debt",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "1000", en: "1000" },
            },
            {
              name: "payments",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "2", en: "2" },
            },
          ],
        },
        {
          title: { es: "Tercera vuelta", en: "Third lap" },
          text: {
            es: "La deuda queda en -500, pero el bucle no se corta a mitad: termina la vuelta y vuelve a preguntar.",
            en: "The debt lands on -500, but the loop does not stop halfway: it finishes the lap and asks again.",
          },
          at: [0, 5, 6],
          objects: [
            {
              name: "debt",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "-500", en: "-500" },
            },
            {
              name: "payments",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "3", en: "3" },
            },
          ],
        },
        {
          title: { es: "La condición ya es false", en: "The condition is now false" },
          text: {
            es: "-500 no es mayor que 0. Apex salta el bloque y sigue debajo: imprime 3.",
            en: "-500 is not greater than 0. Apex skips the block and carries on below: it prints 3.",
          },
          at: [0, 8, 8],
          objects: [
            {
              name: "debt",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "-500", en: "-500" },
            },
            {
              name: "payments",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "3", en: "3" },
            },
          ],
        },
      ],
    },
    {
      type: "h",
      text: { es: "La regla de oro: el cuerpo tiene que acercar el final", en: "The golden rule: the body must bring the end closer" },
    },
    {
      type: "p",
      text: {
        es: "Algo dentro del bucle tiene que cambiar lo que mira la condición. Si nada lo cambia, la condición sigue siendo true para siempre: un [[bucle-infinito|bucle infinito]]. En Salesforce eso no cuelga la org, pero la transacción se corta con «Apex CPU time limit exceeded» cuando agota su [[cpu-time|tiempo de CPU]], y lo que el usuario intentaba guardar se pierde.",
        en: "Something inside the loop has to change what the condition looks at. If nothing changes it, the condition stays true forever: an [[bucle-infinito|infinite loop]]. In Salesforce that does not hang the org, but the transaction is cut off with “Apex CPU time limit exceeded” when it runs out of [[cpu-time|CPU time]], and whatever the user was trying to save is lost.",
      },
    },
    {
      type: "code",
      code: {
        es: `Integer attempts = 0;
while (attempts < 3) {
    System.debug('Intento');
    // ❌ falta attempts++: attempts vale 0 para siempre
}`,
        en: `Integer attempts = 0;
while (attempts < 3) {
    System.debug('Attempt');
    // ❌ attempts++ is missing: attempts stays 0 forever
}`,
      },
    },
    {
      type: "callout",
      variant: "tip",
      title: { es: "Ponle un tope de seguridad", en: "Give it a safety cap" },
      text: {
        es: "Cuando la parada depende de un dato (un porcentaje de crecimiento, una cuota), un valor inesperado puede impedir que llegue nunca. Añade a la condición un contador con un máximo razonable: while (debt > 0 && payments < 120). El bucle para por el motivo de negocio o por el tope, lo que ocurra antes.",
        en: "When stopping depends on data — a growth rate, an instalment — an unexpected value can mean it never arrives. Add a counter with a reasonable maximum to the condition: while (debt > 0 && payments < 120). The loop stops for the business reason or for the cap, whichever comes first.",
      },
    },
    {
      type: "h",
      text: { es: "do-while: al menos una vez", en: "do-while: at least once" },
    },
    {
      type: "p",
      text: {
        es: "do { … } while (condición); pone la comprobación al final. El cuerpo se ejecuta una vez antes de preguntar nada, así que siempre hace al menos una vuelta. Fíjate en el punto y coma tras el paréntesis: es de los pocos sitios donde un bloque lo lleva.",
        en: "do { … } while (condition); puts the check at the end. The body runs once before asking anything, so it always makes at least one pass. Note the semicolon after the bracket: it is one of the few places where a block takes one.",
      },
    },
    {
      type: "h",
      text: { es: "for: recorrer una colección", en: "for: walking a collection" },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "En Flow, el elemento Loop me pedía dos cosas: la variable de colección que quería recorrer y una variable para el «elemento actual». Dentro del bucle trabajaba con ese elemento actual, y al terminar la colección salía por «After Last Item». El for-each de Apex pide exactamente lo mismo, en el mismo orden.",
        en: "In Flow, the Loop element asked me for two things: the collection variable I wanted to walk through and a variable for the «current item». Inside the loop I worked with that current item, and when the collection ran out I left through «After Last Item». Apex's for-each asks for exactly the same, in the same order.",
      },
      voice: "otter",
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `List<Opportunity> opps = new List<Opportunity>{
    new Opportunity(Name = 'Acme', Amount = 12000),
    new Opportunity(Name = 'Globex', Amount = 45000),
    new Opportunity(Name = 'Initech')
};
Decimal total = 0;
List<Opportunity> bigDeals = new List<Opportunity>();

for (Opportunity opp : opps) {
    Decimal amount = opp.Amount ?? 0;
    total += amount;
    if (amount >= 40000) {
        bigDeals.add(opp);
    }
}`,
            en: `List<Opportunity> opps = new List<Opportunity>{
    new Opportunity(Name = 'Acme', Amount = 12000),
    new Opportunity(Name = 'Globex', Amount = 45000),
    new Opportunity(Name = 'Initech')
};
Decimal total = 0;
List<Opportunity> bigDeals = new List<Opportunity>();

for (Opportunity opp : opps) {
    Decimal amount = opp.Amount ?? 0;
    total += amount;
    if (amount >= 40000) {
        bigDeals.add(opp);
    }
}`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Una lista de oportunidades", en: "A list of opportunities" },
          text: {
            es: "Aquí la construimos a mano. En una org de verdad casi siempre vendrá de una consulta [[soql|SOQL]], y eso es el Módulo 3. Fíjate: Initech no tiene importe.",
            en: "Here we build it by hand. In a real org it will almost always come from a [[soql|SOQL]] query, and that is Module 3. Notice: Initech has no amount.",
          },
          at: [0, 2, 4],
          objects: [
            {
              name: "List<Opportunity>",
              refs: ["opps"],
              fields: [
                { name: "[0]", value: { es: "Acme · 12000", en: "Acme · 12000" } },
                { name: "[1]", value: { es: "Globex · 45000", en: "Globex · 45000" } },
                { name: "[2]", value: { es: "Initech · null", en: "Initech · null" } },
              ],
            },
          ],
        },
        {
          title: { es: "Lo que quieres conservar, fuera", en: "What you want to keep goes outside" },
          text: {
            es: "Un total para acumular y una lista vacía para filtrar. Si las declarases dentro, empezarían de cero en cada vuelta.",
            en: "A total to add up and an empty list to filter into. Declared inside, they would start from scratch on every lap.",
          },
          at: [0, 6, 7],
          objects: [
            {
              name: "total",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
            {
              name: "bigDeals",
              fields: [
                { name: "List<Opportunity>", value: { es: "", en: "" } },
              ],
              result: { es: "vacía", en: "empty" },
            },
          ],
        },
        {
          title: { es: "«Para cada opp de opps»", en: "“For each opp in opps”" },
          text: {
            es: "Son las dos cosas que pide el Loop de Flow: la colección y el elemento actual. En la primera vuelta, opp es Acme.",
            en: "These are the two things Flow's Loop asks for: the collection and the current item. On the first lap, opp is Acme.",
          },
          at: [0, 9, 9],
          objects: [
            {
              name: "opp",
              fields: [
                { name: "Opportunity", value: { es: "", en: "" } },
              ],
              result: { es: "Acme · 12000", en: "Acme · 12000" },
            },
            {
              name: "total",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
            {
              name: "bigDeals",
              fields: [
                { name: "List<Opportunity>", value: { es: "", en: "" } },
              ],
              result: { es: "vacía", en: "empty" },
            },
          ],
        },
        {
          title: { es: "Primera vuelta: Acme", en: "First lap: Acme" },
          text: {
            es: "?? 0 significa «y si es null, usa 0». += suma sobre lo que ya había. Acme no llega a 40000, así que no entra en la lista.",
            en: "?? 0 means “and if it is null, use 0”. += adds to what was already there. Acme does not reach 40000, so it stays out of the list.",
          },
          at: [0, 10, 12],
          objects: [
            {
              name: "opp",
              fields: [
                { name: "Opportunity", value: { es: "", en: "" } },
              ],
              result: { es: "Acme · 12000", en: "Acme · 12000" },
            },
            {
              name: "total",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "12000", en: "12000" },
            },
            {
              name: "bigDeals",
              fields: [
                { name: "List<Opportunity>", value: { es: "", en: "" } },
              ],
              result: { es: "vacía", en: "empty" },
            },
          ],
        },
        {
          title: { es: "Segunda vuelta: Globex", en: "Second lap: Globex" },
          text: {
            es: "Tú no llevas la cuenta de nada: opp apunta ahora al siguiente. Este sí pasa el filtro.",
            en: "You keep no count of anything: opp now points to the next one. This one does pass the filter.",
          },
          at: [0, 11, 14],
          objects: [
            {
              name: "opp",
              fields: [
                { name: "Opportunity", value: { es: "", en: "" } },
              ],
              result: { es: "Globex · 45000", en: "Globex · 45000" },
            },
            {
              name: "total",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "57000", en: "57000" },
            },
            {
              name: "bigDeals",
              fields: [
                { name: "List<Opportunity>", value: { es: "", en: "" } },
              ],
              result: { es: "[0] Globex", en: "[0] Globex" },
            },
          ],
        },
        {
          title: { es: "Te toca: Initech, sin importe", en: "Your turn: Initech, no amount" },
          text: {
            es: "Última vuelta. ¿Cuánto vale total al terminar?",
            en: "Last lap. What is total when it ends?",
          },
          at: [0, 10, 11],
          guess: {
            options: ["57000", "null", "NullPointerException"],
            answer: 0,
            right: { es: "Eso es: ?? 0 convierte el hueco en un cero y la suma no se rompe.", en: "That is it: ?? 0 turns the gap into a zero and the sum does not break." },
            wrong: { es: "Sigue en 57000: ?? 0 convierte el hueco en un cero y la suma no se rompe.", en: "It stays at 57000: ?? 0 turns the gap into a zero and the sum does not break." },
          },
          objects: [
            {
              name: "opp",
              fields: [
                { name: "Opportunity", value: { es: "", en: "" } },
              ],
              result: { es: "Initech · null", en: "Initech · null" },
            },
            {
              name: "total",
              fields: [
                { name: "Decimal", value: { es: "", en: "" } },
              ],
              result: { es: "57000", en: "57000" },
              secret: { es: "?", en: "?" },
            },
            {
              name: "bigDeals",
              fields: [
                { name: "List<Opportunity>", value: { es: "", en: "" } },
              ],
              result: { es: "[0] Globex", en: "[0] Globex" },
            },
          ],
        },
      ],
    },
    {
      type: "p",
      text: {
        es: "Tú no llevas la cuenta de nada: el bucle hace tantas [[iteracion|iteraciones]] como elementos haya, en orden, y si la lista está vacía no entra ni una vez. El tipo del elemento actual tiene que coincidir con el de la colección: para una List<Contact>, el elemento es un Contact. Y en la mayoría de org, esa lista vendrá de una consulta [[soql|SOQL]]; aquí la construimos a mano porque eso llega en el Módulo 3.",
        en: "You keep count of nothing: the loop makes as many [[iteracion|iterations]] as there are items, in order, and if the list is empty it does not go in even once. The current item's type must match the collection's: for a List<Contact>, the item is a Contact. In most orgs that list will come from a [[soql|SOQL]] query; here we build it by hand because that arrives in Module 3.",
      },
    },
    {
      type: "h",
      text: { es: "Recorrer un Set o un Map", en: "Walking a Set or a Map" },
    },
    {
      type: "p",
      text: {
        es: "Un Set se recorre igual que una List, aunque sin orden garantizado. Un Map no se recorre directamente: le pides una de sus dos caras. keySet() devuelve el Set de claves y values() la List de valores.",
        en: "A Set is walked just like a List, though with no guaranteed order. A Map is not walked directly: you ask it for one of its two sides. keySet() returns the Set of keys and values() the List of values.",
      },
    },
    {
      type: "code",
      code: {
        es: `Map<String, Decimal> quotaByRegion = new Map<String, Decimal>{
    'EMEA' => 500000,
    'APAC' => 300000
};

for (String region : quotaByRegion.keySet()) {
    System.debug(region + ' → ' + quotaByRegion.get(region));
}

Decimal totalQuota = 0;
for (Decimal quota : quotaByRegion.values()) {
    totalQuota += quota;
}`,
        en: `Map<String, Decimal> quotaByRegion = new Map<String, Decimal>{
    'EMEA' => 500000,
    'APAC' => 300000
};

for (String region : quotaByRegion.keySet()) {
    System.debug(region + ' → ' + quotaByRegion.get(region));
}

Decimal totalQuota = 0;
for (Decimal quota : quotaByRegion.values()) {
    totalQuota += quota;
}`,
      },
      caption: { es: "totalQuota += quota es el atajo de totalQuota = totalQuota + quota.", en: "totalQuota += quota is the shortcut for totalQuota = totalQuota + quota." },
    },
    {
      type: "h",
      text: { es: "Los dos patrones que más vas a usar", en: "The two patterns you will use most" },
    },
    {
      type: "p",
      text: {
        es: "Acumular: declaras un total antes del bucle y le sumas algo en cada vuelta. Filtrar: declaras una lista vacía antes del bucle y le añades solo los elementos que cumplen una condición. En los dos casos la variable se declara fuera: si la declarases dentro, se reiniciaría en cada vuelta y moriría al terminar, como viste en ámbito.",
        en: "Accumulate: you declare a total before the loop and add something to it on every pass. Filter: you declare an empty list before the loop and add only the items that meet a condition. In both cases the variable is declared outside: declared inside, it would reset on every pass and die at the end, as you saw with scope.",
      },
    },
    {
      type: "h",
      text: { es: "El for clásico: contar vueltas", en: "The classic for: counting passes" },
    },
    {
      type: "p",
      text: {
        es: "Cuando lo que necesitas es un número que va avanzando (generar 12 cuotas mensuales, o saber en qué posición de la lista estás), el for clásico tiene tres partes separadas por punto y coma: dónde empieza el contador, mientras qué condición sigue, y cuánto avanza tras cada vuelta.",
        en: "When what you need is a number that keeps advancing — generating 12 monthly instalments, or knowing which position of the list you are at — the classic for has three parts separated by semicolons: where the counter starts, while which condition it continues, and how much it advances after each pass.",
      },
    },
    {
      type: "table",
      head: [
        { es: "Necesitas…", en: "You need…" },
        { es: "Usa", en: "Use" },
      ],
      rows: [
        [
          { es: "Hacer algo con cada registro de una lista", en: "Do something with every record in a list" },
          { es: "for (Tipo x : lista)", en: "for (Type x : list)" },
        ],
        [
          { es: "Un número que avanza, o la posición", en: "A number that advances, or the position" },
          { es: "for (Integer i = 0; …; i++)", en: "for (Integer i = 0; …; i++)" },
        ],
        [
          { es: "Repetir hasta que un valor cambie", en: "Repeat until a value changes" },
          { es: "while", en: "while" },
        ],
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "No cambies la lista que estás recorriendo", en: "Do not change the list you are walking" },
      text: {
        es: "Dentro de un for-each puedes cambiar los campos del elemento actual, pero no añadir ni quitar elementos de la propia lista: Apex lanza una excepción. Si necesitas una lista distinta, créala aparte, como en el patrón de filtrar.",
        en: "Inside a for-each you may change the current item's fields, but not add or remove items from the list itself: Apex throws an exception. If you need a different list, build it separately, as in the filter pattern.",
      },
    },
    {
      type: "h",
      text: { es: "break y continue: saltar o parar", en: "break and continue: skip or stop" },
    },
    {
      type: "callout",
      variant: "admin",
      title: { es: "El paralelo de Admin", en: "The Admin parallel" },
      text: {
        es: "En un Loop de Flow, cuando un registro no aplicaba, yo ponía un Decision cuya salida «no aplica» volvía directa al Loop, sin pasar por las acciones. Eso es continue. break no tiene un botón en Flow: es lo que haces cuando buscas un registro en una vista de lista y dejas de leer en cuanto lo ves.",
        en: "In a Flow Loop, when a record did not apply, I would add a Decision whose «does not apply» outcome went straight back to the Loop, skipping the actions. That is continue. break has no button in Flow: it is what you do when you look for a record in a list view and stop reading as soon as you see it.",
      },
      voice: "otter",
    },
    {
      type: "p",
      text: {
        es: "continue abandona la vuelta actual y salta a la siguiente. Todo lo que hay debajo de él dentro del bucle se omite para ese elemento. Su gran ventaja es de lectura: en lugar de meter todo el trabajo dentro de un if, descartas lo que no aplica arriba del todo y el resto del cuerpo queda plano.",
        en: "continue abandons the current pass and jumps to the next one. Everything below it inside the loop is skipped for that item. Its big advantage is readability: instead of putting all the work inside an if, you discard what does not apply at the very top and the rest of the body stays flat.",
      },
    },
    {
      type: "h",
      text: { es: "break: ya lo tengo", en: "break: got it" },
    },
    {
      type: "p",
      text: {
        es: "break sale del bucle por completo, en ese mismo instante. El código continúa debajo del bucle y los elementos que quedaban ni se miran. Es la herramienta de búsqueda: recorres hasta encontrar y paras.",
        en: "break leaves the loop entirely, at that very moment. The code carries on below the loop and the remaining items are not even looked at. It is the search tool: you walk until you find and then stop.",
      },
    },
    {
      type: "livecode",
      parts: [
        {
          file: "Execute Anonymous",
          code: {
            es: `Integer checked = 0;
Case firstUrgent;

for (Case c : cases) {
    if (c.Status == 'Closed') {
        continue;
    }
    checked++;
    if (c.Priority == 'High') {
        firstUrgent = c;
        break;
    }
}
System.debug(checked);`,
            en: `Integer checked = 0;
Case firstUrgent;

for (Case c : cases) {
    if (c.Status == 'Closed') {
        continue;
    }
    checked++;
    if (c.Priority == 'High') {
        firstUrgent = c;
        break;
    }
}
System.debug(checked);`,
          },
        },
      ],
      empty: { es: "Todavía no hay ninguna variable", en: "No variables yet" },
      steps: [
        {
          title: { es: "Buscar el primer caso urgente", en: "Looking for the first urgent case" },
          text: {
            es: "firstUrgent empieza en null. Si al terminar sigue en null, es que no había ninguno.",
            en: "firstUrgent starts as null. If it is still null at the end, there were none.",
          },
          at: [0, 1, 2],
          objects: [
            {
              name: "cases",
              fields: [
                { name: "[0]", value: { es: "Closed · High", en: "Closed · High" } },
                { name: "[1]", value: { es: "New · Low", en: "New · Low" } },
                { name: "[2]", value: { es: "New · High", en: "New · High" } },
                { name: "[3]", value: { es: "New · Low", en: "New · Low" } },
              ],
            },
            {
              name: "checked",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
            {
              name: "firstUrgent",
              fields: [
                { name: "Case", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
          ],
        },
        {
          title: { es: "continue: este no cuenta", en: "continue: this one does not count" },
          text: {
            es: "cases[0] está cerrado. continue abandona la vuelta y salta al siguiente: lo que hay debajo no se ejecuta para él.",
            en: "cases[0] is closed. continue leaves this lap and jumps to the next: nothing below runs for it.",
          },
          at: [0, 5, 7],
          objects: [
            {
              name: "cases",
              fields: [
                { name: "[0]", value: { es: "Closed · High", en: "Closed · High" } },
                { name: "[1]", value: { es: "New · Low", en: "New · Low" } },
                { name: "[2]", value: { es: "New · High", en: "New · High" } },
                { name: "[3]", value: { es: "New · Low", en: "New · Low" } },
              ],
            },
            {
              name: "checked",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "0", en: "0" },
            },
            {
              name: "firstUrgent",
              fields: [
                { name: "Case", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
          ],
        },
        {
          title: { es: "cases[1]: abierto, pero no urgente", en: "cases[1]: open, but not urgent" },
          text: {
            es: "Pasa el filtro de arriba y se cuenta. Su prioridad es Low, así que el bucle sigue buscando.",
            en: "It gets past the filter at the top and is counted. Its priority is Low, so the loop keeps looking.",
          },
          at: [0, 8, 9],
          objects: [
            {
              name: "cases",
              fields: [
                { name: "[0]", value: { es: "Closed · High", en: "Closed · High" } },
                { name: "[1]", value: { es: "New · Low", en: "New · Low" } },
                { name: "[2]", value: { es: "New · High", en: "New · High" } },
                { name: "[3]", value: { es: "New · Low", en: "New · Low" } },
              ],
            },
            {
              name: "checked",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "1", en: "1" },
            },
            {
              name: "firstUrgent",
              fields: [
                { name: "Case", value: { es: "", en: "" } },
              ],
              result: { es: "null", en: "null" },
            },
          ],
        },
        {
          title: { es: "break: ya lo tengo", en: "break: got it" },
          text: {
            es: "cases[2] es urgente. Se guarda y break sale del bucle en ese mismo instante.",
            en: "cases[2] is urgent. It is kept, and break leaves the loop at that very moment.",
          },
          at: [0, 9, 12],
          objects: [
            {
              name: "cases",
              fields: [
                { name: "[0]", value: { es: "Closed · High", en: "Closed · High" } },
                { name: "[1]", value: { es: "New · Low", en: "New · Low" } },
                { name: "[2]", value: { es: "New · High", en: "New · High" } },
                { name: "[3]", value: { es: "New · Low", en: "New · Low" } },
              ],
            },
            {
              name: "checked",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "?", en: "?" },
            },
            {
              name: "firstUrgent",
              fields: [
                { name: "Case", value: { es: "", en: "" } },
              ],
              result: { es: "cases[2]", en: "cases[2]" },
            },
          ],
        },
        {
          title: { es: "Te toca: ¿cuántos se miraron?", en: "Your turn: how many were checked?" },
          text: {
            es: "Hay cuatro casos en la lista. ¿Cuánto vale checked?",
            en: "There are four cases in the list. What is checked?",
          },
          at: [0, 14, 14],
          guess: {
            options: ["2", "3", "4"],
            answer: 0,
            right: { es: "Eso es: el cerrado se saltó y al último ni se llegó.", en: "That is it: the closed one was skipped and the last one was never reached." },
            wrong: { es: "Vale 2: el cerrado se saltó y al último ni se llegó.", en: "It is 2: the closed one was skipped and the last one was never reached." },
          },
          objects: [
            {
              name: "cases",
              fields: [
                { name: "[0]", value: { es: "Closed · High", en: "Closed · High" } },
                { name: "[1]", value: { es: "New · Low", en: "New · Low" } },
                { name: "[2]", value: { es: "New · High", en: "New · High" } },
                { name: "[3]", value: { es: "New · Low", en: "New · Low" } },
              ],
            },
            {
              name: "checked",
              fields: [
                { name: "Integer", value: { es: "", en: "" } },
              ],
              result: { es: "2", en: "2" },
              secret: { es: "?", en: "?" },
            },
            {
              name: "firstUrgent",
              fields: [
                { name: "Case", value: { es: "", en: "" } },
              ],
              result: { es: "cases[2]", en: "cases[2]" },
            },
          ],
        },
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Solo afectan al bucle más cercano", en: "They only affect the nearest loop" },
      text: {
        es: "Si hay un bucle dentro de otro, break y continue actúan sobre el de dentro, el que los contiene directamente. El de fuera sigue con su siguiente vuelta. Lo verás en acción con los bucles anidados, más abajo.",
        en: "If there is a loop inside another, break and continue act on the inner one, the one that directly contains them. The outer one carries on with its next pass. You will see it in action with nested loops, further down.",
      },
    },
    {
      type: "h",
      text: { es: "Bucles anidados, y cómo evitarlos", en: "Nested loops, and how to avoid them" },
    },
    {
      type: "p",
      text: {
        es: "Tarde o temprano tendrás dos listas y una pregunta que las cruza: ¿qué leads son de empresas que ya son clientes?, ¿qué contactos pertenecen a estas cuentas? La primera solución que se le ocurre a todo el mundo es un bucle dentro de otro. Funciona. Y con volumen real, es la que tumba la transacción.",
        en: "Sooner or later you will have two lists and a question that crosses them: which leads come from companies that are already customers? which contacts belong to these accounts? The first solution everyone thinks of is a loop inside another. It works. And with real volume, it is the one that brings the transaction down.",
      },
    },
    {
      type: "p",
      text: {
        es: "El bucle de fuera avanza una vez; el de dentro da todas sus vueltas; el de fuera avanza otra vez; el de dentro vuelve a empezar desde cero. Por eso las vueltas se multiplican: 3 de fuera × 4 de dentro son 12 ejecuciones del cuerpo interior.",
        en: "The outer loop advances once; the inner one makes all its passes; the outer one advances again; the inner one starts again from zero. That is why the passes multiply: 3 outer × 4 inner is 12 runs of the inner body.",
      },
    },
    {
      type: "h",
      text: { es: "El problema: las vueltas se disparan", en: "The problem: the passes explode" },
    },
    {
      type: "p",
      text: {
        es: "Cruzar 200 leads con 200 cuentas mediante dos bucles anidados son 40.000 comparaciones. Con 2.000 cuentas, 400.000. Cada una consume [[cpu-time|tiempo de CPU]], y un [[trigger]] recibe hasta un [[lote]] de 200 registros de golpe. El código que en tu prueba con 3 registros iba perfecto es el que un día de carga masiva lanza «Apex CPU time limit exceeded».",
        en: "Crossing 200 leads with 200 accounts through two nested loops is 40,000 comparisons. With 2,000 accounts, 400,000. Each one burns [[cpu-time|CPU time]], and a [[trigger]] receives up to a [[lote|batch]] of 200 records at once. The code that ran perfectly in your 3-record test is the one that, on a mass-load day, throws “Apex CPU time limit exceeded”.",
      },
    },
    {
      type: "diagram",
      id: "m02-nested-vs-lookup",
      caption: {
        es: "Anidado: cada lead recorre todas las cuentas. Con un Set: se recorren las cuentas una vez y cada lead hace una sola pregunta. Sube a 1.000 registros y compara las dos barras.",
        en: "Nested: every lead walks through all the accounts. With a Set: the accounts are walked once and each lead asks a single question. Move up to 1,000 records and compare the two bars.",
      },
    },
    {
      type: "h",
      text: { es: "La solución: dos bucles seguidos y un BUSCARV", en: "The fix: two loops in a row and a VLOOKUP" },
    },
    {
      type: "p",
      text: {
        es: "En lugar de meter un bucle dentro de otro, pones uno detrás de otro. El primero recorre una lista y construye un Set (si solo necesitas saber «¿está?») o un Map (si además necesitas el registro). El segundo recorre la otra lista y, en cada vuelta, pregunta al Set o al Map con contains() o get(): una consulta directa, sin recorrer nada. 200 + 200 = 400 vueltas en vez de 40.000.",
        en: "Instead of putting one loop inside another, you put one after the other. The first walks one list and builds a Set (if you only need to know “is it there?”) or a Map (if you also need the record). The second walks the other list and, on each pass, asks the Set or Map with contains() or get(): a direct lookup, no walking. 200 + 200 = 400 passes instead of 40,000.",
      },
    },
    {
      type: "code",
      code: {
        es: `// ❌ Anidado: cuentas × leads comparaciones
for (Lead l : leads) {
    for (Account a : customers) {
        if (l.Company == a.Name) {
            l.Rating = 'Hot';
        }
    }
}

// ✅ Dos bucles seguidos: cuentas + leads vueltas
Set<String> customerNames = new Set<String>();
for (Account a : customers) {
    customerNames.add(a.Name);
}
for (Lead l : leads) {
    if (customerNames.contains(l.Company)) {
        l.Rating = 'Hot';
    }
}`,
        en: `// ❌ Nested: accounts × leads comparisons
for (Lead l : leads) {
    for (Account a : customers) {
        if (l.Company == a.Name) {
            l.Rating = 'Hot';
        }
    }
}

// ✅ Two loops in a row: accounts + leads passes
Set<String> customerNames = new Set<String>();
for (Account a : customers) {
    customerNames.add(a.Name);
}
for (Lead l : leads) {
    if (customerNames.contains(l.Company)) {
        l.Rating = 'Hot';
    }
}`,
      },
    },
    {
      type: "callout",
      variant: "warn",
      title: { es: "Set y Map sí distinguen mayúsculas", en: "Sets and Maps are case-sensitive" },
      text: {
        es: "A diferencia de ==, contains() y get() comparan textos exactos: 'ACME' no encuentra 'Acme'. Cuando las dos listas pueden venir escritas distinto, normaliza al guardar y al preguntar, por ejemplo con toUpperCase() en los dos sitios.",
        en: "Unlike ==, contains() and get() compare exact text: 'ACME' does not find 'Acme'. When the two lists may be written differently, normalise when storing and when asking, for example with toUpperCase() in both places.",
      },
    },
    {
      type: "callout",
      variant: "tip",
      title: { es: "La regla que te acompañará todo el curso", en: "The rule that will follow you all course" },
      text: {
        es: "Dentro de un bucle, nada caro: ni otro bucle sobre una lista grande, ni (cuando las aprendas) una consulta [[soql|SOQL]] o una operación [[dml|DML]]. Esas dos tienen además un tope por transacción, los [[governor-limits|governor limits]]. El patrón siempre es el mismo: preparar antes del bucle, consultar un Set o Map dentro.",
        en: "Inside a loop, nothing expensive: no other loop over a big list, and — once you learn them — no [[soql|SOQL]] query or [[dml|DML]] operation. Those two also have a per-transaction cap, the [[governor-limits|governor limits]]. The pattern is always the same: prepare before the loop, look up a Set or Map inside.",
      },
    },
    {
      type: "callout",
      variant: "recall",
      title: { es: "Antes de seguir", en: "Before moving on" },
      text: {
        es: "Sin mirar arriba: ¿qué tiene que pasar dentro de un while para que termine? En for (Contact c : contacts), ¿qué es c? Después de un bucle con break, ¿cómo sabes si se encontró algo? ¿Y cuántas comparaciones hace un anidado de 150 × 300?",
        en: "Without looking up: what must happen inside a while for it to end? In for (Contact c : contacts), what is c? After a loop with break, how do you know whether something was found? And how many comparisons does a 150 × 300 nested loop make?",
      },
    },
  ],
  quiz: [
    {
      id: "m02-l04-q1",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `Integer i = 0;
while (i < 3) {
    i++;
}
System.debug(i);`,
        en: `Integer i = 0;
while (i < 3) {
    i++;
}
System.debug(i);`,
      },
      options: [
        { es: "3", en: "3" },
        { es: "2", en: "2" },
        { es: "4", en: "4" },
        { es: "0", en: "0" },
      ],
      answer: 0,
      explain: {
        es: "Vueltas con i = 0, 1 y 2. Tras la tercera, i vale 3, la condición 3 < 3 es false y el bucle termina.",
        en: "Passes with i = 0, 1 and 2. After the third, i is 3, the condition 3 < 3 is false and the loop ends.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m02-l04-q2",
      kind: "single",
      prompt: { es: "Este bucle está en un trigger. ¿Qué pasa cuando un usuario guarda un registro?", en: "This loop is in a trigger. What happens when a user saves a record?" },
      code: {
        es: `Integer processed = 0;
while (processed < 10) {
    System.debug('Procesando');
}`,
        en: `Integer processed = 0;
while (processed < 10) {
    System.debug('Processing');
}`,
      },
      options: [
        { es: "La transacción se corta por límite de CPU y el registro no se guarda.", en: "The transaction is cut off by the CPU limit and the record is not saved." },
        { es: "Se ejecuta 10 veces y termina.", en: "It runs 10 times and finishes." },
        { es: "No compila.", en: "It does not compile." },
        { es: "La org se queda colgada hasta que un administrador la reinicia.", en: "The org hangs until an administrator restarts it." },
      ],
      answer: 0,
      explain: {
        es: "Nada cambia processed, así que la condición es true para siempre. Salesforce corta la transacción al agotar el tiempo de CPU y deshace todo: el usuario ve un error y el registro no se guarda.",
        en: "Nothing changes processed, so the condition is true forever. Salesforce cuts the transaction off when CPU time runs out and rolls everything back: the user sees an error and the record is not saved.",
      },
      tags: [
        "find-error",
      ],
    },
    {
      id: "m02-l04-q4",
      kind: "text",
      prompt: { es: "¿Con qué palabra clave empieza el bucle que ejecuta su cuerpo al menos una vez?", en: "Which keyword starts the loop that runs its body at least once?" },
      accept: [
        "do",
      ],
      placeholder: { es: "una palabra", en: "one word" },
      explain: { es: "do. do { … } while (condición); comprueba al final de cada vuelta.", en: "do. do { … } while (condition); checks at the end of each pass." },
      tags: [
        "recall",
      ],
    },
    {
      id: "m02-l05-q1",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `List<Integer> units = new List<Integer>{ 3, 5, 2 };
Integer total = 0;
for (Integer u : units) {
    total += u;
}
System.debug(total);`,
        en: `List<Integer> units = new List<Integer>{ 3, 5, 2 };
Integer total = 0;
for (Integer u : units) {
    total += u;
}
System.debug(total);`,
      },
      options: [
        { es: "10", en: "10" },
        { es: "2", en: "2" },
        { es: "3", en: "3" },
        { es: "0", en: "0" },
      ],
      answer: 0,
      explain: { es: "Patrón acumular: total empieza en 0 y suma 3, 5 y 2.", en: "Accumulate pattern: total starts at 0 and adds 3, 5 and 2." },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m02-l05-q2",
      kind: "single",
      prompt: {
        es: "Este código debería sumar los importes, pero siempre muestra el último. ¿Por qué?",
        en: "This code should add up the amounts, but it always prints the last one. Why?",
      },
      code: {
        es: `for (Opportunity opp : opps) {
    Decimal total = 0;
    total += opp.Amount;
    System.debug(total);
}`,
        en: `for (Opportunity opp : opps) {
    Decimal total = 0;
    total += opp.Amount;
    System.debug(total);
}`,
      },
      options: [
        { es: "total se declara dentro del bucle y vuelve a 0 en cada vuelta.", en: "total is declared inside the loop and goes back to 0 on every pass." },
        { es: "+= no suma: sustituye.", en: "+= does not add: it replaces." },
        { es: "El for-each solo ve el último elemento.", en: "The for-each only sees the last item." },
      ],
      answer: 0,
      explain: {
        es: "Un acumulador se declara antes del bucle. Dentro, cada vuelta crea un total nuevo a 0 que muere al cerrar la llave.",
        en: "An accumulator is declared before the loop. Inside, every pass creates a fresh total at 0 that dies when the brace closes.",
      },
      tags: [
        "find-error",
        "interleaving",
      ],
    },
    {
      id: "m02-l05-q5",
      kind: "text",
      prompt: {
        es: "Completa para recorrer los valores de un Map llamado accountsById: for (Account a : accountsById.______())",
        en: "Complete to walk the values of a Map named accountsById: for (Account a : accountsById.______())",
      },
      accept: [
        "values",
      ],
      placeholder: { es: "nombre del método", en: "method name" },
      explain: { es: "values(). Para las claves sería keySet().", en: "values(). For the keys it would be keySet()." },
      tags: [
        "recall",
      ],
    },
    {
      id: "m02-l06-q1",
      kind: "single",
      prompt: { es: "¿Qué muestra este código?", en: "What does this code print?" },
      code: {
        es: `Integer total = 0;
for (Integer i = 1; i <= 5; i++) {
    if (i == 3) {
        continue;
    }
    total += i;
}
System.debug(total);`,
        en: `Integer total = 0;
for (Integer i = 1; i <= 5; i++) {
    if (i == 3) {
        continue;
    }
    total += i;
}
System.debug(total);`,
      },
      options: [
        { es: "12", en: "12" },
        { es: "15", en: "15" },
        { es: "3", en: "3" },
        { es: "6", en: "6" },
      ],
      answer: 0,
      explain: {
        es: "Suma 1, 2, 4 y 5: la vuelta del 3 se salta con continue. 1 + 2 + 4 + 5 = 12.",
        en: "It adds 1, 2, 4 and 5: the pass for 3 is skipped with continue. 1 + 2 + 4 + 5 = 12.",
      },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m02-l06-q5",
      kind: "single",
      prompt: {
        es: "En un bucle de búsqueda con break, la lista no tenía ningún registro que cumpliera la condición. ¿Qué vale la variable del hallazgo al terminar?",
        en: "In a search loop with break, the list had no record meeting the condition. What does the finding's variable hold at the end?",
      },
      options: [
        { es: "null, el valor con el que se declaró", en: "null, the value it was declared with" },
        { es: "El último registro de la lista", en: "The last record in the list" },
        { es: "El primer registro de la lista", en: "The first record in the list" },
        { es: "Una lista vacía", en: "An empty list" },
      ],
      answer: 0,
      explain: {
        es: "Nunca se le asignó nada, así que sigue en null. Por eso después del bucle se pregunta if (found == null).",
        en: "Nothing was ever assigned to it, so it is still null. That is why after the loop you ask if (found == null).",
      },
      tags: [
        "spaced",
      ],
      from: { es: "Repaso · M1 L6", en: "Review · M1 L6" },
    },
    {
      id: "m02-l07-q1",
      kind: "single",
      prompt: { es: "¿Cuántas veces se ejecuta System.debug?", en: "How many times does System.debug run?" },
      code: {
        es: `for (Integer i = 0; i < 4; i++) {
    for (Integer j = 0; j < 5; j++) {
        System.debug(i + '-' + j);
    }
}`,
        en: `for (Integer i = 0; i < 4; i++) {
    for (Integer j = 0; j < 5; j++) {
        System.debug(i + '-' + j);
    }
}`,
      },
      options: [
        { es: "20", en: "20" },
        { es: "9", en: "9" },
        { es: "5", en: "5" },
        { es: "25", en: "25" },
      ],
      answer: 0,
      explain: { es: "4 vueltas de fuera × 5 de dentro = 20. Las vueltas se multiplican, no se suman.", en: "4 outer passes × 5 inner = 20. Passes multiply, they do not add up." },
      tags: [
        "predict-output",
      ],
    },
    {
      id: "m02-l07-q3",
      kind: "single",
      prompt: {
        es: "Un trigger cruza 200 contactos con 200 cuentas mediante dos bucles anidados. ¿Cuántas comparaciones hace?",
        en: "A trigger crosses 200 contacts with 200 accounts through two nested loops. How many comparisons does it make?",
      },
      options: [
        { es: "40.000", en: "40,000" },
        { es: "400", en: "400" },
        { es: "200", en: "200" },
        { es: "20.000", en: "20,000" },
      ],
      answer: 0,
      explain: { es: "200 × 200. La versión con un Map haría 200 + 200 = 400 vueltas.", en: "200 × 200. The Map version would make 200 + 200 = 400 passes." },
    },
    {
      id: "m02-l07-q5",
      kind: "single",
      prompt: {
        es: "customerNames contiene 'Acme Corp'. ¿Qué devuelve customerNames.contains('ACME CORP')?",
        en: "customerNames contains 'Acme Corp'. What does customerNames.contains('ACME CORP') return?",
      },
      options: [
        { es: "false", en: "false" },
        { es: "true", en: "true" },
        { es: "Lanza una excepción", en: "It throws an exception" },
      ],
      answer: 0,
      explain: {
        es: "Set compara textos exactos, a diferencia de ==. Si las mayúsculas pueden variar, normaliza al guardar y al preguntar.",
        en: "Set compares exact text, unlike ==. If case can vary, normalise when storing and when asking.",
      },
      tags: [
        "interleaving",
      ],
    },
  ],
  exercise: {
    prompt: {
      es: "TAREA 2 DE 3 · Las reglas que repiten, cada una con su bucle. Parte 1: Dirección quiere saber cuántos meses tardará el pipeline en llegar al objetivo si crece un 10 % al mes, sin pasar nunca de 120 meses. Parte 2: para la reunión del lunes, el importe total de las oportunidades abiertas, cuántas son de 50.000 o más y sus nombres (una no tiene importe). Parte 3: Soporte quiere cuántos casos siguen abiertos y el primer caso urgente nuevo de la cola. Parte 4: Marketing quiere saber qué leads de la feria son de empresas que ya son clientes, sin un bucle dentro de otro.",
      en: "TASK 2 OF 3 · The repeating rules, each with its loop. Part 1: management wants to know how many months the pipeline will take to reach the target growing 10% a month, never going past 120 months. Part 2: for Monday's meeting, the total amount of the open opportunities, how many are 50,000 or more and their names (one has no amount). Part 3: Support wants how many cases are still open and the first new urgent case in the queue. Part 4: Marketing wants to know which trade-show leads come from companies that are already customers, without a loop inside a loop.",
    },
    brief: [
      { es: "Declara un Integer llamado months que empiece en 0.", en: "Declare an Integer named months starting at 0." },
      {
        es: "Con un while, haz crecer pipeline un 10 % en cada vuelta y cuenta los meses, mientras no llegue al objetivo.",
        en: "With a while, grow pipeline by 10% on each pass and count the months, as long as it has not reached the target.",
      },
      { es: "El bucle también debe parar al llegar a 120 meses, pase lo que pase.", en: "The loop must also stop on reaching 120 months, no matter what." },
      {
        es: "totalAmount (Decimal): la suma de los importes. Un importe vacío cuenta como 0.",
        en: "totalAmount (Decimal): the sum of the amounts. An empty amount counts as 0.",
      },
      { es: "bigDealCount (Integer): cuántas tienen un importe de 50.000 o más.", en: "bigDealCount (Integer): how many have an amount of 50,000 or more." },
      { es: "bigDealNames (List<String>): los nombres de esas oportunidades grandes.", en: "bigDealNames (List<String>): the names of those big opportunities." },
      { es: "Las tres variables tienen que poder leerse después del bucle.", en: "All three variables must be readable after the loop." },
      {
        es: "Bucle 1 · openCount (Integer): los casos cuyo Status no sea 'Closed'. Sáltate los cerrados con continue.",
        en: "Loop 1 — openCount (Integer): the cases whose Status is not 'Closed'. Skip the closed ones with continue.",
      },
      {
        es: "Bucle 2 · firstUrgent (Case): el primer caso con Priority 'High' y Status 'New'. Detén el bucle con break en cuanto lo encuentres.",
        en: "Loop 2 — firstUrgent (Case): the first case with Priority 'High' and Status 'New'. Stop the loop with break as soon as you find it.",
      },
      { es: "Al final, muestra el Subject de firstUrgent, o un aviso si no había ninguno.", en: "At the end, print firstUrgent's Subject, or a notice if there was none." },
      {
        es: "Primer bucle: construye un Set<String> llamado customerNames con el nombre de cada cuenta.",
        en: "First loop: build a Set<String> named customerNames with each account's name.",
      },
      {
        es: "Segundo bucle: recorre los leads y añade a una List<Lead> llamada existingCustomerLeads los que tengan su Company en el Set.",
        en: "Second loop: walk the leads and add to a List<Lead> named existingCustomerLeads the ones whose Company is in the Set.",
      },
      { es: "Ningún bucle dentro de otro.", en: "No loop inside another." },
    ],
    starter: {
      es: `// CASO: las reglas de negocio de la cuenta clave · Northwind Trading
// Tarea 2 de 3: las reglas que repiten. Cuatro partes, cada una con su bucle.

// Parte 1 · Cuántos meses faltan para el objetivo, sin arriesgar un bucle infinito.

Decimal pipeline = 50000;
Decimal target = 80000;

// Cuenta cuántos meses hacen falta con un while.


// Parte 2 · Recorrer el pipeline del lunes y resumirlo.

List<Opportunity> opps = new List<Opportunity>{
    new Opportunity(Name = 'Acme · Renovación', Amount = 72000),
    new Opportunity(Name = 'Globex · Piloto', Amount = 18000),
    new Opportunity(Name = 'Initech · Ampliación', Amount = 50000),
    new Opportunity(Name = 'Umbrella · Nuevo'),
    new Opportunity(Name = 'Hooli · Soporte', Amount = 9500)
};

// Calcula totalAmount, bigDealCount y bigDealNames.


// Parte 3 · La cola de Soporte, saltando lo cerrado y parando en lo urgente.

List<Case> cases = new List<Case>{
    new Case(Subject = 'Cambio de dirección', Status = 'Closed', Priority = 'Low'),
    new Case(Subject = 'Error en factura', Status = 'Working', Priority = 'High'),
    new Case(Subject = 'No puedo entrar', Status = 'New', Priority = 'High'),
    new Case(Subject = 'Solicitud de demo', Status = 'New', Priority = 'Medium'),
    new Case(Subject = 'Caída del portal', Status = 'New', Priority = 'High')
};

// Bucle 1: openCount con continue.
// Bucle 2: firstUrgent con break.


// Parte 4 · Cruzar los leads de la feria con los clientes, sin bucle dentro de bucle.

List<Account> customers = new List<Account>{
    new Account(Name = 'Acme Corp'),
    new Account(Name = 'Globex'),
    new Account(Name = 'Initech')
};
List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'García', Company = 'Globex'),
    new Lead(LastName = 'Smith', Company = 'Hooli'),
    new Lead(LastName = 'Rossi', Company = 'Acme Corp'),
    new Lead(LastName = 'Tanaka', Company = 'Umbrella')
};

// Construye customerNames y después existingCustomerLeads.

`,
      en: `// CASE: the key account's business rules · Northwind Trading
// Task 2 of 3: the repeating rules. Four parts, each with its own loop.

// Part 1 · How many months until the target, without risking an infinite loop.

Decimal pipeline = 50000;
Decimal target = 80000;

// Count how many months it takes with a while.


// Part 2 · Walk Monday's pipeline and summarise it.

List<Opportunity> opps = new List<Opportunity>{
    new Opportunity(Name = 'Acme · Renewal', Amount = 72000),
    new Opportunity(Name = 'Globex · Pilot', Amount = 18000),
    new Opportunity(Name = 'Initech · Expansion', Amount = 50000),
    new Opportunity(Name = 'Umbrella · New'),
    new Opportunity(Name = 'Hooli · Support', Amount = 9500)
};

// Work out totalAmount, bigDealCount and bigDealNames.


// Part 3 · Support's queue, skipping what is closed and stopping at what is urgent.

List<Case> cases = new List<Case>{
    new Case(Subject = 'Address change', Status = 'Closed', Priority = 'Low'),
    new Case(Subject = 'Invoice error', Status = 'Working', Priority = 'High'),
    new Case(Subject = 'Cannot log in', Status = 'New', Priority = 'High'),
    new Case(Subject = 'Demo request', Status = 'New', Priority = 'Medium'),
    new Case(Subject = 'Portal outage', Status = 'New', Priority = 'High')
};

// Loop 1: openCount with continue.
// Loop 2: firstUrgent with break.


// Part 4 · Cross the trade-show leads with the customers, with no loop inside a loop.

List<Account> customers = new List<Account>{
    new Account(Name = 'Acme Corp'),
    new Account(Name = 'Globex'),
    new Account(Name = 'Initech')
};
List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'Garcia', Company = 'Globex'),
    new Lead(LastName = 'Smith', Company = 'Hooli'),
    new Lead(LastName = 'Rossi', Company = 'Acme Corp'),
    new Lead(LastName = 'Tanaka', Company = 'Umbrella')
};

// Build customerNames and then existingCustomerLeads.

`,
    },
    hints: [
      {
        es: "Mira de qué parte es el check en rojo. En la 1 suele faltar el tope de 120 o el contador; en la 2, proteger el importe vacío o declarar los totales dentro del bucle; en la 3, guardar el hallazgo antes del break; en la 4, un for metido dentro de otro.",
        en: "Check which part the red check belongs to. In part 1 it is usually the 120 cap or the counter; in part 2, protecting the empty amount or declaring the totals inside the loop; in part 3, storing the find before the break; in part 4, a for placed inside another.",
      },
      {
        es: "Todo lo que necesitas leer después de un bucle se declara antes de él. while lleva su salida de emergencia en la condición con &&. En un for-each, el importe vacío se convierte en 0 antes de sumar. continue salta los cerrados; break para en el primer urgente. Y en la parte 4, primero llenas un Set y luego le preguntas con contains().",
        en: "Everything you need to read after a loop is declared before it. while carries its emergency exit in the condition with &&. In a for-each, the empty amount becomes 0 before adding. continue skips the closed ones; break stops at the first urgent one. And in part 4, you fill a Set first and then ask it with contains().",
      },
      {
        es: "Te dejo cuatro moldes: while (pipeline < target && months < 120) { … } · for (Opportunity opp : opps) { Decimal amount = opp.Amount ?? 0; … } · if (c.Status == 'Closed') { continue; } · if (customerNames.contains(l.Company)) { existingCustomerLeads.add(l); }",
        en: "Here are four templates: while (pipeline < target && months < 120) { … } · for (Opportunity opp : opps) { Decimal amount = opp.Amount ?? 0; … } · if (c.Status == 'Closed') { continue; } · if (customerNames.contains(l.Company)) { existingCustomerLeads.add(l); }",
      },
    ],
    solution: {
      es: `Decimal pipeline = 50000;
Decimal target = 80000;

Integer months = 0;
while (pipeline < target && months < 120) {
    pipeline = pipeline * 1.10;
    months++;
}
System.debug(months);   // 5

List<Opportunity> opps = new List<Opportunity>{
    new Opportunity(Name = 'Acme · Renovación', Amount = 72000),
    new Opportunity(Name = 'Globex · Piloto', Amount = 18000),
    new Opportunity(Name = 'Initech · Ampliación', Amount = 50000),
    new Opportunity(Name = 'Umbrella · Nuevo'),
    new Opportunity(Name = 'Hooli · Soporte', Amount = 9500)
};

Decimal totalAmount = 0;
Integer bigDealCount = 0;
List<String> bigDealNames = new List<String>();

for (Opportunity opp : opps) {
    Decimal amount = opp.Amount ?? 0;
    totalAmount += amount;
    if (amount >= 50000) {
        bigDealCount++;
        bigDealNames.add(opp.Name);
    }
}
System.debug(totalAmount + ' · ' + bigDealCount + ' · ' + bigDealNames);

List<Case> cases = new List<Case>{
    new Case(Subject = 'Cambio de dirección', Status = 'Closed', Priority = 'Low'),
    new Case(Subject = 'Error en factura', Status = 'Working', Priority = 'High'),
    new Case(Subject = 'No puedo entrar', Status = 'New', Priority = 'High'),
    new Case(Subject = 'Solicitud de demo', Status = 'New', Priority = 'Medium'),
    new Case(Subject = 'Caída del portal', Status = 'New', Priority = 'High')
};

Integer openCount = 0;
for (Case c : cases) {
    if (c.Status == 'Closed') {
        continue;
    }
    openCount++;
}

Case firstUrgent;
for (Case c : cases) {
    if (c.Priority == 'High' && c.Status == 'New') {
        firstUrgent = c;
        break;
    }
}

System.debug('Abiertos: ' + openCount);
if (firstUrgent == null) {
    System.debug('No hay urgentes nuevos');
} else {
    System.debug('Asignar ya: ' + firstUrgent.Subject);
}

List<Account> customers = new List<Account>{
    new Account(Name = 'Acme Corp'),
    new Account(Name = 'Globex'),
    new Account(Name = 'Initech')
};
List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'García', Company = 'Globex'),
    new Lead(LastName = 'Smith', Company = 'Hooli'),
    new Lead(LastName = 'Rossi', Company = 'Acme Corp'),
    new Lead(LastName = 'Tanaka', Company = 'Umbrella')
};

Set<String> customerNames = new Set<String>();
for (Account a : customers) {
    customerNames.add(a.Name);
}

List<Lead> existingCustomerLeads = new List<Lead>();
for (Lead l : leads) {
    if (customerNames.contains(l.Company)) {
        existingCustomerLeads.add(l);
    }
}
System.debug(existingCustomerLeads.size());   // 2`,
      en: `Decimal pipeline = 50000;
Decimal target = 80000;

Integer months = 0;
while (pipeline < target && months < 120) {
    pipeline = pipeline * 1.10;
    months++;
}
System.debug(months);   // 5

List<Opportunity> opps = new List<Opportunity>{
    new Opportunity(Name = 'Acme · Renewal', Amount = 72000),
    new Opportunity(Name = 'Globex · Pilot', Amount = 18000),
    new Opportunity(Name = 'Initech · Expansion', Amount = 50000),
    new Opportunity(Name = 'Umbrella · New'),
    new Opportunity(Name = 'Hooli · Support', Amount = 9500)
};

Decimal totalAmount = 0;
Integer bigDealCount = 0;
List<String> bigDealNames = new List<String>();

for (Opportunity opp : opps) {
    Decimal amount = opp.Amount ?? 0;
    totalAmount += amount;
    if (amount >= 50000) {
        bigDealCount++;
        bigDealNames.add(opp.Name);
    }
}
System.debug(totalAmount + ' · ' + bigDealCount + ' · ' + bigDealNames);

List<Case> cases = new List<Case>{
    new Case(Subject = 'Address change', Status = 'Closed', Priority = 'Low'),
    new Case(Subject = 'Invoice error', Status = 'Working', Priority = 'High'),
    new Case(Subject = 'Cannot log in', Status = 'New', Priority = 'High'),
    new Case(Subject = 'Demo request', Status = 'New', Priority = 'Medium'),
    new Case(Subject = 'Portal outage', Status = 'New', Priority = 'High')
};

Integer openCount = 0;
for (Case c : cases) {
    if (c.Status == 'Closed') {
        continue;
    }
    openCount++;
}

Case firstUrgent;
for (Case c : cases) {
    if (c.Priority == 'High' && c.Status == 'New') {
        firstUrgent = c;
        break;
    }
}

System.debug('Open: ' + openCount);
if (firstUrgent == null) {
    System.debug('No new urgent cases');
} else {
    System.debug('Assign now: ' + firstUrgent.Subject);
}

List<Account> customers = new List<Account>{
    new Account(Name = 'Acme Corp'),
    new Account(Name = 'Globex'),
    new Account(Name = 'Initech')
};
List<Lead> leads = new List<Lead>{
    new Lead(LastName = 'Garcia', Company = 'Globex'),
    new Lead(LastName = 'Smith', Company = 'Hooli'),
    new Lead(LastName = 'Rossi', Company = 'Acme Corp'),
    new Lead(LastName = 'Tanaka', Company = 'Umbrella')
};

Set<String> customerNames = new Set<String>();
for (Account a : customers) {
    customerNames.add(a.Name);
}

List<Lead> existingCustomerLeads = new List<Lead>();
for (Lead l : leads) {
    if (customerNames.contains(l.Company)) {
        existingCustomerLeads.add(l);
    }
}
System.debug(existingCustomerLeads.size());   // 2`,
    },
    checks: [
      {
        id: "m02-l04-c1",
        label: { es: "months es un Integer que empieza en 0", en: "months is an Integer starting at 0" },
        rule: {
          op: "match",
          pattern: "Integer\\s+months\\s*=\\s*0\\s*;",
        },
        onFail: {
          es: "Los meses se cuentan desde cero: Integer months = 0; antes del bucle, fuera de él.",
          en: "Months are counted from zero: Integer months = 0; before the loop, outside it.",
        },
        otter: {
          es: "months es un contador, y los contadores empiezan en 0 antes del circuito, fuera de él: Integer months = 0;",
          en: "months is a counter, and counters start at 0 before the circuit, outside it: Integer months = 0;",
        },
      },
      {
        id: "m02-l04-c2",
        label: { es: "Un while que sigue mientras pipeline no llegue a target", en: "A while that continues while pipeline has not reached target" },
        rule: {
          op: "match",
          pattern: "while\\s*\\([^)]*pipeline\\s*<\\s*target",
        },
        onFail: { es: "La condición de negocio es «todavía no hemos llegado»: pipeline < target.", en: "The business condition is “we are not there yet”: pipeline < target." },
        otter: {
          es: "La condición de tu Decision de vuelta es «todavía no hemos llegado»: while (pipeline < target).",
          en: "The condition of your looping Decision is «we are not there yet»: while (pipeline < target).",
        },
      },
      {
        id: "m02-l04-c3",
        label: { es: "La condición incluye el tope de 120 meses", en: "The condition includes the 120-month cap" },
        rule: {
          op: "match",
          pattern: "while\\s*\\([^)]*&&[^)]*months\\s*(<\\s*120|<=\\s*119)|while\\s*\\([^)]*months\\s*(<\\s*120|<=\\s*119)[^)]*&&",
        },
        onFail: {
          es: "Si el crecimiento fuese 0, pipeline nunca llegaría. Añade && months < 120 a la condición para que el bucle tenga siempre una salida.",
          en: "If growth were 0, pipeline would never get there. Add && months < 120 to the condition so the loop always has a way out.",
        },
        otter: {
          es: "Si el crecimiento fuese 0, pipeline nunca llegaría y el circuito no terminaría, como un Flow que vuelve al Decision una y otra vez hasta chocar con un límite. Añade && months < 120 a la condición para que siempre tenga salida.",
          en: "If growth were 0, pipeline would never get there and the circuit would never end, like a Flow looping back to the Decision again and again until it hits a limit. Add && months < 120 to the condition so there is always a way out.",
        },
        onPass: {
          es: "Un tope razonable convierte un posible límite de CPU en un resultado que puedes revisar.",
          en: "A reasonable cap turns a possible CPU limit into a result you can inspect.",
        },
      },
      {
        id: "m02-l04-c4",
        label: { es: "Cada vuelta hace crecer pipeline un 10 %", en: "Each pass grows pipeline by 10%" },
        rule: {
          op: "any",
          of: [
            {
              op: "match",
              pattern: "pipeline\\s*=\\s*pipeline\\s*\\*\\s*1\\.10?\\b",
            },
            {
              op: "match",
              pattern: "pipeline\\s*\\*=\\s*1\\.10?\\b",
            },
            {
              op: "match",
              pattern: "pipeline\\s*=\\s*pipeline\\s*\\+\\s*pipeline\\s*\\*\\s*0?\\.10?\\b",
            },
            {
              op: "match",
              pattern: "pipeline\\s*\\+=\\s*pipeline\\s*\\*\\s*0?\\.10?\\b",
            },
          ],
        },
        onFail: {
          es: "Si pipeline no cambia dentro del bucle, la condición no cambia nunca. Crecer un 10 % es pipeline = pipeline * 1.10;",
          en: "If pipeline does not change inside the loop, the condition never changes. Growing 10% is pipeline = pipeline * 1.10;",
        },
        otter: {
          es: "Si pipeline no cambia dentro del bucle, la condición no cambia nunca: es el Assignment que falta en tu circuito. Crecer un 10 % es pipeline = pipeline * 1.10;",
          en: "If pipeline does not change inside the loop, the condition never changes: it is the Assignment missing from your circuit. Growing 10% is pipeline = pipeline * 1.10;",
        },
      },
      {
        id: "m02-l04-c5",
        label: { es: "Cada vuelta suma un mes", en: "Each pass adds a month" },
        rule: {
          op: "any",
          of: [
            {
              op: "match",
              pattern: "months\\s*\\+\\+",
            },
            {
              op: "match",
              pattern: "\\+\\+\\s*months",
            },
            {
              op: "match",
              pattern: "months\\s*\\+=\\s*1\\s*;",
            },
            {
              op: "match",
              pattern: "months\\s*=\\s*months\\s*\\+\\s*1\\s*;",
            },
          ],
        },
        onFail: { es: "Sin sumar 1 a months, el tope nunca llega y el resultado siempre es 0.", en: "Without adding 1 to months, the cap never arrives and the result is always 0." },
        otter: {
          es: "Sin sumar 1 a months, es como un Assignment que nunca actualiza el contador: el tope no llega y el resultado siempre es 0. months++;",
          en: "Without adding 1 to months, it is like an Assignment that never updates the counter: the cap never arrives and the result is always 0. months++;",
        },
      },
      {
        id: "m02-l05-c1",
        label: { es: "Recorre opps con un for-each", en: "Walks opps with a for-each" },
        rule: {
          op: "match",
          pattern: "for\\s*\\(\\s*Opportunity\\s+\\w+\\s*:\\s*opps\\s*\\)",
        },
        onFail: {
          es: "La forma es for (Opportunity opp : opps) { … }: el tipo del elemento, un nombre, dos puntos y la lista.",
          en: "The shape is for (Opportunity opp : opps) { … }: the item's type, a name, a colon and the list.",
        },
        otter: {
          es: "El for-each es tu Loop de Flow: for (Opportunity opp : opps) { … }. El tipo del elemento actual, un nombre para él, dos puntos y la colección.",
          en: "The for-each is your Flow Loop: for (Opportunity opp : opps) { … }. The current item's type, a name for it, a colon and the collection.",
        },
      },
      {
        id: "m02-l05-c2",
        label: { es: "Los tres resultados se declaran antes del bucle y con su tipo", en: "All three results are declared before the loop, with their types" },
        rule: {
          op: "match",
          pattern: "(?=[\\s\\S]*Decimal\\s+totalAmount\\s*=\\s*0[\\s\\S]*for\\s*\\()(?=[\\s\\S]*Integer\\s+bigDealCount\\s*=\\s*0[\\s\\S]*for\\s*\\()(?=[\\s\\S]*List<String>\\s+bigDealNames\\s*=\\s*new\\s+List<String>\\s*\\(\\s*\\)[\\s\\S]*for\\s*\\()",
        },
        onFail: {
          es: "Decimal totalAmount = 0; Integer bigDealCount = 0; List<String> bigDealNames = new List<String>(); antes del for. Dentro se reiniciarían en cada vuelta.",
          en: "Decimal totalAmount = 0; Integer bigDealCount = 0; List<String> bigDealNames = new List<String>(); — before the for. Inside, they would reset on every pass.",
        },
        otter: {
          es: "Los tres resultados son como las variables que creas en Flow antes del Loop: se declaran antes del for y con su tipo. Decimal totalAmount = 0; Integer bigDealCount = 0; List<String> bigDealNames = new List<String>(); Dentro del bucle se reiniciarían en cada vuelta.",
          en: "The three results are like the variables you create in Flow before the Loop: declared before the for and with their type. Decimal totalAmount = 0; Integer bigDealCount = 0; List<String> bigDealNames = new List<String>(); Inside the loop they would reset on every pass.",
        },
      },
      {
        id: "m02-l05-c3",
        label: { es: "La suma protege el importe vacío", en: "The sum protects against the empty amount" },
        rule: {
          op: "any",
          of: [
            {
              op: "match",
              pattern: "\\.Amount\\s*\\?\\?\\s*0",
            },
            {
              op: "match",
              pattern: "\\.Amount\\s*!=\\s*null",
            },
            {
              op: "match",
              pattern: "\\.Amount\\s*==\\s*null",
            },
          ],
        },
        onFail: {
          es: "La oportunidad de Umbrella no tiene importe: sumarla tal cual lanza una excepción. opp.Amount ?? 0 la convierte en 0.",
          en: "The Umbrella opportunity has no amount: adding it as-is throws an exception. opp.Amount ?? 0 turns it into 0.",
        },
        otter: {
          es: "Umbrella no tiene importe, y sumarlo tal cual lanza una excepción. Es tu BLANKVALUE(Amount, 0): opp.Amount ?? 0.",
          en: "Umbrella has no amount, and adding it as it is throws an exception. It is your BLANKVALUE(Amount, 0): opp.Amount ?? 0.",
        },
      },
      {
        id: "m02-l05-c4",
        label: { es: "totalAmount acumula en cada vuelta", en: "totalAmount accumulates on every pass" },
        rule: {
          op: "any",
          of: [
            {
              op: "match",
              pattern: "totalAmount\\s*\\+=",
            },
            {
              op: "match",
              pattern: "totalAmount\\s*=\\s*totalAmount\\s*\\+",
            },
          ],
        },
        onFail: { es: "Acumular es sumar al total que ya había: totalAmount += amount;", en: "Accumulating means adding to the total so far: totalAmount += amount;" },
        otter: {
          es: "Acumular es sumar al total que ya había, como un Assignment con «Add» dentro del Loop: totalAmount += amount;",
          en: "Accumulating is adding to the total you already had, like an Assignment with «Add» inside the Loop: totalAmount += amount;",
        },
      },
      {
        id: "m02-l05-c5",
        label: { es: "Las grandes se cuentan y sus nombres se añaden a la lista", en: "Big ones are counted and their names added to the list" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: ">=\\s*50000",
            },
            {
              op: "any",
              of: [
                {
                  op: "match",
                  pattern: "bigDealCount\\s*\\+\\+",
                },
                {
                  op: "match",
                  pattern: "bigDealCount\\s*\\+=\\s*1",
                },
                {
                  op: "match",
                  pattern: "bigDealCount\\s*=\\s*bigDealCount\\s*\\+\\s*1",
                },
              ],
            },
            {
              op: "match",
              pattern: "bigDealNames\\.add\\(\\s*\\w+\\.Name\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Dentro de un if con importe >= 50000, sube el contador con bigDealCount++ y añade el nombre con bigDealNames.add(opp.Name).",
          en: "Inside an if with amount >= 50000, bump the counter with bigDealCount++ and add the name with bigDealNames.add(opp.Name).",
        },
        otter: {
          es: "Dentro del bucle, un if con importe >= 50000 es tu Decision: si se cumple, sube el contador (bigDealCount++) y añade el nombre a la colección (bigDealNames.add(opp.Name)).",
          en: "Inside the loop, an if with amount >= 50000 is your Decision: if it is met, the counter goes up (bigDealCount++) and the name is added to the collection (bigDealNames.add(opp.Name)).",
        },
        onPass: {
          es: "Un solo recorrido para tres resultados: con 200 registros, eso es la diferencia entre 200 vueltas y 600.",
          en: "One pass for three results: with 200 records, that is the difference between 200 iterations and 600.",
        },
      },
      {
        id: "m02-l06-c1",
        label: { es: "openCount se declara antes de su bucle y empieza en 0", en: "openCount is declared before its loop and starts at 0" },
        rule: {
          op: "match",
          pattern: "Integer\\s+openCount\\s*=\\s*0\\s*;[\\s\\S]*for\\s*\\(",
        },
        onFail: { es: "Un contador se declara antes del bucle: Integer openCount = 0;", en: "A counter is declared before the loop: Integer openCount = 0;" },
        otter: {
          es: "openCount es un contador: se declara antes del bucle y empieza en 0, como la variable numérica que crearías en Flow antes del Loop. Integer openCount = 0;",
          en: "openCount is a counter: declared before the loop and starting at 0, like the number variable you would create in Flow before the Loop. Integer openCount = 0;",
        },
      },
      {
        id: "m02-l06-c2",
        label: { es: "Los cerrados se saltan con continue", en: "Closed ones are skipped with continue" },
        rule: {
          op: "match",
          pattern: "Status\\s*==\\s*'Closed'\\s*\\)\\s*\\{?\\s*continue\\s*;",
        },
        onFail: {
          es: "La guarda es: if (c.Status == 'Closed') { continue; }. Arriba del cuerpo, antes de contar.",
          en: "The guard is: if (c.Status == 'Closed') { continue; } — at the top of the body, before counting.",
        },
        otter: {
          es: "Los cerrados se saltan con la guarda arriba del cuerpo, como el Decision de «no aplica» que vuelve directo al Loop: if (c.Status == 'Closed') { continue; }",
          en: "Closed ones are skipped with the guard at the top of the body, like the «does not apply» Decision going straight back to the Loop: if (c.Status == 'Closed') { continue; }",
        },
      },
      {
        id: "m02-l06-c3",
        label: { es: "openCount sube en cada caso abierto", en: "openCount goes up for each open case" },
        rule: {
          op: "any",
          of: [
            {
              op: "match",
              pattern: "openCount\\s*\\+\\+",
            },
            {
              op: "match",
              pattern: "openCount\\s*\\+=\\s*1",
            },
            {
              op: "match",
              pattern: "openCount\\s*=\\s*openCount\\s*\\+\\s*1",
            },
          ],
        },
        onFail: {
          es: "Debajo del continue, cada vuelta que llega hasta ahí es un caso abierto: openCount++;",
          en: "Below the continue, every pass that gets that far is an open case: openCount++;",
        },
        otter: {
          es: "Debajo del continue, cada vuelta que llega hasta ahí es un caso abierto: es el Assignment que suma 1. openCount++;",
          en: "Below the continue, every pass that gets that far is an open case: it is the Assignment that adds 1. openCount++;",
        },
      },
      {
        id: "m02-l06-c4",
        label: { es: "firstUrgent se declara como Case fuera del bucle", en: "firstUrgent is declared as a Case outside the loop" },
        rule: {
          op: "match",
          pattern: "Case\\s+firstUrgent\\s*(=\\s*null\\s*)?;[\\s\\S]*for\\s*\\(",
        },
        onFail: {
          es: "La variable del hallazgo va antes del bucle y empieza vacía: Case firstUrgent;",
          en: "The finding's variable goes before the loop and starts empty: Case firstUrgent;",
        },
        otter: {
          es: "firstUrgent es donde guardas el hallazgo, como una variable de registro de Flow: se declara antes del bucle y empieza vacía. Case firstUrgent;",
          en: "firstUrgent is where you keep the find, like a Flow record variable: declared before the loop and starting empty. Case firstUrgent;",
        },
      },
      {
        id: "m02-l06-c5",
        label: { es: "Al encontrarlo, lo guarda y hace break", en: "When found, it stores it and breaks" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "Priority\\s*==\\s*'High'",
            },
            {
              op: "match",
              pattern: "Status\\s*==\\s*'New'",
            },
            {
              op: "match",
              pattern: "firstUrgent\\s*=\\s*\\w+\\s*;\\s*break\\s*;",
            },
          ],
        },
        onFail: {
          es: "Las dos condiciones van unidas con &&; dentro del if, firstUrgent = c; y justo después break;",
          en: "Both conditions go together with &&; inside the if, firstUrgent = c; and right after, break;",
        },
        otter: {
          es: "Es tu búsqueda en la vista de lista: en cuanto lo ves, dejas de leer. Las dos condiciones van unidas con &&; dentro del if, firstUrgent = c; y justo después break;",
          en: "It is your list-view search: as soon as you see it, you stop reading. Both conditions are joined with &&; inside the if, firstUrgent = c; and right after that, break;",
        },
        onPass: {
          es: "En una cola de 200 casos, si el urgente es el tercero, el bucle hace 3 vueltas en vez de 200.",
          en: "In a queue of 200 cases, if the urgent one is third, the loop makes 3 passes instead of 200.",
        },
      },
      {
        id: "m02-l06-c6",
        label: { es: "Distingue «no encontrado» antes de leer el Subject", en: "Tells “not found” apart before reading the Subject" },
        rule: {
          op: "any",
          of: [
            {
              op: "match",
              pattern: "firstUrgent\\s*==\\s*null",
            },
            {
              op: "match",
              pattern: "firstUrgent\\s*!=\\s*null",
            },
            {
              op: "match",
              pattern: "firstUrgent\\?\\.Subject",
            },
          ],
        },
        onFail: {
          es: "Si ningún caso cumple, firstUrgent sigue en null y firstUrgent.Subject lanza una excepción. Pregunta antes if (firstUrgent == null).",
          en: "If no case matches, firstUrgent is still null and firstUrgent.Subject throws an exception. Ask first: if (firstUrgent == null).",
        },
        otter: {
          es: "Si ningún caso cumple, firstUrgent sigue en null, y leer firstUrgent.Subject lanza una excepción. Es el mismo motivo por el que en Flow ponías un Decision «¿se encontró?» después de un Get Records: pregunta antes if (firstUrgent == null).",
          en: "If no case matches, firstUrgent stays null, and reading firstUrgent.Subject throws an exception. It is the same reason you put a «was it found?» Decision after a Get Records in Flow: ask first with if (firstUrgent == null).",
        },
      },
      {
        id: "m02-l07-c1",
        label: { es: "customerNames es un Set<String> nuevo", en: "customerNames is a new Set<String>" },
        rule: {
          op: "match",
          pattern: "Set<String>\\s+customerNames\\s*=\\s*new\\s+Set<String>\\s*\\(\\s*\\)",
        },
        onFail: {
          es: "Declara el Set vacío antes del primer bucle: Set<String> customerNames = new Set<String>();",
          en: "Declare the empty Set before the first loop: Set<String> customerNames = new Set<String>();",
        },
        otter: {
          es: "customerNames es la columna de clientes que preparas antes del BUSCARV: un Set<String> vacío, declarado antes del primer bucle. Set<String> customerNames = new Set<String>();",
          en: "customerNames is the customer column you prepare before the VLOOKUP: an empty Set<String>, declared before the first loop. Set<String> customerNames = new Set<String>();",
        },
      },
      {
        id: "m02-l07-c2",
        label: { es: "El primer bucle llena el Set con el nombre de cada cuenta", en: "The first loop fills the Set with each account's name" },
        rule: {
          op: "match",
          pattern: "for\\s*\\(\\s*Account\\s+\\w+\\s*:\\s*customers\\s*\\)[\\s\\S]*?customerNames\\.add\\(\\s*\\w+\\.Name\\s*\\)",
        },
        onFail: {
          es: "Recorre customers con un for-each y, en cada vuelta, customerNames.add(a.Name);",
          en: "Walk customers with a for-each and, on each pass, customerNames.add(a.Name);",
        },
        otter: {
          es: "El primer bucle solo prepara la columna: recorre customers con un for-each y, en cada vuelta, customerNames.add(a.Name);",
          en: "The first loop only prepares the column: walk customers with a for-each and, on each pass, customerNames.add(a.Name);",
        },
      },
      {
        id: "m02-l07-c3",
        label: { es: "existingCustomerLeads es una List<Lead> nueva", en: "existingCustomerLeads is a new List<Lead>" },
        rule: {
          op: "match",
          pattern: "List<Lead>\\s+existingCustomerLeads\\s*=\\s*new\\s+List<Lead>\\s*\\(\\s*\\)",
        },
        onFail: {
          es: "La lista de resultado se declara vacía antes del segundo bucle: List<Lead> existingCustomerLeads = new List<Lead>();",
          en: "The result list is declared empty before the second loop: List<Lead> existingCustomerLeads = new List<Lead>();",
        },
        otter: {
          es: "existingCustomerLeads es tu lista de resultado, como la hoja donde copias las coincidencias: vacía, antes del segundo bucle. List<Lead> existingCustomerLeads = new List<Lead>();",
          en: "existingCustomerLeads is your result list, like the sheet where you copy the matches: empty, before the second loop. List<Lead> existingCustomerLeads = new List<Lead>();",
        },
      },
      {
        id: "m02-l07-c4",
        label: { es: "El segundo bucle pregunta al Set y añade las coincidencias", en: "The second loop asks the Set and adds the matches" },
        rule: {
          op: "all",
          of: [
            {
              op: "match",
              pattern: "for\\s*\\(\\s*Lead\\s+\\w+\\s*:\\s*leads\\s*\\)",
            },
            {
              op: "match",
              pattern: "customerNames\\.contains\\(\\s*\\w+\\.Company\\s*\\)",
            },
            {
              op: "match",
              pattern: "existingCustomerLeads\\.add\\(\\s*\\w+\\s*\\)",
            },
          ],
        },
        onFail: {
          es: "Dentro del bucle de leads: if (customerNames.contains(l.Company)) { existingCustomerLeads.add(l); }",
          en: "Inside the leads loop: if (customerNames.contains(l.Company)) { existingCustomerLeads.add(l); }",
        },
        otter: {
          es: "Dentro del bucle de leads va tu BUSCARV: if (customerNames.contains(l.Company)) { existingCustomerLeads.add(l); }",
          en: "Inside the lead loop goes your VLOOKUP: if (customerNames.contains(l.Company)) { existingCustomerLeads.add(l); }",
        },
        onPass: {
          es: "Con 200 cuentas y 200 leads, esto son 400 vueltas. El anidado habría hecho 40.000 comparaciones.",
          en: "With 200 accounts and 200 leads, this is 400 passes. The nesting would have made 40,000 comparisons.",
        },
      },
      {
        id: "m02-l07-c5",
        label: { es: "Ningún bucle dentro de otro", en: "No loop inside another" },
        rule: {
          op: "absent",
          pattern: "for\\s*\\([^{]*\\)\\s*\\{[^}]*\\bfor\\s*\\(",
        },
        onFail: {
          es: "El objetivo es no anidar: el bucle de cuentas termina antes de que empiece el de leads, y dentro del de leads la búsqueda la hace contains().",
          en: "The goal is not to nest: the accounts loop ends before the leads loop begins, and inside the leads loop the lookup is done by contains().",
        },
        otter: {
          es: "El objetivo es no bajar con el dedo por toda la lista para cada lead: el bucle de cuentas termina antes de que empiece el de leads, y dentro del de leads la búsqueda la hace contains().",
          en: "The goal is not to run your finger down the whole list for every lead: the account loop ends before the lead loop starts, and inside the lead loop the lookup is done by contains().",
        },
      },
    ],
    rubric: [
      { es: "Si mañana piden también el importe medio, ¿qué añadirías y dónde?", en: "If tomorrow they also ask for the average amount, what would you add and where?" },
      {
        es: "Añade un lead con Company = 'ACME CORP'. ¿Lo encuentra tu código? ¿Qué cambiarías para que sí?",
        en: "Add a lead with Company = 'ACME CORP'. Does your code find it? What would you change so it does?",
      },
    ],
    outro: {
      es: "Ya repites con while, recorres colecciones con for, saltas y paras con continue y break, y cambias un bucle anidado por un Set, tu BUSCARV en Apex. La tarea 3 es la entrega: la revisión trimestral junta todo lo anterior sobre el pipeline real.",
      en: "You now repeat with while, walk collections with for, skip and stop with continue and break, and swap a nested loop for a Set, your VLOOKUP in Apex. Task 3 is delivery day: the quarterly review brings everything together on the real pipeline.",
    },
    voice: "otter",
  },
};
