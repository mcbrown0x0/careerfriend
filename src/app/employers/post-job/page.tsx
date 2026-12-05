import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PostJobForm } from "@/components/employer/post-job-form";

export const metadata: Metadata = { title: "Post a Job" };

export default function PostJobPage() {
  return (
    <PageShell title="Post a Job" description="Fill in the details, preview the listing, and publish it to the demo job search." width="max-w-3xl">
      <PostJobForm />
    </PageShell>
  );
}
