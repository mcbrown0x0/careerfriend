import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | CareerFriend",
  description: "How CareerFriend.life handles your information. Short version: I keep it simple and I keep it respectful.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const { email } = siteConfig.contact;

  return (
    <main id="main" className="wrap max-w-3xl py-12 sm:py-20">
      <a
        href="/"
        className="mb-10 inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-[0.95rem] font-semibold text-forest-dark transition hover:bg-sage-deep"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to CareerFriend
      </a>

      <p className="eyebrow mb-3">the plain-English version</p>
      <h1 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-charcoal-soft">Last updated: December 2026</p>

      <div className="mt-8 space-y-8 text-lg text-charcoal-soft [&_h2]:mb-2 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-semibold [&_a]:font-semibold [&_a]:text-forest [&_a]:underline [&_a]:decoration-peach-deep [&_a]:decoration-2 [&_a]:underline-offset-4">
        <p>
          Hi, I&apos;m Eric. I want you to feel comfortable here, so here&apos;s exactly how this website treats your
          information.
        </p>

        <section>
          <h2>What this website collects</h2>
          <p>
            Nothing on its own. This site doesn&apos;t have accounts, forms, or a database, and it doesn&apos;t use
            advertising trackers. Like any website, the hosting provider (Vercel) may keep basic technical logs, such as
            your IP address and browser type, to keep the site running securely.
          </p>
        </section>

        <section>
          <h2>When you contact me</h2>
          <p>
            If you email me, I&apos;ll receive your email address and whatever you choose to share. I use that only to
            reply to you and to talk about how I might help. I won&apos;t sell your information or share it for
            marketing.
          </p>
        </section>

        <section>
          <h2>Scheduling a call</h2>
          <p>
            If you use a booking link, you&apos;ll be taken to a third-party scheduling service, which has its own
            privacy policy and handles the details you enter there.
          </p>
        </section>

        <section>
          <h2>Your choices</h2>
          <p>
            You can ask me at any time to see, correct, or delete the information I&apos;ve kept from our conversations.
            Just email me at <a href={`mailto:${email}`}>{email}</a>.
          </p>
        </section>

        <section>
          <h2>Changes</h2>
          <p>If I change how this site works, I&apos;ll update this page.</p>
        </section>
      </div>
    </main>
  );
}
