# 05 — Diagramas de Arquitectura (Mermaid)

**Proyecto:** `myprojectapi02` (UserApp Pro)  
**Disciplina:** Arquitectura de Software  
**Fecha:** 2026-12-02  
**Convención:** Diagramas en Mermaid estándar (`flowchart TB` con `subgraph` estilo C4, `sequenceDiagram` y `erDiagram`).

---

## 1. Arquitectura Contenedores / Capas As-Is (Estilo C4 con `flowchart TB`)

Refleja el estado actual verificado en `src/`, incluyendo los acoplamientos reales detectados (`A-01`, `A-02`, `A-03`, `A-04`).

```mermaid
flowchart TB
  user["Usuario Final (Navegador)"]

  subgraph ghPages["Hosting Estático (GitHub Pages - /myprojectapi02/)"]
    subgraph spa["SPA React 18.3 + Vite 5.4 (myprojectapi02)"]
      pages["Pages: UserSearchPage.jsx"]
      widgets["Widgets: MainLayout.jsx, UserView.jsx"]
      features["Features: useUserSearch, SearchBar, useUserProfile"]
      store["Redux Toolkit Store: userSlice, postSlice, uiSlice (vacío)"]
      entitiesUser["Entities/User: user.thunks, user-service, search-engine, user.mappers, user.api"]
      entitiesPost["Entities/Post: post.slice, post.mappers, post.api"]
      shared["Shared: api-client (fetchFromApi), constants (URL hardcoded), schemas (Zod)"]
    end
  end

  extApi["API Externa (jsonplaceholder.typicode.com)"]

  user -->|"Interactúa UI"| pages
  pages --> widgets
  pages --> features
  widgets -->|"A-01: Re-dispara carga vía useUserProfile"| features
  features --> store
  features --> entitiesUser
  entitiesUser -->|"A-02: Import cruzado entre entidades"| entitiesPost
  entitiesUser --> shared
  entitiesPost --> shared
  shared -->|"HTTPS GET /users, /posts"| extApi
```

---

## 2. Arquitectura To-Be: FSD Limpio + Frontera BFF / Edge Proxy `[PROPUESTA]`

Muestra la separación recomendada: `UserSearchPage` como único orquestador, `entities/` desacopladas, lectura de `VITE_API_BASE_URL` y frontera BFF/Edge Proxy para futuras capacidades AI-First sin exponer credenciales en el cliente.

```mermaid
flowchart TB
  user["Usuario Final (Navegador)"]

  subgraph spaToBe["SPA React + Vite (Capas FSD Estrictas)"]
    pages["Pages: UserSearchPage (Orquestador único)"]
    widgets["Widgets: MainLayout, UserView (Solo lectura / Presentacional)"]
    features["Features: user-search, user-profile (Coordina User + Post), ai-insights [PROPUESTA]"]
    entities["Entities: user/ (model, api, mappers) | post/ (model, api, mappers) [Desacopladas]"]
    shared["Shared: api-client (VITE_API_BASE_URL), ui/, lib/"]
  end

  subgraph edgeBff["Frontera BFF / Edge Proxy [PROPUESTA]"]
    proxy["API Gateway / Edge Worker (Auth, Rate Limit, Zod Guardrails)"]
  end

  extApi["API REST Usuarios y Posts (JSONPlaceholder / Backend)"]
  llmApi["Proveedor LLM [PROPUESTA] (API Keys solo en servidor)"]

  user --> pages
  pages --> widgets
  pages --> features
  widgets -->|"Lee selectores createSelector"| features
  features --> entities
  entities --> shared
  shared -->|"HTTPS REST"| extApi
  shared -->|"HTTPS + SSE [PROPUESTA]"| proxy
  proxy -->|"Prompts sanitizados"| llmApi
```

---

## 3. Diagrama de Secuencia As-Is: Flujo de Búsqueda y Doble Carga (`A-01` y `A-03`)

Documenta la secuencia real observada al montar `UserSearchPage` (`src/pages/user-search/UserSearchPage.jsx:72-110`) y `UserView` (`src/widgets/user-view/UserView.jsx:28-29`).

