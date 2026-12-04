import type { ElementType } from "react";
import { Label, PrimaryText, SecondaryText, TextLink } from "@/shared/ui";

interface ContactFieldProps {
  icon: ElementType;
  label: string;
  value: string;
  detail?: string;
  href?: string;
  /** Aviso para lectores de pantalla; si se indica, el enlace abre otra pestaña. */
  newTabHint?: string;
}

export function ContactField({ icon: Icon, label, value, detail, href, newTabHint }: ContactFieldProps) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <span className="shrink-0 rounded-control bg-accent-solid p-2 shadow-sm">
        <Icon className="h-5 w-5 text-on-accent" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <Label>{label}</Label>
        {href ? (
          <TextLink href={href} newTabHint={newTabHint}>
            {value}
          </TextLink>
        ) : (
          <PrimaryText>{value}</PrimaryText>
        )}
        {detail && <SecondaryText>{detail}</SecondaryText>}
      </div>
    </div>
  );
}
