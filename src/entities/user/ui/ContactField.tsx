import type { ElementType } from "react";
import { Label, PrimaryText, SecondaryText } from "@/shared/ui";

interface ContactFieldProps {
  icon: ElementType;
  label: string;
  value: string;
  detail?: string;
  href?: string;
}

export function ContactField({ icon: Icon, label, value, detail, href }: ContactFieldProps) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <span className="shrink-0 rounded-xl bg-blue-700 p-2 shadow-sm">
        <Icon className="h-5 w-5 text-white" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <Label>{label}</Label>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="block break-words font-bold leading-relaxed text-blue-700 hover:underline dark:text-blue-300"
          >
            {value}
          </a>
        ) : (
          <PrimaryText>{value}</PrimaryText>
        )}
        {detail && <SecondaryText>{detail}</SecondaryText>}
      </div>
    </div>
  );
}
