import { cn } from "../lib/cn";

/** Bloque de relleno para estados de carga; la forma se define con `className`. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("h-4 rounded-control bg-skeleton", className)} />;
}
