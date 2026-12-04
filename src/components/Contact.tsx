import { CalendarHeart, Mail, Phone } from "lucide-react";
import { chatHref, hasBookingUrl, hasLinkedin, mailtoHref, siteConfig } from "@/config/site";
import { CopyEmail } from "./CopyEmail";
import { Heart, Sparkle } from "./Doodles";
import { LinkedinIcon } from "./Icons";
import { CozyArt } from "./CozyArt";
import { Reveal } from "./Reveal";
import { Signature } from "./Signature";
import { SmartLink } from "./SmartLink";

export function Contact() {
  const { email, phone, linkedinUrl } = siteConfig.contact;
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, "")}`;

  return (
    <section id="contact" className="px-3 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16">
      <div className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-sage px-6 py-14 sm:rounded-[3.5rem] sm:px-14 sm:py-20">
        <div className="blob-a pointer-events-none absolute -right-24 -top-28 h-80 w-80 bg-peach/70" aria-hidden="true" />
        <div className="blob-c pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 bg-white/40" aria-hidden="true" />
        <Sparkle className="pointer-events-none absolute left-10 top-10 hidden h-7 w-7 text-peach-deep sm:block" />

        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow mb-3 !text-forest">say hi</p>
            <h2 className="h2 text-balance">So, Tell Me a Little About Yourself.</h2>

            <div className="mt-6 max-w-xl space-y-4 text-lg text-charcoal">
              <p>
                Maybe you&apos;re actively looking for a job. Maybe you&apos;re curious about getting into IT. Or maybe
                you just want to explore what&apos;s possible.
              </p>
              <p>Whatever brought you here, I&apos;d love to hear from you.</p>
              <p>Let&apos;s start with a friendly conversation and see where it takes us.</p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <SmartLink href={chatHref()} className="btn-primary">
                Let&apos;s Have a Chat <span aria-hidden="true">☕</span>
              </SmartLink>
              <a href={mailtoHref()} className="btn-soft">
                Send Me a Message
              </a>
            </div>
            <p className="mt-5 font-hand text-2xl text-forest">
              No pressure. No obligation. Just two people getting to know each other.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
            <div className="rounded-[2.5rem] bg-cream/90 p-7 text-center shadow-lift sm:p-8">
              <div className="relative mx-auto w-40 sm:w-44">
                <div className="blob-a relative aspect-[4/5] overflow-hidden border-4 border-white bg-sage shadow-soft">
                  <CozyArt className="absolute inset-0 h-full w-full" />
                </div>
                <Heart className="absolute -right-1 -top-1 h-8 w-8 rotate-12 text-peach-deep" />
              </div>

              <div className="mt-5">
                <Signature />
              </div>

              <ul className="mt-6 space-y-3 text-left text-[0.95rem]">
                <li className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl bg-sage-light px-4 py-3">
                  <a href={mailtoHref()} className="flex min-w-0 items-center gap-3 font-semibold text-forest-dark hover:underline">
                    <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="break-all">{email}</span>
                  </a>
                  <CopyEmail email={email} />
                </li>
                <li>
                  <a
                    href={phoneHref}
                    className="flex items-center gap-3 rounded-2xl bg-sage-light px-4 py-3 font-semibold text-forest-dark transition hover:bg-sage"
                  >
                    <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                </li>
                <li>
                  <SmartLink
                    href={chatHref()}
                    className="flex items-center gap-3 rounded-2xl bg-peach-light px-4 py-3 font-semibold text-forest-dark transition hover:bg-peach"
                  >
                    <CalendarHeart className="h-5 w-5 shrink-0" aria-hidden="true" />
                    {hasBookingUrl ? "Pick a time that works for you" : "Suggest a time by email"}
                  </SmartLink>
                </li>
                {hasLinkedin && (
                  <li>
                    <SmartLink
                      href={linkedinUrl}
                      className="flex items-center gap-3 rounded-2xl bg-sage-light px-4 py-3 font-semibold text-forest-dark transition hover:bg-sage"
                    >
                      <LinkedinIcon className="h-5 w-5 shrink-0" />
                      Connect with me on LinkedIn
                    </SmartLink>
                  </li>
                )}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

