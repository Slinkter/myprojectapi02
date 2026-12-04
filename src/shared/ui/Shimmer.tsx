import { cn } from "../lib/cn";

/** Brillo animado para esqueletos. El contenedor debe ser `relative overflow-hidden`. */
export function Shimmer({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-surface/30 to-transparent",
        className,
      )}
    />
  );
}
