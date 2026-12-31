import type { GlossaryEntry } from "@/lib/types";

/**
 * Course glossary.
 *
 * Every entry becomes a tooltip wherever the course text marks it with
 * [[id]] or [[id|visible text]]. Definitions are one or two sentences: a
 * tooltip is a reminder, not a lesson. Terms that a later module teaches
 * properly say where.
 */
export const glossary: GlossaryEntry[] = [
  {
    id: "compilar",
    term: { es: "compilar", en: "compile" },
    definition: {
      es: "Revisar el código antes de ejecutarlo. Salesforce lo hace al guardar una clase: si un tipo no encaja o un campo no existe, no te deja guardar.",
      en: "Checking the code before it runs. Salesforce does it when you save a class: if a type does not fit or a field does not exist, it will not let you save.",
    },
    admin: {
      es: "Como una regla de validación, pero sobre el código y antes de que exista ningún registro.",
      en: "Like a validation rule, but on the code, and before any record exists.",
    },
  },
  {
    id: "tipado-estatico",
    term: { es: "tipado estático", en: "static typing" },
    definition: {
      es: "El tipo de cada variable se decide al escribir el código y ya no cambia. Por eso muchos errores aparecen al guardar, no delante del usuario.",
      en: "Each variable's type is decided when the code is written and never changes. That is why many errors show up on save, not in front of the user.",
    },
    admin: {
      es: "Como el tipo de un campo: una vez creado como Number, no acepta texto.",
      en: "Like a field's type: once created as Number, it will not take text.",
    },
  },
  {
    id: "transaccion",
    term: { es: "transacción", en: "transaction" },
    definition: {
      es: "Todo lo que ocurre desde que se pulsa Guardar hasta que Salesforce termina de procesarlo. Si algo falla por el camino, se deshace entero.",
      en: "Everything that happens from the moment Save is pressed until Salesforce finishes processing it. If anything fails along the way, the whole thing is undone.",
    },
    admin: {
      es: "Es por lo que un Flow que falla no deja el registro a medio guardar.",
      en: "It is why a failing Flow never leaves the record half-saved.",
    },
  },
  {
    id: "literal",
    term: { es: "literal", en: "literal" },
    definition: {
      es: "Un valor escrito tal cual en el código: 'EMEA', 42, true. Lo contrario de un valor que se calcula o se lee de un registro.",
      en: "A value written as-is in the code: 'EMEA', 42, true. The opposite of a value that is computed or read from a record.",
    },
  },
  {
    id: "binario",
    term: { es: "binario", en: "binary" },
    definition: {
      es: "La forma en que el ordenador guarda los datos: solo ceros y unos. Algunos decimales, como 0,1, no tienen representación exacta en binario; de ahí que Double aproxime.",
      en: "How a computer stores data: only zeros and ones. Some decimals, like 0.1, have no exact binary form — which is why Double approximates.",
    },
  },
  {
    id: "null",
    term: { es: "null", en: "null" },
    definition: {
      es: "La ausencia de valor: algo que nunca se rellenó. No es cero ni texto vacío. Tiene su propia sub-lección, la 6.",
      en: "The absence of a value: something that was never filled in. It is neither zero nor empty text. It has its own sub-lesson, number 6.",
    },
    admin: {
      es: "Un campo en blanco en el registro.",
      en: "A blank field on the record.",
    },
  },
  {
    id: "inmutable",
    term: { es: "inmutable", en: "immutable" },
    definition: {
      es: "Que no se puede modificar después de crearse. Los métodos de un String o de un Date no lo cambian: te devuelven uno nuevo.",
      en: "Cannot be modified once created. A String's or a Date's methods do not change it: they hand you a new one.",
    },
  },
  {
    id: "gmt",
    term: { es: "GMT", en: "GMT" },
    definition: {
      es: "La hora de referencia universal. Salesforce guarda todos los Datetime en GMT y los convierte a la zona horaria de cada usuario al mostrarlos.",
      en: "The universal reference time. Salesforce stores every Datetime in GMT and converts it to each user's time zone when displaying it.",
    },
    admin: {
      es: "La zona que usa la base de datos; la que ves tú es la de tu perfil de usuario.",
      en: "The zone the database uses; the one you see is the one on your user profile.",
    },
  },
  {
    id: "excepcion",
    term: { es: "excepción", en: "exception" },
    definition: {
      es: "Un error en ejecución. Su tipo (NullPointerException, TypeException…) dice qué salió mal. Si nadie la captura, detiene la transacción y la deshace; con try/catch decides tú qué pasa.",
      en: "A runtime error. Its type — NullPointerException, TypeException… — says what went wrong. If nobody catches it, it halts the transaction and rolls it back; with try/catch you decide what happens.",
    },
    admin: {
      es: "El correo de «Apex script unhandled exception» que alguna vez te llegó.",
      en: "The “Apex script unhandled exception” email you have probably received.",
    },
    taughtIn: { es: "Módulo 8", en: "Module 8" },
  },
  {
    id: "dml",
    term: { es: "DML", en: "DML" },
    definition: {
      es: "Las operaciones que escriben en la base de datos: insert, update, delete y upsert. Es el «Guardar» del código.",
      en: "The operations that write to the database: insert, update, delete and upsert. It is the code's “Save”.",
    },
    admin: {
      es: "Lo que hace Data Loader, pero desde Apex.",
      en: "What Data Loader does, but from Apex.",
    },
    taughtIn: { es: "Módulo 4", en: "Module 4" },
  },
  {
    id: "soql",
    term: { es: "SOQL", en: "SOQL" },
    definition: {
      es: "El lenguaje para consultar registros desde Apex: eliges objeto, campos y filtros, y te devuelve una lista.",
      en: "The language for querying records from Apex: you choose object, fields and filters, and it returns a list.",
    },
    admin: {
      es: "Un informe, escrito en una línea de código.",
      en: "A report, written as one line of code.",
    },
    taughtIn: { es: "Módulo 3", en: "Module 3" },
  },
  {
    id: "governor-limits",
    term: { es: "governor limits", en: "governor limits" },
    definition: {
      es: "Los topes que Salesforce pone a cada transacción (por ejemplo, 100 consultas SOQL) para que ningún código acapare la plataforma compartida.",
      en: "The caps Salesforce puts on every transaction — for example, 100 SOQL queries — so no code can hog the shared platform.",
    },
    admin: {
      es: "Como los límites de tu edición (campos por objeto, reglas activas…), pero por ejecución.",
      en: "Like your edition's limits (fields per object, active rules…), but per run.",
    },
    taughtIn: { es: "Módulo 4", en: "Module 4" },
  },
  {
    id: "lote",
    term: { es: "lote de 200", en: "batch of 200" },
    definition: {
      es: "Salesforce procesa los registros en bloques: hasta 200 a la vez en un trigger. El código tiene que funcionar igual con 1 registro que con 200.",
      en: "Salesforce processes records in blocks: up to 200 at a time in a trigger. Code has to behave the same with 1 record as with 200.",
    },
    admin: {
      es: "Lo que pasa cuando cargas un CSV con Data Loader.",
      en: "What happens when you load a CSV with Data Loader.",
    },
  },
  {
    id: "trigger",
    term: { es: "trigger", en: "trigger" },
    definition: {
      es: "Código Apex que se ejecuta solo cuando se crea, modifica o borra un registro.",
      en: "Apex code that runs by itself when a record is created, changed or deleted.",
    },
    admin: {
      es: "Un Flow disparado por registro, escrito en código.",
      en: "A record-triggered Flow, written as code.",
    },
    taughtIn: { es: "Módulo 6", en: "Module 6" },
  },
  {
    id: "bloque",
    term: { es: "bloque", en: "block" },
    definition: {
      es: "Las líneas encerradas entre { y }. Se ejecutan juntas, como un grupo, cuando el código llega a ellas.",
      en: "The lines enclosed between { and }. They run together, as a group, when the code reaches them.",
    },
    admin: {
      es: "Las acciones que cuelgan de una salida de un nodo Decision en Flow.",
      en: "The actions hanging off one outcome of a Decision element in Flow.",
    },
  },
  {
    id: "ambito",
    term: { es: "ámbito", en: "scope" },
    definition: {
      es: "La zona del código donde una variable existe. Una variable declarada dentro de un bloque desaparece al cerrarse su }.",
      en: "The part of the code where a variable exists. A variable declared inside a block disappears when its } closes.",
    },
    admin: {
      es: "Como un componente de una pantalla de Flow: solo existe mientras estás en esa pantalla.",
      en: "Like a component on a Flow screen: it only exists while you are on that screen.",
    },
  },
  {
    id: "iteracion",
    term: { es: "iteración", en: "iteration" },
    definition: {
      es: "Cada vuelta de un bucle. Un bucle sobre 200 registros hace 200 iteraciones.",
      en: "Each pass of a loop. A loop over 200 records makes 200 iterations.",
    },
    admin: {
      es: "Cada vez que el elemento Loop de Flow pasa al siguiente registro.",
      en: "Each time Flow's Loop element moves on to the next record.",
    },
  },
  {
    id: "bucle-infinito",
    term: { es: "bucle infinito", en: "infinite loop" },
    definition: {
      es: "Un bucle cuya condición nunca llega a ser falsa. En Salesforce no cuelga la org: la transacción se corta al agotar el tiempo de CPU.",
      en: "A loop whose condition never becomes false. In Salesforce it does not hang the org: the transaction is cut off when it runs out of CPU time.",
    },
    admin: {
      es: "Dos Flows que se actualizan el uno al otro sin fin hasta que Salesforce los detiene.",
      en: "Two Flows updating each other endlessly until Salesforce stops them.",
    },
  },
  {
    id: "cpu-time",
    term: { es: "tiempo de CPU", en: "CPU time" },
    definition: {
      es: "El tiempo de cálculo que una transacción puede gastar: 10 segundos en síncrono. Los bucles grandes o anidados son lo primero que lo agota.",
      en: "The compute time one transaction may spend: 10 seconds synchronously. Big or nested loops are the first thing to burn through it.",
    },
    admin: {
      es: "El error «Apex CPU time limit exceeded» que a veces aparece con Flows muy pesados.",
      en: "The “Apex CPU time limit exceeded” error that sometimes shows up with very heavy Flows.",
    },
    taughtIn: { es: "Módulo 4", en: "Module 4" },
  },
  {
    id: "clase",
    term: { es: "clase", en: "class" },
    definition: {
      es: "La definición de un tipo de objeto: qué datos guarda (atributos) y qué sabe hacer (métodos). No es un objeto: es el molde con el que se fabrican.",
      en: "The definition of a kind of object: what data it holds (attributes) and what it can do (methods). It is not an object: it is the mould they are made from.",
    },
    admin: {
      es: "La definición de un objeto en Object Manager: campos y comportamiento, sin ningún registro todavía.",
      en: "An object's definition in Object Manager: fields and behaviour, with no records yet.",
    },
  },
  {
    id: "instancia",
    term: { es: "instancia", en: "instance" },
    definition: {
      es: "Un objeto concreto fabricado a partir de una clase con new. Cada instancia tiene sus propios valores.",
      en: "A concrete object made from a class with new. Each instance has its own values.",
    },
    admin: {
      es: "Un registro: la cuenta «Acme» es una instancia del objeto Account.",
      en: "A record: the “Acme” account is an instance of the Account object.",
    },
  },
  {
    id: "referencia",
    term: { es: "referencia", en: "reference" },
    definition: {
      es: "Lo que guarda una variable de tipo objeto: no el objeto en sí, sino la dirección donde vive. Dos variables pueden apuntar al mismo objeto.",
      en: "What an object-typed variable holds: not the object itself, but the address where it lives. Two variables can point to the same object.",
    },
    admin: {
      es: "Como el enlace a un registro: dos personas con el mismo enlace están viendo y editando el mismo registro.",
      en: "Like a link to a record: two people with the same link are viewing and editing the same record.",
    },
  },
  {
    id: "interfaz",
    term: { es: "interfaz", en: "interface" },
    definition: {
      es: "Una lista de métodos que una clase se compromete a tener, sin decir cómo. Cualquier clase que la implemente se puede usar donde se pida la interfaz.",
      en: "A list of methods a class commits to having, without saying how. Any class that implements it can be used wherever the interface is asked for.",
    },
    admin: {
      es: "El requisito para programar una clase en Setup: solo aparecen las que implementan Schedulable.",
      en: "The requirement for scheduling a class in Setup: only the ones implementing Schedulable show up.",
    },
  },
  {
    id: "heap",
    term: { es: "heap", en: "heap" },
    definition: {
      es: "La memoria que una transacción puede usar para sus objetos: 6 MB en síncrono. Si la superas, la transacción falla.",
      en: "The memory a transaction may use for its objects: 6 MB synchronously. Go over it and the transaction fails.",
    },
    admin: {
      es: "Otro de los límites por ejecución, como el tiempo de CPU.",
      en: "Another per-run limit, like CPU time.",
    },
    taughtIn: { es: "Módulo 4", en: "Module 4" },
  },
  {
    id: "subconsulta",
    term: { es: "subconsulta", en: "subquery" },
    definition: {
      es: "Una consulta dentro de otra. En el SELECT trae los registros hijos de cada padre; en el WHERE (con IN) decide qué padres entran.",
      en: "A query inside another one. In the SELECT it brings each parent's child records; in the WHERE (with IN) it decides which parents get in.",
    },
    admin: {
      es: "La related list de la página de un registro.",
      en: "The related list on a record page.",
    },
    taughtIn: { es: "Módulo 3", en: "Module 3" },
  },
  {
    id: "variable-enlace",
    term: { es: "variable de enlace", en: "bind variable" },
    definition: {
      es: "Una variable de Apex usada dentro de una consulta con dos puntos (:accId). Su valor viaja aparte del texto de la consulta, así que no puede alterarla.",
      en: "An Apex variable used inside a query with a colon (:accId). Its value travels separately from the query text, so it cannot alter it.",
    },
    admin: {
      es: "El {!recordId} que pones en el filtro de un Get Records de Flow.",
      en: "The {!recordId} you put in a Flow Get Records filter.",
    },
    taughtIn: { es: "Módulo 3", en: "Module 3" },
  },
  {
    id: "inyeccion-soql",
    term: { es: "inyección de SOQL", en: "SOQL injection" },
    definition: {
      es: "Un ataque en el que el texto que escribe un usuario se pega dentro de una consulta dinámica y cambia lo que la consulta hace, por ejemplo saltándose un filtro.",
      en: "An attack in which text typed by a user is glued into a dynamic query and changes what the query does, for example skipping a filter.",
    },
    taughtIn: { es: "Módulo 3 · Módulo 12", en: "Module 3 · Module 12" },
  },
  {
    id: "id-externo",
    term: { es: "Id externo", en: "external Id" },
    definition: {
      es: "Un campo marcado como External ID que guarda el identificador del registro en otro sistema (un ERP, una tienda). upsert lo usa para decidir si crea o actualiza.",
      en: "A field marked as External ID that holds the record's identifier in another system (an ERP, a shop). upsert uses it to decide whether to create or update.",
    },
    admin: {
      es: "El campo que eliges en el paso «Choose your field to use for matching» del Upsert de Data Loader.",
      en: "The field you pick in the “Choose your field to use for matching” step of Data Loader's Upsert.",
    },
    taughtIn: { es: "Módulo 4", en: "Module 4" },
  },
  {
    id: "bulkificacion",
    term: { es: "bulkificación", en: "bulkification" },
    definition: {
      es: "Escribir el código para que haga el mismo número de consultas y DML con 1 registro que con 200: juntar Ids, consultar una vez, trabajar en memoria y guardar una vez.",
      en: "Writing code so it runs the same number of queries and DML with 1 record as with 200: gather Ids, query once, work in memory and save once.",
    },
    admin: {
      es: "En Flow, sacar Get Records y Update Records del Loop y trabajar con variables de colección.",
      en: "In Flow, moving Get Records and Update Records out of the Loop and working with collection variables.",
    },
    taughtIn: { es: "Módulo 4", en: "Module 4" },
  },
  {
    id: "savepoint",
    term: { es: "savepoint", en: "savepoint" },
    definition: {
      es: "Una marca dentro de la transacción (Database.setSavepoint()). Database.rollback() devuelve la base de datos al estado que tenía en esa marca.",
      en: "A mark inside the transaction (Database.setSavepoint()). Database.rollback() returns the database to the state it had at that mark.",
    },
    admin: {
      es: "El elemento Roll Back Records de un camino de error en Flow.",
      en: "The Roll Back Records element on a Flow fault path.",
    },
    taughtIn: { es: "Módulo 4", en: "Module 4" },
  },
  {
    id: "multitenant",
    term: { es: "multitenant", en: "multitenant" },
    definition: {
      es: "La arquitectura de Salesforce: miles de empresas comparten la misma infraestructura, cada una con sus datos separados. Los governor limits existen para que ninguna acapare los recursos.",
      en: "Salesforce's architecture: thousands of companies share the same infrastructure, each with its data kept apart. Governor limits exist so none can hog the resources.",
    },
    taughtIn: { es: "Módulo 4", en: "Module 4" },
  },
  {
    id: "variables-contexto",
    term: { es: "variables de contexto", en: "context variables" },
    definition: {
      es: "Lo que Salesforce le deja preparado a un trigger en cada ejecución: Trigger.new, Trigger.old, sus mapas por Id y preguntas como Trigger.isInsert o Trigger.isBefore.",
      en: "What Salesforce leaves ready for a trigger on every run: Trigger.new, Trigger.old, their maps by Id and questions like Trigger.isInsert or Trigger.isBefore.",
    },
    admin: {
      es: "$Record y $Record__Prior de un Record-Triggered Flow, pero en listas.",
      en: "A record-triggered Flow's $Record and $Record__Prior, but as lists.",
    },
    taughtIn: { es: "Módulo 6", en: "Module 6" },
  },
  {
    id: "orden-ejecucion",
    term: { es: "orden de ejecución", en: "order of execution" },
    definition: {
      es: "La secuencia fija en la que Salesforce ejecuta validaciones, flows, triggers, reglas y roll-ups cada vez que se guarda un registro, hasta el commit.",
      en: "The fixed sequence in which Salesforce runs validations, flows, triggers, rules and roll-ups every time a record is saved, up to the commit.",
    },
    admin: {
      es: "Flow Trigger Explorer, ampliado a toda la automatización del objeto.",
      en: "Flow Trigger Explorer, widened to all of the object's automation.",
    },
    taughtIn: { es: "Módulo 6", en: "Module 6" },
  },
  {
    id: "commit",
    term: { es: "commit", en: "commit" },
    definition: {
      es: "El momento final de una transacción, cuando Salesforce confirma todos los cambios a la vez. Hasta entonces solo los ve tu propio código; si algo falla antes, no queda nada.",
      en: "A transaction's final moment, when Salesforce confirms every change at once. Until then only your own code sees them; if anything fails before it, nothing remains.",
    },
    admin: {
      es: "Por qué nadie ve un registro a medias mientras corren tus flows.",
      en: "Why nobody sees a half-done record while your flows run.",
    },
    taughtIn: { es: "Módulo 6", en: "Module 6" },
  },
  {
    id: "recursion",
    term: { es: "recursión", en: "recursion" },
    definition: {
      es: "Cuando un trigger guarda registros de su propio objeto y así se vuelve a disparar a sí mismo. Salesforce la corta en el nivel 16 con «Maximum trigger depth exceeded».",
      en: "When a trigger saves records of its own object and so fires itself again. Salesforce cuts it at level 16 with “Maximum trigger depth exceeded”.",
    },
    admin: {
      es: "Un flow after-save que actualiza el mismo registro que lo disparó.",
      en: "An after-save flow that updates the same record that fired it.",
    },
    taughtIn: { es: "Módulo 6", en: "Module 6" },
  },
  {
    id: "handler",
    term: { es: "handler", en: "handler" },
    definition: {
      es: "La clase a la que un trigger delega todo el trabajo. El trigger solo decide qué evento es; el handler tiene un método por evento (beforeInsert, afterUpdate…) que recibe los registros como parámetro.",
      en: "The class a trigger hands all the work to. The trigger only decides which event it is; the handler has one method per event (beforeInsert, afterUpdate…) that receives the records as a parameter.",
    },
    admin: {
      es: "El lienzo de un Record-Triggered Flow, frente al elemento Start.",
      en: "A record-triggered flow's canvas, as opposed to its Start element.",
    },
    taughtIn: { es: "Módulo 7", en: "Module 7" },
  },
  {
    id: "clase-servicio",
    term: { es: "clase de servicio", en: "service class" },
    definition: {
      es: "Una clase con la lógica de negocio de un tema, en métodos static que reciben listas y no saben nada de triggers. La llaman el handler, un botón, un proceso programado o un test.",
      en: "A class holding one topic's business logic, in static methods that take lists and know nothing about triggers. The handler, a button, a scheduled job or a test all call it.",
    },
    admin: {
      es: "Un subflow que varios flows distintos llaman.",
      en: "A subflow called by several different flows.",
    },
    taughtIn: { es: "Módulo 7", en: "Module 7" },
  },
  {
    id: "helper",
    term: { es: "helper", en: "helper" },
    definition: {
      es: "La clase que ayuda a un handler: contiene la regla de negocio, mientras el handler solo decide cuándo se aplica. En este curso esa capa es la clase de servicio.",
      en: "The class that helps a handler: it holds the business rule, while the handler only decides when it applies. In this course that layer is the service class.",
    },
    admin: {
      es: "El subflow que llama tu flow principal.",
      en: "The subflow your main flow calls.",
    },
    taughtIn: { es: "Módulo 7", en: "Module 7" },
  },
  {
    id: "metadatos-personalizados",
    term: { es: "Custom Metadata", en: "Custom Metadata" },
    definition: {
      es: "Registros de configuración, no de datos. Se crean y se editan en Setup, se despliegan con el resto de la org y el código los lee, por ejemplo con getInstance. Su nombre de API acaba en __mdt.",
      en: "Configuration records, not data. You create and edit them in Setup, they are deployed with the rest of the org, and code reads them, for instance with getInstance. Their API name ends in __mdt.",
    },
    admin: {
      es: "Una lista de ajustes que cambias tú, sin pedir un despliegue de código.",
      en: "A list of settings you change yourself, with no code deployment.",
    },
    taughtIn: { es: "Módulo 7", en: "Module 7" },
  },
  {
    id: "permiso-personalizado",
    term: { es: "permiso personalizado", en: "custom permission" },
    definition: {
      es: "Un permiso que defines tú en Setup y asignas con permission sets. En Apex se comprueba con FeatureManagement.checkPermission; en fórmulas, con $Permission.",
      en: "A permission you define in Setup and grant through permission sets. In Apex you check it with FeatureManagement.checkPermission; in formulas, with $Permission.",
    },
    admin: {
      es: "El «Bypass Validation Rules» que muchas orgs usan para las cargas de datos.",
      en: "The “Bypass Validation Rules” many orgs use for data loads.",
    },
    taughtIn: { es: "Módulo 7", en: "Module 7" },
  },
  {
    id: "propagacion",
    term: { es: "propagación", en: "propagation" },
    definition: {
      es: "El viaje de una excepción hacia arriba: si el método donde salta no la captura, pasa al método que lo llamó, y así sucesivamente hasta que un catch se hace cargo o llega a la plataforma.",
      en: "An exception's journey upwards: if the method where it is thrown does not catch it, it passes to the method that called it, and so on until a catch takes charge or it reaches the platform.",
    },
    admin: {
      es: "Un fallo dentro de un subflow que acaba en el fault path del flow que lo llamó.",
      en: "A failure inside a subflow that ends up on the fault path of the flow that called it.",
    },
    taughtIn: { es: "Módulo 8", en: "Module 8" },
  },
  {
    id: "excepcion-personalizada",
    term: { es: "excepción personalizada", en: "custom exception" },
    definition: {
      es: "Una clase tuya que extiende Exception y cuyo nombre termina en Exception. Sirve para dar nombre propio a los errores de tu negocio y capturarlos aparte de los fallos técnicos.",
      en: "A class of yours that extends Exception and whose name ends in Exception. It gives your business errors their own name so they can be caught apart from technical failures.",
    },
    admin: {
      es: "El mensaje de error de una regla de validación: dice qué falló en el idioma del negocio.",
      en: "A validation rule's error message: it says what failed in the business's language.",
    },
    taughtIn: { es: "Módulo 8", en: "Module 8" },
  },
  {
    id: "asincrono",
    term: { es: "asíncrono", en: "asynchronous" },
    definition: {
      es: "Código que no se ejecuta ahora, mientras el usuario espera, sino más tarde, en una cola de Salesforce, en su propia transacción y con límites más amplios.",
      en: "Code that does not run now, while the user waits, but later, in a Salesforce queue, in its own transaction and with wider limits.",
    },
    admin: {
      es: "El camino «Run Asynchronously» de un flow desencadenado por registro: se ejecuta después, sin hacer esperar a quien guardó.",
      en: "A record-triggered flow's «Run Asynchronously» path: it runs afterwards, without making whoever saved wait.",
    },
    taughtIn: { es: "Módulo 9", en: "Module 9" },
  },
  {
    id: "cola-apex",
    term: { es: "cola de Apex", en: "Apex queue" },
    definition: {
      es: "La lista de trabajos asíncronos que Salesforce ejecuta cuando tiene recursos libres. Se ve en Setup → Apex Jobs, y desde código en el objeto AsyncApexJob.",
      en: "The list of asynchronous jobs Salesforce runs when it has free resources. You see it in Setup → Apex Jobs, and from code in the AsyncApexJob object.",
    },
    admin: {
      es: "Como Setup → Paused and Failed Flow Interviews, pero para Apex: ahí ves qué trabajos esperan, corren o fallaron.",
      en: "Like Setup → Paused and Failed Flow Interviews, but for Apex: there you see which jobs are waiting, running or failed.",
    },
    taughtIn: { es: "Módulo 9", en: "Module 9" },
  },
  {
    id: "cron",
    term: { es: "expresión cron", en: "cron expression" },
    definition: {
      es: "Un texto con siete posiciones (segundos, minutos, horas, día del mes, mes, día de la semana y año opcional) que dice cuándo se repite un trabajo programado. '0 0 2 ? * MON-FRI' es «a las 2:00, de lunes a viernes».",
      en: "A text with seven positions (seconds, minutes, hours, day of month, month, day of week and optional year) saying when a scheduled job repeats. '0 0 2 ? * MON-FRI' is «at 2:00, Monday to Friday».",
    },
    admin: {
      es: "La frecuencia de un flow programado (una vez, diario, semanal), pero con toda la precisión que quieras.",
      en: "A scheduled flow's frequency (once, daily, weekly), but with as much precision as you want.",
    },
    taughtIn: { es: "Módulo 9", en: "Module 9" },
  },
  {
    id: "cobertura",
    term: { es: "cobertura de código", en: "code coverage" },
    definition: {
      es: "El porcentaje de líneas de tu Apex que se ejecutan al pasar los tests. Para desplegar a producción hace falta al menos un 75 % en conjunto, y cada trigger tiene que ejecutarse alguna vez. Mide qué líneas corren, no si hacen lo correcto: eso lo comprueban los asserts.",
      en: "The percentage of your Apex lines that run when the tests pass. Deploying to production needs at least 75% overall, and every trigger has to run at least once. It measures which lines run, not whether they do the right thing: asserts check that.",
    },
    admin: {
      es: "Como una lista de comprobación de UAT: dice qué pantallas se han probado, no si el resultado era el bueno.",
      en: "Like a UAT checklist: it says which screens were tested, not whether the result was the right one.",
    },
    taughtIn: { es: "Módulo 10", en: "Module 10" },
  },
  {
    id: "mock",
    term: { es: "mock", en: "mock" },
    definition: {
      es: "Una pieza falsa que ocupa el lugar de otra real durante un test. En Apex, un HttpCalloutMock responde en lugar del sistema externo, porque los tests no pueden hacer llamadas reales.",
      en: "A fake piece that stands in for a real one during a test. In Apex, an HttpCalloutMock answers in place of the external system, because tests cannot make real calls.",
    },
    admin: {
      es: "Como probar un flow en una sandbox con un usuario y datos de prueba en lugar de los de verdad.",
      en: "Like testing a flow in a sandbox with a test user and data instead of the real ones.",
    },
    taughtIn: { es: "Módulo 10", en: "Module 10" },
  },
  {
    id: "callout",
    term: { es: "callout", en: "callout" },
    definition: {
      es: "Una llamada que tu código hace desde Salesforce a otro sistema: una petición HTTP con su método (GET, POST…), su dirección y su cuerpo, y la respuesta que vuelve con un código de estado.",
      en: "A call your code makes from Salesforce to another system: an HTTP request with its method (GET, POST…), its address and its body, and the response that comes back with a status code.",
    },
    admin: {
      es: "La acción HTTP Callout de un flow: lo mismo, montado con clics.",
      en: "A flow's HTTP Callout action: the same thing, built with clicks.",
    },
    taughtIn: { es: "Módulo 11", en: "Module 11" },
  },
  {
    id: "json",
    term: { es: "JSON", en: "JSON" },
    definition: {
      es: "El formato de texto con el que casi todos los sistemas se pasan datos: llaves para los objetos, corchetes para las listas y pares «nombre»: valor. En Apex se convierte a clases y de vuelta con JSON.serialize y JSON.deserialize.",
      en: "The text format nearly every system uses to pass data around: braces for objects, brackets for lists and «name»: value pairs. In Apex it is turned into classes and back with JSON.serialize and JSON.deserialize.",
    },
    admin: {
      es: "Como una fila de un CSV de Data Loader, pero con nombres en cada valor y la posibilidad de anidar listas dentro.",
      en: "Like a row of a Data Loader CSV, but with a name on each value and the option of nesting lists inside.",
    },
    taughtIn: { es: "Módulo 11", en: "Module 11" },
  },
  {
    id: "named-credential",
    term: { es: "Named Credential", en: "Named Credential" },
    definition: {
      es: "Una configuración de Setup que guarda la dirección de un sistema externo y cómo autenticarse en él. El código la usa con callout:Nombre y nunca ve la contraseña ni el token.",
      en: "A Setup configuration that stores an external system's address and how to authenticate with it. Code uses it with callout:Name and never sees the password or token.",
    },
    admin: {
      es: "Como un usuario de integración con su permiso: lo configura el Admin una vez, y el código solo lo nombra.",
      en: "Like an integration user with its permission: the Admin sets it up once, and the code only names it.",
    },
    taughtIn: { es: "Módulo 11", en: "Module 11" },
  },
  {
    id: "modo-sistema",
    term: { es: "modo sistema", en: "system mode" },
    definition: {
      es: "Código que se ejecuta sin mirar los permisos de objeto ni de campo del usuario que lo dispara. Era el comportamiento por defecto de Apex hasta la versión 66 de la API; desde la 67 (Summer '26), las consultas y los guardados van en modo usuario salvo que pidas lo contrario.",
      en: "Code that runs without checking the object or field permissions of the user who triggers it. It was Apex's default behaviour up to API version 66; from 67 (Summer '26), queries and saves run in user mode unless you ask otherwise.",
    },
    admin: {
      es: "Un flow configurado como «System Context»: hace lo que el usuario no podría hacer a mano.",
      en: "A flow set to «System Context»: it does what the user could not do by hand.",
    },
    taughtIn: { es: "Módulo 12", en: "Module 12" },
  },
  {
    id: "modo-usuario",
    term: { es: "modo usuario", en: "user mode" },
    definition: {
      es: "Código que respeta lo que el usuario puede hacer: permisos de objeto, seguridad a nivel de campo y sharing. En Apex se pide con WITH USER_MODE en una consulta y con «as user» en un guardado.",
      en: "Code that respects what the user may do: object permissions, field-level security and sharing. In Apex you ask for it with WITH USER_MODE in a query and «as user» in a save.",
    },
    admin: {
      es: "Un flow configurado como «User Context»: solo llega hasta donde llegaría el usuario.",
      en: "A flow set to «User Context»: it only reaches as far as the user would.",
    },
    taughtIn: { es: "Módulo 12", en: "Module 12" },
  },
  {
    id: "fls",
    term: { es: "seguridad a nivel de campo (FLS)", en: "field-level security (FLS)" },
    definition: {
      es: "Lo que decide, en perfiles y permission sets, si un usuario puede ver o editar cada campo. Junto con los permisos de objeto (crear, leer, editar, borrar: CRUD), es lo que tu código tiene que respetar.",
      en: "What decides, in profiles and permission sets, whether a user can see or edit each field. Together with object permissions (create, read, edit, delete: CRUD), it is what your code has to respect.",
    },
    admin: {
      es: "La pantalla Field-Level Security de un campo en Object Manager, que tú configuras cada día.",
      en: "A field's Field-Level Security screen in Object Manager, which you configure every day.",
    },
    taughtIn: { es: "Módulo 12", en: "Module 12" },
  },
];

const byId = new Map(glossary.map((g) => [g.id, g]));

export function getTerm(id: string): GlossaryEntry | undefined {
  return byId.get(id);
}
