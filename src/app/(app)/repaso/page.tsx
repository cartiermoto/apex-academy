import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewRoute } from "@/components/review-view";

export const metadata: Metadata = { title: "Repaso del día · Apex Academy" };

export default function ReviewPage() {
  return (
    <Suspense>
      <ReviewRoute />
    </Suspense>
  );
}
