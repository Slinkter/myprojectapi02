# Reporte Experto de Ciberseguridad — Auditoría 360° (`myprojectapi02`)

**Disciplina:** Seguridad / Ciberseguridad  
**Alcance:** Frontend SPA (React + Vite), capa de red y validación (Zod), secretos/variables de entorno, cabeceras/CSP (GitHub Pages), pipeline CI/CD y Threat Model `[PROPUESTA]` para futuro BFF/Edge proxy.  
**Restricción:** Solo lectura sobre código fuente y configuración; evidencia verificada directamente en los archivos del repositorio y en la salida de Fase 1 (`pnpm audit --prod`).

---

## 1. Resumen Ejecutivo y Conteo de Hallazgos

La aplicación `myprojectapi02` es una SPA estática desplegada en GitHub Pages que consume la API pública `JSONPlaceholder` sin autenticación ni manejo de sesiones. No se detectaron secretos expuestos ni vectores directos de XSS mediante `dangerouslySetInnerHTML`, `innerHTML` o `eval()`, y los enlaces externos en `UserProfile.jsx` ya incluyen `rel="noopener noreferrer"`.

Sin embargo, existen **9 hallazgos** relevantes concentrados en la cadena de suministro (`zod` con CVE/GHSA High y GitHub Actions fijadas por tag), la falta de defensa en profundidad en el navegador (ausencia de CSP) y el endurecimiento del pipeline CI/CD (`persist-credentials: true`, `git push --force`, ausencia de `permissions` restrictivos y omisión de `pnpm lint`).

| Severidad | Cantidad | IDs |
| :--- | :---: | :--- |
| **Crítico** | **0** | — |
| **Alto** | **4** | `SEC-01`, `SEC-02`, `SEC-03`, `SEC-04` |
| **Medio** | **4** | `SEC-05`, `SEC-06`, `SEC-07`, `SEC-08` |
| **Bajo** | **1** | `SEC-09` |
| **Total** | **9** | — |

---

## 2. Catálogo de Hallazgos

### [SEC-01] Vulnerabilidad High en dependencia de producción `zod` (`GHSA-mrhx-c7xc-m3w5`)
- **Severidad:** Alto
- **Ubicación:** `package.json:27`
- **Evidencia:**
  - `package.json:27` declara `"zod": "^4.3.6"`.
  - En Fase 1, `pnpm audit --prod` (exit code `1`) reportó 1 vulnerabilidad **High** en `zod <4.6.6` (instalada `4.3.6`): *"Zod can exhaust memory while validating oversized constrained collections"* (`GHSA-mrhx-c7xc-m3w5`, corregida en `>=4.6.6`).
- **Impacto:** Riesgo de agotamiento de memoria (DoS en el cliente o en un futuro BFF Node.js) al validar colecciones grandes con restricciones.
- **Remediación:** Actualizar `zod` a `>=4.6.6` (`pnpm up zod@^4.6.6`) y verificar que `pnpm audit --prod --audit-level=high` retorne código `0`.

### [SEC-02] Ausencia de Content Security Policy (CSP) y cabeceras de seguridad
- **Severidad:** Alto
- **Ubicación:** `index.html:1-13`, `.github/workflows/deploy.yml:53-58`
- **Evidencia:**
  - `index.html:3-8` únicamente incluye `<meta charset="UTF-8" />`, `<link rel="icon" ... />`, `<meta name="viewport" ... />` y `<title>MyProjectApi02</title>`. No existe `<meta http-equiv="Content-Security-Policy" ...>` ni `<meta name="referrer" ...>`.
  - El despliegue se realiza como sitio estático en la rama `gh-pages` (`.github/workflows/deploy.yml:53-58`), donde GitHub Pages no permite configurar cabeceras HTTP personalizadas (`Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Permissions-Policy`, `CSP` con `frame-ancestors`).
- **Impacto:** Carencia de defensa en profundidad frente a inyección de scripts, carga de recursos no autorizados o exfiltración hacia orígenes externos.
- **Remediación:**
  1. Añadir en `index.html` una política `<meta http-equiv="Content-Security-Policy" ...>` restrictiva (`default-src 'self'; connect-src 'self' https://jsonplaceholder.typicode.com; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; base-uri 'self'; form-action 'self';`) y `<meta name="referrer" content="strict-origin-when-cross-origin" />`.
  2. Al migrar a un BFF/Edge proxy, emitir cabeceras HTTP completas incluyendo `frame-ancestors 'none'` (no soportada en `<meta>`).

