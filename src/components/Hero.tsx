"use client";

import { motion } from "framer-motion";
import { Coffee } from "lucide-react";
import { chatHref } from "@/config/site";
import { BlobShape, CurvyArrow, Sparkle, Squiggle } from "./Doodles";
import { CozyArt } from "./CozyArt";
import { SmartLink } from "./SmartLink";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-8 sm:pb-28 sm:pt-14 lg:pt-16">
      {/* soft natural background */}
      <BlobShape className="pointer-events-none absolute -left-40 -top-32 h-[34rem] w-[34rem] text-sage/70" />
      <BlobShape className="pointer-events-none absolute -right-48 top-40 h-[30rem] w-[30rem] rotate-90 text-peach/50" />
      <Sparkle className="pointer-events-none absolute left-[46%] top-24 hidden h-6 w-6 text-peach-deep lg:block" />

      <div className="wrap relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-5 font-hand text-3xl font-bold text-forest-soft sm:text-4xl"
          >
            Hey there, I&apos;m Eric!{" "}
            <span className="inline-block origin-[70%_70%] animate-wave" aria-hidden="true">
              👋
            </span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="text-balance font-serif text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-[4.1rem]"
          >
            Let&apos;s Figure Out Your Next Career Move{" "}
            <span className="relative inline-block whitespace-nowrap">
              Together.
              <Squiggle className="absolute -bottom-2 left-0 h-3 w-full text-peach-deep sm:-bottom-3" />
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mt-8 max-w-xl space-y-4 text-lg text-charcoal-soft sm:text-xl sm:leading-8"
          >
            <p>
              Looking for a new job? Thinking about getting into IT? Or maybe you&apos;re just not sure where to
              start.
            </p>
            <p>
              Whatever your situation is, I&apos;d love to get to know you and see how I can help. I&apos;ve spent the
              past four years helping people navigate their careers, and I believe having the right person by your
              side can make a real difference.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-9"
          >
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <SmartLink href={chatHref()} className="btn-primary">
                <Coffee className="h-5 w-5" aria-hidden="true" />
                Let&apos;s Have a Chat
              </SmartLink>
              <a href="#about" className="btn-soft">
                Get to Know Me
              </a>
            </div>
            <p className="mt-5 font-hand text-2xl text-forest-soft">
              No pressure, no commitment. Just a friendly conversation.
            </p>
          </motion.div>
        </div>

        {/* illustration (no photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-md lg:max-w-none lg:pl-8"
        >
          <div className="relative">
            <div className="blob-b absolute -inset-4 -rotate-6 bg-peach sm:-inset-5" aria-hidden="true" />
            <div className="blob-c absolute -inset-2 rotate-3 bg-sage-deep/70" aria-hidden="true" />
            <div className="blob-a relative aspect-[4/5] overflow-hidden border-[6px] border-white bg-sage shadow-lift">
              <CozyArt className="absolute inset-0 h-full w-full" />
            </div>

            {/* handwritten annotation */}
            <div className="absolute -left-2 -top-9 flex rotate-[-7deg] items-start gap-1 sm:-left-10 sm:-top-10" aria-hidden="true">
              <p className="mt-0 max-w-[9rem] text-center font-hand text-2xl font-bold leading-6 text-forest sm:text-[1.7rem] sm:leading-7">
                come as you are
              </p>
              <CurvyArrow className="mt-5 h-12 w-14 -scale-x-100 rotate-[20deg] text-forest-soft sm:h-14 sm:w-16" />
            </div>

            {/* little sticky note */}
            <div
              className="animate-float absolute -bottom-6 -right-2 max-w-[11rem] rounded-2xl bg-white px-4 py-3 text-center font-hand text-xl leading-6 text-forest shadow-soft [--r:3deg] sm:-right-6 sm:text-2xl sm:leading-7"
              style={{ transform: "rotate(3deg)" }}
            >
              you&apos;ll talk to me, not a team
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

