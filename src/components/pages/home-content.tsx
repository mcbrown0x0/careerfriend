"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Bookmark, FileText } from "lucide-react";
import type { Job } from "@/types/job";
import { latestJobs, recommendJobs } from "@/lib/recommend";
import { filtersToSearchString, defaultFilters } from "@/lib/search";
import { useJobs } from "@/store/jobs-store";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { JobCard } from "@/components/jobs/job-card";
import { SearchBar } from "@/components/jobs/search-bar";

const quickSearches: { label: string; q?: string; work?: "remote"; level?: "entry" }[] = [
  { label: "Remote jobs", work: "remote" },
  { label: "Software engineer", q: "software engineer" },
  { label: "Data analyst", q: "data analyst" },
  { label: "IT support", q: "it support" },
  { label: "Customer support", q: "customer support" },
  { label: "Project manager", q: "project manager" },
  { label: "Entry level", level: "entry" },
  { label: "Administrative", q: "administrative" },
];

function JobGrid({ jobs, onSelect, onHide }: { jobs: Job[]; onSelect: (j: Job) => void; onHide: (j: Job) => void }) {
  return (
    <ul className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
      {jobs.map((job) => (
        <li key={job.id}>
          <JobCard job={job} onSelect={onSelect} onNotInterested={onHide} className="h-full" />
        </li>
      ))}
    </ul>
  );
}

export function HomeContent() {
  const router = useRouter();
  const { jobs, hiddenIds, hideJob, signedIn, profile, savedIds, applications, hydrated } = useJobs();
  const { toast } = useToast();

  const available = React.useMemo(() => jobs.filter((j) => !hiddenIds.includes(j.id)), [jobs, hiddenIds]);
  const forYou = React.useMemo(() => (signedIn ? recommendJobs(available, profile, 6) : []), [available, signedIn, profile]);
  const latest = React.useMemo(() => latestJobs(available, 6, forYou), [available, forYou]);

  const onSelect = React.useCallback((job: Job) => router.push(`/jobs/${job.id}`), [router]);
  const onHide = React.useCallback(
    (job: Job) => {
      hideJob(job.id);
      toast({ title: "Job hidden", description: job.title, tone: "info" });
    },
    [hideJob, toast],
  );

  const search = (q: string, location: string) => {
    const qs = filtersToSearchString({ ...defaultFilters, q, location });
    router.push(qs ? `/jobs?${qs}` : "/jobs");
  };

  const firstName = profile.name.split(" ")[0];
  const showPersonal = hydrated && signedIn;

  return (
    <>
      <section aria-labelledby="home-heading" className="border-b border-border bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-3 pb-5 pt-5 sm:px-5 sm:pb-6 sm:pt-6">
          <div className="mx-auto w-full max-w-[920px]">
            <div className="mb-3 min-h-[2.75rem] text-center sm:text-left">
              {!hydrated ? (
                <div className="space-y-2" aria-hidden="true">
                  <Skeleton className="mx-auto h-7 w-48 sm:mx-0" />
                  <Skeleton className="mx-auto h-4 w-72 max-w-full sm:mx-0" />
                </div>
              ) : showPersonal ? (
                <>
                  <h1 id="home-heading" className="text-[24px] font-bold sm:text-[28px]">
                    Hello, {firstName}
                  </h1>
                  <p className="mt-0.5 text-[14px] text-muted-foreground">
                    {profile.location} · {profile.desiredTitles[0]}
                  </p>
                </>
              ) : (
                <>
                  <h1 id="home-heading" className="text-[24px] font-bold sm:text-[28px]">
                    Find your next opportunity
                  </h1>
                  <p className="mt-0.5 text-[14px] text-muted-foreground">
                    Search CareerFriend jobs and listings from around the web in one place.
                  </p>
                </>
              )}
            </div>
            <SearchBar idPrefix="home" onSearch={search} />
            <ul className="mt-2.5 flex flex-wrap justify-center gap-1.5 sm:justify-start" aria-label="Popular searches">
              {showPersonal && (
                <li>
                  <Link
                    href={`/jobs?${filtersToSearchString({ ...defaultFilters, minSalary: profile.desiredPayPerHour * 2080 })}`}
                    className="inline-flex h-8 items-center rounded-full border border-primary/30 bg-primary/5 px-3 text-[13px] font-medium text-primary hover:border-primary"
                  >
                    ${profile.desiredPayPerHour}/hr+
                  </Link>
                </li>
              )}
              {quickSearches.map((s) => {
                const qs = filtersToSearchString({
                  ...defaultFilters,
                  q: s.q ?? "",
                  workTypes: s.work ? [s.work] : [],
                  experienceLevels: s.level ? [s.level] : [],
                });
                return (
                  <li key={s.label}>
                    <Link
                      href={`/jobs?${qs}`}
                      className="inline-flex h-8 items-center rounded-full border border-border bg-white px-3 text-[13px] font-medium text-foreground/80 hover:border-primary hover:text-primary"
                    >
                      {s.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1400px] space-y-6 px-3 py-5 sm:px-5 sm:py-6">
        {showPersonal && (
          <ul className="grid gap-2 sm:grid-cols-3" aria-label="Your activity">
            <li>
              <Link href="/saved-jobs" className="flex items-center gap-2.5 rounded-lg border border-border bg-white px-3.5 py-3 hover:border-primary">
                <Bookmark className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="text-[13px]">
                  <strong className="font-semibold">{savedIds.length}</strong> saved {savedIds.length === 1 ? "job" : "jobs"}
                </span>
              </Link>
            </li>
            <li>
              <div className="flex items-center gap-2.5 rounded-lg border border-border bg-white px-3.5 py-3">
                <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="text-[13px]">
                  <strong className="font-semibold">{applications.length}</strong> demo{" "}
                  {applications.length === 1 ? "application" : "applications"}
                </span>
              </div>
            </li>
            <li>
              <Link href="/profile" className="flex items-center gap-2.5 rounded-lg border border-border bg-white px-3.5 py-3 hover:border-primary">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                  {profile.name[0]}
                </span>
                <span className="text-[13px]">Update profile</span>
              </Link>
            </li>
          </ul>
        )}

        {showPersonal && forYou.length > 0 && (
          <section aria-labelledby="for-you">
            <div className="mb-2.5 flex items-end justify-between gap-3">
              <div>
                <h2 id="for-you" className="text-[18px] font-semibold">
                  Jobs for you
                </h2>
                <p className="text-[13px] text-muted-foreground">Based on {profile.desiredTitles.slice(0, 2).join(", ")}</p>
              </div>
              <Link href="/jobs" className="hidden items-center gap-1 text-[13px] font-semibold text-primary hover:underline sm:flex">
                See all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <JobGrid jobs={forYou} onSelect={onSelect} onHide={onHide} />
          </section>
        )}

        <section aria-labelledby="explore">
          <div className="mb-2.5 flex items-end justify-between gap-3">
            <div>
              <h2 id="explore" className="text-[18px] font-semibold">
                {showPersonal ? "Recently posted" : "Explore jobs"}
              </h2>
              <p className="text-[13px] text-muted-foreground">Newest CareerFriend and external listings</p>
            </div>
            <Link href="/jobs" className="flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline">
              Browse all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <JobGrid jobs={latest} onSelect={onSelect} onHide={onHide} />
          <div className="mt-4 text-center">
            <Link
              href="/jobs"
              className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-white px-4 text-[13px] font-semibold hover:bg-secondary"
            >
              View all {available.length} jobs
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
