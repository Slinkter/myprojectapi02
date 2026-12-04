import { cn } from "../lib/cn";

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block h-8 w-8 animate-spin rounded-full border-4 border-line border-t-accent", className)}
    />
  );
}
