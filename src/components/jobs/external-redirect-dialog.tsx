"use client";

import { ExternalLink, Info } from "lucide-react";
import type { Job } from "@/types/job";
import { hostnameOf } from "@/lib/format";
import { useJobs } from "@/store/jobs-store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Props {
  job: Job;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Demonstrates the hand-off to an employer's own site. Continuing opens a
 * clearly labelled demo page (never the real URL) and only records that the
 * link was opened. It never marks the application as completed.
 */
export function ExternalRedirectDialog({ job, open, onOpenChange }: Props) {
  const { recordExternalVisit } = useJobs();
  const ext = job.external;
  if (!ext) return null;

  const demoHref = `/demo/external?job=${encodeURIComponent(job.id)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" aria-describedby="ext-desc">
        <DialogHeader>
          <DialogTitle>You&apos;re leaving CareerFriend</DialogTitle>
          <DialogDescription id="ext-desc">
            This job is hosted on another site: {ext.sourceName}.
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-3 text-sm">
          <dl className="space-y-2 rounded-md border border-border p-3">
            <div>
              <dt className="text-xs text-muted-foreground">Job</dt>
              <dd className="font-medium">
                {job.title}, {job.company.name}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Apply link (not opened in this demo)</dt>
              <dd className="break-all font-mono text-[13px]">{hostnameOf(ext.applyUrl)}</dd>
            </div>
          </dl>
          <div className="flex gap-2 rounded-md bg-secondary p-3 text-[13px] text-foreground/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <p>
              In this mockup you&apos;ll go to a demo page instead of the real site. CareerFriend can&apos;t see whether you
              finish applying on the employer&apos;s site, so this will <strong>not</strong> be marked as applied.
            </p>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Stay here
          </Button>
          <Button asChild>
            <a
              href={demoHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                recordExternalVisit(job.id);
                onOpenChange(false);
              }}
            >
              Continue to demo destination <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
