"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function useTheme() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
  }, []);
  const toggle = () => {
    setLight((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("light", next);
      try {
        localStorage.setItem("cv-theme", next ? "light" : "dark");
      } catch {
        /* ignore */
      }
      return next;
    });
  };
  return { light, toggle };
}

export function ThemeToggle() {
  const { light, toggle } = useTheme();
  return (
    <button type="button" onClick={toggle} aria-label={light ? "Mode gelap" : "Mode terang"} className="btn btn-icon !rounded-full !p-2">
      {light ? <Moon size={15} /> : <Sun size={15} />}
    </button>
  );
}
