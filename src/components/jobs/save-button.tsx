"use client";

import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import { useJobs } from "@/store/jobs-store";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Tip } from "@/components/ui/tooltip";

interface SaveButtonProps {
  jobId: string;
  /** "icon" is the compact card control; "button" is the labeled details control. */
  variant?: "icon" | "button";
  className?: string;
}

export function SaveButton({ jobId, variant = "icon", className }: SaveButtonProps) {
  const { isSaved, toggleSaved, hydrated } = useJobs();
  const { toast } = useToast();
  const saved = hydrated && isSaved(jobId);

  const onClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nowSaved = toggleSaved(jobId);
    toast({ title: nowSaved ? "Job saved" : "Removed from saved", tone: nowSaved ? "success" : "info" });
  };

  if (variant === "button") {
    return (
      <Button variant="outline" onClick={onClick} aria-pressed={saved} className={className}>
        <Bookmark className={cn("h-4 w-4", saved && "fill-primary text-primary")} aria-hidden="true" />
        {saved ? "Saved" : "Save"}
      </Button>
    );
  }

  return (
    <Tip label={saved ? "Remove from saved" : "Save job"}>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={saved}
        aria-label={saved ? "Remove from saved jobs" : "Save job"}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
          saved && "text-primary",
          className,
        )}
      >
        <Bookmark className={cn("h-[18px] w-[18px]", saved && "fill-primary")} aria-hidden="true" />
      </button>
    </Tip>
  );
}
