import type { JobBanner } from "@/types/job";
import { cn } from "@/lib/utils";

interface StatusRibbonProps {
  banner: JobBanner;
  corner?: "left" | "right";
  className?: string;
}

/**
 * Compact corner ribbon. Clipped by the parent's `overflow-hidden` so only the
 * corner triangle shows — content should leave that corner empty (extra padding).
 */
export function StatusRibbon({ banner, corner = "right", className }: StatusRibbonProps) {
  const isLeft = corner === "left";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-[1] h-16 w-16 overflow-hidden",
        isLeft ? "left-0 top-0" : "right-0 top-0",
        className,
      )}
    >
      <span
        className={cn(
          "absolute block w-[6.75rem] py-[2px] text-center text-[8px] font-bold uppercase leading-tight tracking-wide shadow-sm",
          isLeft ? "left-[-1.4rem] top-[0.65rem] -rotate-45" : "right-[-1.4rem] top-[0.65rem] rotate-45",
        )}
        style={{ backgroundColor: banner.background, color: banner.foreground }}
      >
        {banner.headline}
      </span>
    </div>
  );
}
