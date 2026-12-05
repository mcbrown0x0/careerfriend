"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ExternalLink, Star, ThumbsDown } from "lucide-react";
import type { Job } from "@/types/job";
import { cn } from "@/lib/utils";
import { employmentCompact, formatPosted, formatSalary, jobMetaLine } from "@/lib/format";
import { experienceLevelLabels } from "@/lib/labels";
import { useJobs } from "@/store/jobs-store";
import { Badge } from "@/components/ui/badge";
import { Tip } from "@/components/ui/tooltip";
import { CompanyLogo } from "./company-logo";
import { SaveButton } from "./save-button";
import { StatusRibbon } from "./status-ribbon";

interface JobCardProps {
  job: Job;
  selected?: boolean;
  onSelect: (job: Job) => void;
  onNotInterested?: (job: Job) => void;
  showDismiss?: boolean;
  className?: string;
}

export const JobCard = React.memo(function JobCard({ job, selected, onSelect, onNotInterested, showDismiss = true, className }: JobCardProps) {
  const { hasApplied, externalVisits, hydrated } = useJobs();
  const applied = hydrated && hasApplied(job.id);
  const visited = hydrated && externalVisits.includes(job.id);
  const isExternal = job.source === "external";
  const hasRibbon = !!job.banner;

  return (
    <article
      onClick={() => onSelect(job)}
      aria-current={selected ? "true" : undefined}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-lg border bg-white transition-colors",
        selected ? "border-primary ring-1 ring-primary" : "border-border hover:border-foreground/25",
        className,
      )}
    >
      {job.banner && (
        <>
          <span className="sr-only">{job.banner.headline}</span>
          <StatusRibbon banner={job.banner} corner="right" />
        </>
      )}

      <div className={cn("p-6", hasRibbon && "pr-16")}>
        <div className="flex items-start gap-3">
          <CompanyLogo company={job.company} size="sm" className="mt-0.5" />
          <div className="min-w-0 flex-1">
            {!isExternal && (
              <p className="mb-0.5 text-[12px] font-semibold text-primary">Easily apply</p>
            )}
            <h3 className="text-[16px] font-bold leading-snug sm:text-[17px]">
              <Link
                href={`/jobs/${job.id}`}
                onClick={(e) => {
                  if (!(e.metaKey || e.ctrlKey || e.shiftKey)) e.preventDefault();
                }}
                className="rounded text-foreground group-hover:text-primary group-hover:underline"
              >
                {job.title}
              </Link>
            </h3>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[13px] leading-5 text-foreground">
              <span>{job.company.name}</span>
              {job.company.rating && (
                <span className="inline-flex items-center gap-0.5 text-[12px] text-muted-foreground">
                  {job.company.rating.toFixed(1)}
                  <Star className="h-3 w-3 fill-current" aria-label="rating" />
                </span>
              )}
            </p>
            <p className="mt-0.5 truncate text-[13px] leading-5 text-muted-foreground">{jobMetaLine(job)}</p>
          </div>
          {/* Without a ribbon, actions stay top-right. With a ribbon, they move below so the corner stays clear. */}
          {!hasRibbon && (
            <div className="-mr-1 -mt-1 flex shrink-0 items-center">
              <SaveButton jobId={job.id} />
              {showDismiss && onNotInterested && (
                <Tip label="Not interested">
                  <button
                    type="button"
                    aria-label={`Not interested in ${job.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNotInterested(job);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <ThumbsDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </Tip>
              )}
            </div>
          )}
        </div>

        {hasRibbon && (
          <div className="mt-2 flex items-center gap-0.5">
            <SaveButton jobId={job.id} />
            {showDismiss && onNotInterested && (
              <Tip label="Not interested">
                <button
                  type="button"
                  aria-label={`Not interested in ${job.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onNotInterested(job);
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ThumbsDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </Tip>
            )}
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {job.salary && (
            <Badge variant="success" className="gap-1">
              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              {formatSalary(job.salary)}
            </Badge>
          )}
          <Badge>{employmentCompact(job)}</Badge>
          <Badge>{experienceLevelLabels[job.experienceLevel]}</Badge>
        </div>

        <p className="mt-3 line-clamp-2 text-[13px] leading-5 text-foreground/75">{job.summary}</p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12px] text-muted-foreground">
          <span
            className={cn(
              "inline-flex items-center gap-1 font-medium",
              isExternal ? "text-muted-foreground" : "text-primary",
            )}
          >
            {isExternal ? (
              <>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                External apply
              </>
            ) : (
              "Apply with CareerFriend"
            )}
          </span>
          <span className="flex items-center gap-2">
            {applied && <Badge variant="success">Applied</Badge>}
            {visited && !applied && <Badge variant="outline">Visited site</Badge>}
            <span>{formatPosted(job.postedAt)}</span>
          </span>
        </div>
      </div>
    </article>
  );
});
