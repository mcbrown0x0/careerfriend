import type { Job, Salary } from "@/types/job";
import { employmentTypeLabels } from "./labels";

/**
 * "Today" for the demonstration dataset. Posting dates in the mock data are
 * defined relative to this anchor so server and client render identical text.
 * Swap for `new Date()` when real timestamps come from a backend.
 */
export const MOCK_NOW = new Date("2026-12-04T17:00:00Z");

export function getNow() {
  return MOCK_NOW;
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export function formatSalary(salary: Salary) {
  const unit = salary.period === "hour" ? "an hour" : "a year";
  if (salary.min === salary.max) return `${money(salary.min)} ${unit}`;
  return `${money(salary.min)} - ${money(salary.max)} ${unit}`;
}

/** Annual equivalent used for salary filtering (hourly x 2,080 hours). */
export function annualize(salary: Salary) {
  const factor = salary.period === "hour" ? 2080 : 1;
  return { min: salary.min * factor, max: salary.max * factor };
}

export function daysSince(iso: string) {
  const diff = getNow().getTime() - new Date(iso).getTime();
  return Math.floor(diff / 86_400_000);
}

export function formatPosted(iso: string) {
  const d = daysSince(iso);
  if (d < 0) return "Just posted";
  if (d === 0) return "Posted today";
  if (d === 1) return "Posted 1 day ago";
  if (d < 14) return `Posted ${d} days ago`;
  if (d < 30) return `Posted ${Math.floor(d / 7)} weeks ago`;
  return "Posted 30+ days ago";
}

export function formatShortDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function employmentSummary(job: Job) {
  return job.employmentTypes.map((t) => employmentTypeLabels[t]).join(", ");
}

/** Compact card label, e.g. "Full-time" or "Full-time +1". */
export function employmentCompact(job: Job) {
  const [first, ...rest] = job.employmentTypes;
  if (!first) return "";
  const base = employmentTypeLabels[first];
  return rest.length ? `${base} +${rest.length}` : base;
}

/**
 * Location line for cards and headers.
 * Prefer "Remote in Austin, TX" when a city is known; otherwise "Remote" / "Austin, TX · Hybrid".
 */
export function jobMetaLine(job: Job) {
  const cityState =
    job.location.city && job.location.state
      ? `${job.location.city}, ${job.location.state}`
      : job.location.display.toLowerCase().startsWith("remote")
        ? ""
        : job.location.display;

  if (job.workArrangement === "remote") {
    return cityState ? `Remote in ${cityState}` : "Remote";
  }
  if (job.workArrangement === "hybrid") {
    return cityState ? `${cityState} · Hybrid` : "Hybrid";
  }
  return cityState || job.location.display;
}

export function hostnameOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

