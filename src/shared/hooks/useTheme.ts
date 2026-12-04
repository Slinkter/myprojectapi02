import { useCallback, useEffect, useState } from "react";

const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Tema claro/oscuro. Sigue la preferencia del sistema hasta que el usuario
 * elige uno; solo entonces se guarda.
 */
export function useTheme(storageKey = "theme") {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? saved === "dark" : window.matchMedia(DARK_QUERY).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(DARK_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      if (!localStorage.getItem(storageKey)) setIsDark(event.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [storageKey]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    localStorage.setItem(storageKey, isDark ? "light" : "dark");
    setIsDark(!isDark);
  }, [isDark, storageKey]);

  return { isDark, toggleTheme };
}
