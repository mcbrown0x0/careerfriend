"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Eye } from "lucide-react";
import type { Job } from "@/types/job";
import { companies, DEMO_EMPLOYER_COMPANY_ID } from "@/data/companies";
import { createJobId } from "@/services/jobs";
import { buildJobFromForm, emptyPostJob, validatePostJob, type PostJobErrors, type PostJobValues } from "@/lib/post-job";
import {
  employmentTypeLabels,
  employmentTypeOptions,
  experienceLevelLabels,
  experienceLevelOptions,
  workArrangementLabels,
  workArrangementOptions,
} from "@/lib/labels";
import { useJobs } from "@/store/jobs-store";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/input";
import { JobDetails } from "@/components/jobs/job-details";
import { Panel } from "@/components/layout/page-shell";

const LIVE_NOTICE =
  "Demo only: this job is not published to a live service. It is saved in this browser and added to your local demo job search.";

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      <FieldError id={`${id}-err`}>{error}</FieldError>
    </div>
  );
}

export function PostJobForm() {
  const { publishJob } = useJobs();
  const { toast } = useToast();
  const [values, setValues] = React.useState<PostJobValues>(() => emptyPostJob(companies[DEMO_EMPLOYER_COMPANY_ID].name));
  const [errors, setErrors] = React.useState<PostJobErrors>({});
  const [previewJob, setPreviewJob] = React.useState<Job | null>(null);
  const [published, setPublished] = React.useState<Job | null>(null);

  const set =
    <K extends keyof PostJobValues>(key: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }) as PostJobValues);
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const check = () => {
    const next = validatePostJob(values);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return false;
    }
    return true;
  };

  const preview = () => {
    if (check()) setPreviewJob(buildJobFromForm(values, "preview"));
  };

  const publish = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!check()) return;
    const job = buildJobFromForm(values, createJobId());
    publishJob(job);
    setPublished(job);
    setPreviewJob(null);
    toast({ title: "Job added to demo data", description: job.title });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (published) {
    return (
      <Panel className="border-success-foreground/30">
        <div className="flex gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-success-foreground" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-semibold">&ldquo;{published.title}&rdquo; was added to the demo</h2>
            <p className="mt-1 text-sm text-foreground/80">{LIVE_NOTICE}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild>
                <Link href={`/jobs/${published.id}`}>View as a job seeker</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/employers/jobs">Manage jobs</Link>
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setPublished(null);
                  setValues(emptyPostJob(published.company.name));
                }}
              >
                Post another
              </Button>
            </div>
          </div>
        </div>
      </Panel>
    );
  }

  return (
    <>
      <div className="mb-4 flex gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>{LIVE_NOTICE}</p>
      </div>

      <form onSubmit={publish} noValidate className="space-y-5">
        <Panel className="space-y-4">
          <h2 className="text-lg font-semibold">Basics</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="pj-title" label="Job title" error={errors.title}>
              <Input id="pj-title" value={values.title} onChange={set("title")} aria-invalid={!!errors.title} aria-describedby={errors.title ? "pj-title-err" : undefined} />
            </Field>
            <Field id="pj-company" label="Company" error={errors.company}>
              <Input id="pj-company" value={values.company} onChange={set("company")} aria-invalid={!!errors.company} />
            </Field>
            <Field id="pj-location" label="Location" hint="City and state, for example Austin, TX" error={errors.location}>
              <Input id="pj-location" value={values.location} onChange={set("location")} aria-invalid={!!errors.location} />
            </Field>
            <Field id="pj-arr" label="Work arrangement">
              <Select id="pj-arr" value={values.workArrangement} onChange={set("workArrangement")}>
                {workArrangementOptions.map((o) => (
                  <option key={o} value={o}>
                    {workArrangementLabels[o]}
                  </option>
                ))}
              </Select>
            </Field>
            <Field id="pj-type" label="Employment type">
              <Select id="pj-type" value={values.employmentType} onChange={set("employmentType")}>
                {employmentTypeOptions.map((o) => (
                  <option key={o} value={o}>
                    {employmentTypeLabels[o]}
                  </option>
                ))}
              </Select>
            </Field>
            <Field id="pj-level" label="Experience level">
              <Select id="pj-level" value={values.experienceLevel} onChange={set("experienceLevel")}>
                {experienceLevelOptions.map((o) => (
                  <option key={o} value={o}>
                    {experienceLevelLabels[o]}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold">
              Salary range <span className="font-normal text-muted-foreground">(optional)</span>
            </legend>
            <div className="grid gap-3 sm:grid-cols-[1fr_1fr_160px]">
              <Input aria-label="Minimum salary" inputMode="numeric" placeholder="Minimum, e.g. 80000" value={values.salaryMin} onChange={set("salaryMin")} aria-invalid={!!errors.salaryMin} />
              <Input aria-label="Maximum salary" inputMode="numeric" placeholder="Maximum, e.g. 105000" value={values.salaryMax} onChange={set("salaryMax")} aria-invalid={!!errors.salaryMin} />
              <Select aria-label="Pay period" value={values.salaryPeriod} onChange={set("salaryPeriod")}>
                <option value="year">per year</option>
                <option value="hour">per hour</option>
              </Select>
            </div>
            <FieldError>{errors.salaryMin}</FieldError>
          </fieldset>
        </Panel>

        <Panel className="space-y-4">
          <h2 className="text-lg font-semibold">Details</h2>
          <Field id="pj-desc" label="Job description" error={errors.description}>
            <Textarea id="pj-desc" rows={5} value={values.description} onChange={set("description")} aria-invalid={!!errors.description} />
          </Field>
          <Field id="pj-resp" label="Responsibilities" hint="One per line" error={errors.responsibilities}>
            <Textarea id="pj-resp" rows={4} value={values.responsibilities} onChange={set("responsibilities")} aria-invalid={!!errors.responsibilities} />
          </Field>
          <Field id="pj-qual" label="Qualifications" hint="One per line" error={errors.qualifications}>
            <Textarea id="pj-qual" rows={4} value={values.qualifications} onChange={set("qualifications")} aria-invalid={!!errors.qualifications} />
          </Field>
          <Field id="pj-ben" label="Benefits (optional)" hint="One per line">
            <Textarea id="pj-ben" rows={3} value={values.benefits} onChange={set("benefits")} />
          </Field>
        </Panel>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" size="lg" onClick={preview}>
            <Eye className="h-4 w-4" aria-hidden="true" /> Preview Job
          </Button>
          <Button type="submit" size="lg">
            Publish Job
          </Button>
        </div>
      </form>

      <Dialog open={!!previewJob} onOpenChange={(o) => !o && setPreviewJob(null)}>
        <DialogContent className="max-w-3xl" aria-describedby="pj-prev-desc">
          <DialogHeader>
            <DialogTitle>Job preview</DialogTitle>
            <DialogDescription id="pj-prev-desc">This is how job seekers will see your listing.</DialogDescription>
          </DialogHeader>
          <DialogBody className="p-0">{previewJob && <JobDetails job={previewJob} preview />}</DialogBody>
          <div className="flex flex-col-reverse gap-2 border-t border-border px-5 py-3 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={() => setPreviewJob(null)}>
              Keep editing
            </Button>
            <Button onClick={() => publish()}>Publish Job</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
