import { Shimmer, Skeleton } from "@/shared/ui";

export function PostListSkeleton() {
  return (
    <div aria-hidden="true" className="grid gap-4 sm:grid-cols-2">
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="glass relative h-36 overflow-hidden rounded-card p-5">
          <Shimmer />
          <Skeleton className="mb-4 h-5 w-3/4" />
          <Skeleton className="mb-2 w-full" />
          <Skeleton className="w-2/3" />
        </div>
      ))}
    </div>
  );
}
