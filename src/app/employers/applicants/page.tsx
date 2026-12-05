import type { Metadata } from "next";
import { Info } from "lucide-react";
import { demoApplicants } from "@/data/people";
import { Badge } from "@/components/ui/badge";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = { title: "Applicants" };

const statusVariant = { New: "primary", Reviewed: "neutral", Interview: "warning", Offer: "success" } as const;

export default function ApplicantsPage() {
  return (
    <PageShell title="Applicants" description="A placeholder view of how candidates would be reviewed.">
      <div className="mb-4 flex gap-2 rounded-lg border border-border bg-white p-3 text-sm text-foreground/80">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <p>These candidates are fictional. Real applications are never collected in this mockup.</p>
      </div>
      <div className="overflow-hidden rounded-lg border border-border bg-white">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Applicants</caption>
          <thead className="border-b border-border bg-secondary text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-semibold">Candidate</th>
              <th scope="col" className="hidden px-4 py-2.5 font-semibold sm:table-cell">Applied for</th>
              <th scope="col" className="hidden px-4 py-2.5 font-semibold md:table-cell">Experience</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {demoApplicants.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3">
                  <p className="font-semibold">{a.name}</p>
                  <p className="text-muted-foreground">{a.location}</p>
                </td>
                <td className="hidden px-4 py-3 sm:table-cell">
                  {a.jobTitle}
                  <p className="text-muted-foreground">{a.appliedDays} {a.appliedDays === 1 ? "day" : "days"} ago</p>
                </td>
                <td className="hidden px-4 py-3 md:table-cell">{a.experience}</td>
                <td className="px-4 py-3">
                  <Badge variant={statusVariant[a.status]}>{a.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
