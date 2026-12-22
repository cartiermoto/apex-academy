import type { Module } from "@/lib/types";
import { l01Variables } from "./l01-variables";
import { l03String } from "./l03-string";
import { l05SObjects } from "./l05-sobjects";
import { l07Operadores } from "./l07-operadores";
import { l08Colecciones } from "./l08-colecciones";
import { l10Checkpoint } from "./l10-checkpoint";

export const m01: Module = {
  id: "m01",
  n: 1,
  category: "fund",
  status: "ready",
  title: { es: "Fundamentos", en: "Fundamentals" },
  subtitle: {
    es: "Los ladrillos del lenguaje: tipos, datos, colecciones y el hueco donde no hay nada. Los seis talleres son un mismo encargo de Ventas, troceado.",
    en: "The building blocks: types, data, collections, and the gap where nothing is. The six workshops are one Sales request, cut into pieces.",
  },
  lessons: [
    l01Variables,
    l03String,
    l05SObjects,
    l07Operadores,
    l08Colecciones,
    l10Checkpoint,
  ],
};
