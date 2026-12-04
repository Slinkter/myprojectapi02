import { act, renderHook } from "@testing-library/react";
import { useTheme } from "@/shared/hooks";

describe("useTheme", () => {
  it("no guarda preferencia hasta que el usuario elige", () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.isDark).toBe(false);
    expect(localStorage.getItem("theme")).toBeNull();
  });

  it("alterna, persiste y aplica la clase dark", () => {
    const { result } = renderHook(() => useTheme());
    act(() => result.current.toggleTheme());
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(document.documentElement).toHaveClass("dark");
  });

  it("recupera la preferencia guardada", () => {
    localStorage.setItem("theme", "dark");
    expect(renderHook(() => useTheme()).result.current.isDark).toBe(true);
  });
});
