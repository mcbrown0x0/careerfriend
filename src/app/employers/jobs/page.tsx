import type { Metadata } from "next";
import { ManageJobs } from "@/components/employer/manage-jobs";

export const metadata: Metadata = { title: "Manage Jobs" };

export default function EmployerJobsPage() {
  return <ManageJobs />;
}
