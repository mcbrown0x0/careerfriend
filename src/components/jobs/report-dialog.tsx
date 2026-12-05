"use client";

import * as React from "react";
import type { Job } from "@/types/job";
import { useJobs } from "@/store/jobs-store";
import { useToast } from "@/components/ui/toast";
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
import { FieldError, Label, Select, Textarea } from "@/components/ui/input";

const reasons = [
  "It's offensive, discriminatory, or unsafe",
  "It seems like a scam or asks for payment",
  "It's inaccurate or misleading",
  "It's a duplicate or expired listing",
  "Something else",
];

export function ReportDialog({ job, open, onOpenChange }: { job: Job; open: boolean; onOpenChange: (o: boolean) => void }) {
  const { reportJob } = useJobs();
  const { toast } = useToast();
  const [reason, setReason] = React.useState("");
  const [details, setDetails] = React.useState("");
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (open) {
      setReason("");
      setDetails("");
      setError("");
    }
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason) {
      setError("Choose a reason for your report.");
      return;
    }
    reportJob(job.id);
    toast({ title: "Report recorded (demo)", description: "Nothing was sent to a moderation team." });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" aria-describedby="report-desc">
        <form onSubmit={submit} noValidate className="flex min-h-0 flex-col">
          <DialogHeader>
            <DialogTitle>Report this job</DialogTitle>
            <DialogDescription id="report-desc">
              {job.title} · {job.company.name}
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="space-y-4">
            <div>
              <Label htmlFor="report-reason">Reason</Label>
              <Select
                id="report-reason"
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value);
                  setError("");
                }}
                aria-invalid={!!error}
                aria-describedby={error ? "report-err" : undefined}
              >
                <option value="">Select a reason</option>
                {reasons.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </Select>
              <FieldError id="report-err">{error}</FieldError>
            </div>
            <div>
              <Label htmlFor="report-details">
                Details <span className="font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Textarea id="report-details" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} />
            </div>
            <p className="text-[13px] text-muted-foreground">This is a simulation. Reports are stored in this browser only.</p>
          </DialogBody>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Submit report</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
