import { Heart, Leaf, ListChecks, MessageCircle, ShieldCheck, UserRound, type LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";
import { Sparkle } from "./Doodles";

const values: { label: string; Icon: LucideIcon; tone: string; tilt: string; nudge: string }[] = [
  { label: "Open and honest communication", Icon: MessageCircle, tone: "bg-cream text-forest-dark", tilt: "-rotate-1", nudge: "" },
  { label: "Respect for your personal circumstances", Icon: Heart, tone: "bg-peach text-forest-dark", tilt: "rotate-1", nudge: "sm:ml-8" },
  { label: "Direct, one-on-one support", Icon: UserRound, tone: "bg-sage text-forest-dark", tilt: "-rotate-[0.5deg]", nudge: "sm:ml-2" },
  { label: "Mutual trust", Icon: ShieldCheck, tone: "bg-cream text-forest-dark", tilt: "rotate-[1.2deg]", nudge: "sm:ml-10" },
  { label: "Clear expectations", Icon: ListChecks, tone: "bg-peach text-forest-dark", tilt: "-rotate-1", nudge: "" },
  { label: "Long-term collaboration", Icon: Leaf, tone: "bg-sage text-forest-dark", tilt: "rotate-[0.8deg]", nudge: "sm:ml-6" },
];

export function Values() {
  return (
    <section id="values" className="px-3 py-10 sm:px-6 sm:py-16">
      <div className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-forest px-6 py-16 text-cream sm:rounded-[3.5rem] sm:px-14 sm:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-forest-soft/30" aria-hidden="true" />
        <div className="blob-b pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 bg-forest-dark/60" aria-hidden="true" />
        <Sparkle className="pointer-events-none absolute right-10 top-12 hidden h-8 w-8 text-peach sm:block" />

        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <p className="mb-3 font-hand text-2xl text-peach sm:text-3xl">the heart of it</p>
            <h2 className="text-balance font-serif text-3xl font-semibold leading-[1.15] !text-cream sm:text-4xl md:text-[2.75rem]">
              Good Relationships Come First.
            </h2>
            <div className="mt-7 max-w-xl space-y-4 text-lg text-cream/90">
              <p>For me, working together is about more than simply finding a job.</p>
              <p>
                It&apos;s about building a relationship where we can communicate openly, understand each
                other&apos;s expectations, and work toward a common goal.
              </p>
              <p>
                I believe the best collaborations come from mutual trust, honest conversations, and genuine
                commitment.
              </p>
            </div>
          </Reveal>

          <ul className="flex flex-col gap-3.5">
            {values.map(({ label, Icon, tone, tilt, nudge }, i) => (
              <Reveal as="li" key={label} delay={i * 0.06} x={20} className={nudge}>
                <div
                  className={`inline-flex max-w-full items-center gap-3 rounded-full py-2.5 pl-3 pr-6 text-base font-semibold shadow-soft sm:text-lg ${tone} ${tilt}`}
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/70">
                    <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  {label}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

