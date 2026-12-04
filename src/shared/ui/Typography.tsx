import type { ReactNode } from "react";
import { cn } from "../lib/cn";

interface TextProps {
  children: ReactNode;
  className?: string;
}

const HEADING_SIZES = {
  display: "text-display font-extrabold leading-tight tracking-tight",
  xl: "text-2xl font-black leading-tight tracking-tight",
  lg: "text-xl font-bold",
  md: "text-base font-bold",
} as const;

type HeadingProps = TextProps & {
  /** Nivel semántico; el aspecto se elige aparte con `size`. */
  level: 1 | 2 | 3;
  size?: keyof typeof HEADING_SIZES;
  id?: string;
};

export function Heading({ level, size = "xl", className, children, id }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag id={id} className={cn("break-words text-content", HEADING_SIZES[size], className)}>
      {children}
    </Tag>
  );
}

const TEXT_TONES = {
  default: "text-content",
  muted: "text-content-muted",
  danger: "text-danger-content",
} as const;

const TEXT_SIZES = { sm: "text-sm", base: "text-base", lg: "text-lg" } as const;

type BodyTextProps = TextProps & {
  tone?: keyof typeof TEXT_TONES;
  size?: keyof typeof TEXT_SIZES;
};

export function Text({ tone = "default", size = "base", className, children }: BodyTextProps) {
  // El tamaño va primero: si fuera después, tailwind-merge descartaría el interlineado.
  return <p className={cn(TEXT_SIZES[size], "leading-relaxed", TEXT_TONES[tone], className)}>{children}</p>;
}

export function Label({ children, className }: TextProps) {
  return (
    <p className={cn("mb-0.5 text-xs font-bold uppercase tracking-wider text-content-muted", className)}>{children}</p>
  );
}

export function PrimaryText({ children, className }: TextProps) {
  return <p className={cn("break-words font-bold leading-relaxed text-content", className)}>{children}</p>;
}

export function SecondaryText({ children, className }: TextProps) {
  return <p className={cn("mt-0.5 break-words text-sm italic leading-tight text-content-muted", className)}>{children}</p>;
}
