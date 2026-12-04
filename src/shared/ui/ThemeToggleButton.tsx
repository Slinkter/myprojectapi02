import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useTheme } from "../hooks/useTheme";

interface ThemeToggleButtonProps {
  toLightLabel: string;
  toDarkLabel: string;
}

export function ThemeToggleButton({ toLightLabel, toDarkLabel }: ThemeToggleButtonProps) {
  const { isDark, toggleTheme } = useTheme();
  const Icon = isDark ? SunIcon : MoonIcon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? toLightLabel : toDarkLabel}
      className="glass flex h-11 w-11 items-center justify-center rounded-full text-slate-700 transition-transform active:scale-95 dark:text-blue-300"
    >
      <Icon key={String(isDark)} className="h-5 w-5 animate-in zoom-in-50 duration-500" aria-hidden="true" />
    </button>
  );
}
