"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

// The knob position comes from the .dark class in globals.css, so it is
// already right on first paint, before React knows the theme.
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="switch"
    >
      <span className="switch-knob">
        <svg className="switch-sun" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" fill="currentColor" />
          <path
            d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
          />
        </svg>
        <svg className="switch-moon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2z" fill="currentColor" />
        </svg>
      </span>
    </button>
  );
}
