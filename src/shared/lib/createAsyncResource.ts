import { castDraft } from "immer";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { serializeError, type SerializedAppError } from "./appError";

export type ResourceStatus = "idle" | "loading" | "succeeded" | "failed" | "notFound";

export interface ResourceState<TData> {
  status: ResourceStatus;
  data: TData | null;
  error: SerializedAppError | null;
  /** Identifica la última petición; las respuestas anteriores se ignoran. */
  requestId: string | null;
}

export interface LoaderContext<TExtra> {
  extra: TExtra;
  signal: AbortSignal;
}

export interface AsyncResourceOptions<TName extends string, TData, TArg, TExtra> {
  /** Clave del recurso dentro del store. */
  name: TName;
  /** Obtiene el dato. Devolver `null` significa "no encontrado". */
  loader: (arg: TArg, context: LoaderContext<TExtra>) => Promise<TData | null>;
}

/**
 * Genera el thunk, el reducer y el selector de un recurso asíncrono.
 * Las dependencias del loader llegan por `extraArgument` del store.
 */
export function createAsyncResource<TName extends string, TData, TArg, TExtra>({
  name,
  loader,
}: AsyncResourceOptions<TName, TData, TArg, TExtra>) {
  const initialState: ResourceState<TData> = {
    status: "idle",
    data: null,
    error: null,
    requestId: null,
  };

  const load = createAsyncThunk<TData | null, TArg, { extra: TExtra; rejectValue: SerializedAppError }>(
    `${name}/load`,
    async (arg, { extra, signal, rejectWithValue }) => {
      try {
        return await loader(arg, { extra, signal });
      } catch (error) {
        return rejectWithValue(serializeError(error));
      }
    },
  );

  const slice = createSlice({
    name,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder
        .addCase(load.pending, (_state, { meta }) =>
          castDraft<ResourceState<TData>>({ ...initialState, status: "loading", requestId: meta.requestId }),
        )
        .addCase(load.fulfilled, (state, { payload, meta }) => {
          if (state.requestId !== meta.requestId) return state;
          return castDraft<ResourceState<TData>>({
            ...initialState,
            status: payload === null ? "notFound" : "succeeded",
            data: payload,
            requestId: meta.requestId,
          });
        })
        .addCase(load.rejected, (state, { payload, meta, error }) => {
          if (state.requestId !== meta.requestId) return state;
          if (meta.aborted) return castDraft<ResourceState<TData>>(initialState);
          const failure = payload ?? serializeError(error.message);
          return castDraft<ResourceState<TData>>({
            ...initialState,
            status: failure.code === "notFound" ? "notFound" : "failed",
            error: failure,
            requestId: meta.requestId,
          });
        });
    },
  });

  return {
    name,
    load,
    reducer: slice.reducer,
    selectState: (root: Record<TName, ResourceState<TData>>) => root[name],
  };
}
