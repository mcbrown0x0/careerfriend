import { chatHref, hasLinkedin, mailtoHref, siteConfig } from "@/config/site";
import { SmartLink } from "./SmartLink";

export function Footer() {
  const { linkedinUrl } = siteConfig.contact;
  const link = "rounded px-1 underline decoration-peach-deep decoration-2 underline-offset-4 transition hover:text-forest-dark hover:decoration-forest";

  return (
    <footer className="border-t border-sage bg-cream">
      <div className="wrap flex flex-col gap-8 py-10 sm:py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-2xl font-semibold text-forest-dark">
            {siteConfig.brand}
            <span className="text-peach-deep">.</span>
          </p>
          <p className="mt-1 text-charcoal-soft">{siteConfig.tagline}</p>
          <p className="mt-3 font-hand text-2xl text-forest-soft">Made with care by {siteConfig.name}.</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-charcoal-soft">
          <a href={mailtoHref()} className={link}>
            Email
          </a>
          {hasLinkedin && (
            <SmartLink href={linkedinUrl} className={link}>
              LinkedIn
            </SmartLink>
          )}
          <SmartLink href={chatHref()} className={link}>
            Booking
          </SmartLink>
          <a href="/privacy" className={link}>
            Privacy Policy
          </a>
        </nav>
      </div>
      <div className="border-t border-sage/70">
        <p className="wrap py-5 text-sm text-charcoal-soft">
          © {siteConfig.copyrightYear} {siteConfig.brand}.
        </p>
      </div>
    </footer>
  );
}

