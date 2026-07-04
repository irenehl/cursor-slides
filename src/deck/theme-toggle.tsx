import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

import { useMounted } from "./use-mounted";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
      title="Cambiar tema (T)"
      className="flex h-10 w-10 items-center justify-center border border-border bg-bg-raised/80 text-fg-2 backdrop-blur-sm transition-colors duration-200 hover:border-accent/50 hover:text-accent"
    >
      {mounted && isDark ? (
        <Sun className="h-4 w-4" strokeWidth={1.5} />
      ) : (
        <Moon className="h-4 w-4" strokeWidth={1.5} />
      )}
    </button>
  );
}
