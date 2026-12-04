import type { ReactNode } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { cn } from "../lib/cn";

interface NotFoundStateProps {
  title: string;
  children?: ReactNode;
  className?: string;
}

export function NotFoundState({ title, children, className }: NotFoundStateProps) {
  return (
    <div role="status" className={cn("glass animate-in fade-in zoom-in-95 rounded-3xl p-10 text-center duration-300", className)}>
      <MagnifyingGlassIcon aria-hidden="true" className="mx-auto mb-4 h-14 w-14 text-slate-500 dark:text-slate-400" />
      <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
      <div className="space-y-2 leading-relaxed text-slate-700 dark:text-slate-300">{children}</div>
    </div>
  );
}
