import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  FileText,
  Handshake,
  MessagesSquare,
  Rocket,
  SearchCheck,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Career Support",
  description: "Practical, friendly help with resumes, profiles, applications, interviews, and your first months on the job.",
};

const services: { icon: LucideIcon; title: string; body: string; points: string[] }[] = [
  {
    icon: FileText,
    title: "Resume development",
    body: "Turn your experience into a clear, honest resume that is easy for people and applicant systems to read.",
    points: ["Structure and wording that fit the roles you want", "Plain-language achievements with real numbers", "Tailoring a base resume to specific job posts"],
  },
  {
    icon: UserRoundCheck,
    title: "Professional profile optimization",
    body: "Make your online profile tell the same story as your resume, so employers find a consistent picture of you.",
    points: ["Headline and summary that say what you do", "Skills and experience in the right order", "Tips for responding to recruiter messages"],
  },
  {
    icon: SearchCheck,
    title: "Job search and application assistance",
    body: "Build a steady, manageable routine for finding roles and applying without burning out.",
    points: ["Choosing which roles are worth your time", "Tracking applications and follow-ups", "Reviewing each application before it goes out"],
  },
  {
    icon: MessagesSquare,
    title: "Interview preparation",
    body: "Practice the conversation ahead of time so you can focus on being yourself when it matters.",
    points: ["Common questions and how to structure answers", "Mock interviews with friendly feedback", "Questions to ask the employer"],
  },
  {
    icon: Briefcase,
    title: "Hiring and onboarding guidance",
    body: "For employers and new hires: smooth steps from offer to a comfortable first day.",
    points: ["Clear job descriptions that attract the right people", "Offer and onboarding checklists", "A 30-60-90 day plan for new team members"],
  },
  {
    icon: Rocket,
    title: "Ongoing technical mentorship",
    body: "Longer-term guidance for people growing a technical career, from first job to next level.",
    points: ["Learning plans and portfolio feedback", "Code and project reviews", "Regular check-ins on goals"],
  },
  {
    icon: Handshake,
    title: "Authorized collaboration",
    body: "We work together on your materials only with your permission and only on work you are entitled to share.",
    points: ["You stay in control of every document", "Clear agreement on what is shared and why", "No one applies or speaks for you without your approval"],
  },
];

export default function CareerSupportPage() {
  return (
    <PageShell
      title="Career Support"
      description="Friendly, practical help for every stage of finding and starting a job. Think of it as a knowledgeable friend in your corner."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <section key={s.title} className="rounded-lg border border-border bg-white p-5" aria-labelledby={s.title.replace(/\s+/g, "-")}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 id={s.title.replace(/\s+/g, "-")} className="text-lg font-semibold">
                {s.title}
              </h2>
            </div>
            <p className="mt-3 text-[15px] leading-6 text-foreground/80">{s.body}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground marker:text-muted-foreground">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-lg border border-border bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold">Want to talk it through?</h2>
          <p className="text-sm text-muted-foreground">Tell us a little about your goals. This is a demo form, so nothing is sent.</p>
        </div>
        <Button asChild>
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </PageShell>
  );
}
