/**
 * Everything personal lives here, so you only have to change it in one place.
 *
 * You can edit the values below directly, or set the matching environment
 * variables (see .env.example) in Vercel without touching the code.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://careerfriend.life").replace(/\/$/, "");

export const siteConfig = {
  brand: "CareerFriend",
  name: "Eric",
  domain: "careerfriend.life",
  url: siteUrl,
  tagline: "A little support can make a big difference.",
  copyrightYear: 2026,

  seo: {
    title: "CareerFriend | Hey, I'm Eric — Let's Talk About Your Career",
    description:
      "Thinking about a new job or getting into IT? I'm Eric, an independent technology professional offering personalized career guidance, job search assistance, interview preparation, and ongoing technical support.",
  },

  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "ericho@careerfriend.life",
    /**
     * Your scheduling page (Calendly, Cal.com, Google Calendar appointment page...).
     * Left empty, every "chat" button opens a friendly pre-written email instead,
     * so nothing on the site is ever a dead link.
     */
    bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
    /** Shown under the email on the contact card. Display format, any style works. */
    phone: process.env.NEXT_PUBLIC_PHONE || "+1 908 589 5991",
    /** Hidden on the site while empty. */
    linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  },
} as const;

const enc = encodeURIComponent;

/** mailto: link with a pre-written subject and a friendly starter message. */
export function mailtoHref(subject = "Hello Eric!", body?: string) {
  const text =
    body ??
    "Hi Eric,\n\nI found your site and wanted to say hello. Here's a little about me and what I'm looking for:\n\n";
  return `mailto:${siteConfig.contact.email}?subject=${enc(subject)}&body=${enc(text)}`;
}

/** Where "Let's Have a Chat" buttons go: booking page if set, otherwise email. */
export function chatHref() {
  return (
    siteConfig.contact.bookingUrl ||
    mailtoHref(
      "Let's have a chat",
      "Hi Eric,\n\nI'd love to set up a quick chat. Here are a few times that usually work for me:\n\n",
    )
  );
}

export const hasBookingUrl = Boolean(siteConfig.contact.bookingUrl);
export const hasLinkedin = Boolean(siteConfig.contact.linkedinUrl);

export const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "A Little About Me", href: "#about", id: "about" },
  { label: "How I Can Help", href: "#help", id: "help" },
  { label: "Working Together", href: "#together", id: "together" },
  { label: "Questions", href: "#questions", id: "questions" },
] as const;
