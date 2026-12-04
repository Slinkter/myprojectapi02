import type { AppErrorCode } from "@/shared/lib";

export const PAGE_TEXTS = {
  title: "Buscador de usuarios",
  subtitle: "Busca por ID numérico (1-10) o por nombre de usuario.",
  errorTitle: "Algo salió mal",
  retry: "Reintentar",
  notFoundTitle: "Usuario no encontrado",
  notFoundIntro: "No encontramos resultados para",
  notFoundHint: "Verifica el dato e intenta de nuevo.",
} as const;

export const ERROR_MESSAGES: Record<AppErrorCode, string> = {
  notFound: "El recurso no existe.",
  http: "El servidor respondió con un error.",
  network: "No hay conexión con el servidor.",
  timeout: "El servidor tardó demasiado en responder.",
  invalidResponse: "El servidor envió datos que no reconocemos.",
  unknown: "Ocurrió un error inesperado.",
};
