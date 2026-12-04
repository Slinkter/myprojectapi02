# ADR-0007: Design system con tokens CSS y variantes sin librería

- Estado: aceptado (2026-12-04)
- Contexto: los colores estaban repetidos como clases de paleta y `shared/ui` dependía del CSS de la app.
- Decisión: tokens `--ds-*` expuestos con `@theme inline` en `shared/ui/styles`; variantes como mapas tipados con `cn()`; catálogo como segunda entrada HTML de desarrollo. Sin Storybook ni `class-variance-authority`.
- Consecuencias: `shared` se tematiza cambiando un archivo y el contraste se prueba en CI. El catálogo se mantiene a mano y no genera documentación por componente.
