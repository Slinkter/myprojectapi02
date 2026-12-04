import type { ReactNode } from "react";
import { cn } from "../lib/cn";

interface TextProps {
  children: ReactNode;
  className?: string;
}

export function Label({ children, className }: TextProps) {
  return (
    <p className={cn("mb-0.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300", className)}>
      {children}
    </p>
  );
}

export function PrimaryText({ children, className }: TextProps) {
  return <p className={cn("break-words font-bold leading-relaxed text-slate-900 dark:text-white", className)}>{children}</p>;
}

export function SecondaryText({ children, className }: TextProps) {
  return (
    <p className={cn("mt-0.5 break-words text-sm italic leading-tight text-slate-600 dark:text-slate-300", className)}>
      {children}
    </p>
  );
}