### [SEC-03] GitHub Actions fijadas por tag mutable (`@v4`) en lugar de commit SHA
- **Severidad:** Alto
- **Ubicación:** `.github/workflows/deploy.yml:14,15,17,26,27,29,41,45,47`
- **Evidencia:**
  - Todas las acciones del workflow usan tags mayores mutables: `actions/checkout@v4` (líneas `14`, `26`, `41`), `pnpm/action-setup@v4` (líneas `15`, `27`, `45`) y `actions/setup-node@v4` (líneas `17`, `29`, `47`).
- **Impacto:** Exposición a ataques de cadena de suministro (supply-chain) si un tag de terceros es comprometido o reasignado.
- **Remediación:** Fijar todas las acciones mediante el hash SHA-1 completo de 40 caracteres del commit verificado, manteniendo la versión como comentario (ej. `actions/checkout@<sha> # v4`).

### [SEC-04] Permisos excesivos en CI/CD, `persist-credentials: true` y `git push --force`
- **Severidad:** Alto
- **Ubicación:** `.github/workflows/deploy.yml:11-58` (especialmente líneas `38-44`, `49-50`, `54`, `58`)
- **Evidencia:**
  - El workflow no define un bloque global restrictivo `permissions: {}` en la raíz; los jobs `security-audit` (línea `11`) y `build-and-test` (línea `22`) heredan los permisos por defecto del `GITHUB_TOKEN`.
  - El job `deploy` solicita `permissions: contents: write` (línea `39`) y configura `persist-credentials: true` en `actions/checkout@v4` (línea `44`) antes de ejecutar `pnpm install --frozen-lockfile` y `pnpm run build` (líneas `49-50`).
  - Finalmente ejecuta `git checkout gh-pages`, `git rm -rf .` (línea `54`) y `git push origin gh-pages --force` (línea `58`).
- **Impacto:** Cualquier script de ciclo de vida o plugin comprometido durante `pnpm install` / `pnpm run build` puede leer el `GITHUB_TOKEN` con permiso de escritura persistido en `.git/config`. Además, `git push --force` destruye el historial de despliegues.
- **Remediación:**
  1. Declarar `permissions: {}` a nivel raíz del workflow y `permissions: { contents: read }` en `security-audit` y `build-and-test`.
  2. Migrar el despliegue de GitHub Pages al flujo oficial `actions/upload-pages-artifact` + `actions/deploy-pages` (con `persist-credentials: false` en `checkout`, `pages: write` e `id-token: write` solo en el job de despliegue), eliminando `git rm -rf .` y `git push --force`.

### [SEC-05] Validación permisiva de `website` y `email` y construcción insegura de `href` en `UserProfile`
- **Severidad:** Medio
- **Ubicación:** `src/entities/user/ui/UserProfile.jsx:39-46`, `src/shared/lib/schemas/user.schema.js:11,13`, `src/entities/user/domain/user.mappers.js:49,51`
- **Evidencia:**
  - `UserProfile.jsx:40-42` renderiza:
    ```jsx
    href={label === "Email" ? `mailto:${value}` : `https://${value}`}
    target="_blank"
    rel="noopener noreferrer"
    ```
  - `UserSchema` define `email: z.string().email().or(z.string())` (`user.schema.js:11`), lo cual anula en la práctica la validación de formato de correo y acepta cualquier cadena.
  - `UserSchema` define `website: z.string()` (`user.schema.js:13`) sin validar formato de dominio/URL ni longitud máxima.
  - `user.mappers.js:49,51` asigna `"Unknown"` como valor por defecto, generando enlaces rotos `mailto:Unknown` o `https://Unknown`.
  - **Aspecto positivo verificado:** `UserProfile.jsx:42` sí incluye `rel="noopener noreferrer"`, evitando *reverse tabnabbing*, y el prefijo `https://` impide la ejecución directa de esquemas `javascript:` en `website`.
- **Impacto:** Posible inyección de parámetros en `mailto:` (ej. `?subject=...&body=...`), enlaces externos malformados o navegación hacia dominios inesperados si la API entrega datos corruptos o comprometidos.
- **Remediación:** Validar `email` estrictamente con `z.string().email().max(254)` (o degradar a texto plano sin enlace cuando no sea válido), validar `website` contra un regex de hostname seguro o `URL` con protocolo `http:`/`https:`, y no renderizar `<a>` cuando el valor sea `"Unknown"` o inválido.

