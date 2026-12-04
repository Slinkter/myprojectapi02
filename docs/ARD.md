# Documento de requisitos de arquitectura (ARD)

Versión 3.1.0 · 2026-12-04

## 1. Objetivo
Una SPA pequeña que sirva de referencia: fácil de entender, de probar y de copiar a otros proyectos.

## 2. Alcance
Incluye: búsqueda por ID o nombre de usuario, perfil, publicaciones y tema claro/oscuro.
Excluye: autenticación, escritura de datos, backend propio y navegación entre varias páginas.

## 3. Atributos de calidad

| ID | Atributo | Requisito | Cómo se verifica |
| --- | --- | --- | --- |
| AQ-1 | Modularidad | Dependencias solo hacia abajo | `pnpm lint` (`no-restricted-imports`) |
| AQ-2 | Reutilización | `shared/` sin dominio ni textos | Compila copiado de forma aislada |
| AQ-3 | Testabilidad | Infraestructura sustituible sin `vi.mock` | Tests con `HttpClient` falso |
| AQ-4 | Resiliencia | Timeout, cancelación y errores tipados | Tests de `createHttpClient` y `createAsyncResource` |
| AQ-5 | Accesibilidad | Un `main`, un `h1`, teclado completo | Tests de página y revisión manual |
| AQ-6 | Seguridad | CSP en producción, sin vulnerabilidades altas | Build y `pnpm audit --prod` en CI |
| AQ-7 | Tipado | TypeScript estricto | `pnpm typecheck` |

## 4. Restricciones
Hosting estático en GitHub Pages bajo `/myprojectapi02/` (sin cabeceras HTTP propias). API externa de solo lectura con usuarios 1 a 10.

## 5. Vistas

### Contexto
```mermaid
flowchart LR
  persona([Persona]) --> spa[SPA UserApp Pro]
  spa -->|HTTPS GET| api[(JSONPlaceholder)]
  pages[GitHub Pages] -->|sirve| spa
```

### Capas
```mermaid
flowchart TB
  app --> pages --> widgets --> features --> entities --> shared
```

### Carga de un perfil
```mermaid
sequenceDiagram
  participant P as UserSearchPage
  participant H as useUserProfile
  participant R as userProfileResource
  participant Repo as Repositorios
  participant API
  P->>H: search(query)
  H->>R: load(query) (cancela la anterior)
  R->>Repo: loadProfile
  Repo->>API: GET users/:id y posts?userId=:id
  API-->>Repo: JSON
  Repo-->>R: entidades validadas con Zod
  R-->>P: status + profile
```

## 6. Riesgos

| Riesgo | Mitigación |
| --- | --- |
| La API pública cambia o cae | Validación en el borde, estados de error y reintento |
| La búsqueda por nombre descarga todo el listado | Aceptable con 10 usuarios; con más datos, pedir filtrado al servidor |
| Sin pruebas de extremo a extremo | Pendiente declarado en [TEST_PLAN](TEST_PLAN.md) |

Decisiones: [`adr/`](adr/).
