import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";

type InputProps = ComponentPropsWithoutRef<"input"> & { hasError?: boolean };

export function Input({ hasError = false, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={hasError}
      className={cn(
        "min-h-12 w-full rounded-control border-2 bg-surface px-4 py-2.5 font-medium text-content transition-colors",
        "placeholder:text-content-muted",
        hasError ? "border-line-danger" : "border-line-control focus:border-focus",
        className,
      )}
      {...props}
    />
  );
}
