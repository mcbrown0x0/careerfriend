/**
 * Common job model shared by internal (employer-posted) and external
 * (collected from third-party sources) jobs. Replace the mock data layer with
 * API responses of this shape later; the UI only depends on these types.
 */

export type WorkArrangement = "remote" | "hybrid" | "onsite";
export type EmploymentType = "full-time" | "part-time" | "contract" | "internship";
export type ExperienceLevel = "entry" | "junior" | "mid" | "senior";
export type JobSource = "internal" | "external";
export type SalaryPeriod = "hour" | "year";

export interface Salary {
  min: number;
  max: number;
  period: SalaryPeriod;
}

export interface Company {
  id: string;
  name: string;
  initials: string;
  /** Brand color used for the logo tile and banner. */
  color: string;
  industry: string;
  size: string;
  headquarters: string;
  about: string;
  rating?: number;
}

export interface JobLocation {
  city?: string;
  state?: string;
  zip?: string;
  /** Human-readable text, e.g. "Austin, TX" or "Remote (US)". */
  display: string;
}

export interface JobBanner {
  headline: string;
  background: string;
  foreground: string;
}

/** Only present on external jobs. */
export interface ExternalSource {
  /** Where CareerFriend found the job, e.g. an aggregator or employer career page. */
  sourceName: string;
  originalUrl: string;
  applyUrl: string;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  location: JobLocation;
  workArrangement: WorkArrangement;
  employmentTypes: EmploymentType[];
  experienceLevel: ExperienceLevel;
  salary?: Salary;
  /** One or two sentences shown on listing cards. */
  summary: string;
  /** Paragraphs for the "Full job description" section. */
  description: string[];
  responsibilities: string[];
  requiredQualifications: string[];
  preferredQualifications: string[];
  benefits: string[];
  /** Lowercase search keywords (role family, synonyms). */
  keywords: string[];
  postedAt: string;
  updatedAt: string;
  source: JobSource;
  external?: ExternalSource;
  banner?: JobBanner;
  /** Every job in this mockup is demonstration data. */
  isDemo: true;
  /** Set for jobs created through the employer "Post a Job" demo. */
  postedInDemo?: boolean;
}

export type SortOption = "relevance" | "date";
export type DatePostedOption = "any" | "1" | "3" | "7" | "14";

export interface SearchFilters {
  q: string;
  location: string;
  workTypes: WorkArrangement[];
  minSalary?: number;
  maxSalary?: number;
  datePosted: DatePostedOption;
  employmentTypes: EmploymentType[];
  experienceLevels: ExperienceLevel[];
  sources: JobSource[];
  sort: SortOption;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  name: string;
  email: string;
  resumeName: string;
  coverLetter?: string;
  submittedAt: string;
}

export interface DemoProfile {
  name: string;
  email: string;
  location: string;
  desiredTitles: string[];
  desiredPayPerHour: number;
  preferredWorkTypes: WorkArrangement[];
  resumes: string[];
}
