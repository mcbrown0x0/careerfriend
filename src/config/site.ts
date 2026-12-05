export const siteConfig = {
  name: "CareerFriend",
  domain: "careerfriend.life",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://careerfriend.life").replace(/\/$/, ""),
  description:
    "Search jobs from across the web and from employers on CareerFriend, all in one place. Career support is available too.",
  /** Shown wherever the mockup needs to be clear about its data. */
  demoNotice:
    "CareerFriend is a design mockup. Every job, company, person, and application shown here is fictional demonstration data, and nothing you submit is sent anywhere.",
  /** Display year in the footer. */
  copyrightYear: 2026,
} as const;

export const seekerNav = [
  { label: "Home", href: "/" },
  { label: "Find Jobs", href: "/jobs" },
  { label: "Career Support", href: "/career-support" },
] as const;

export const employerNav = [
  { label: "Dashboard", href: "/employers/dashboard" },
  { label: "Jobs", href: "/employers/jobs" },
  { label: "Candidates", href: "/employers/applicants" },
  { label: "Messages", href: "/employers/messages" },
] as const;

/** Page size for "Load more" in job lists. */
export const JOBS_PAGE_SIZE = 15;
