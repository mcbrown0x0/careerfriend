import { Skeleton } from "@/components/ui/skeleton";

export function JobCardSkeleton() {
  return (
    <div className="rounded-lg border border-border bg-white p-3.5" aria-hidden="true">
      <div className="flex gap-2.5">
        <Skeleton className="h-8 w-8" />
        <div className="flex-1 space-y-1.5">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3.5 w-1/2" />
          <Skeleton className="h-3.5 w-2/3" />
        </div>
      </div>
      <div className="mt-2.5 flex gap-1.5">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="mt-2.5 h-3.5 w-full" />
      <Skeleton className="mt-1 h-3.5 w-5/6" />
    </div>
  );
}

export function JobDetailsSkeleton() {
  return (
    <div className="space-y-3 p-4" aria-hidden="true">
      <div className="flex gap-3">
        <Skeleton className="h-10 w-10" />
        <div className="flex-1 space-y-1.5">
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-3.5 w-1/3" />
          <Skeleton className="h-3.5 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-11 w-44" />
      <Skeleton className="h-3.5 w-full" />
      <Skeleton className="h-3.5 w-full" />
      <Skeleton className="h-3.5 w-3/4" />
      <Skeleton className="h-28 w-full" />
    </div>
  );
}
