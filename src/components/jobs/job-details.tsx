"use client";

import * as React from "react";
import { Banknote, CalendarClock, Check, Clock, ExternalLink, Flag, MapPin, Star } from "lucide-react";
import type { Job } from "@/types/job";
import { cn } from "@/lib/utils";
import { employmentSummary, formatPosted, formatSalary, formatShortDate, hostnameOf, jobMetaLine } from "@/lib/format";
import { experienceLevelLabels, workArrangementLabels } from "@/lib/labels";
import { useJobs } from "@/store/jobs-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tip } from "@/components/ui/tooltip";
import { ApplyButton } from "./apply-button";
import { CompanyLogo } from "./company-logo";
import { ReportDialog } from "./report-dialog";
import { SaveButton } from "./save-button";
import { ShareMenu } from "./share-menu";
import { StatusRibbon } from "./status-ribbon";

function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section aria-labelledby={id} className="border-t border-border px-4 py-4 sm:px-5">
      <h2 id={id} className="mb-2.5 text-[16px] font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5 text-[15px] leading-6 marker:text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function DetailItem({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 text-[14px] leading-5">
      <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-muted-foreground" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

interface JobDetailsProps {
  job: Job;
  /** "page" adds a sticky mobile apply bar and a larger title. */
  variant?: "panel" | "page";
  /** Hides the action buttons (employer preview). */
  preview?: boolean;
  className?: string;
}

