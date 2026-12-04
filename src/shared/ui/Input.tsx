import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";

type InputProps = ComponentPropsWithoutRef<"input"> & { hasError?: boolean };

export function Input({ hasError = false, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={hasError}
      className={cn(
        "min-h-12 w-full rounded-xl border-2 bg-white/90 px-4 py-2.5 font-medium text-slate-800 transition-colors",
        "placeholder:text-slate-500 dark:bg-slate-800/90 dark:text-slate-100 dark:placeholder:text-slate-400",
        hasError ? "border-red-600" : "border-slate-300 focus:border-blue-600 dark:border-slate-600 dark:focus:border-blue-400",
        className,
      )}
      {...props}
    />
  );
}
