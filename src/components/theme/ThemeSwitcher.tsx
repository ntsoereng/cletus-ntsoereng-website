"use client";

import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";

export function ThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="icon-link theme-toggle"
      aria-label="Toggle colour theme"
      title="Toggle colour theme"
    >
      <FiMoon className="dark:hidden" aria-hidden />
      <FiSun className="hidden dark:block" aria-hidden />
    </button>
  );
}
