# Reutilizar en otro proyecto

## 1. Copiar el núcleo
Copia `src/shared/` e instala: `react`, `@reduxjs/toolkit`, `react-redux`, `immer`, `clsx`, `tailwind-merge`, `@heroicons/react`, `tailwindcss`, `tw-animate-css` (probado con React 19). Configura el alias `@/`.

En tu CSS define lo que la UI espera (ver `src/app/styles/index.css`): la variante `dark`, la utilidad `glass` con sus variables y la animación `shimmer`.

## 2. Qué trae

| Pieza | Uso |
| --- | --- |
| `createHttpClient({ baseUrl, timeoutMs, fetchFn })` | GET con timeout y cancelación |
| `createAsyncResource({ name, loader })` | Estado asíncrono sin escribir slices |
| `AppError`, `serializeError` | Errores independientes del transporte |
| `cn`, `normalizeText`, `useTheme` | Utilidades |
| `Button`, `Input`, `Card`, `StateBoundary`, `ErrorState`, `NotFoundState`, `EmptyState`, `ErrorBoundary`… | UI sin textos fijos |

## 3. Añadir un recurso

```ts
// features/product-detail/model/productResource.ts
export const productResource = createAsyncResource({
  name: "productDetail",
  loader: (id: number, { extra, signal }: LoaderContext<{ products: ProductRepository }>) =>
    extra.products.getById(id, { signal }),
});

// app/store.ts
configureStore({
  reducer: { [productResource.name]: productResource.reducer },
  middleware: (getDefault) => getDefault({ thunk: { extraArgument: { products } } }),
});
```

El skill `.claude/skills/fsd-slice` describe el paso a paso.

## Límites
`createHttpClient` solo implementa `GET`. `createAsyncResource` mantiene un dato por recurso y no cachea.
