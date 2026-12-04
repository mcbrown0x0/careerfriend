"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, siteConfig } from "@/config/site";

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className="group flex items-center gap-2.5 rounded-full py-1 pr-2"
      aria-label={`${siteConfig.brand} — back to the top`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-[46%_54%_50%_50%/54%_46%_54%_46%] bg-forest text-cream transition-transform duration-500 group-hover:rotate-12">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M12 20c-6-3.500-8-7-7-10.500C6 6 9.500 5.500 12 8.500c2.500-3 6-2.500 7 1 1 3.500-1 7-7 10.500z" fill="currentColor" />
        </svg>
      </span>
      <span className="font-serif text-xl font-semibold tracking-tight text-forest-dark">
        {siteConfig.brand}
        <span className="text-peach-deep">.</span>
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Shadow once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const ids = navItems.map((n) => n.id);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Escape closes the menu, focus returns to the button; lock page scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-cream/90 shadow-[0_1px_0_rgba(52,87,71,0.08)] backdrop-blur-md"
          : "bg-cream/0"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Logo onClick={close} />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={active === item.id ? "true" : undefined}
              className={`rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors lg:px-4 ${
                active === item.id
                  ? "bg-sage text-forest-dark"
                  : "text-charcoal-soft hover:bg-sage-light hover:text-forest-dark"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn-primary hidden !px-5 !py-2.5 text-[0.95rem] min-[480px]:inline-flex">
            Say Hello <span aria-hidden="true">👋</span>
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full bg-sage text-forest-dark transition hover:bg-sage-deep md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-cream md:hidden"
          >
            <nav aria-label="Mobile" className="wrap flex flex-col gap-1 py-6">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={close}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`rounded-2xl px-5 py-4 font-serif text-2xl ${
                    active === item.id ? "bg-sage text-forest-dark" : "text-forest-dark hover:bg-sage-light"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a href="#contact" onClick={close} className="btn-primary mt-4 self-start">
                Say Hello <span aria-hidden="true">👋</span>
              </a>
              <p className="mt-6 px-5 font-hand text-2xl text-forest-soft">Glad you stopped by!</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
