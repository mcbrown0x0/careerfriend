import { CircleUserRound, DoorOpen, FileText, MessagesSquare, Search, Sprout, type LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";
import { Squiggle } from "./Doodles";

type Item = {
  title: string;
  body: string;
  note: string;
  Icon: LucideIcon;
  tone: string;
  iconTone: string;
  shape: string;
  offset: string;
  tilt: string;
};

const items: Item[] = [
  {
    title: "Let's Get Your Resume Ready",
    body: "I'll help you put together a professional resume that reflects your actual experience, strengths, qualifications, and potential.",
    note: "a good place to start",
    Icon: FileText,
    tone: "bg-white",
    iconTone: "bg-peach text-forest-dark",
    shape: "rounded-[2.5rem_1.25rem_2.5rem_1.25rem]",
    offset: "",
    tilt: "md:-rotate-[0.8deg]",
  },
  {
    title: "Make Your Profile Stand Out",
    body: "I'll help you improve your LinkedIn and professional profiles so employers can better understand what you bring to the table.",
    note: "first impressions matter",
    Icon: CircleUserRound,
    tone: "bg-sage",
    iconTone: "bg-white text-forest",
    shape: "rounded-[1.25rem_2.5rem_1.25rem_2.5rem]",
    offset: "md:mt-14",
    tilt: "md:rotate-[0.9deg]",
  },
  {
    title: "Find the Right Opportunities",
    body: "I'll research suitable jobs, prepare tailored applications, assist with submissions, and help keep everything organized.",
    note: "less scrolling for you",
    Icon: Search,
    tone: "bg-peach-light",
    iconTone: "bg-forest text-cream",
    shape: "rounded-[2rem_2rem_1rem_2.75rem]",
    offset: "",
    tilt: "md:rotate-[0.6deg]",
  },
  {
    title: "Feel More Comfortable in Interviews",
    body: "I'll help you prepare for interviews, practice answering questions, understand technical topics, and provide real-time assistance where the interviewer permits it.",
    note: "we can practice together",
    Icon: MessagesSquare,
    tone: "bg-white",
    iconTone: "bg-sage-deep text-forest-dark",
    shape: "rounded-[1rem_2.75rem_2rem_2rem]",
    offset: "md:mt-14",
    tilt: "md:-rotate-[0.7deg]",
  },
  {
    title: "Navigate the Hiring Process",
    body: "From communicating with recruiters to understanding offers and preparing for onboarding, I'll help you work through the different stages of getting hired.",
    note: "you're not doing this alone",
    Icon: DoorOpen,
    tone: "bg-sage",
    iconTone: "bg-peach text-forest-dark",
    shape: "rounded-[2.5rem_1.25rem_2.5rem_1.25rem]",
    offset: "",
    tilt: "md:-rotate-[0.5deg]",
  },
  {
    title: "Support Beyond Getting Hired",
    body: "Getting a job is only the beginning. I can continue helping you with technical questions, troubleshooting, skills development, and technical collaboration authorized by your employer.",
    note: "I'm still around after day one",
    Icon: Sprout,
    tone: "bg-peach-light",
    iconTone: "bg-white text-forest",
    shape: "rounded-[1.25rem_2.5rem_1.25rem_2.5rem]",
    offset: "md:mt-14",
    tilt: "md:rotate-[0.8deg]",
  },
];

export function Help() {
  return (
    <section id="help" className="section bg-sage-light/70">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">what I can do</p>
          <h2 className="h2 text-balance">Here&apos;s What I Can Take Off Your Plate.</h2>
          <Squiggle className="mx-auto mt-4 h-3 w-40 text-peach-deep" />
          <div className="mt-7 space-y-3 text-lg text-charcoal-soft">
            <p>
              Everyone&apos;s situation is different. You might need help with one part of your job search, or you
              might want someone to support you throughout the entire process.
            </p>
            <p className="font-medium text-forest-dark">Here&apos;s where I can help.</p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-x-8 md:gap-y-8">
          {items.map(({ title, body, note, Icon, tone, iconTone, shape, offset, tilt }, i) => (
            <Reveal key={title} delay={(i % 2) * 0.1} className={offset}>
              <article
                className={`group relative h-full p-7 shadow-soft transition duration-500 hover:-translate-y-1 hover:rotate-0 hover:shadow-lift sm:p-9 ${tone} ${shape} ${tilt}`}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <span
                    className={`grid h-16 w-16 shrink-0 place-items-center rounded-[58%_42%_52%_48%/50%_58%_42%_50%] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105 ${iconTone}`}
                  >
                    <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="mt-2 rotate-3 text-right font-hand text-xl leading-5 text-forest-soft sm:text-2xl sm:leading-6">
                    {note}
                  </span>
                </div>
                <h3 className="mb-2.5 font-serif text-2xl font-semibold leading-snug">{title}</h3>
                <p className="text-charcoal-soft">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-16 max-w-2xl">
          <div className="rounded-[2rem] border-2 border-dashed border-forest/30 bg-cream/70 px-7 py-6 text-center sm:px-10">
            <p className="font-hand text-2xl font-bold text-forest sm:text-3xl">One honest note</p>
            <p className="mt-2 text-charcoal-soft">
              I can&apos;t promise you a job, an interview, or a certain salary. Nobody honestly can. What I can promise
              is that I&apos;ll be straight with you and do my best to support you at every step.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