```mermaid
sequenceDiagram
  autonumber
  actor U as Usuario
  participant P as UserSearchPage
  participant H1 as useUserSearch
  participant T as fetchUserAndPosts (Thunk)
  participant S as user-service
  participant API as user.api / post.api
  participant HTTP as fetchFromApi
  participant W as UserView + useUserProfile

  U->>P: Abre la aplicación
  P->>H1: useUserSearch(1)
  H1->>T: dispatch(fetchUsersList())
  H1->>T: dispatch(fetchUserAndPosts(1))
  T->>S: fetchUserProfileById(1)
  par Carga paralela
    S->>API: getUser(1)
    API->>HTTP: GET /users/1
    HTTP-->>API: JSON crudo
    API-->>S: mapRawUser(rawUser) [1er mapeo]
  and
    S->>API: getPostsByUser(1)
    API->>HTTP: GET /posts?userId=1
    HTTP-->>API: JSON crudo
    API-->>S: mapRawPosts(rawPosts) [1er mapeo]
  end
  S->>S: mapRawUser + mapRawPosts [2do mapeo redundante A-03]
  S-->>T: { user, posts }
  T-->>P: status = "succeeded"
  P->>W: Monta UserView(userId=1)
  Note over W: Hallazgo A-01: UserView vuelve a disparar fetchUserAndPosts(1)
  W->>T: dispatch(fetchUserAndPosts(1))
```

---

## 4. Diagrama de Secuencia To-Be: Búsqueda Única + Asistencia AI `[PROPUESTA]`

```mermaid
sequenceDiagram
  autonumber
  actor U as Usuario
  participant UI as SearchBar / UserSearchPage
  participant Store as Redux Store (Feature Orchestrator)
  participant Client as fetchFromApi
  participant API as API Usuarios/Posts
  participant BFF as BFF / Edge Proxy [PROPUESTA]
  participant LLM as Proveedor LLM [PROPUESTA]

  U->>UI: Ingresa ID o username y presiona Buscar
  UI->>Store: dispatch(fetchUserProfile(query))
  Store->>Client: GET /users/{id} y /posts?userId={id}
  Client->>API: Petición con AbortSignal + timeout 8s
  API-->>Client: DTO crudo
  Client-->>Store: Mapeo único con Zod -> { user, posts }
  Store-->>UI: Renderiza UserView (solo lectura)

  opt Acción explícita "Resumir Posts" [PROPUESTA]
    U->>UI: Clic en Resumir con IA
    UI->>BFF: POST /api/ai/summarize-posts { userId, posts }
    BFF->>BFF: Rate limit + Validación Zod
    BFF->>LLM: Solicitud con API Key custodiada en servidor
    LLM-->>BFF: Respuesta estructurada
    BFF-->>UI: Resumen validado (JSON / SSE)
  end
```

---

## 5. Modelo de Dominio Cliente (`erDiagram`)

Representa las entidades de dominio mapeadas en `src/entities/user/domain/user.mappers.js:4-13,45-62` y `src/entities/post/domain/post.mappers.js:13-18,36-41`, junto con las estructuras de caché en `src/entities/user/store/userSlice.js:9-16`.

```mermaid
erDiagram
  USER_DOMAIN ||--o{ POST_DOMAIN : "escribe (userId)"
  USER_DOMAIN ||--|| COMPANY_VO : "pertenece a"
  USER_DOMAIN ||--|| ADDRESS_VO : "reside en"
  USER_CACHE_INDEX ||--o{ USER_DOMAIN : "indexa O(1) por id y username"

  USER_DOMAIN {
    number id PK
    string name
    string username
    string email
    string phone
    string website
  }

  COMPANY_VO {
    string name
    string catchPhrase
  }

  ADDRESS_VO {
    string street
    string suite
    string city
    string zipcode
  }

  POST_DOMAIN {
    number id PK
    number userId FK
    string title
    string body
  }

  USER_CACHE_INDEX {
    map cachedUsersById
    map cachedUsersByUsername
  }
```