export function JobDetails({ job, variant = "panel", preview = false, className }: JobDetailsProps) {
  const { reportedIds, externalVisits, hydrated } = useJobs();
  const [reportOpen, setReportOpen] = React.useState(false);
  const reported = hydrated && reportedIds.includes(job.id);
  const visited = hydrated && externalVisits.includes(job.id);
  const ext = job.external;
  const isPage = variant === "page";

  return (
    <article className={cn("relative overflow-hidden bg-white", className)} aria-labelledby={`job-title-${job.id}`}>
      {job.banner && (
        <>
          <span className="sr-only">{job.banner.headline}</span>
          {/* Right corner keeps logo + title clear. */}
          <StatusRibbon banner={job.banner} corner="right" />
        </>
      )}

      <header className={cn("px-5 pb-5 pt-5 sm:px-6", job.banner && "pr-16")}>
        <div className="flex items-start gap-3">
          <CompanyLogo company={job.company} size="md" />
          <div className="min-w-0 flex-1">
            {job.source === "internal" && (
              <p className="mb-0.5 text-[12px] font-semibold text-primary">Easily apply</p>
            )}
            <h1 id={`job-title-${job.id}`} className="pr-2 text-[22px] font-bold leading-tight sm:text-[26px]">
              {job.title}
            </h1>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[14px]">
              <span className="font-medium text-primary">{job.company.name}</span>
              {job.company.rating && (
                <span className="inline-flex items-center gap-0.5 text-[13px] text-muted-foreground">
                  {job.company.rating.toFixed(1)} <Star className="h-3.5 w-3.5 fill-current" aria-label="rating" />
                </span>
              )}
            </p>
            <p className="mt-0.5 text-[14px] text-muted-foreground">{jobMetaLine(job)}</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {job.salary && (
            <Badge variant="success" className="gap-1">
              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              {formatSalary(job.salary)}
            </Badge>
          )}
          <Badge>{employmentSummary(job)}</Badge>
          <Badge variant="outline">Demo data</Badge>
          {job.source === "external" && <Badge variant="outline">External</Badge>}
        </div>

        {!preview && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div className={cn("flex items-center gap-2", isPage && "max-md:hidden")}>
              <ApplyButton job={job} size="lg" className="min-w-[11.5rem]" />
              <SaveButton jobId={job.id} variant="button" className="h-11 px-3" />
            </div>
            <ShareMenu job={job} compact />
            <Tip label={reported ? "Reported" : "Report job"}>
              <Button
                variant="outline"
                size="icon"
                className="h-11 w-11"
                onClick={() => setReportOpen(true)}
                disabled={reported}
                aria-label={reported ? "Already reported" : "Report job"}
              >
                <Flag className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Tip>
          </div>
        )}

        {preview ? (
          <p className="mt-3 rounded-md bg-secondary px-3 py-2 text-[12px] text-muted-foreground">
            Preview: job seekers will see apply and save actions here.
          </p>
        ) : job.source === "external" ? (
          <p className="mt-2.5 text-[12px] leading-5 text-muted-foreground">
            {visited
              ? "You opened the company site. CareerFriend can't confirm whether you applied."
              : "You'll finish on the employer's site. Opening the link doesn't mark this as applied."}
          </p>
        ) : (
          <p className="mt-2.5 text-[12px] leading-5 text-muted-foreground">
            Demo apply only — nothing is sent to the employer.
          </p>
        )}
      </header>

      <Section title="Job details" id={`jd-${job.id}`}>
        <div className="grid gap-3 sm:grid-cols-2">
          {job.salary && (
            <DetailItem icon={Banknote}>
              <span className="font-medium">{formatSalary(job.salary)}</span>
            </DetailItem>
          )}
          <DetailItem icon={Clock}>
            <span className="font-medium">{employmentSummary(job)}</span>
            <span className="text-muted-foreground"> · {experienceLevelLabels[job.experienceLevel]}</span>
          </DetailItem>
          <DetailItem icon={MapPin}>
            <span className="font-medium">{jobMetaLine(job)}</span>
            <span className="text-muted-foreground"> · {workArrangementLabels[job.workArrangement]}</span>
          </DetailItem>
          <DetailItem icon={CalendarClock}>
            <span className="font-medium">{formatPosted(job.postedAt)}</span>
            <span className="text-muted-foreground"> · Updated {formatShortDate(job.updatedAt)}</span>
          </DetailItem>
        </div>
      </Section>

      <Section title="Full job description" id={`desc-${job.id}`}>
        <div className="space-y-3 text-[15px] leading-6">
          {job.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section title="Responsibilities" id={`resp-${job.id}`}>
        <BulletList items={job.responsibilities} />
      </Section>

      <Section title="Required qualifications" id={`req-${job.id}`}>
        <BulletList items={job.requiredQualifications} />
      </Section>

      {job.preferredQualifications.length > 0 && (
        <Section title="Preferred qualifications" id={`pref-${job.id}`}>
          <BulletList items={job.preferredQualifications} />
        </Section>
      )}

      {job.benefits.length > 0 && (
        <Section title="Benefits" id={`ben-${job.id}`}>
          <ul className="flex flex-wrap gap-1.5">
            {job.benefits.map((b) => (
              <li key={b} className="rounded-md bg-secondary px-2.5 py-1 text-[13px]">
                {b}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Work location" id={`loc-${job.id}`}>
        <div className="flex items-start gap-2.5 rounded-md border border-border p-3">
          <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary" aria-hidden="true" />
          <div className="text-[14px] leading-5">
            <p className="font-medium">{job.location.display}</p>
            <p className="text-muted-foreground">
              {job.workArrangement === "remote" && "Work from anywhere in the United States."}
              {job.workArrangement === "hybrid" && "A mix of days at the office and days at home."}
              {job.workArrangement === "onsite" && "You'll work at the employer's location."}
            </p>
          </div>
        </div>
      </Section>

      <Section title={`About ${job.company.name}`} id={`about-${job.id}`}>
        <p className="text-[15px] leading-6">{job.company.about}</p>
        <dl className="mt-3 grid gap-3 text-[13px] sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">Industry</dt>
            <dd className="font-medium">{job.company.industry}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Company size</dt>
            <dd className="font-medium">{job.company.size}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Headquarters</dt>
            <dd className="font-medium">{job.company.headquarters}</dd>
          </div>
        </dl>
      </Section>

      {ext && (
        <Section title="Original source" id={`src-${job.id}`}>
          <div className="space-y-1.5 rounded-md border border-border bg-secondary/60 p-3.5 text-[13px]">
            <p>
              Found on <strong>{ext.sourceName}</strong>.
            </p>
            <p className="flex items-start gap-2 text-muted-foreground">
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="break-all">
                {hostnameOf(ext.originalUrl)}
                {new URL(ext.originalUrl).pathname}
              </span>
            </p>
            <p className="text-muted-foreground">
              Published {formatShortDate(job.postedAt)} · Updated {formatShortDate(job.updatedAt)}
            </p>
          </div>
        </Section>
      )}

      <div className="border-t border-border bg-secondary/40 px-4 py-3 text-[12px] text-muted-foreground sm:px-5">
        Demo listing. {job.company.name} is fictional — not a real vacancy.
      </div>

      {isPage && !preview && (
        <>
          <div className="h-20 md:hidden" aria-hidden="true" />
          <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-border bg-white p-3 md:hidden">
            <ApplyButton job={job} size="lg" className="flex-1" />
            <SaveButton jobId={job.id} variant="button" className="h-11 px-3" />
          </div>
        </>
      )}

      <ReportDialog job={job} open={reportOpen} onOpenChange={setReportOpen} />
    </article>
  );
}
