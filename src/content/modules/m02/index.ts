import type { Module } from "@/lib/types";
import { l01IfElse } from "./l01-if-else";
import { l04While } from "./l04-while";
import { l08Checkpoint } from "./l08-checkpoint";

export const m02: Module = {
  id: "m02",
  n: 2,
  category: "logic",
  status: "ready",
  title: { es: "Control de Flujo", en: "Control Flow" },
  subtitle: {
    es: "Decidir y repetir: lo que en Flow eran nodos de decisión y bucles, aquí son diez líneas de código. Los tres talleres son las reglas de negocio de una misma cuenta.",
    en: "Deciding and repeating: what Flow drew as decision nodes and loops is ten lines of code here. The three workshops are one account's business rules.",
  },
  lessons: [l01IfElse, l04While, l08Checkpoint],
};
