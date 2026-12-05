"use client";

import { Link2, Mail, Share2 } from "lucide-react";
import type { Job } from "@/types/job";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tip } from "@/components/ui/tooltip";

export function ShareMenu({ job, compact = false }: { job: Job; compact?: boolean }) {
  const { toast } = useToast();

  const url = () => `${window.location.origin}/jobs/${job.id}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      toast({ title: "Link copied" });
    } catch {
      toast({ title: "Couldn't copy the link", description: url(), tone: "info" });
    }
  };

  const email = () => {
    const subject = encodeURIComponent(`${job.title} at ${job.company.name}`);
    const body = encodeURIComponent(`Take a look at this job on CareerFriend (demo):\n${url()}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const trigger = compact ? (
    <Tip label="Share">
      <Button variant="outline" size="icon" className="h-11 w-11" aria-label="Share">
        <Share2 className="h-4 w-4" aria-hidden="true" />
      </Button>
    </Tip>
  ) : (
    <Button variant="outline" className="h-11">
      <Share2 className="h-4 w-4" aria-hidden="true" /> Share
    </Button>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem onSelect={copy}>
          <Link2 className="h-4 w-4" aria-hidden="true" /> Copy link
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={email}>
          <Mail className="h-4 w-4" aria-hidden="true" /> Share by email
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
