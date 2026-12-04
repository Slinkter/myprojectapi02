import type { ReactNode } from "react";
import { cn } from "../lib/cn";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  /** Aviso para lectores de pantalla; si se indica, el enlace abre otra pestaña. */
  newTabHint?: string;
  className?: string;
}

/** Enlace en bloque con un área táctil de al menos 44 px de alto. */
export function TextLink({ href, children, newTabHint, className }: TextLinkProps) {
  return (
    <a
      href={href}
      target={newTabHint ? "_blank" : undefined}
      rel={newTabHint ? "noopener noreferrer" : undefined}
      className={cn("flex min-h-11 items-center break-all font-bold leading-relaxed text-accent hover:underline", className)}
    >
      {children}
      {newTabHint && (
        <>
          {" "}
          <span className="sr-only">{newTabHint}</span>
        </>
      )}
    </a>
  );
}
