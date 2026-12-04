# Documento de diseño (SDD)

## Módulos

| Módulo | Responsabilidad |
| --- | --- |
| `shared/api/createHttpClient` | GET con timeout (8 s), cancelación y errores `AppError`; devuelve `unknown` |
| `shared/lib/createAsyncResource` | Thunk, reducer y selector de un recurso |
| `entities/user` | Esquema, `toUser`, `createUserRepository`, búsqueda por username, UI de perfil |
| `entities/post` | Esquema, `toPost`, `createPostRepository`, UI de lista |
| `features/user-profile` | `loadProfile`, `userProfileResource`, `useUserProfile` |
| `features/user-search` | Validación de la consulta y `SearchForm` |
| `widgets/*` | `AppLayout`, `UserProfileView` |
| `app` | Dependencias, store, CSP, estilos |

## Contratos

```ts
interface HttpClient { get(path: string, options?: { signal?: AbortSignal }): Promise<unknown>; }
interface UserRepository { getById(id, options?): Promise<User | null>; getAll(options?): Promise<User[]>; }
interface PostRepository { getByUserId(userId, options?): Promise<Post[]>; }
```

`AppError.code`: `notFound | http | network | timeout | invalidResponse | unknown`. La página traduce el código a texto.

## Estados del recurso

```mermaid
stateDiagram-v2
  [*] --> idle
  idle --> loading: load
  loading --> succeeded: dato
  loading --> notFound: null o AppError notFound
  loading --> failed: otro error
  loading --> idle: cancelación sin sustituta
  succeeded --> loading: load
  notFound --> loading: load
  failed --> loading: retry
```

## Reglas
- Los datos externos se validan una sola vez, en el repositorio.
- Un usuario que no cumple el contrato produce `invalidResponse`; una publicación inválida se descarta.
- Los campos de usuario vacíos se rellenan con `Unknown` (`N/A` para `suite`).
