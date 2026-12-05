import type { Metadata } from "next";
import { MessagesView } from "@/components/pages/messages-view";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesPage() {
  return <MessagesView />;
}
