"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, SearchX } from "lucide-react";
import { useJobs } from "@/store/jobs-store";
import { Button } from "@/components/ui/button";
import { JobDetails } from "./job-details";
import { JobDetailsSkeleton } from "./job-skeletons";

/** Dedicated details screen: used on phones/tablets and for direct links. */
export function JobPage({ id }: { id: string }) {
  const router = useRouter();
  const { getJob, hydrated } = useJobs();
  const job = getJob(id);

  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push("/jobs");
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-0 pb-6 sm:px-5 sm:py-4">
      <div className="px-3 py-3 sm:px-0">
        <Button variant="ghost" size="sm" onClick={goBack} className="-ml-2">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to results
        </Button>
      </div>

      {job ? (
        <JobDetails job={job} variant="page" className="border-y border-border sm:rounded-lg sm:border" />
      ) : !hydrated ? (
        <div className="border-y border-border bg-white sm:rounded-lg sm:border">
          <JobDetailsSkeleton />
        </div>
      ) : (
        <div className="mx-3 rounded-lg border border-border bg-white px-5 py-10 text-center sm:mx-0">
          <SearchX className="mx-auto h-9 w-9 text-muted-foreground" aria-hidden="true" />
          <h1 className="mt-3 text-xl font-semibold">We couldn&apos;t find that job</h1>
          <p className="mt-1 text-sm text-muted-foreground">It may have been paused or removed from the demo data.</p>
          <Button asChild className="mt-4">
            <Link href="/jobs">Browse all jobs</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
