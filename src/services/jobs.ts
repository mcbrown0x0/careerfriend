import type { Job, SearchFilters } from "@/types/job";
import { getSeedJobs } from "@/data/jobs";
import { filterJobs } from "@/lib/search";

/**
 * Mock service layer. Each function is async so the UI already handles
 * loading states; swap the bodies for `fetch()` calls to a real API later
 * without touching any component.
 */

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function fetchJobs(): Promise<Job[]> {
  await delay(120);
  return getSeedJobs();
}

export async function searchJobs(all: Job[], filters: SearchFilters): Promise<Job[]> {
  await delay(280);
  return filterJobs(all, filters);
}

export async function fetchJob(all: Job[], id: string): Promise<Job | undefined> {
  await delay(80);
  return all.find((j) => j.id === id);
}

export function createJobId() {
  return `cf-demo-${Date.now().toString(36)}`;
}
