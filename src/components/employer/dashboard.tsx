"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Eye, PlusCircle, Users } from "lucide-react";
import { DEMO_EMPLOYER_COMPANY_ID } from "@/data/companies";
import { demoApplicants } from "@/data/people";
import { formatPosted } from "@/lib/format";
import { useJobs } from "@/store/jobs-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageShell, Panel } from "@/components/layout/page-shell";

export function EmployerDashboard() {
  const { allJobs, pausedIds, hydrated } = useJobs();
  const mine = allJobs.filter((j) => j.postedInDemo || j.company.id === DEMO_EMPLOYER_COMPANY_ID);
  const active = mine.filter((j) => !pausedIds.includes(j.id));

  const stats = [
    { label: "Active jobs", value: hydrated ? active.length : "–", icon: Briefcase },
    { label: "Applicants (demo)", value: demoApplicants.length, icon: Users },
    { label: "Job views, 30 days (demo)", value: "1,284", icon: Eye },
  ];

  return (
    <PageShell
      title="Dashboard"
      description="Northwind Health, a fictional demo employer."
      actions={
        <Button asChild>
          <Link href="/employers/post-job">
            <PlusCircle className="h-4 w-4" aria-hidden="true" /> Post a Job
          </Link>
        </Button>
      }
    >
      <ul className="grid gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <li key={s.label}>
            <Panel className="flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-2xl font-bold leading-none">{s.value}</p>
                <p className="mt-1 text-[13px] text-muted-foreground">{s.label}</p>
              </div>
            </Panel>
          </li>
        ))}
      </ul>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel className="p-0">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="font-semibold">Your jobs</h2>
            <Link href="/employers/jobs" className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              Manage <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {mine.slice(0, 5).map((job) => (
              <li key={job.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <div className="min-w-0">
                  <Link href={`/jobs/${job.id}`} className="block truncate font-medium text-primary hover:underline">
                    {job.title}
                  </Link>
                  <p className="text-muted-foreground">{formatPosted(job.postedAt)}</p>
                </div>
                <Badge variant={pausedIds.includes(job.id) ? "warning" : "success"}>
                  {pausedIds.includes(job.id) ? "Paused" : "Active"}
                </Badge>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="p-0">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="font-semibold">Recent applicants</h2>
            <Link href="/employers/applicants" className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {demoApplicants.slice(0, 5).map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium">{a.name}</p>
                  <p className="truncate text-muted-foreground">{a.jobTitle}</p>
                </div>
                <Badge>{a.status}</Badge>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </PageShell>
  );
}
