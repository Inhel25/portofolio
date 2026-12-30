"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/Icons";

type Theme = "inablue" | "inadark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("inablue");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "inadark" || current === "inablue") {
      setTheme(current);
    }
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "inablue" ? "inadark" : "inablue";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ina-theme", next);
    } catch {
      // ignore storage errors
    }
  };

  const isDark = theme === "inadark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="theme-toggle squishy-btn w-9 h-9 rounded-full flex items-center justify-center border cursor-pointer bg-[#edf5ff] text-[#2c66a3] border-[#d6e9ff] hover:bg-[#dceeff]"
    >
      {isDark ? (
        <SunIcon className="w-4 h-4" />
      ) : (
        <MoonIcon className="w-4 h-4" />
      )}
    </button>
  );
}
