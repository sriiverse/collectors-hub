import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "text" | "circle";
}

export function Skeleton({ className, variant = "default", ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "shimmer rounded-xl",
        variant === "text" && "h-4 rounded-md",
        variant === "circle" && "rounded-full",
        className
      )}
      {...props}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-[hsl(var(--surface))]">
      <Skeleton className="h-48 w-full rounded-none" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-4 w-3/4" variant="text" />
        <Skeleton className="h-3 w-1/2" variant="text" />
        <div className="flex justify-between items-center pt-2">
          <Skeleton className="h-6 w-20" variant="text" />
          <Skeleton className="h-8 w-8" variant="circle" />
        </div>
      </div>
    </div>
  );
}

export function PostSkeleton() {
  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-[hsl(var(--surface))]">
      <div className="p-4 flex items-center gap-3">
        <Skeleton className="h-10 w-10 flex-shrink-0" variant="circle" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/3" variant="text" />
          <Skeleton className="h-3 w-1/4" variant="text" />
        </div>
      </div>
      <Skeleton className="h-64 w-full rounded-none" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-3 w-full" variant="text" />
        <Skeleton className="h-3 w-5/6" variant="text" />
        <Skeleton className="h-3 w-4/6" variant="text" />
        <div className="flex gap-4 pt-2">
          <Skeleton className="h-8 w-16" variant="text" />
          <Skeleton className="h-8 w-16" variant="text" />
        </div>
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-3 bg-[hsl(var(--surface))]">
      <Skeleton className="h-4 w-1/2" variant="text" />
      <Skeleton className="h-8 w-2/3" variant="text" />
      <Skeleton className="h-3 w-1/3" variant="text" />
    </div>
  );
}
