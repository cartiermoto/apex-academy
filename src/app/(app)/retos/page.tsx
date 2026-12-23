import type { Metadata } from "next";
import { QuickGame } from "@/components/quick-game";

export const metadata: Metadata = { title: "Retos rápidos · Apex Academy" };

export default function QuickChallengesPage() {
  return <QuickGame />;
}
