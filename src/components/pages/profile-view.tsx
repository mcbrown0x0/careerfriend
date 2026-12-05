"use client";

import Link from "next/link";
import { FileText, MapPin } from "lucide-react";
import { workArrangementLabels } from "@/lib/labels";
import { formatShortDate } from "@/lib/format";
import { useJobs } from "@/store/jobs-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageShell, Panel } from "@/components/layout/page-shell";

export function ProfileView() {
  const { signedIn, profile, applications, externalVisits, getJob, hydrated } = useJobs();

  if (hydrated && !signedIn) {
    return (
      <PageShell title="Profile" width="max-w-2xl">
        <Panel className="text-center">
          <p className="text-[15px]">Sign in to see your profile and activity.</p>
          <Button asChild className="mt-4">
            <Link href="/login">Sign in</Link>
          </Button>
        </Panel>
      </PageShell>
    );
  }

  return (
    <PageShell title="Profile" description="A fictional profile used to personalize the demo. Nothing here is real." width="max-w-4xl">
      <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
        <Panel>
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
              {profile.name
                .split(" ")
                .map((p) => p[0])
                .join("")}
            </span>
            <div>
              <h2 className="text-lg font-semibold">{profile.name}</h2>
              <p className="text-sm text-muted-foreground">{profile.email}</p>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" aria-hidden="true" /> {profile.location}
          </p>
          <h3 className="mt-5 text-sm font-semibold">Job preferences</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {profile.desiredTitles.map((t) => (
              <Badge key={t} variant="primary">
                {t}
              </Badge>
            ))}
            {profile.preferredWorkTypes.map((w) => (
              <Badge key={w}>{workArrangementLabels[w]}</Badge>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Desired pay: ${profile.desiredPayPerHour}/hour or more</p>
          <h3 className="mt-5 text-sm font-semibold">Resumes</h3>
          <ul className="mt-2 space-y-1.5">
            {profile.resumes.map((r) => (
              <li key={r} className="flex items-center gap-2 text-sm">
                <FileText className="h-4 w-4 text-muted-foreground" aria-hidden="true" /> {r}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <h2 className="text-lg font-semibold">Your demo activity</h2>
          <h3 className="mt-4 text-sm font-semibold">Applications ({hydrated ? applications.length : 0})</h3>
          {applications.length === 0 ? (
            <p className="mt-1 text-sm text-muted-foreground">No demo applications yet. Apply to a CareerFriend job to try it.</p>
          ) : (
            <ul className="mt-2 divide-y divide-border rounded-md border border-border">
              {applications.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 p-3 text-sm">
                  <div className="min-w-0">
                    <Link href={`/jobs/${a.jobId}`} className="font-medium text-primary hover:underline">
                      {a.jobTitle}
                    </Link>
                    <p className="truncate text-muted-foreground">
                      {a.companyName} · {a.resumeName}
                    </p>
                  </div>
                  <Badge variant="success">Demo, {formatShortDate(a.submittedAt)}</Badge>
                </li>
              ))}
            </ul>
          )}
          <h3 className="mt-5 text-sm font-semibold">Opened external apply pages ({hydrated ? externalVisits.length : 0})</h3>
          <p className="mt-1 text-[13px] text-muted-foreground">
            These aren&apos;t applications. CareerFriend can&apos;t tell whether you finished on the employer&apos;s site.
          </p>
          {externalVisits.length > 0 && (
            <ul className="mt-2 space-y-1.5 text-sm">
              {externalVisits.map((id) => {
                const job = getJob(id);
                return job ? (
                  <li key={id}>
                    <Link href={`/jobs/${id}`} className="text-primary hover:underline">
                      {job.title}
                    </Link>{" "}
                    <span className="text-muted-foreground">· {job.company.name}</span>
                  </li>
                ) : null;
              })}
            </ul>
          )}
        </Panel>
      </div>
    </PageShell>
  );
}
