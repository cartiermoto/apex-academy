/**
 * Lessons that were merged into another one when Modules 1–4 were compressed.
 * Old links (bookmarks, shared URLs) land on the lesson that now holds them.
 */
const mergedLessons = {
  m01: { "numeros-y-boolean": "variables", fechas: "string", null: "sobjects", casting: "operadores" },
  m02: {
    switch: "if-else",
    "expresiones-y-sentencias": "if-else",
    for: "while",
    "break-y-continue": "while",
    "loops-anidados": "while",
  },
  m03: {
    "where-order-by-limit": "anatomia-soql",
    subconsultas: "consultas-de-relacion",
    "funciones-de-agregacion": "variables-de-enlace-y-soql-dinamico",
  },
  m04: {
    "database-insert-y-resultados-parciales": "insert-update-delete-upsert",
    "governor-limits": "bulkificacion",
  },
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  async redirects() {
    return Object.entries(mergedLessons).flatMap(([mod, slugs]) =>
      Object.entries(slugs).map(([from, to]) => ({
        source: `/m/${mod}/${from}`,
        destination: `/m/${mod}/${to}`,
        permanent: true,
      })),
    );
  },
};

export default nextConfig;
