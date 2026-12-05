import type { Metadata } from "next";
import { MessagesView } from "@/components/pages/messages-view";

export const metadata: Metadata = { title: "Employer messages" };

export default function EmployerMessagesPage() {
  return <MessagesView title="Candidate messages" />;
}
