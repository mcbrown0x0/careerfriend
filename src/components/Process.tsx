"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Coffee, Compass, Footprints, KeyRound, MessageCircleHeart, type LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";
import { Squiggle } from "./Doodles";

const steps: {
  n: string;
  title: string;
  body: string;
  note: string;
  Icon: LucideIcon;
  blob: string;
  iconTone: string;
}[] = [
  {
    n: "01",
    title: "Let's Get to Know Each Other",
    body: "We'll start with a relaxed conversation about your background, your current situation, and what you're hoping to achieve.",
    note: "coffee is optional, but encouraged",
    Icon: Coffee,
    blob: "blob-a bg-peach",
    iconTone: "text-forest-dark",
  },
  {
    n: "02",
    title: "Figure Out a Plan",
    body: "Together, we'll explore potential career paths and decide what kind of support would be most useful for you.",
    note: "no wrong answers here",
    Icon: Compass,
    blob: "blob-b bg-sage",
    iconTone: "text-forest",
  },
  {
    n: "03",
    title: "Get Things Moving",
    body: "I'll help you prepare your resume, improve your profiles, and start pursuing suitable opportunities.",
    note: "one small step at a time",
    Icon: Footprints,
    blob: "blob-c bg-peach",
    iconTone: "text-forest-dark",
  },
  {
    n: "04",
    title: "Work Through the Hiring Process",
    body: "I'll help you prepare for interviews and guide you through the different stages of hiring and onboarding.",
    note: "deep breath, I've got your back",
    Icon: KeyRound,
    blob: "blob-a bg-sage",
    iconTone: "text-forest",
  },
  {
    n: "05",
    title: "Stay Connected",
    body: "If we decide to continue working together after you get hired, we can agree on a transparent arrangement for ongoing technical support and professional development.",
    note: "friends keep in touch",
    Icon: MessageCircleHeart,
    blob: "blob-b bg-peach",
    iconTone: "text-forest-dark",
  },
];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 65%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.4 });

  return (
    <section id="together" className="section relative overflow-hidden">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">how it goes</p>
          <h2 className="h2 text-balance">Nothing Complicated. Just One Step at a Time.</h2>
          <Squiggle className="mx-auto mt-4 h-3 w-40 text-peach-deep" />
        </Reveal>

        <ol ref={ref} className="relative mt-16 space-y-10 md:space-y-6">
          {/* the gentle connecting line */}
          <div
            className="pointer-events-none absolute bottom-6 left-[1.45rem] top-6 w-0 border-l-[3px] border-dashed border-sage-deep md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          <motion.div
            className="pointer-events-none absolute bottom-6 left-[1.45rem] top-6 w-[3px] origin-top rounded-full bg-forest/70 md:left-1/2 md:-ml-[1.5px]"
            style={{ scaleY: grow }}
            aria-hidden="true"
          />

          {steps.map(({ n, title, body, note, Icon, blob, iconTone }, i) => {
            const cardRight = i % 2 === 1;
            return (
              <li
                key={n}
                className="relative grid grid-cols-[3rem_1fr] items-center gap-x-5 md:grid-cols-[1fr_4rem_1fr] md:gap-x-8"
              >
                {/* node */}
                <div className="relative z-10 col-start-1 row-start-1 md:col-start-2">
                  <span className="grid h-12 w-12 place-items-center rounded-full border-4 border-cream bg-forest font-serif text-base font-semibold text-cream shadow-soft md:h-14 md:w-14 md:text-lg">
                    {n}
                  </span>
                </div>

                {/* card */}
                <Reveal
                  x={cardRight ? 28 : -28}
                  className={`col-start-2 row-start-1 ${
                    cardRight ? "md:col-start-3" : "md:col-start-1"
                  } ${cardRight ? "md:ml-4" : "md:mr-4"}`}
                >
                  <div className="rounded-[2rem] border border-sage bg-white p-6 shadow-soft sm:p-8">
                    <p className="font-hand text-2xl font-bold leading-none text-forest-soft">Step {n}</p>
                    <h3 className="mb-2 mt-2 font-serif text-2xl font-semibold leading-snug">{title}</h3>
                    <p className="text-charcoal-soft">{body}</p>
                    <p className="mt-4 rotate-[-1.5deg] font-hand text-xl text-forest-soft md:hidden">{note}</p>
                  </div>
                </Reveal>

                {/* friendly illustration on the other side */}
                <Reveal
                  delay={0.15}
                  className={`row-start-1 hidden items-center gap-4 md:flex ${
                    cardRight
                      ? "md:col-start-1 md:flex-row-reverse md:justify-start md:text-right"
                      : "md:col-start-3 md:justify-start"
                  }`}
                >
                  <span className={`grid h-24 w-24 shrink-0 place-items-center ${blob}`} aria-hidden="true">
                    <Icon className={`h-10 w-10 ${iconTone}`} strokeWidth={1.6} />
                  </span>
                  <span className="max-w-[10rem] -rotate-2 font-hand text-2xl leading-6 text-forest-soft" aria-hidden="true">
                    {note}
                  </span>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
