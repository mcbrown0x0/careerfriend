import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[12px] font-medium leading-4",
  {
    variants: {
      variant: {
        neutral: "bg-secondary text-foreground/80",
        success: "bg-success text-success-foreground",
        primary: "bg-primary/10 text-primary",
        outline: "border border-border bg-white text-muted-foreground",
        warning: "bg-amber-100 text-amber-900",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
