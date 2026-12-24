import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RecallDrillView } from "@/components/recall-drill";
import { DRILLS, getDrill } from "@/content/concepts";

export const metadata: Metadata = { title: "Escríbelo de memoria · Apex Academy" };

export function generateStaticParams() {
  return DRILLS.map((d) => ({ id: d.id }));
}

export default async function RecallDrillPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!getDrill(id)) notFound();
  return <RecallDrillView key={id} id={id} />;
}
