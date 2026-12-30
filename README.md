# Apex Academy

Curso interactivo de Apex (Salesforce) para uso personal. Doce módulos y dos
proyectos, con el mismo ciclo en cada sub-lección: **Teoría → Quiz → Ejercicio
práctico**, todo bilingüe ES/EN y con la metáfora de Salesforce Admin como hilo
conductor.

Estado actual: **Módulo 1 completo** (9 sub-lecciones + checkpoint), estructura
lista para los módulos 2–12 y los dos Desafíos.

---

## Índice

1. [Qué incluye](#qué-incluye)
2. [Correr el proyecto en local](#correr-el-proyecto-en-local)
3. [Estructura del proyecto](#estructura-del-proyecto)
4. [Editar el contenido del curso](#editar-el-contenido-del-curso)
5. [Base de datos (Neon)](#base-de-datos-neon)
6. [Subir a GitHub](#subir-a-github)
7. [Desplegar en Vercel](#desplegar-en-vercel)
8. [Variables de entorno](#variables-de-entorno)

---

## Qué incluye

- **Next.js 15 (App Router) + React 19 + Tailwind CSS 4**, responsive
  mobile-first (móvil → iPad → escritorio).
- **Identidad propia**: logo SVG, paleta minimalista (un color de marca, un
  acento, neutros cálidos) con variantes para modo claro y oscuro.
- **Cuentas con correo y contraseña** (Neon) para seguir el curso en cualquier
  dispositivo. Sin cuenta también funciona: el progreso queda en el navegador.
- **Toggle ES/EN** que cambia *todo* el contenido: teoría, quizzes, ejercicios,
  comentarios del código de partida, soluciones y etiquetas de los diagramas.
- **Editor de Apex propio** con resaltado de sintaxis, números de línea, sangría
  automática, scroll horizontal propio y tipografía de 16 px en móvil (para que
  iOS no haga zoom al enfocar).
- **Autoguardado** del código: `localStorage` con debounce de ~1 s y persistencia
  en Postgres al validar.
- **Validación de ejercicios por reglas declarativas** (viven junto al contenido,
  no en el código de la app) y **retroalimentación cualitativa** que va más allá
  de pass/fail: detecta SOQL/DML en bucles, Ids escritos a mano, falta de
  defensas frente a `null`, nombres pobres…
- **Pistas progresivas de 3 niveles**: zona del error → concepto → pseudocódigo
  parcial. Cada pista se abre solo tras un intento fallido más; la solución
  completa, solo tras las tres pistas.
- **Diagramas SVG responsive** (viewBox relativo, colores por token de tema), al
  menos uno por sub-lección y tres en el checkpoint.
- **Metodología**: active recall (preguntas de respuesta escrita), repetición
  espaciada (preguntas marcadas «Repaso» de sub-lecciones anteriores) e
  interleaving (escenarios que combinan varios conceptos).

---

## Correr el proyecto en local

Requisitos: **Node 18.18+** (probado con Node 22) y npm.

```bash
npm install
npm run dev
```

Abre <http://localhost:3000>. Para probar las cuentas hace falta
`DATABASE_URL` en `.env.local`.

> **Sin Node instalado en el sistema (Windows)**
> El CLI de Salesforce trae su propio Node. Desde la carpeta del proyecto:
>
> ```powershell
> & "C:\Program Files\sf\client\bin\node.exe" `
>   "C:\Program Files\sf\client\node_modules\npm\bin\npm-cli.js" install
>
> & "C:\Program Files\sf\client\bin\node.exe" `
>   "C:\Program Files\sf\client\node_modules\npm\bin\npm-cli.js" run dev
> ```
>
> Para instalarlos de forma permanente: `winget install OpenJS.NodeJS.LTS` y
> `winget install Git.Git`.

**Sin base de datos también funciona.** Si no hay `DATABASE_URL`, el progreso se
guarda en `.data/apex-progress.json` (ignorado por git) y en el navegador.

### Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Sirve el build |
| `npm run audit:responsive` | Audita la app en 6 tamaños de pantalla (ver abajo) |

---

## Estructura del proyecto

```
src/
  app/
    layout.tsx              raíz: fuentes, tema sin parpadeo, providers
    login/page.tsx          pantalla de acceso
    (app)/
      layout.tsx            shell con sidebar (fija en desktop, drawer en móvil)
      page.tsx              home: módulos + tarjetas de Desafío
      m/[moduleId]/[slug]/  página de sub-lección
      c/[id]/               página de Desafío
    api/
      auth/login|logout/    sesión
      progress/             progreso, borradores e intentos
  components/               UI (editor, quiz, ejercicio, teoría, shell, logo)
  lib/
    types.ts                modelo de contenido y de progreso
    i18n.ts                 textos de la interfaz
    auth.ts                 cookie firmada (Web Crypto)
    db.ts                   Progreso en Neon, una cuenta por alumno
    validate.ts             motor de validación de ejercicios
    feedback.ts             motor de retroalimentación cualitativa
    highlight.ts            tokenizador de Apex
  content/
    course.ts               registro del curso y navegación
    challenges.ts           Desafíos 1 y 2
    diagrams.tsx            todos los diagramas SVG
    modules/m01/            una sub-lección por fichero
db/migrations/              esquema SQL
scripts/migrate.mjs         aplicador de migraciones
```

---

## Editar el contenido del curso

Todo el contenido vive como datos tipados, separado de la lógica de la UI. Para
cambiar una sub-lección no hace falta tocar ningún componente: se edita su
fichero en `src/content/modules/m01/`.

Cada texto es un objeto bilingüe `{ es, en }`. Una sub-lección tiene:

```ts
{
  id, slug, n, kind: "lesson" | "checkpoint",
  title, summary, objectives, minutes,
  theory: [ { type: "p" | "h" | "lead" | "code" | "callout" | "table" | "list" | "diagram" | "divider", ... } ],
  quiz:   [ { kind: "single" | "multi" | "text", prompt, options?, answer?, accept?, explain, tags? } ],
  exercise: { prompt, brief[], starter, hints: [1,2,3], solution, checks[], rubric? }
}
```

**Validación de ejercicios.** Cada `check` es una regla declarativa que se
evalúa contra el código del alumno con los comentarios neutralizados, para que
un requisito no pueda «cumplirse» desde un comentario (los literales de texto sí
se conservan, porque muchas comprobaciones buscan un valor concreto):

```ts
{
  id: "l01-c2",
  label: { es: "contactCount es Integer", en: "contactCount is an Integer" },
  rule: { op: "match", pattern: "Integer\\s+contactCount\\s*=\\s*12\\s*;" },
  onFail: { es: "…", en: "…" },   // se muestra como retroalimentación
  optional: false,
}
```

Operadores disponibles: `match`, `absent`, `count` (con `min`/`max`), `all`,
`any`.

**Autodiagnóstico del contenido.** Con el servidor de desarrollo levantado, abre
<http://localhost:3000/api/selftest>. Comprueba, en los dos idiomas, que la
solución de cada ejercicio pasa sus propias validaciones, que el código de
partida *no* las pasa ya, que hay tres pistas y que cada sub-lección tiene al
menos un diagrama. Si añades contenido, este es el primer sitio donde mirar.

**Añadir un módulo nuevo.** Crea `src/content/modules/m02/`, exporta un `Module`
con `status: "ready"` y sus `lessons`, e impórtalo en `src/content/course.ts`
sustituyendo el `planned(...)` correspondiente. La navegación, el progreso, el
sidebar y el desbloqueo de Desafíos se actualizan solos.

**Añadir un diagrama.** Escribe el componente en `src/content/diagrams.tsx`
(recibe `lang` y devuelve SVG con `viewBox`), regístralo en `REGISTRY` y
referencia su id desde el contenido con `{ type: "diagram", id: "…" }`.

---

## Base de datos (Neon)

Las cuentas y el progreso viven en el mismo proyecto de Neon. En el plan gratuito
la base se duerme sin uso y se despierta sola con la siguiente visita.

- **Cuentas:** las lleva Neon (Better Auth) en el esquema `neon_auth`. La app las
  llama desde el servidor (`src/lib/auth.ts`) y guarda la sesión en una cookie propia.
- **Progreso:** esquema `academy`, creado con `db/neon/001_academy.sql`. Cada consulta
  corre como el rol `academy_app`, y Row Level Security limita ese rol a las filas de
  la cuenta que ha entrado.

| Tabla | Guarda |
| --- | --- |
| `lesson_progress` | Estado por sub-lección, teoría, quiz con nota y ejercicio |
| `quiz_attempts` | Cada respuesta, de donde sale el repaso del día |
| `quiz_results` | Una fila por quiz completado (nota y total) |
| `exercise_attempts` | Cada validación: código, resultado, pistas y detalle |
| `code_drafts` | Autoguardado del editor |
| `challenge_progress` | Estado de los Desafíos y componentes superados |
| `study_days` | Días de la racha |

### Ponerlo en marcha

1. En Vercel: **Storage** → **Create Database** → **Neon**. Añade `DATABASE_URL` al proyecto.
2. En Neon: página **Better Auth** → **Enable Auth**. En **Settings** → **Better Auth**,
   añade la dirección de la web a los dominios de confianza.
3. En Neon: **SQL Editor** → pega `db/neon/001_academy.sql` y ejecútalo.
4. Copia `DATABASE_URL` a tu `.env.local` para trabajar en local, y vuelve a desplegar.

Sin `DATABASE_URL` el curso funciona, pero el progreso queda solo en el navegador.

---

## Subir a GitHub

```bash
git init
git add .
git commit -m "Apex Academy: base + Módulo 1"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/apex-academy.git
git push -u origin main
```

`.gitignore` ya excluye `node_modules/`, `.next/`, `.data/` y los ficheros
`.env*.local`, así que las claves no se suben.

---

## Desplegar en Vercel

1. <https://vercel.com/new> → **Import Git Repository** → elige `apex-academy`.
2. Framework: **Next.js** (se detecta solo). No hace falta tocar los comandos de
   build.
3. **Deploy**. Con el plan Hobby es suficiente.
4. Añade Neon como en la sección anterior y vuelve a desplegar.

---

## Variables de entorno

| Variable | Obligatoria | Para qué |
| --- | --- | --- |
| `DATABASE_URL` | Para las cuentas | Postgres de Neon |
| `NEON_AUTH_BASE_URL` | No | Servicio de cuentas; si falta, se deduce de `DATABASE_URL` |
| `ADMIN_EMAILS` | No | Correos con modo administrador, separados por comas |

---

## Responsive

- **Móvil (< 640 px)**: barra superior con hamburguesa, sidebar en drawer, editor
  a 16 px, diagramas escalados por `viewBox`, bloques de código con scroll
  horizontal propio.
- **Tablet / iPad (640–1024 px)**: rejilla de dos columnas en el home, drawer
  todavía activo, más aire lateral.
- **Escritorio (≥ 1024 px)**: sidebar fija de 264 px, columna de contenido
  limitada a ~68 caracteres para que el texto se lea cómodo.

### Auditoría automática

Con el servidor de desarrollo levantado:

```bash
npm run audit:responsive
```

Abre tu Chrome instalado (vía `playwright-core`, sin descargar navegadores) y
recorre 9 vistas — home, teoría, diagrama, quiz, ejercicio, línea de código
larga, checkpoint, desafío y drawer — en seis perfiles: iPhone 14, Pixel 7,
Android de 360 px, iPad vertical, iPad horizontal y escritorio, más una pasada
en modo oscuro. Comprueba tres cosas y falla si alguna se rompe:

- **desbordamiento horizontal** de la página (con el elemento culpable si lo hay);
- **tamaño de los controles táctiles** (umbral configurable con `TAP_MIN`,
  36 px por defecto);
- **errores de consola**.

Las capturas se guardan en la carpeta que le pases como argumento.
