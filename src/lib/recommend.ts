import type { DemoProfile, Job } from "@/types/job";
import { daysSince } from "./format";
import { scoreJob } from "./search";

/** Simple profile-based ranking for "Jobs for you". Replace with a real recommender later. */
export function recommendJobs(jobs: Job[], profile: DemoProfile, limit = 6): Job[] {
  const ranked = jobs
    .map((job) => {
      const titleScore = Math.max(...profile.desiredTitles.map((t) => scoreJob(job, t)), 0);
      const arrangementBoost = profile.preferredWorkTypes.includes(job.workArrangement) ? 3 : 0;
      const freshness = Math.max(0, 14 - daysSince(job.postedAt)) / 14;
      return { job, score: titleScore > 0 ? titleScore + arrangementBoost + freshness : 0 };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  return ranked.slice(0, limit).map((r) => r.job);
}

export function latestJobs(jobs: Job[], limit = 6, exclude: Job[] = []): Job[] {
  const skip = new Set(exclude.map((j) => j.id));
  return [...jobs]
    .filter((j) => !skip.has(j.id))
    .sort((a, b) => b.postedAt.localeCompare(a.postedAt))
    .slice(0, limit);
}
