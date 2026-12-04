# Convenciones

## Nombres

| Elemento | Estilo | Ejemplo |
| --- | --- | --- |
| Componente, tipo, clase y su archivo | PascalCase | `UserProfileCard.tsx` |
| Función, variable y archivo de módulo | camelCase | `createHttpClient.ts` |
| Hook | `useX` | `useUserProfile.ts` |
| Constante global | UPPER_SNAKE | `SEARCH_LIMITS` |
| Carpeta | kebab-case | `user-profile/` |
| Booleano | `is`, `has`, `can` | `hasError` |
| Manejador / prop de evento | `handleX` / `onX` | `handleSubmit`, `onSearch` |
| Fábrica | `createX` | `createUserRepository` |
| Conversión externa → dominio | `toX` | `toUser` |

## Capas (FSD)
`app → pages → widgets → features → entities → shared`. Entre capas se usa `@/` y el `index.ts` del slice; dentro del slice, rutas relativas.

## Principios
- Una razón de cambio por módulo; la infraestructura entra por interfaces (SOLID).
- Antes de duplicar, buscar en `shared/` (DRY). No abstraer con un solo uso previsible.
- Textos visibles en `texts.ts` del slice; `shared/ui` los recibe por props.
- Sin `console.log`; solo `console.error` en límites de error.
- Clases condicionales con `cn()`.
- Commits convencionales; `pnpm check` en verde.
