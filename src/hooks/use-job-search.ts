"use client";

import * as React from "react";
import type { Job, SearchFilters } from "@/types/job";
import { searchJobs } from "@/services/jobs";
import { filtersToSearchString } from "@/lib/search";
import { useJobs } from "@/store/jobs-store";

/**
 * Runs the (mock, async) search service whenever the filters or the job
 * corpus change. Jobs the user marked "not interested" are removed from the
 * results synchronously so dismissing a card feels instant.
 */
export function useJobSearch(filters: SearchFilters) {
  const { jobs, hiddenIds, hydrated } = useJobs();
  const [raw, setRaw] = React.useState<Job[]>([]);
  const [loading, setLoading] = React.useState(true);
  const key = filtersToSearchString(filters);

  React.useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;
    setLoading(true);
    searchJobs(jobs, filters).then((result) => {
      if (cancelled) return;
      setRaw(result);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
    // `key` captures every filter field.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, jobs, hydrated]);

  const results = React.useMemo(() => raw.filter((j) => !hiddenIds.includes(j.id)), [raw, hiddenIds]);
  const hiddenInResults = raw.length - results.length;

  return { results, loading, hiddenInResults };
}
