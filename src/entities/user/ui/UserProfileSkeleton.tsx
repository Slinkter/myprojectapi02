import { Shimmer } from "@/shared/ui";

export function UserProfileSkeleton() {
  return (
    <div aria-hidden="true" className="glass relative overflow-hidden rounded-3xl">
      <Shimmer />
      <div className="flex h-32 items-center gap-4 bg-slate-200 p-6 dark:bg-slate-800">
        <div className="h-16 w-16 rounded-full bg-slate-300 dark:bg-slate-700" />
        <div className="flex-1 space-y-2">
          <div className="h-6 w-1/3 rounded bg-slate-300 dark:bg-slate-700" />
          <div className="h-4 w-1/4 rounded bg-slate-300 dark:bg-slate-700" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="h-10 rounded bg-slate-200 dark:bg-slate-800" />
        ))}
      </div>
    </div>
  );
}
