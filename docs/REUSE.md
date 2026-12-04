# Reutilizar en otro proyecto

## 1. Copiar el núcleo
Copia `src/shared/` e instala: `react`, `@reduxjs/toolkit`, `react-redux`, `immer`, `clsx`, `tailwind-merge`, `@heroicons/react`, `tailwindcss`, `tw-animate-css` (probado con React 19). Configura el alias `@/`.

En tu CSS, después de `tailwindcss` y `tw-animate-css`, importa `shared/ui/styles/index.css`: trae tokens, variante `dark`, `glass` y `shimmer`. Ver [DESIGN_SYSTEM](DESIGN_SYSTEM.md).

## 2. Qué trae

| Pieza | Uso |
| --- | --- |
| `createHttpClient({ baseUrl, timeoutMs, fetchFn })` | GET con timeout y cancelación |
| `createAsyncResource({ name, loader })` | Estado asíncrono sin escribir slices |
| `AppError`, `serializeError` | Errores independientes del transporte |
| `cn`, `normalizeText`, `useTheme` | Utilidades |
| `Button`, `Input`, `Card`, `Heading`, `Text`, `TextLink`, `Skeleton`, `StateBoundary`, `ErrorState`, `NotFoundState`, `EmptyState`, `ErrorBoundary`… | UI sin textos fijos |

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
