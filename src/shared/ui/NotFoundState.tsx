import type { ReactNode } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { cn } from "../lib/cn";
import { Heading } from "./Typography";

interface NotFoundStateProps {
  title: string;
  children?: ReactNode;
  className?: string;
}

export function NotFoundState({ title, children, className }: NotFoundStateProps) {
  return (
    <div role="status" className={cn("glass animate-in fade-in zoom-in-95 rounded-card p-10 text-center duration-300", className)}>
      <MagnifyingGlassIcon aria-hidden="true" className="mx-auto mb-4 h-14 w-14 text-content-muted" />
      <Heading level={2} className="mb-4">{title}</Heading>
      <div className="space-y-2 leading-relaxed text-content-muted">{children}</div>
    </div>
  );
}
