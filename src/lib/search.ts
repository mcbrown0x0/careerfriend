import type {
  DatePostedOption,
  EmploymentType,
  ExperienceLevel,
  Job,
  JobSource,
  SearchFilters,
  SortOption,
  WorkArrangement,
} from "@/types/job";
import { stateNames } from "@/data/places";
import { annualize, daysSince } from "./format";
import {
  datePostedLabels,
  employmentTypeLabels,
  experienceLevelLabels,
  sourceLabels,
  workArrangementLabels,
} from "./labels";

export const DEFAULT_LOCATION = "United States";

export const defaultFilters: SearchFilters = {
  q: "",
  location: "",
  workTypes: [],
  minSalary: undefined,
  maxSalary: undefined,
  datePosted: "any",
  employmentTypes: [],
  experienceLevels: [],
  sources: [],
  sort: "relevance",
};

const ANY_LOCATION = new Set(["", "united states", "usa", "us", "u.s.", "anywhere", "united states of america"]);

/* ---------- URL <-> filters ---------- */

type ParamReader = { get(name: string): string | null };

function list<T extends string>(value: string | null, allowed: readonly T[]): T[] {
  if (!value) return [];
  return value.split(",").filter((v): v is T => (allowed as readonly string[]).includes(v));
}

function num(value: string | null): number | undefined {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

export function parseFilters(params: ParamReader): SearchFilters {
  const date = params.get("date");
  const sort = params.get("sort");
  return {
    q: params.get("q")?.slice(0, 120) ?? "",
    location: params.get("l")?.slice(0, 120) ?? "",
    workTypes: list<WorkArrangement>(params.get("work"), ["remote", "hybrid", "onsite"]),
    minSalary: num(params.get("min")),
    maxSalary: num(params.get("max")),
    datePosted: (["1", "3", "7", "14"].includes(date ?? "") ? date : "any") as DatePostedOption,
    employmentTypes: list<EmploymentType>(params.get("type"), ["full-time", "part-time", "contract", "internship"]),
    experienceLevels: list<ExperienceLevel>(params.get("level"), ["entry", "junior", "mid", "senior"]),
    sources: list<JobSource>(params.get("src"), ["internal", "external"]),
    sort: (sort === "date" ? "date" : "relevance") as SortOption,
  };
}

export function filtersToSearchString(f: SearchFilters): string {
  const p = new URLSearchParams();
  if (f.q.trim()) p.set("q", f.q.trim());
  if (f.location.trim()) p.set("l", f.location.trim());
  if (f.workTypes.length) p.set("work", f.workTypes.join(","));
  if (f.minSalary !== undefined) p.set("min", String(f.minSalary));
  if (f.maxSalary !== undefined) p.set("max", String(f.maxSalary));
  if (f.datePosted !== "any") p.set("date", f.datePosted);
  if (f.employmentTypes.length) p.set("type", f.employmentTypes.join(","));
  if (f.experienceLevels.length) p.set("level", f.experienceLevels.join(","));
  if (f.sources.length) p.set("src", f.sources.join(","));
  if (f.sort !== "relevance") p.set("sort", f.sort);
  return p.toString();
}

/* ---------- Matching ---------- */

function tokenize(text: string) {
  return text
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .filter((t) => t.length > 0);
}

function locationHaystack(job: Job) {
  const { city, state, zip } = job.location;
  const stateName = state ? stateNames[state] ?? "" : "";
  return `${city ?? ""} ${state ?? ""} ${stateName} ${zip ?? ""} ${job.location.display}`.toLowerCase();
}

export function matchesLocation(job: Job, location: string): boolean {
  const term = location.trim().toLowerCase();
  if (ANY_LOCATION.has(term)) return true;
  if (term === "remote" || term === "work from home") return job.workArrangement === "remote";
  // Remote roles are open to candidates anywhere in the country.
  if (job.workArrangement === "remote") return true;
  const hay = locationHaystack(job);
  const parts = term.split(/[,\s]+/).filter(Boolean);
  return parts.every((part) => hay.includes(part));
}

/** Higher is better. Returns 0 when the query does not match. */
export function scoreJob(job: Job, query: string): number {
  const tokens = tokenize(query);
  if (tokens.length === 0) return 1;
  const title = job.title.toLowerCase();
  const company = job.company.name.toLowerCase();
  const keywords = job.keywords.join(" ").toLowerCase();
  const body = `${job.summary} ${job.description.join(" ")} ${job.requiredQualifications.join(" ")}`.toLowerCase();

  let total = 0;
  for (const token of tokens) {
    let s = 0;
    if (title.includes(token)) s += 6;
    if (company.includes(token)) s += 5;
    if (keywords.includes(token)) s += 3;
    if (body.includes(token)) s += 1;
    if (s === 0) return 0;
    total += s;
  }
  if (title.includes(query.trim().toLowerCase())) total += 4;
  return total;
}

export function matchesSalary(job: Job, min?: number, max?: number): boolean {
  if (min === undefined && max === undefined) return true;
  if (!job.salary) return false;
  const range = annualize(job.salary);
  if (min !== undefined && range.max < min) return false;
  if (max !== undefined && range.min > max) return false;
  return true;
}

export interface ScoredJob {
  job: Job;
  score: number;
}

export function filterJobs(jobs: Job[], f: SearchFilters): Job[] {
  const scored: ScoredJob[] = [];
  const maxDays = f.datePosted === "any" ? Infinity : Number(f.datePosted);

  for (const job of jobs) {
    if (f.workTypes.length && !f.workTypes.includes(job.workArrangement)) continue;
    if (f.employmentTypes.length && !job.employmentTypes.some((t) => f.employmentTypes.includes(t))) continue;
    if (f.experienceLevels.length && !f.experienceLevels.includes(job.experienceLevel)) continue;
    if (f.sources.length && !f.sources.includes(job.source)) continue;
    if (daysSince(job.postedAt) > maxDays) continue;
    if (!matchesSalary(job, f.minSalary, f.maxSalary)) continue;
    if (!matchesLocation(job, f.location)) continue;
    const score = scoreJob(job, f.q);
    if (score === 0) continue;
    // Jobs outside the searched location (nationwide remote) rank a little lower.
    const exact = job.workArrangement !== "remote" || ANY_LOCATION.has(f.location.trim().toLowerCase()) || f.location.trim().toLowerCase() === "remote";
    scored.push({ job, score: exact ? score : score - 0.5 });
  }

  scored.sort((a, b) => {
    if (f.sort === "date") return b.job.postedAt.localeCompare(a.job.postedAt) || b.score - a.score;
    return b.score - a.score || b.job.postedAt.localeCompare(a.job.postedAt);
  });
  return scored.map((s) => s.job);
}

/* ---------- Active filter indicators ---------- */

export type FilterKey =
  | "workTypes"
  | "salary"
  | "datePosted"
  | "employmentTypes"
  | "experienceLevels"
  | "sources";

export interface ActiveFilterChip {
  key: FilterKey;
  /** Present for list filters so a single value can be removed. */
  value?: string;
  label: string;
}

export function activeFilterChips(f: SearchFilters): ActiveFilterChip[] {
  const chips: ActiveFilterChip[] = [];
  f.workTypes.forEach((v) => chips.push({ key: "workTypes", value: v, label: workArrangementLabels[v] }));
  if (f.minSalary !== undefined || f.maxSalary !== undefined) {
    const lo = f.minSalary !== undefined ? `$${f.minSalary.toLocaleString("en-US")}` : null;
    const hi = f.maxSalary !== undefined ? `$${f.maxSalary.toLocaleString("en-US")}` : null;
    chips.push({
      key: "salary",
      label: lo && hi ? `${lo} - ${hi}` : lo ? `${lo}+` : `Up to ${hi}`,
    });
  }
  if (f.datePosted !== "any") chips.push({ key: "datePosted", label: datePostedLabels[f.datePosted] });
  f.employmentTypes.forEach((v) => chips.push({ key: "employmentTypes", value: v, label: employmentTypeLabels[v] }));
  f.experienceLevels.forEach((v) => chips.push({ key: "experienceLevels", value: v, label: experienceLevelLabels[v] }));
  f.sources.forEach((v) => chips.push({ key: "sources", value: v, label: sourceLabels[v] }));
  return chips;
}

export function removeFilterChip(f: SearchFilters, chip: ActiveFilterChip): SearchFilters {
  switch (chip.key) {
    case "workTypes":
      return { ...f, workTypes: f.workTypes.filter((v) => v !== chip.value) };
    case "employmentTypes":
      return { ...f, employmentTypes: f.employmentTypes.filter((v) => v !== chip.value) };
    case "experienceLevels":
      return { ...f, experienceLevels: f.experienceLevels.filter((v) => v !== chip.value) };
    case "sources":
      return { ...f, sources: f.sources.filter((v) => v !== chip.value) };
    case "salary":
      return { ...f, minSalary: undefined, maxSalary: undefined };
    case "datePosted":
      return { ...f, datePosted: "any" };
  }
}

export function clearFilterGroups(f: SearchFilters): SearchFilters {
  return {
    ...f,
    workTypes: [],
    minSalary: undefined,
    maxSalary: undefined,
    datePosted: "any",
    employmentTypes: [],
    experienceLevels: [],
    sources: [],
  };
}

export function activeFilterCount(f: SearchFilters) {
  return activeFilterChips(f).length;
}

