import { cn } from "../lib/cn";

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-blue-600", className)}
    />
  );
}
