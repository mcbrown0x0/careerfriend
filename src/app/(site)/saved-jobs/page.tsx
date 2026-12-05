import type { Metadata } from "next";
import { SavedJobsView } from "@/components/pages/saved-jobs-view";

export const metadata: Metadata = { title: "Saved jobs" };

export default function SavedJobsPage() {
  return <SavedJobsView />;
}
