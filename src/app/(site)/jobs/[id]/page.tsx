import type { Metadata } from "next";
import { getSeedJobs } from "@/data/jobs";
import { JobPage } from "@/components/jobs/job-page";

type Params = Promise<{ id: string }>;

export function generateStaticParams() {
  return getSeedJobs().map((job) => ({ id: job.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const job = getSeedJobs().find((j) => j.id === id);
  return { title: job ? `${job.title} at ${job.company.name}` : "Job details" };
}

export default async function JobDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  return <JobPage id={id} />;
}
