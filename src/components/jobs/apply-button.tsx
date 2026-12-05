"use client";

import * as React from "react";
import { Check, ExternalLink } from "lucide-react";
import type { Job } from "@/types/job";
import { useJobs } from "@/store/jobs-store";
import { Button, type ButtonProps } from "@/components/ui/button";
import { ApplyModal } from "./apply-modal";
import { ExternalRedirectDialog } from "./external-redirect-dialog";

interface ApplyButtonProps extends Omit<ButtonProps, "onClick" | "children"> {
  job: Job;
}

/** Primary call to action. Internal jobs open the form; external jobs open the redirect demo. */
export function ApplyButton({ job, ...props }: ApplyButtonProps) {
  const { hasApplied, hydrated } = useJobs();
  const [open, setOpen] = React.useState(false);
  const applied = hydrated && job.source === "internal" && hasApplied(job.id);

  return (
    <>
      {applied ? (
        <Button variant="secondary" disabled {...props}>
          <Check className="h-4 w-4" aria-hidden="true" /> Applied (demo)
        </Button>
      ) : (
        <Button onClick={() => setOpen(true)} {...props}>
          {job.source === "external" ? (
            <>
              Apply on company website <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            "Apply with CareerFriend"
          )}
        </Button>
      )}
      {/* Keep the dialogs mounted so the confirmation screen can show after the button changes. */}
      {job.source === "external" ? (
        <ExternalRedirectDialog job={job} open={open} onOpenChange={setOpen} />
      ) : (
        <ApplyModal job={job} open={open} onOpenChange={setOpen} />
      )}
    </>
  );
}