### [SEC-06] Interpolación directa de parámetros en rutas de API y validación ausente en `api-client.js`
- **Severidad:** Medio
- **Ubicación:** `src/entities/user/api/user.api.js:34`, `src/entities/post/api/post.api.js:36`, `src/shared/api/api-client.js:102,134`
- **Evidencia:**
  - `user.api.js:34` construye `const endpoint = \`users/${id}\`;` sin `encodeURIComponent(id)` ni validación de tipo/formato en el adaptador.
  - `post.api.js:36` construye `posts?userId=${userId}` sin `encodeURIComponent(userId)`.
  - `api-client.js:102` concatena `${API_BASE_URL}/${endpoint}` y en la línea `134` retorna `await response.json()` sin validación de esquema en la frontera HTTP; la validación Zod ocurre posteriormente en `user.mappers.js:36` y `post.mappers.js:30`.
- **Impacto:** Si un llamador futuro pasa un `id` o `userId` no sanitizado fuera de `search-engine.js`, es posible alterar la ruta o inyectar parámetros de consulta (*parameter pollution*). Asimismo, los esquemas Zod (`user.schema.js`, `post.schema.js`) no imponen límites `.max()` en strings.
- **Remediación:** Aplicar `encodeURIComponent(String(id))` (o validar entero positivo) en `getUser` y `getPostsByUser`, soportar un parámetro opcional `schema` en `fetchFromApi` para validar en la frontera de red y añadir límites `.max()` razonables en `UserSchema` y `PostSchema`.

### [SEC-07] Ausencia de `pnpm lint` en el pipeline de CI/CD
- **Severidad:** Medio
- **Ubicación:** `.github/workflows/deploy.yml:22-33`, `package.json:9`
- **Evidencia:**
  - `package.json:9` define `"lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0"`.
  - El job `build-and-test` (`.github/workflows/deploy.yml:32-33`) ejecuta `pnpm build` y `pnpm test`, pero omite `pnpm lint`.
- **Impacto:** Pueden desplegarse cambios con advertencias o patrones inseguros detectables por ESLint sin bloqueo en CI.
- **Remediación:** Agregar `- run: pnpm lint` en el job `build-and-test` de `.github/workflows/deploy.yml`.

### [SEC-08] Logs `[DEBUG: ...]` activos en producción con volcado de datos en consola
- **Severidad:** Medio
- **Ubicación:** `src/entities/user/domain/user.mappers.js:33,37,39`, `src/entities/user/domain/search-engine.js:44,54,60`, `src/entities/user/services/user-service.js:62,76,77,81,87,88`
- **Evidencia:**
  - `user.mappers.js:33` imprime `console.log("[DEBUG: user-mappers] mapRawUser raw input:", raw)` y la línea `39` imprime errores completos de Zod.
  - `user-service.js:76-77,87-88` imprime `rawUser`, `rawPosts`, `mappedUser` y `mappedPosts`.
  - `search-engine.js:44,54,60` registra las consultas de búsqueda del usuario.
- **Impacto:** Aunque actualmente consume datos públicos de demostración, ante una migración a datos reales expondría PII (`email`, `address`, `phone`) e internals de validación en la consola del navegador.
- **Remediación:** Eliminar los `console.log("[DEBUG: ...")` o encapsularlos tras `import.meta.env.DEV` sin volcar objetos PII completos.

### [SEC-09] Desconexión entre `.env.example` (`VITE_API_BASE_URL`) y `API_BASE_URL` hardcodeada
- **Severidad:** Bajo
- **Ubicación:** `.env.example:11`, `src/shared/config/constants.js:9`
- **Evidencia:**
  - `.env.example:11` documenta `VITE_API_BASE_URL=https://jsonplaceholder.typicode.com`.
  - `src/shared/config/constants.js:9` define `export const API_BASE_URL = "https://jsonplaceholder.typicode.com";` sin leer `import.meta.env.VITE_API_BASE_URL`.
  - **Aspecto positivo verificado:** `.gitignore:19-25` excluye `.env` y `.env.*.local`, y no existen secretos en `.env.example` ni en el código fuente.
- **Impacto:** Confusión operativa al cambiar de entorno; la variable documentada no surte efecto y puede inducir errores si en el futuro se intenta configurar un BFF por entorno.
- **Remediación:** Leer `import.meta.env.VITE_API_BASE_URL || "https://jsonplaceholder.typicode.com"` en `constants.js` validando que el protocolo sea `https:` (o `http:` únicamente en `import.meta.env.DEV`).

---

## 3. Análisis por Eje Temático

### 3.1 OWASP Frontend Top Risks
- **XSS / DOM Injection:** React escapa automáticamente las interpolaciones en JSX (`UserProfile.jsx`, `PostList.jsx`). La búsqueda en `src/` e `index.html` confirmó **0 usos** de `dangerouslySetInnerHTML`, `innerHTML`, `eval()` o `new Function`.
- **Almacenamiento local:** `src/shared/hooks/useTheme.js:83,91,104,107` solo persiste `"light"` / `"dark"` bajo la clave `"theme"` en `localStorage`; no se almacenan tokens ni PII.
- **Enlaces externos:** `UserProfile.jsx:42` implementa `rel="noopener noreferrer"`, pero requiere endurecer `UserSchema` y la construcción de `href` (`SEC-05`).

