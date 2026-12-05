import type { Company, EmploymentType, ExperienceLevel, Job, SalaryPeriod, WorkArrangement } from "@/types/job";
import { companies } from "@/data/companies";
import { MOCK_NOW } from "@/lib/format";
import { initialsOf, slugify } from "@/lib/utils";

export interface PostJobValues {
  title: string;
  company: string;
  location: string;
  workArrangement: WorkArrangement;
  employmentType: EmploymentType;
  salaryMin: string;
  salaryMax: string;
  salaryPeriod: SalaryPeriod;
  experienceLevel: ExperienceLevel;
  description: string;
  responsibilities: string;
  qualifications: string;
  benefits: string;
}

export type PostJobErrors = Partial<Record<keyof PostJobValues, string>>;

export const emptyPostJob = (companyName: string): PostJobValues => ({
  title: "",
  company: companyName,
  location: "",
  workArrangement: "hybrid",
  employmentType: "full-time",
  salaryMin: "",
  salaryMax: "",
  salaryPeriod: "year",
  experienceLevel: "mid",
  description: "",
  responsibilities: "",
  qualifications: "",
  benefits: "",
});

const lines = (text: string) =>
  text
    .split(/\r?\n/)
    .map((l) => l.replace(/^[\s•*-]+/, "").trim())
    .filter(Boolean);

export function validatePostJob(v: PostJobValues): PostJobErrors {
  const e: PostJobErrors = {};
  if (v.title.trim().length < 3) e.title = "Enter a job title (at least 3 characters).";
  if (v.company.trim().length < 2) e.company = "Enter the company name.";
  if (v.workArrangement !== "remote" && v.location.trim().length < 3) {
    e.location = "Enter a location like “Austin, TX”, or choose Remote.";
  }
  const min = v.salaryMin ? Number(v.salaryMin) : undefined;
  const max = v.salaryMax ? Number(v.salaryMax) : undefined;
  if ((v.salaryMin && !Number.isFinite(min)) || (v.salaryMax && !Number.isFinite(max))) {
    e.salaryMin = "Use numbers only, like 80000.";
  } else if (min !== undefined && max !== undefined && min > max) {
    e.salaryMin = "Minimum can't be higher than maximum.";
  } else if ((min === undefined) !== (max === undefined)) {
    e.salaryMin = "Enter both a minimum and a maximum, or leave both blank.";
  }
  if (v.description.trim().length < 40) e.description = "Describe the role in at least 40 characters.";
  if (lines(v.responsibilities).length === 0) e.responsibilities = "Add at least one responsibility (one per line).";
  if (lines(v.qualifications).length === 0) e.qualifications = "Add at least one qualification (one per line).";
  return e;
}

function companyFor(name: string): Company {
  const trimmed = name.trim();
  const existing = Object.values(companies).find((c) => c.name.toLowerCase() === trimmed.toLowerCase());
  if (existing) return existing;
  const palette = ["#2558AC", "#2F6F6D", "#7A4B2A", "#5B3FA0", "#1E7A4C", "#9A3412", "#0E7490"];
  const hash = [...trimmed].reduce((a, c) => a + c.charCodeAt(0), 0);
  return {
    id: slugify(trimmed) || "demo-company",
    name: trimmed,
    initials: initialsOf(trimmed),
    color: palette[hash % palette.length],
    industry: "Not specified",
    size: "Not specified",
    headquarters: "Not specified",
    about: `${trimmed} is a demonstration employer created in the Post a Job form. No real company information is shown.`,
  };
}

export function buildJobFromForm(v: PostJobValues, id: string): Job {
  const loc = v.location.trim();
  const [cityPart, statePart] = loc.split(",").map((p) => p.trim());
  const remote = v.workArrangement === "remote";
  const iso = MOCK_NOW.toISOString();
  const resp = lines(v.responsibilities);
  const req = lines(v.qualifications);
  const benefits = lines(v.benefits);
  const description = v.description.trim();
  const firstSentence = description.split(/(?<=[.!?])\s/)[0] ?? description;

  return {
    id,
    title: v.title.trim(),
    company: companyFor(v.company),
    location:
      remote && !loc
        ? { display: "Remote (United States)" }
        : { city: cityPart, state: statePart?.slice(0, 2).toUpperCase(), display: loc || "Remote (United States)" },
    workArrangement: v.workArrangement,
    employmentTypes: [v.employmentType],
    experienceLevel: v.experienceLevel,
    salary:
      v.salaryMin && v.salaryMax
        ? { min: Number(v.salaryMin), max: Number(v.salaryMax), period: v.salaryPeriod }
        : undefined,
    summary: firstSentence.length > 180 ? `${firstSentence.slice(0, 177)}…` : firstSentence,
    description: description.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
    responsibilities: resp,
    requiredQualifications: req,
    preferredQualifications: [],
    benefits,
    keywords: [...new Set(v.title.toLowerCase().split(/[^a-z0-9+#]+/).filter((t) => t.length > 1))],
    postedAt: iso,
    updatedAt: iso,
    source: "internal",
    isDemo: true,
    postedInDemo: true,
  };
}
