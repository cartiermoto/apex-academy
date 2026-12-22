import type { Module } from "@/lib/types";
import { l01Dml } from "./l01-dml";
import { l03Bulkificacion } from "./l03-bulkificacion";
import { l05Savepoints } from "./l05-savepoints";
import { l06Checkpoint } from "./l06-checkpoint";

export const m04: Module = {
  id: "m04",
  n: 4,
  category: "logic",
  status: "ready",
  title: { es: "DML y Governor Limits", en: "DML and Governor Limits" },
  subtitle: {
    es: "Escribir en la base de datos sin que la org te pare los pies.",
    en: "Writing to the database without the org shutting you down.",
  },
  lessons: [l01Dml, l03Bulkificacion, l05Savepoints, l06Checkpoint],
};
