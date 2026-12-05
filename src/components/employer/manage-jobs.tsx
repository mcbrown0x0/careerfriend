"use client";

import * as React from "react";
import Link from "next/link";
import { Eye, Pause, Play, PlusCircle, Trash2 } from "lucide-react";
import { DEMO_EMPLOYER_COMPANY_ID } from "@/data/companies";
import { formatPosted, formatSalary } from "@/lib/format";
import { workArrangementLabels } from "@/lib/labels";
import { useJobs } from "@/store/jobs-store";
import { useToast } from "@/components/ui/toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageShell, Panel } from "@/components/layout/page-shell";

export function ManageJobs() {
  const { allJobs, postedJobs, pausedIds, togglePaused, removePostedJob, hydrated } = useJobs();
  const { toast } = useToast();

  const mine = React.useMemo(
    () => allJobs.filter((j) => j.postedInDemo || j.company.id === DEMO_EMPLOYER_COMPANY_ID),
    [allJobs],
  );

  return (
    <PageShell
      title="Manage Jobs"
      description="Pause or resume listings. Paused jobs disappear from job seeker search."
      actions={
        <Button asChild>
          <Link href="/employers/post-job">
            <PlusCircle className="h-4 w-4" aria-hidden="true" /> Post a Job
          </Link>
        </Button>
      }
    >
      {!hydrated ? null : mine.length === 0 ? (
        <Panel className="py-12 text-center">
          <p className="font-semibold">No jobs yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Post your first job to see it here.</p>
        </Panel>
      ) : (
        <div className="overflow-hidden rounded-lg border border-border bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Your jobs</caption>
            <thead className="border-b border-border bg-secondary text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-semibold">Job</th>
                <th scope="col" className="hidden px-4 py-2.5 font-semibold md:table-cell">Details</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Status</th>
                <th scope="col" className="px-4 py-2.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mine.map((job) => {
                const paused = pausedIds.includes(job.id);
                const isPosted = postedJobs.some((j) => j.id === job.id);
                return (
                  <tr key={job.id} className="align-top">
                    <td className="px-4 py-3">
                      <Link href={`/jobs/${job.id}`} className="font-semibold text-primary hover:underline">
                        {job.title}
                      </Link>
                      <p className="text-muted-foreground">{job.company.name}</p>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                      <p>
                        {job.location.display} · {workArrangementLabels[job.workArrangement]}
                      </p>
                      <p>
                        {job.salary ? formatSalary(job.salary) : "No salary listed"} · {formatPosted(job.postedAt)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={paused ? "warning" : "success"}>{paused ? "Paused" : "Active"}</Badge>
                      {job.postedInDemo && <Badge variant="outline" className="ml-1">New</Badge>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap justify-end gap-1.5">
                        <Button asChild variant="ghost" size="sm" aria-label={`View ${job.title}`}>
                          <Link href={`/jobs/${job.id}`}>
                            <Eye className="h-4 w-4" aria-hidden="true" /> <span className="max-sm:sr-only">View</span>
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            togglePaused(job.id);
                            toast({ title: paused ? "Job resumed" : "Job paused", description: job.title, tone: "info" });
                          }}
                        >
                          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
                          <span className="max-sm:sr-only">{paused ? "Resume" : "Pause"}</span>
                        </Button>
                        {isPosted && (
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label={`Delete ${job.title}`}
                            onClick={() => {
                              removePostedJob(job.id);
                              toast({ title: "Job deleted", description: job.title, tone: "info" });
                            }}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </PageShell>
  );
}
