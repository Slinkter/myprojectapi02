# Brief del trabajo (6 bloques)

Reutilizable en otras sesiones o proyectos: sustituye el contenido de cada bloque.

## 1. Contexto
SPA React 18 + Redux Toolkit + Tailwind 4 + Zod + Vitest, con Feature-Sliced Design. CI roto desde el 2 de diciembre de 2026 (pnpm 9 frente a un `pnpm-workspace.yaml` sin `packages`; detrás, `zod` 4.3.6 vulnerable). Auditoría en `docs/audit/` con 81 hallazgos. `entities/user` acoplada a `post`, doble fetch, doble mapeo y documentación duplicada.

## 2. Usuario (rol y destinatario)
Dueño del repositorio, que quiere una base profesional y reutilizable. El agente actúa como arquitecto y desarrollador frontend senior.

## 3. Tarea
Cerrar CI y hallazgos críticos y altos; migrar a TypeScript; refactorizar con SOLID y DRY y nombres estándar; dejar `src/shared` copiable; crear la documentación de software; registrar el avance por fases.

## 4. Restricciones
Un solo repo; commits convencionales; lint con 0 warnings; imports solo hacia abajo en FSD; consultar documentación actual antes de usar librerías; revisar cada `SKILL.md` antes de activarlo; sin push ni PR sin confirmación.

## 5. Resultado final
`lint`, `typecheck`, `test`, `build` y `audit --prod` en verde; documentación consolidada; progreso al 100 %; `docs/audit/STATUS.md` con cada hallazgo y su evidencia.

## 6. Limitaciones
Fuera de alcance: E2E/Playwright, accesibilidad automatizada, Husky/commitlint, estrategia de IA, router y ESLint 9. El CI y el sitio publicado solo se verifican tras el push. Cambiar la fuente de GitHub Pages es un paso manual del dueño.
