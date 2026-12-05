import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#2558AC" />
      <path
        d="M21.2 11.6A7.2 7.2 0 1 0 21.2 20.4"
        fill="none"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="23.6" cy="16" r="2.1" fill="#fff" />
    </svg>
  );
}

export function Logo({ href = "/", className, compact }: { href?: string; className?: string; compact?: boolean }) {
  return (
    <Link href={href} className={cn("flex items-center gap-2 rounded-md", className)} aria-label="CareerFriend home">
      <LogoMark />
      <span className={cn("text-[19px] font-bold tracking-tight text-primary", compact && "sr-only")}>
        Career<span className="text-foreground">Friend</span>
      </span>
    </Link>
  );
}
