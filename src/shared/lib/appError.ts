export type AppErrorCode = "notFound" | "http" | "network" | "timeout" | "invalidResponse" | "unknown";

/** Error de aplicación independiente del transporte. La UI traduce `code` a texto. */
export class AppError extends Error {
  readonly code: AppErrorCode;
  readonly status?: number;

  constructor(code: AppErrorCode, message: string, status?: number) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.status = status;
  }
}

/** Versión plana de un error, apta para guardarse en un store. */
export interface SerializedAppError {
  code: AppErrorCode;
  message: string;
  status?: number;
}

export function serializeError(error: unknown): SerializedAppError {
  if (error instanceof AppError) {
    return { code: error.code, message: error.message, status: error.status };
  }
  return { code: "unknown", message: error instanceof Error ? error.message : String(error) };
}
