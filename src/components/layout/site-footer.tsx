"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const columns = [
  {
    title: "Job seekers",
    links: [
      { label: "Find jobs", href: "/jobs" },
      { label: "Saved jobs", href: "/saved-jobs" },
      { label: "Career Support", href: "/career-support" },
      { label: "Profile", href: "/profile" },
    ],
  },
  {
    title: "Employers",
    links: [
      { label: "Employer home", href: "/employers" },
      { label: "Post a Job", href: "/employers/post-job" },
      { label: "Dashboard", href: "/employers/dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Sign in", href: "/login" },
    ],
  },
];

export function SiteFooter() {
  const pathname = usePathname();
  // The jobs page fills the viewport on desktop, so the footer is dropped there.
  const hideOnDesktop = pathname === "/jobs";

  return (
    <footer className={cn("border-t border-border bg-white", hideOnDesktop && "lg:hidden")}>
      <div className="mx-auto grid w-full max-w-[1400px] gap-8 px-4 py-8 sm:px-5 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-[13px] leading-5 text-muted-foreground">{siteConfig.demoNotice}</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="mb-2 text-sm font-semibold">{col.title}</h2>
            <ul className="space-y-1.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground hover:text-primary hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-[1400px] px-4 py-3 text-xs text-muted-foreground sm:px-5">
          © {siteConfig.copyrightYear} {siteConfig.name}. Demonstration mockup. No real jobs, employers, or applications.
        </p>
      </div>
    </footer>
  );
}
