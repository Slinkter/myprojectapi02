import type { ElementType } from "react";
import { cn } from "../lib/cn";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ElementType;
  className?: string;
}

export function EmptyState({ title, description, icon: Icon, className }: EmptyStateProps) {
  return (
    <div className={cn("glass flex flex-col items-center justify-center gap-4 rounded-3xl p-10 text-center", className)}>
      {Icon && (
        <span className="rounded-full bg-slate-100 p-4 dark:bg-slate-800">
          <Icon className="h-12 w-12 text-slate-500 dark:text-slate-400" aria-hidden="true" />
        </span>
      )}
      <p className="font-semibold text-slate-700 dark:text-slate-200">{title}</p>
      {description && <p className="text-sm text-slate-600 dark:text-slate-300">{description}</p>}
    </div>
  );
}
