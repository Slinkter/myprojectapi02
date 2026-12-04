# 02 — Estrategia AI-First y AI-Augmented

**Proyecto:** `myprojectapi02` (UserApp Pro)  
**Disciplina:** Arquitectura de Software  
**Fecha:** 2026-12-02  
**Nota de alcance:** Todo componente backend/BFF o integración LLM en este documento se marca como **`[PROPUESTA]`**, ya que el repositorio actual es una SPA estática en React + Vite desplegada en GitHub Pages (`vite.config.js:8`, `.github/workflows/deploy.yml:53-58`) sin backend propio.

---

## 1. Principio Arquitectónico Innegociable: Frontera BFF / Edge Proxy

En la arquitectura actual (`As-Is`), `myprojectapi02` ejecuta todas las peticiones directamente desde el navegador hacia `https://jsonplaceholder.typicode.com` mediante `fetchFromApi` (`src/shared/api/api-client.js:102,114`), y las variables `VITE_*` definidas en `.env` son empaquetadas en claro dentro del bundle de Vite (`dist/`).

> **Regla de Seguridad Crítica:** **NUNCA** almacenar ni consumir llaves de API de proveedores LLM (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`) desde el frontend Vite (`VITE_*`). Cualquier capacidad AI-First **debe** atravesar una frontera **BFF (Backend-for-Frontend) o Edge Proxy `[PROPUESTA]`** desplegada en Cloudflare Workers, Vercel Edge Functions o AWS API Gateway + Lambda.

### Responsabilidades de la Frontera BFF / Edge Proxy `[PROPUESTA]`
1. **Custodia de Secretos:** Inyección de credenciales LLM exclusivamente en variables de entorno del servidor.
2. **Validación y Guardrails:** Validación de entrada/salida con **Zod** (reutilizando contratos compartidos) para prevenir *prompt injection* y respuestas malformadas.
3. **Control de Costos y Abuso:** Rate limiting por IP/sesión, cuotas de tokens y caché semántico o por `(userId, promptVersion)`.
4. **Streaming:** Soporte de Server-Sent Events (SSE) o ReadableStream hacia `fetchFromApi` para respuestas progresivas sin bloquear la UI.

---

## 2. Roadmap AI-First por Horizontes

### Horizonte 1 (H1): Asistencia Contextual de Lectura (0–3 meses) `[PROPUESTA]`
Capacidades de solo lectura sobre las entidades existentes (`User` y `Post`) sin alterar el modelo de persistencia:
- **Resumen Ejecutivo de Publicaciones (`POST /api/ai/summarize-posts`):** Dado un `userId`, el BFF obtiene los posts (o recibe IDs validados), genera un resumen estructurado (temas clave, tono, palabras clave) y devuelve JSON validado por Zod.
- **Búsqueda Semántica / Fuzzy Asistida:** Extender `src/entities/user/domain/search-engine.js` para tolerar errores tipográficos locales (sin LLM, p. ej. distancia de Levenshtein sobre `cachedUsersByUsername`) como paso previo determinista antes de consultar sugerencias semánticas en el BFF.
- **Integración FSD:** Nueva feature `src/features/ai-insights/` consumiendo `shared/api/ai-client.js` (apuntando a `VITE_BFF_BASE_URL`, nunca directamente al proveedor LLM).

### Horizonte 2 (H2): Flujos Agénticos Acotados y Tool Calling (3–6 meses) `[PROPUESTA]`
- **Asistente de Directorio con Tool Calling:** Un endpoint `POST /api/ai/assistant` en el BFF que expone herramientas de solo lectura (`searchUserByUsername`, `getUserPosts`, `filterUsersByCity`) sobre el catálogo de usuarios.
- **Structured Outputs:** Respuestas tipadas con esquemas Zod para renderizar tarjetas interactivas (`UserProfile`, `PostList`) dentro de un panel lateral (`uiSlice` en `src/app/store/uiSlice.js`, actualmente vacío).
- **Observabilidad:** Trazabilidad de latencia, tokens consumidos y tasa de rechazo de esquema Zod por request ID.

### Horizonte 3 (H3): Personalización, RAG y Operaciones Multi-Canal (6–12 meses) `[PROPUESTA]`
- **Indexación Vectorial (RAG):** Indexar publicaciones y perfiles corporativos en base vectorial gestionada por el BFF para consultas cruzadas entre múltiples usuarios ("¿Qué usuarios de la ciudad X publicaron sobre Y?").
- **Evaluación Continua (Evals):** Suite automatizada en CI que mide precisión de extracción, latencia P95 y tasa de alucinación sobre un dataset dorado antes de promover cambios de prompts.

---

## 3. Matriz de Riesgos y Mitigaciones AI-First `[PROPUESTA]`

| Riesgo | Severidad | Mitigación Arquitectónica |
| :--- | :---: | :--- |
| Exposición de API keys LLM en bundle Vite | **Crítico** | Prohibir `VITE_*_API_KEY`; todo tráfico LLM pasa por BFF/Edge Proxy. |
| Alucinación de datos de usuario/posts | **Alto** | *Grounding* estricto: el BFF inyecta solo datos validados por `UserSchema`/`PostSchema` y exige citas de `post.id`. |
| Abuso de cuota / DoS financiero | **Alto** | Rate limiting en Edge, `max_tokens` acotado, caché por `userId` y `AbortController` propagado desde UI. |
| Respuestas LLM incompatibles con UI | **Medio** | Validación con `validateSchema` (`src/shared/lib/schemas/validation.util.js`) + fallback determinista en `StateBoundary`. |

---

## 4. Estrategia AI-Augmented (SDLC del Equipo de Ingeniería)

A diferencia de las capacidades AI-First del producto, el flujo **AI-Augmented** optimiza el ciclo de desarrollo sobre `myprojectapi02` manteniendo control humano y *quality gates* deterministas:

| Etapa SDLC | Práctica AI-Augmented | Control / Quality Gate Existente o Recomendado |
| :--- | :--- | :--- |
| **Especificación y Diseño** | Generación de ADRs, contratos Zod y diagramas Mermaid sincronizados con `src/`. | Revisión humana contra reglas FSD (sin imports cruzados entre `entities/`). |
| **Implementación** | Uso de `CLAUDE.md` como contexto vivo del repo; generación asistida de hooks/mappers con JSDoc alineado. | `pnpm lint` (`--max-warnings 0` en `package.json:9`) + verificación de ausencia de `console.log("[DEBUG: ...")`. |
| **Testing** | Generación de casos borde para `search-engine.js`, mappers Zod y hooks usando `src/test/test-utils.jsx`. | `pnpm test` (Vitest) + cobertura mínima por capa. |
| **Seguridad y Release** | Triaje asistido de advisories (`pnpm audit --prod`) y generación de notas de release desde Conventional Commits. | Pipeline CI (`.github/workflows/deploy.yml`): `security-audit` → `build-and-test` → `deploy`. |
