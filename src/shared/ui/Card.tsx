import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "../lib/cn";

type CardProps = ComponentPropsWithoutRef<"div"> & { as?: ElementType };

export function Card({ as: Component = "div", className, ...props }: CardProps) {
  return <Component className={cn("glass overflow-hidden rounded-card", className)} {...props} />;
}
