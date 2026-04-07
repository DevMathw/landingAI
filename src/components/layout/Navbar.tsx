"use client";

import { Moon, Sun, Sparkles } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)", backdropFilter: "blur(12px)" }}>
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #1C5F3A 0%, #2d8a4e 40%, #EAF3DE 100%)" }}>
            <Sparkles size={14} className="text-white" />
          </div>
          <span className="font-semibold text-sm tracking-tight" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
            LandingAI
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:opacity-70"
            style={{ backgroundColor: "var(--bg-subtle)", color: "var(--text-secondary)" }}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href="https://anthropic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-opacity hover:opacity-80"
            style={{ backgroundColor: "var(--accent-subtle)", color: "var(--accent)" }}
          >
            Powered by AI
          </a>
        </div>
      </nav>
    </header>
  );
}
