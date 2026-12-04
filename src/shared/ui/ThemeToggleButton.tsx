import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useTheme } from "../hooks/useTheme";
import { Button } from "./Button";

interface ThemeToggleButtonProps {
  toLightLabel: string;
  toDarkLabel: string;
}

export function ThemeToggleButton({ toLightLabel, toDarkLabel }: ThemeToggleButtonProps) {
  const { isDark, toggleTheme } = useTheme();
  const Icon = isDark ? SunIcon : MoonIcon;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={isDark ? toLightLabel : toDarkLabel}
      className="glass rounded-full dark:text-accent"
    >
      <Icon key={String(isDark)} className="h-5 w-5 animate-in zoom-in-50 duration-500" aria-hidden="true" />
    </Button>
  );
}
