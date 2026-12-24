import type { Metadata } from "next";
import { ConceptMap } from "@/components/concept-map";

export const metadata: Metadata = { title: "Mapa de la POO · Apex Academy" };

export default function ConceptMapPage() {
  return <ConceptMap />;
}
