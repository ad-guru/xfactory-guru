"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"), []);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme:" + location.pathname.split("/app/")[0], next);
    window.dispatchEvent(new Event("themechange"));
    setTheme(next);
  }
  return (
    <button type="button" className="btn" onClick={toggle} aria-label="Toggle dark mode">
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
