import type { ElementType } from "react";
import { cn } from "../lib/cn";
import { Text } from "./Typography";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ElementType;
  className?: string;
}

export function EmptyState({ title, description, icon: Icon, className }: EmptyStateProps) {
  return (
    <div className={cn("glass flex flex-col items-center justify-center gap-4 rounded-card p-10 text-center", className)}>
      {Icon && (
        <span className="rounded-full bg-secondary p-4">
          <Icon className="h-12 w-12 text-on-secondary" aria-hidden="true" />
        </span>
      )}
      <Text tone="muted" className="font-semibold">{title}</Text>
      {description && <Text tone="muted" size="sm">{description}</Text>}
    </div>
  );
}
