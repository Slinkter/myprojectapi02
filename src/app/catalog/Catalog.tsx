import type { ReactNode } from "react";
import { InboxIcon, PlusIcon } from "@heroicons/react/24/outline";
import {
  Button,
  Card,
  EmptyState,
  ErrorState,
  Heading,
  Input,
  Label,
  NotFoundState,
  PrimaryText,
  SecondaryText,
  Shimmer,
  Skeleton,
  Spinner,
  Text,
  TextLink,
  ThemeToggleButton,
  type ButtonVariant,
} from "@/shared/ui";

/** Catálogo del design system. Solo se sirve en desarrollo; no entra en el build. */

const COLOR_TOKENS = [
  "canvas", "surface", "line", "line-control", "line-danger", "content", "content-muted",
  "primary", "secondary", "danger", "danger-content", "accent", "accent-solid",
  "focus", "skeleton", "disabled", "brand-from", "brand-via", "brand-to",
];

const BUTTON_VARIANTS: ButtonVariant[] = ["primary", "secondary", "danger", "ghost"];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <Heading level={2}>{title}</Heading>
      {children}
    </section>
  );
}

export function Catalog() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-12 px-4 py-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Heading level={1} size="display">Design system</Heading>
        <ThemeToggleButton toLightLabel="Cambiar a modo claro" toDarkLabel="Cambiar a modo oscuro" />
      </header>

      <Section title="Colores">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {COLOR_TOKENS.map((token) => (
            <li key={token} className="glass overflow-hidden rounded-control">
              <div className="h-14 border-b border-line" style={{ background: `var(--ds-${token})` }} />
              <code className="block break-words p-2 text-xs">{token}</code>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Tipografía">
        <Heading level={3} size="display">display</Heading>
        <Heading level={3} size="xl">xl</Heading>
        <Heading level={3} size="lg">lg</Heading>
        <Heading level={3} size="md">md</Heading>
        <Text size="lg">Texto lg</Text>
        <Text>Texto base</Text>
        <Text tone="muted" size="sm">Texto secundario sm</Text>
        <Text tone="danger">Texto de error</Text>
        <div>
          <Label>Etiqueta</Label>
          <PrimaryText>Dato principal</PrimaryText>
          <SecondaryText>Detalle</SecondaryText>
          <TextLink href="https://example.com" newTabHint="(se abre en una pestaña nueva)">Enlace</TextLink>
        </div>
      </Section>

      <Section title="Botones">
        <div className="flex flex-wrap items-center gap-3">
          {BUTTON_VARIANTS.map((variant) => (
            <Button key={variant} variant={variant}>{variant}</Button>
          ))}
          <Button disabled>deshabilitado</Button>
          <Button isLoading loadingLabel="Cargando">cargando</Button>
          <Button size="icon" variant="secondary" aria-label="Añadir">
            <PlusIcon className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
      </Section>

      <Section title="Campos">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input name="normal" aria-label="Campo normal" placeholder="Normal" />
          <Input name="error" aria-label="Campo con error" defaultValue="99" hasError />
        </div>
      </Section>

      <Section title="Superficies y carga">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="p-5"><Text>Card</Text></Card>
          <Card className="relative p-5">
            <Shimmer />
            <Skeleton className="mb-3 w-3/4" />
            <Skeleton className="w-1/2" />
          </Card>
        </div>
        <Spinner />
      </Section>

      <Section title="Estados">
        <EmptyState icon={InboxIcon} title="Sin elementos" description="Descripción opcional." />
        <NotFoundState title="No encontrado"><p>Contenido libre.</p></NotFoundState>
        <ErrorState title="Algo salió mal" message="Mensaje de error." retryLabel="Reintentar" onRetry={() => {}} />
      </Section>
    </main>
  );
}
