import type { ReactNode } from "react";
import { cn } from "../lib/cn";

interface NotFoundStateProps {
  title: string;
  children?: ReactNode;
  className?: string;
}

export function NotFoundState({ title, children, className }: NotFoundStateProps) {
  return (
    <div role="status" className={cn("glass animate-in fade-in zoom-in-95 rounded-3xl p-10 text-center duration-300", className)}>
      <span aria-hidden="true" className="mb-4 block text-5xl">🔍</span>
      <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
      <div className="space-y-2 leading-relaxed text-slate-700 dark:text-slate-300">{children}</div>
    </div>
  );
}
