import type { Company } from "@/types/job";
import { cn } from "@/lib/utils";

const sizes = {
  sm: "h-8 w-8 rounded-md text-[11px]",
  md: "h-10 w-10 rounded-md text-xs",
  lg: "h-14 w-14 rounded-lg text-base",
} as const;

/** Initials tile used in place of a logo image (no real brand assets are used). */
export function CompanyLogo({ company, size = "md", className }: { company: Company; size?: keyof typeof sizes; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex shrink-0 items-center justify-center font-bold tracking-tight text-white", sizes[size], className)}
      style={{ backgroundColor: company.color }}
    >
      {company.initials}
    </span>
  );
}
