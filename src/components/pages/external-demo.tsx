"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ExternalLink, ShieldAlert } from "lucide-react";
import { formatShortDate, hostnameOf } from "@/lib/format";
import { useJobs } from "@/store/jobs-store";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/layout/page-shell";

/**
 * Stand-in for an employer's own application site. It is deliberately labelled
 * as a demo, and nothing here counts as an application on CareerFriend.
 */
export function ExternalDemo() {
  const id = useSearchParams().get("job") ?? "";
  const { getJob, hydrated } = useJobs();
  const job = getJob(id);

  return (
    <div className="mx-auto w-full max-w-2xl px-3 py-8 sm:px-5 sm:py-12">
      <div className="mb-4 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-semibold">Demo destination, not a real website</p>
          <p className="mt-0.5">
            This page represents the employer&apos;s own site. In a live product you would finish your application there.
            CareerFriend can&apos;t see what you do on external sites, so this job is <strong>not marked as applied</strong>.
          </p>
        </div>
      </div>

      <Panel>
        {job?.external ? (
          <>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{job.external.sourceName}</p>
            <h1 className="mt-1 text-2xl font-bold">{job.title}</h1>
            <p className="text-[15px] text-muted-foreground">{job.company.name}</p>
            <dl className="mt-4 space-y-2 rounded-md bg-secondary p-3 text-sm">
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-muted-foreground">Would have opened:</dt>
                <dd className="break-all font-mono text-[13px]">{hostnameOf(job.external.applyUrl)}</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-muted-foreground">Originally published:</dt>
                <dd>{formatShortDate(job.postedAt)}</dd>
              </div>
            </dl>
            <p className="mt-4 text-[15px] leading-6">
              Imagine the employer&apos;s application form here: contact details, resume upload, and screening questions.
            </p>
          </>
        ) : (
          <p className="text-[15px]">{hydrated ? "We couldn't find that job in the demo data." : "Loading…"}</p>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild>
            <Link href={job ? `/jobs/${job.id}` : "/jobs"}>
              <ExternalLink className="h-4 w-4 rotate-180" aria-hidden="true" /> Back to CareerFriend
            </Link>
          </Button>
        </div>
      </Panel>
    </div>
  );
}
