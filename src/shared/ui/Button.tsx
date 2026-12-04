import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";
import { Spinner } from "./Spinner";

const VARIANTS = {
  primary: "bg-primary text-on-primary shadow-lg enabled:hover:bg-primary-hover",
  secondary: "bg-secondary text-on-secondary enabled:hover:bg-secondary-hover",
  danger: "bg-danger text-on-danger enabled:hover:bg-danger-hover",
  ghost: "bg-transparent text-content enabled:hover:bg-secondary enabled:hover:text-on-secondary",
} as const;

const SIZES = {
  md: "min-h-12 w-full px-8 py-2.5 sm:w-auto",
  icon: "h-11 w-11 shrink-0",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  /** Nombre accesible mientras se muestra el indicador de carga. */
  loadingLabel?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  loadingLabel,
  children,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      aria-busy={isLoading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-control font-bold transition-all",
        "enabled:active:scale-95 disabled:cursor-not-allowed disabled:bg-disabled disabled:text-on-disabled",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <>
          <Spinner className="h-5 w-5 border-2 border-current/30 border-t-current" />
          <span className="sr-only">{loadingLabel}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
