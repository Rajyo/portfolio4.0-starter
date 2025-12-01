"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ToggleTheme() {
  const { setTheme, theme } = useTheme();

  return (
    <section
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="cursor-pointer rounded-br-2xl"
    >
      {theme === "light" ? (
        <Moon className="h-4.5 w-4.5 hover:text-(--color-main) sm:h-5 sm:w-5" />
      ) : (
        <Sun className="h-4.5 w-4.5 hover:text-(--color-main) sm:h-5 sm:w-5" />
      )}
    </section>
  );
}
