"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, Trash2 } from "lucide-react";
import type { Job } from "@/types/job";
import { useIsDesktop } from "@/hooks/use-media-query";
import { useJobs } from "@/store/jobs-store";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { ApplyButton } from "@/components/jobs/apply-button";
import { JobCard } from "@/components/jobs/job-card";
import { JobDetails } from "@/components/jobs/job-details";
import { JobCardSkeleton } from "@/components/jobs/job-skeletons";

export function SavedJobsView() {
  const router = useRouter();
  const isDesktop = useIsDesktop();
  const { savedIds, getJob, removeSaved, hydrated } = useJobs();
  const { toast } = useToast();
  const [pickedId, setPickedId] = React.useState<string | null>(null);

  const saved = React.useMemo(
    () => savedIds.map((id) => getJob(id)).filter((j): j is Job => !!j),
    [savedIds, getJob],
  );
  const selected = saved.find((j) => j.id === pickedId) ?? saved[0];

  const onSelect = React.useCallback(
    (job: Job) => {
      if (isDesktop) setPickedId(job.id);
      else router.push(`/jobs/${job.id}`);
    },
    [isDesktop, router],
  );

  const remove = (job: Job) => {
    removeSaved(job.id);
    toast({ title: "Removed from saved jobs", description: job.title, tone: "info" });
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] px-3 py-4 sm:px-5 sm:py-6">
      <div className="mb-4">
        <h1 className="text-2xl font-bold sm:text-[28px]">Saved jobs</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {hydrated ? `${saved.length} saved ${saved.length === 1 ? "job" : "jobs"}` : "Loading your saved jobs…"} · Stored in this
          browser only
        </p>
      </div>

      {!hydrated ? (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[38%_minmax(0,1fr)]">
          <div className="space-y-3">
            <JobCardSkeleton />
            <JobCardSkeleton />
          </div>
        </div>
      ) : saved.length === 0 ? (
        <div className="rounded-lg border border-border bg-white px-5 py-14 text-center">
          <Bookmark className="mx-auto h-10 w-10 text-muted-foreground" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold">You haven&apos;t saved any jobs yet</h2>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
            Select the bookmark on any job to keep it here so you can come back and apply when you&apos;re ready.
          </p>
          <Button asChild className="mt-5">
            <Link href="/jobs">Find jobs</Link>
          </Button>
        </div>
      ) : (
        <div className="grid items-start gap-4 lg:grid-cols-[38%_minmax(0,1fr)]">
          <ul className="space-y-3 md:grid md:grid-cols-2 md:gap-3 md:space-y-0 lg:block lg:space-y-3">
            {saved.map((job) => (
              <li key={job.id} className="space-y-1.5">
                <JobCard job={job} selected={isDesktop && selected?.id === job.id} onSelect={onSelect} showDismiss={false} />
                <div className="flex flex-wrap items-center gap-2 px-0.5">
                  <ApplyButton job={job} size="sm" />
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/jobs/${job.id}`}>View details</Link>
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => remove(job)} className="ml-auto text-muted-foreground">
                    <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <div className="sticky top-[84px] hidden max-h-[calc(100dvh-100px)] overflow-y-auto rounded-lg border border-border bg-white scrollbar-thin lg:block">
            {selected && <JobDetails job={selected} />}
          </div>
        </div>
      )}
    </div>
  );
}
