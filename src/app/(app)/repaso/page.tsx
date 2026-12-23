import type { Metadata } from "next";
import { ReviewView } from "@/components/review-view";

export const metadata: Metadata = { title: "Repaso del día · Apex Academy" };

export default function ReviewPage() {
  return <ReviewView />;
}
