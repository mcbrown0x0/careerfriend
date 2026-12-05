import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { ContactForm } from "@/components/pages/contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <PageShell title="Contact" description="Questions about the platform or Career Support? Send us a note." width="max-w-2xl">
      <ContactForm />
    </PageShell>
  );
}
