import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageShell, Panel } from "@/components/layout/page-shell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageShell title="About CareerFriend" description="One place to search for work, with honest information about where each job comes from." width="max-w-3xl">
      <div className="space-y-4">
        <Panel>
          <h2 className="text-lg font-semibold">What we&apos;re building</h2>
          <p className="mt-2 text-[15px] leading-6 text-foreground/80">
            CareerFriend brings jobs posted by employers on our platform together with jobs found on other sites, so job seekers can
            search once and compare everything side by side. Every listing says clearly whether you apply on CareerFriend or on the
            employer&apos;s own website.
          </p>
        </Panel>
        <Panel>
          <h2 className="text-lg font-semibold">Our principles</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-6 text-foreground/80">
            <li>Be clear about where a job came from and how to apply.</li>
            <li>Never imply you applied when you only opened a link.</li>
            <li>Keep the experience simple, fast, and respectful of your time.</li>
            <li>Offer practical career support alongside the search.</li>
          </ul>
        </Panel>
        <Panel className="bg-secondary/60">
          <h2 className="text-lg font-semibold">About this mockup</h2>
          <p className="mt-2 text-[15px] leading-6 text-foreground/80">{siteConfig.demoNotice}</p>
        </Panel>
        <div className="flex gap-2">
          <Button asChild>
            <Link href="/jobs">Find jobs</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">Contact</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
