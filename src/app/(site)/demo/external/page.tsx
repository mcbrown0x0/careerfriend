import { Suspense } from "react";
import type { Metadata } from "next";
import { ExternalDemo } from "@/components/pages/external-demo";

export const metadata: Metadata = { title: "Demo employer site" };

export default function ExternalDemoPage() {
  return (
    <Suspense fallback={null}>
      <ExternalDemo />
    </Suspense>
  );
}
