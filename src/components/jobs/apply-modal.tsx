"use client";

import * as React from "react";
import { CheckCircle2, Info } from "lucide-react";
import type { Job } from "@/types/job";
import { isEmail } from "@/lib/utils";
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
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/input";

const UPLOAD = "__upload__";

interface ApplyModalProps {
  job: Job;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Errors {
  name?: string;
  email?: string;
  resume?: string;
  cover?: string;
}

export function ApplyModal({ job, open, onOpenChange }: ApplyModalProps) {
  const { profile, signedIn, submitApplication } = useJobs();
  const resumes = signedIn ? profile.resumes : [];

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [resume, setResume] = React.useState("");
  const [file, setFile] = React.useState<File | null>(null);
  const [cover, setCover] = React.useState("");
  const [errors, setErrors] = React.useState<Errors>({});
  const [done, setDone] = React.useState(false);

  // Reset the form each time the dialog opens.
  React.useEffect(() => {
    if (!open) return;
    setName(signedIn ? profile.name : "");
    setEmail(signedIn ? profile.email : "");
    setResume(signedIn && resumes[0] ? resumes[0] : "");
    setFile(null);
    setCover("");
    setErrors({});
    setDone(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const validate = (): Errors => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Enter your full name.";
    if (!email.trim()) next.email = "Enter your email address.";
    else if (!isEmail(email)) next.email = "Enter a valid email address, like name@example.com.";
    if (!resume) next.resume = "Choose a resume or upload one.";
    else if (resume === UPLOAD && !file) next.resume = "Choose a file to upload (PDF or Word).";
    if (cover.length > 2000) next.cover = "Keep your cover letter under 2,000 characters.";
    return next;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    submitApplication({
      jobId: job.id,
      jobTitle: job.title,
      companyName: job.company.name,
      name: name.trim(),
      email: email.trim(),
      resumeName: resume === UPLOAD ? (file?.name ?? "uploaded-resume") : resume,
      coverLetter: cover.trim() || undefined,
    });
    setDone(true);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby="apply-desc" className="max-w-xl">
        {done ? (
          <>
            <DialogHeader>
              <DialogTitle>Demo application recorded</DialogTitle>
              <DialogDescription id="apply-desc">
                {job.title} at {job.company.name}
              </DialogDescription>
            </DialogHeader>
            <DialogBody className="space-y-3">
              <div className="flex gap-3 rounded-md bg-success p-3 text-success-foreground">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p className="text-sm">
                  Your practice application was saved in this browser only. <strong>No real application was sent</strong>, and
                  no employer received your information.
                </p>
              </div>
            </DialogBody>
            <DialogFooter>
              <Button onClick={() => onOpenChange(false)}>Done</Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={onSubmit} noValidate className="flex min-h-0 flex-col">
            <DialogHeader>
              <DialogTitle>Apply to {job.company.name}</DialogTitle>
              <DialogDescription id="apply-desc">{job.title}</DialogDescription>
            </DialogHeader>
            <DialogBody className="space-y-4">
              <div className="flex gap-2 rounded-md border border-border bg-secondary p-3 text-[13px] text-foreground/80">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <p>
                  This is a simulation. Your answers stay in this browser and <strong>no real application is sent</strong>.
                </p>
              </div>

              <div>
                <Label htmlFor="apply-name">Full name</Label>
                <Input
                  id="apply-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "apply-name-err" : undefined}
                />
                <FieldError id="apply-name-err">{errors.name}</FieldError>
              </div>

              <div>
                <Label htmlFor="apply-email">Email</Label>
                <Input
                  id="apply-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "apply-email-err" : undefined}
                />
                <FieldError id="apply-email-err">{errors.email}</FieldError>
              </div>

              <div>
                <Label htmlFor="apply-resume">Resume</Label>
                <Select
                  id="apply-resume"
                  value={resume}
                  onChange={(e) => setResume(e.target.value)}
                  aria-invalid={!!errors.resume}
                  aria-describedby={errors.resume ? "apply-resume-err" : undefined}
                >
                  <option value="">Select a resume</option>
                  {resumes.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                  <option value={UPLOAD}>Upload a new resume…</option>
                </Select>
                {resume === UPLOAD && (
                  <Input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    aria-label="Upload resume file"
                    className="mt-2 h-auto py-1.5 file:mr-3 file:rounded file:border-0 file:bg-secondary file:px-2 file:py-1 file:text-sm file:font-medium"
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  />
                )}
                <FieldError id="apply-resume-err">{errors.resume}</FieldError>
              </div>

              <div>
                <Label htmlFor="apply-cover">
                  Cover letter <span className="font-normal text-muted-foreground">(optional)</span>
                </Label>
                <Textarea
                  id="apply-cover"
                  value={cover}
                  onChange={(e) => setCover(e.target.value)}
                  rows={4}
                  aria-invalid={!!errors.cover}
                  aria-describedby={errors.cover ? "apply-cover-err" : undefined}
                />
                <div className="flex justify-between">
                  <FieldError id="apply-cover-err">{errors.cover}</FieldError>
                  <span className="ml-auto mt-1 text-xs text-muted-foreground">{cover.length}/2000</span>
                </div>
              </div>
            </DialogBody>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit">Submit application</Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
