import { Shimmer, Skeleton } from "@/shared/ui";

export function UserProfileSkeleton() {
  return (
    <div aria-hidden="true" className="glass relative overflow-hidden rounded-card">
      <Shimmer />
      <div className="flex h-32 items-center gap-4 p-6">
        <Skeleton className="h-16 w-16 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="w-1/4" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <Skeleton key={item} className="h-10" />
        ))}
      </div>
    </div>
  );
}
