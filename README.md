# UserApp Pro

Buscador de usuarios con su perfil y publicaciones, sobre la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com). Sirve además como base reutilizable: React + TypeScript con Feature-Sliced Design y un núcleo `src/shared` copiable a otros proyectos.

## Stack

React 19 · TypeScript 6 · Vite 8 · Redux Toolkit 2 · Tailwind CSS 4 · Zod 4 · Vitest 5 · ESLint 10

## Inicio rápido

Requisitos: Node.js 22.22.2 o superior y pnpm (la versión está fijada en `packageManager`).

```bash
pnpm install
cp .env.example .env   # opcional
pnpm dev               # http://localhost:5173/myprojectapi02/
pnpm check             # lint + tipos + tests + build
```

## Estructura

```text
src/
  app/        arranque, store, composition root y estilos
  pages/      pantallas
  widgets/    composiciones de UI
  features/   casos de uso (buscar, cargar perfil)
  entities/   dominio (user, post)
  shared/     núcleo genérico: HTTP, recurso asíncrono, UI, hooks
  test/       pruebas
```

## Documentación

| Documento | Contenido |
| --- | --- |
| [ARD](docs/ARD.md) | Requisitos y vistas de arquitectura |
| [ADR](docs/adr/) | Decisiones y sus consecuencias |
| [Design system](docs/DESIGN_SYSTEM.md) | Tokens, componentes y catálogo |
| [SRS](docs/SRS.md) | Requisitos funcionales y no funcionales |
| [SDD](docs/SDD.md) | Diseño y contratos |
| [Convenciones](docs/CONVENTIONS.md) | Nombres, capas, estilo |
| [Reutilización](docs/REUSE.md) | Cómo llevar el núcleo a otro proyecto |
| [Desarrollo y deploy](docs/DEVELOPMENT.md) | Scripts, entorno, CI/CD |
| [Pruebas](docs/TEST_PLAN.md) | Estrategia y cobertura |
| [Seguridad](docs/SECURITY.md) | Controles y riesgos aceptados |
| [Plan y progreso](docs/plan/PROGRESS.md) | Fases del último ciclo |
| [Auditoría](docs/audit/STATUS.md) | Estado de cada hallazgo |
| [Cambios](CHANGELOG.md) | Historial de versiones |

## Licencia

[MIT](LICENSE)
