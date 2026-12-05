import { Suspense } from "react";
import type { Metadata } from "next";
import { JobsExplorer } from "@/components/jobs/jobs-explorer";
import { JobCardSkeleton } from "@/components/jobs/job-skeletons";

export const metadata: Metadata = {
  title: "Find jobs",
  description: "Search demo jobs by title, keyword, company, location, pay, and work arrangement.",
};

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1400px] space-y-3 px-3 py-4 sm:px-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <JobCardSkeleton key={i} />
          ))}
        </div>
      }
    >
      <JobsExplorer />
    </Suspense>
  );
}
