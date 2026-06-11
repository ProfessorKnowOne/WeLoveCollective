import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "./theme";
import { Sun, Moon } from "lucide-react";

export default function NavBar() {
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const isReader = location.pathname.startsWith("/read");

  return (
    <header
      className="glass-bar sticky top-0 z-40"
      data-testid="site-nav"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-6">
        <Link
          to="/"
          className="flex items-center gap-3 group"
          data-testid="brand-link"
        >
          <span
            className="inline-flex h-8 w-8 items-center justify-center border-2 border-current font-display text-base font-bold"
            aria-hidden
          >
            N
          </span>
          <div className="leading-none">
            <div className="font-display tracking-widest text-[0.75rem] uppercase opacity-70">
              NewWaysToday
            </div>
            <div className="font-display font-bold uppercase text-[0.95rem] tracking-tight">
              The Hundredth Monkey
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7 font-display uppercase tracking-[0.18em] text-[0.78rem]">
          <Link
            to="/"
            className="hover:text-[hsl(var(--primary))] transition-colors"
            data-testid="nav-home"
          >
            Home
          </Link>
          <Link
            to="/read"
            className={
              "hover:text-[hsl(var(--primary))] transition-colors " +
              (isReader ? "text-[hsl(var(--primary))]" : "")
            }
            data-testid="nav-read"
          >
            Read the Book
          </Link>
          <a
            href="#signup"
            className="hover:text-[hsl(var(--primary))] transition-colors"
            data-testid="nav-signup"
          >
            Join
          </a>
          <a
            href="#contact"
            className="hover:text-[hsl(var(--primary))] transition-colors"
            data-testid="nav-contact"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            className="theme-toggle relative"
            aria-label="Toggle dark mode"
            data-testid="dark-mode-toggle"
          >
            <span className="theme-toggle__knob" />
            <Sun
              size={12}
              className="absolute left-1.5 top-1/2 -translate-y-1/2 opacity-60 pointer-events-none"
              aria-hidden
            />
            <Moon
              size={12}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 opacity-60 pointer-events-none"
              aria-hidden
            />
            <span className="sr-only">
              Current theme: {theme}
            </span>
          </button>
          <Link
            to="/read"
            className="hidden sm:inline-flex btn-ghost"
            data-testid="cta-read-nav"
          >
            Open Book
          </Link>
        </div>
      </div>
    </header>
  );
}
