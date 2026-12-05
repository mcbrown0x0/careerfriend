"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import type { Job, SearchFilters } from "@/types/job";
import { JOBS_PAGE_SIZE } from "@/config/site";
import { cn } from "@/lib/utils";
import { activeFilterCount, clearFilterGroups, defaultFilters, filtersToSearchString, parseFilters } from "@/lib/search";
import { useIsDesktop } from "@/hooks/use-media-query";
import { useJobSearch } from "@/hooks/use-job-search";
import { useJobs } from "@/store/jobs-store";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { FilterBar } from "./filter-bar";
import { JobCard } from "./job-card";
import { JobDetails } from "./job-details";
import { JobCardSkeleton, JobDetailsSkeleton } from "./job-skeletons";
import { SearchBar } from "./search-bar";

function resultsHeading(f: SearchFilters, count: number) {
  const noun = count === 1 ? "job" : "jobs";
  const parts: string[] = [];
  if (f.q) parts.push(`“${f.q}”`);
  if (f.location) parts.push(`in ${f.location}`);
  return { count: `${count.toLocaleString("en-US")} ${noun}`, context: parts.join(" ") };
}

export function JobsExplorer() {
  const router = useRouter();
  const params = useSearchParams();
  const isDesktop = useIsDesktop();
  const { hiddenIds, hideJob, unhideAll } = useJobs();
  const { toast } = useToast();

  const filtersKey = filtersToSearchString(parseFilters(params));
  const filters = React.useMemo(() => parseFilters(new URLSearchParams(filtersKey)), [filtersKey]);
  const initialJob = params.get("job");

  const { results, loading, hiddenInResults } = useJobSearch(filters);

  const [pickedId, setPickedId] = React.useState<string | null>(initialJob);
  const [visibleCount, setVisibleCount] = React.useState(JOBS_PAGE_SIZE);
  const detailsRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);

  // New search or filters: start from the first page and the best match.
  React.useEffect(() => {
    setVisibleCount(JOBS_PAGE_SIZE);
    listRef.current?.scrollTo({ top: 0 });
  }, [filtersKey]);

  const visible = results.slice(0, visibleCount);
  const selected: Job | undefined = results.find((j) => j.id === pickedId) ?? results[0];

  React.useEffect(() => {
    detailsRef.current?.scrollTo({ top: 0 });
  }, [selected?.id]);

  const update = React.useCallback(
    (next: SearchFilters) => {
      const qs = filtersToSearchString(next);
      router.replace(qs ? `/jobs?${qs}` : "/jobs", { scroll: false });
    },
    [router],
  );

  const onSelect = React.useCallback(
    (job: Job) => {
      if (isDesktop) setPickedId(job.id);
      else router.push(`/jobs/${job.id}`);
    },
    [isDesktop, router],
  );

  const onNotInterested = React.useCallback(
    (job: Job) => {
      hideJob(job.id);
      toast({ title: "Job hidden", description: job.title, tone: "info" });
    },
    [hideJob, toast],
  );

  const heading = resultsHeading(filters, results.length);
  const filterCount = activeFilterCount(filters);
  const hasAnyCriteria = filterCount > 0 || filters.q || filters.location;

  return (
    <div className="mx-auto flex w-full max-w-[1400px] flex-col px-3 sm:px-4 lg:h-[calc(100dvh-68px)]">
      <div className="shrink-0 space-y-2.5 py-2.5 sm:py-3">
        <SearchBar
          idPrefix="jobs"
          initialQuery={filters.q}
          initialLocation={filters.location}
          onSearch={(q, location) => update({ ...filters, q, location })}
        />
        <FilterBar filters={filters} onChange={update} resultCount={results.length} />
      </div>

      <div className="flex shrink-0 flex-wrap items-end justify-between gap-2 pb-2">
        <div>
          {!hasAnyCriteria && !loading && (
            <h2 className="text-[15px] font-semibold leading-5">Jobs for you</h2>
          )}
          <p className="text-[13px]" aria-live="polite">
            {loading ? (
              <span className="text-muted-foreground">Searching…</span>
            ) : (
              <>
                <strong className="font-semibold text-foreground">{heading.count}</strong>
                {heading.context && <span className="text-muted-foreground"> {heading.context}</span>}
              </>
            )}
            {hiddenIds.length > 0 && (
              <button type="button" onClick={unhideAll} className="ml-2.5 font-medium text-primary hover:underline">
                Show {hiddenIds.length} hidden
              </button>
            )}
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-[13px]">
          <label htmlFor="sort" className="text-muted-foreground">
            Sort by
          </label>
          <Select
            id="sort"
            value={filters.sort}
            onChange={(e) => update({ ...filters, sort: e.target.value as SearchFilters["sort"] })}
            className="h-8 w-auto min-w-[8rem] py-0 text-[13px]"
          >
            <option value="relevance">Relevance</option>
            <option value="date">Date</option>
          </Select>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 gap-3 pb-3 lg:grid-cols-[minmax(0,38%)_minmax(0,1fr)]">
        {/* Results list */}
        <div ref={listRef} className="min-h-0 scrollbar-thin lg:overflow-y-auto lg:pr-0.5" aria-label="Job results" tabIndex={-1}>
          {loading ? (
            <div className="space-y-2.5 md:grid md:grid-cols-2 md:gap-2.5 md:space-y-0 lg:block lg:space-y-2.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <JobCardSkeleton key={i} />
              ))}
            </div>
          ) : results.length === 0 ? (
            <NoResults
              hasCriteria={!!hasAnyCriteria}
              hasFilters={filterCount > 0}
              hiddenCount={hiddenInResults}
              onClearFilters={() => update(clearFilterGroups(filters))}
              onReset={() => update({ ...defaultFilters })}
              onUnhide={unhideAll}
            />
          ) : (
            <>
              <ul className="space-y-3 md:grid md:grid-cols-2 md:gap-3 md:space-y-0 lg:block lg:space-y-3">
                {visible.map((job) => (
                  <li key={job.id}>
                    <JobCard
                      job={job}
                      selected={isDesktop && selected?.id === job.id}
                      onSelect={onSelect}
                      onNotInterested={onNotInterested}
                      className="h-full"
                    />
                  </li>
                ))}
              </ul>
              <div className="py-3 text-center">
                {visibleCount < results.length ? (
                  <Button variant="outline" size="sm" onClick={() => setVisibleCount((c) => c + JOBS_PAGE_SIZE)}>
                    Show more jobs
                  </Button>
                ) : (
                  <p className="text-[12px] text-muted-foreground">End of results</p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Details panel (desktop only; smaller screens open /jobs/[id]) */}
        <div
          ref={detailsRef}
          className={cn(
            "hidden min-h-0 overflow-y-auto rounded-lg border border-border bg-white scrollbar-thin lg:block",
            !selected && !loading && "lg:hidden",
          )}
          aria-label="Job details"
        >
          {loading ? <JobDetailsSkeleton /> : selected ? <JobDetails job={selected} /> : null}
        </div>
      </div>
    </div>
  );
}

function NoResults({
  hasCriteria,
  hasFilters,
  hiddenCount,
  onClearFilters,
  onReset,
  onUnhide,
}: {
  hasCriteria: boolean;
  hasFilters: boolean;
  hiddenCount: number;
  onClearFilters: () => void;
  onReset: () => void;
  onUnhide: () => void;
}) {
  return (
    <div className="rounded-lg border border-border bg-white px-4 py-8 text-center">
      <SearchX className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
      <h2 className="mt-2.5 text-[16px] font-semibold">{hasCriteria ? "No jobs match your search" : "No jobs to show"}</h2>
      <p className="mx-auto mt-1 max-w-sm text-[13px] text-muted-foreground">
        Try fewer keywords, a wider location, or clear some filters.
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {hasFilters && <Button size="sm" onClick={onClearFilters}>Clear filters</Button>}
        {hasCriteria && (
          <Button size="sm" variant={hasFilters ? "outline" : "default"} onClick={onReset}>
            Reset search
          </Button>
        )}
        {hiddenCount > 0 && (
          <Button size="sm" variant="outline" onClick={onUnhide}>
            Show {hiddenCount} hidden
          </Button>
        )}
      </div>
    </div>
  );
}
