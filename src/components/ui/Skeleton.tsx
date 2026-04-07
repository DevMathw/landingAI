import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn("rounded-lg shimmer", className)}
      style={{ backgroundColor: "var(--bg-subtle)" }}
    />
  );
}

export function HeroSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex justify-center">
        <Skeleton className="h-6 w-36 rounded-full" />
      </div>
      <div className="space-y-3 text-center">
        <Skeleton className="h-12 w-3/4 mx-auto" />
        <Skeleton className="h-12 w-1/2 mx-auto" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-5/6" />
        <Skeleton className="h-5 w-4/6" />
      </div>
      <div className="flex gap-3 justify-center">
        <Skeleton className="h-10 w-32 rounded-xl" />
        <Skeleton className="h-10 w-28 rounded-xl" />
      </div>
      <div className="flex justify-center">
        <Skeleton className="h-4 w-72" />
      </div>
    </div>
  );
}

export function FeatureCardSkeleton() {
  return (
    <div className="rounded-2xl border p-6 space-y-4" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-card)" }}>
      <Skeleton className="h-10 w-10 rounded-xl" />
      <Skeleton className="h-5 w-2/3" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
      </div>
    </div>
  );
}

export function CTASkeleton() {
  return (
    <div className="space-y-6 text-center animate-pulse">
      <div className="space-y-3">
        <Skeleton className="h-10 w-3/4 mx-auto" />
        <Skeleton className="h-10 w-1/2 mx-auto" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-5 w-2/3 mx-auto" />
        <Skeleton className="h-5 w-1/2 mx-auto" />
      </div>
      <div className="flex gap-3 justify-center">
        <Skeleton className="h-12 w-36 rounded-xl" />
        <Skeleton className="h-12 w-28 rounded-xl" />
      </div>
      <Skeleton className="h-4 w-80 mx-auto" />
    </div>
  );
}
