import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardList, Globe2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Employers" };

const points = [
  {
    icon: ClipboardList,
    title: "Post in minutes",
    body: "Describe the role, set pay and work arrangement, preview it, and publish.",
  },
  {
    icon: Globe2,
    title: "One search for everyone",
    body: "Your jobs appear in the same results as jobs from across the web, with a clear CareerFriend label.",
  },
  {
    icon: Users,
    title: "Review candidates",
    body: "Applications come to one place, with simple statuses and messaging.",
  },
];

export default function EmployersLandingPage() {
  return (
    <div className="mx-auto w-full max-w-[1100px] px-3 py-8 sm:px-5 sm:py-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold sm:text-4xl">Hire people who are looking right now</h1>
        <p className="mt-3 text-[17px] leading-7 text-foreground/80">
          Post a job on CareerFriend and reach job seekers searching in one place. This is a demonstration: no job is published to
          a live service.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild size="lg">
            <Link href="/employers/post-job">Post a Job</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/employers/dashboard">Open demo dashboard</Link>
          </Button>
        </div>
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {points.map((p) => (
          <li key={p.title} className="rounded-lg border border-border bg-white p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
              <p.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 text-lg font-semibold">{p.title}</h2>
            <p className="mt-1 text-[15px] leading-6 text-muted-foreground">{p.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
