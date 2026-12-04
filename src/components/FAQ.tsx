"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import { Squiggle } from "./Doodles";
import { faqs } from "@/config/faqs";


function Item({ q, a, index, open, onToggle }: { q: string; a: string; index: number; open: boolean; onToggle: () => void }) {
  const uid = useId();
  const buttonId = `${uid}-button`;
  const panelId = `${uid}-panel`;

  return (
    <Reveal delay={Math.min(index, 3) * 0.04}>
      <div
        className={`rounded-[1.75rem] border transition-colors duration-300 ${
          open ? "border-forest/20 bg-white shadow-soft" : "border-sage bg-white/60 hover:bg-white"
        }`}
      >
        <h3 className="font-sans text-base font-normal">
          <button
            id={buttonId}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
            className="flex w-full items-center justify-between gap-4 rounded-[1.75rem] px-6 py-5 text-left font-serif text-lg font-semibold leading-snug text-forest-dark sm:px-8 sm:text-xl"
          >
            <span>{q}</span>
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 ${
                open ? "rotate-45 bg-forest text-white" : "bg-sage text-forest"
              }`}
              aria-hidden="true"
            >
              <Plus className="h-5 w-5" />
            </span>
          </button>
        </h3>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="px-6 pb-6 pr-16 text-charcoal-soft sm:px-8 sm:pb-7">{a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="questions" className="section">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-3">ask away</p>
          <h2 className="h2 text-balance">You Might Be Wondering...</h2>
          <Squiggle className="mt-4 h-3 w-36 text-peach-deep" />
          <p className="mt-6 max-w-sm text-charcoal-soft">
            Don&apos;t see your question here? That&apos;s okay. Just ask me directly, and I&apos;ll happily answer.
          </p>
        </Reveal>

        <div className="space-y-3.5">
          {faqs.map((f, i) => (
            <Item
              key={f.q}
              index={i}
              {...f}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


