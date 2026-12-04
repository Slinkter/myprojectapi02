import { Shimmer } from "@/shared/ui";

export function PostListSkeleton() {
  return (
    <div aria-hidden="true" className="grid gap-4 sm:grid-cols-2">
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="glass relative h-36 overflow-hidden rounded-3xl p-5">
          <Shimmer />
          <div className="mb-4 h-5 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mb-2 h-4 w-full rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
        </div>
      ))}
    </div>
  );
}
