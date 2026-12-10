"use client";

import { useEffect } from "react";
import { MoonIcon, SunIcon } from "@/components/icons";

const STORAGE_KEY = "limon-theme";

function applyTheme(theme: "light" | "dark") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? "#081018" : "#f4efe7");
  }
}

export function ThemeToggle({ tone = "default" }: { tone?: "default" | "onDark" }) {
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    applyTheme(stored === "light" ? "light" : "dark");
  }, []);

  function toggle() {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    applyTheme(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      className={
        tone === "onDark"
          ? "grid h-10 w-10 place-items-center rounded-full border border-white/30 text-[#f4f0e8] transition hover:bg-white/10"
          : "grid h-10 w-10 place-items-center rounded-full border border-line-strong text-foreground transition hover:bg-card"
      }
    >
      <span className="hidden dark:block">
        <SunIcon />
      </span>
      <span className="dark:hidden">
        <MoonIcon />
      </span>
    </button>
  );
}
