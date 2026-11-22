"use client";

import { useEffect, useState } from "react";
import { SunMoon } from "./ui";

/** Reads/toggles the site-wide theme (the same data-theme attribute the classic UI uses). */
export function useThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const read = () => setDark(document.documentElement.getAttribute("data-theme") !== "light");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);

  // Same attribute and storage key the classic UI's ThemeProvider uses, so both stay in sync.
  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("data-theme", next);
    } catch {}
  };

  return { dark, toggle };
}

export function ThemeButton() {
  const { dark, toggle } = useThemeToggle();
  return (
    <button className="tbtn" onClick={toggle} aria-label={`Switch to ${dark ? "light" : "dark"} theme`}>
      <SunMoon dark={dark} />
    </button>
  );
}

/** Sticky outline for long-form pages; reuses the trace-rail look. */
