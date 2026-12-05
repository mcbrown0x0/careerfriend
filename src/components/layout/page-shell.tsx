import { cn } from "@/lib/utils";

export function PageShell({
  title,
  description,
  actions,
  children,
  width = "max-w-[1200px]",
  className,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  width?: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full px-3 py-5 sm:px-5 sm:py-8", width, className)}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-[28px]">{title}</h1>
          {description && <p className="mt-1 max-w-2xl text-[15px] text-muted-foreground">{description}</p>}
        </div>
        {actions}
      </div>
      {children}
    </div>
  );
}

export function Panel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-lg border border-border bg-white p-5", className)} {...props} />;
}
