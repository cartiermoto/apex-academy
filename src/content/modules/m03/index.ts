import type { Module } from "@/lib/types";
import { l01Anatomia } from "./l01-anatomia";
import { l03Relaciones } from "./l03-relaciones";
import { l04BindDinamico } from "./l04-bind-dinamico";
import { l07Checkpoint } from "./l07-checkpoint";
import { l06Sosl } from "./l06-sosl";
import { l09Practica } from "./l09-practica";

export const m03: Module = {
  id: "m03",
  n: 3,
  category: "logic",
  status: "ready",
  title: { es: "SOQL y SOSL", en: "SOQL and SOSL" },
  subtitle: {
    es: "Preguntarle a la base de datos: el equivalente en código a un Report Type con filtros. Los cuatro talleres son la revisión trimestral de cartera, troceada.",
    en: "Asking the database: the code equivalent of a Report Type with filters. The four workshops are the quarterly portfolio review, cut into pieces.",
  },
  lessons: [
    l01Anatomia,
    l03Relaciones,
    l04BindDinamico,
    l07Checkpoint,
    l06Sosl,
    l09Practica,
  ],
};
