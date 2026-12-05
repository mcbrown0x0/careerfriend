import type {
  DatePostedOption,
  EmploymentType,
  ExperienceLevel,
  JobSource,
  WorkArrangement,
} from "@/types/job";

export const workArrangementLabels: Record<WorkArrangement, string> = {
  remote: "Remote",
  hybrid: "Hybrid",
  onsite: "On-site",
};

export const employmentTypeLabels: Record<EmploymentType, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  contract: "Contract",
  internship: "Internship",
};

export const experienceLevelLabels: Record<ExperienceLevel, string> = {
  entry: "Entry level",
  junior: "Junior",
  mid: "Mid level",
  senior: "Senior",
};

export const sourceLabels: Record<JobSource, string> = {
  internal: "CareerFriend jobs",
  external: "External jobs",
};

export const datePostedLabels: Record<DatePostedOption, string> = {
  any: "Any time",
  "1": "Past 24 hours",
  "3": "Past 3 days",
  "7": "Past 7 days",
  "14": "Past 14 days",
};

export const workArrangementOptions = Object.keys(workArrangementLabels) as WorkArrangement[];
export const employmentTypeOptions = Object.keys(employmentTypeLabels) as EmploymentType[];
export const experienceLevelOptions = Object.keys(experienceLevelLabels) as ExperienceLevel[];
export const sourceOptions = Object.keys(sourceLabels) as JobSource[];
export const datePostedOptions = Object.keys(datePostedLabels) as DatePostedOption[];