### 3.2 Validación en la Frontera Zod y Cadena de Suministro
- La arquitectura aplica validación Zod en los mappers (`user.mappers.js`, `post.mappers.js`, `validation.util.js`), evitando que respuestas malformadas rompan la UI, aunque `fetchFromApi` (`api-client.js:134`) aún retorna JSON crudo sin validar en la frontera de red y las rutas en `user.api.js` / `post.api.js` carecen de `encodeURIComponent` (`SEC-06`).
- La dependencia `zod@^4.3.6` (`package.json:27`) debe actualizarse a `>=4.6.6` para cerrar `GHSA-mrhx-c7xc-m3w5` (`SEC-01`).

### 3.3 Secretos, Variables `VITE_*` y Cabeceras / CSP
- Toda variable `VITE_*` en Vite se incrusta en el bundle público del cliente: nunca deben colocarse claves privadas en variables `VITE_*`. Actualmente `.env.example` solo define `VITE_API_BASE_URL` (aunque desconectada de `constants.js`, `SEC-09`).
- Al hospedarse en GitHub Pages, es indispensable definir CSP y `referrer` mediante `<meta>` en `index.html` (`SEC-02`).

### 3.4 Hardening CI/CD (`.github/workflows/deploy.yml`)
- Requiere fijar acciones por SHA (`SEC-03`), aplicar principio de mínimo privilegio en `permissions`, eliminar `persist-credentials: true` y `git push --force` migrando a `actions/deploy-pages` (`SEC-04`), e incorporar `pnpm lint` (`SEC-07`).

---

## 4. `[PROPUESTA]` Threat Model AI para el Futuro BFF / Edge Proxy

> **Nota:** Esta sección es una propuesta arquitectónica preventiva (`[PROPUESTA]`) para cuando el proyecto evolucione de SPA estática contra `JSONPlaceholder` hacia un **BFF / Edge Proxy** (con o sin capacidades de IA para búsqueda semántica o resumen de publicaciones). No representa hallazgos del código actual.

### 4.1 Fronteras de Confianza y Activos
- **Fronteras de confianza:**
  1. `Browser SPA` $\leftrightarrow$ `Edge / BFF Proxy` (tráfico público no confiable).
  2. `Edge / BFF Proxy` $\leftrightarrow$ `Upstream REST API / Proveedor AI` (red de backend con credenciales privadas).
- **Activos críticos:** API keys de proveedores AI / backend (nunca en `VITE_*`), cuotas de consumo/tokens, integridad de respuestas JSON, disponibilidad del proxy y PII de usuarios si se conecta a una base real.

### 4.2 Amenazas (STRIDE + Riesgos AI) y Contramedidas
| Amenaza / Vector | Descripción del Riesgo | Mitigación Recomendada en BFF / Edge |
| :--- | :--- | :--- |
| **SSRF / Path Traversal** | Manipulación de `userId` o `endpoint` para forzar al BFF a consultar rutas internas o metadatos cloud. | Allowlist estricta de rutas (`/users/:id`, `/posts`), validación Zod de parámetros (`z.coerce.number().int().positive()`), uso de `encodeURIComponent` y bloqueo de redirecciones automáticas. |
| **Indirect Prompt Injection (AI)** | Si un futuro módulo AI resume `post.body` o `company.catchPhrase`, texto malicioso en la API upstream podría secuestrar el prompt del modelo. | Tratar todo contenido upstream como datos no confiables, separar instrucciones del sistema y datos mediante delimitadores claros, y validar/escapar la salida del modelo con Zod antes de enviarla a la SPA. |
| **DoS / Agotamiento de Memoria y Cuota** | Payloads JSON sobredimensionados (`GHSA-mrhx-c7xc-m3w5`) o ráfagas de peticiones desde la búsqueda en UI. | Actualizar `zod >=4.6.6`, limitar `Content-Length` en el BFF, aplicar rate limiting por IP/sesión en el Edge y caché con TTL corto. |
| **Fuga de Secretos y Cabeceras** | Exposición de tokens upstream en errores o ausencia de cabeceras HTTP en GitHub Pages. | Sanitizar errores antes de responder al cliente (no reenviar `stack` ni headers upstream), y emitir desde el Edge: `Content-Security-Policy` (con `frame-ancestors 'none'`), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff` y `Referrer-Policy: strict-origin-when-cross-origin`. |
