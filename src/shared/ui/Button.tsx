import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";
import { Spinner } from "./Spinner";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  isLoading?: boolean;
  /** Nombre accesible mientras se muestra el indicador de carga. */
  loadingLabel?: string;
};

export function Button({ isLoading = false, loadingLabel, children, className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      aria-busy={isLoading}
      className={cn(
        "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-8 py-2.5 font-bold text-white shadow-lg transition-all",
        "hover:bg-slate-800 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500",
        "sm:w-auto dark:bg-blue-600 dark:hover:bg-blue-500 dark:disabled:bg-slate-800 dark:disabled:text-slate-400",
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <>
          <Spinner className="h-5 w-5 border-2" />
          <span className="sr-only">{loadingLabel}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
