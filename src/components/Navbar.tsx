"use client";

import { useEffect, useState } from "react";
import { nav, site, type PortfolioTab } from "@/data/site";

type NavbarProps = {
  activeTab: PortfolioTab;
  onNavigate: (tab: PortfolioTab) => void;
};

export default function Navbar({ activeTab, onNavigate }: NavbarProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    const initialTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("theme", nextTheme);
  };

  const handleMobileNav = (label: PortfolioTab) => {
    setMenuOpen(false);
    onNavigate(label);
  };

  return (
    <nav className="deck-navbar" aria-label="Primary">
      <div className="nav-inner">
        <a
          className="l"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("Home");
          }}
        >
          {site.brand}
          <i>.</i>
        </a>
        <ul className="deck-tabs" role="tablist" aria-label="Portfolio sections">
          {nav.map((n) => (
            <li key={n.label}>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === n.label}
                className={activeTab === n.label ? "on" : ""}
                onClick={() => onNavigate(n.label)}
              >
                {n.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={toggleTheme}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
              </svg>
            )}
          </button>
          <a
            className="nav-cv"
            data-thread-target
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            CV
          </a>
        </div>
      </div>

      {/* Mobile-only top bar & hamburger drawer (< 768px) */}
      <div className="mobile-nav-bar">
        <a
          className="l"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleMobileNav("Home");
          }}
        >
          {site.brand}
          <i>.</i>
        </a>
        <div className="mobile-nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={toggleTheme}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
              </svg>
            )}
          </button>
          <a
            className="nav-cv"
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            CV
          </a>
          <button
            className="mobile-menu-btn"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <button
            type="button"
            className="mobile-nav-backdrop"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          />
          <div id="mobile-nav-drawer" className="mobile-nav-drawer" role="menu">
            {nav.map((n) => (
              <button
                key={n.label}
                type="button"
                role="menuitem"
                className={activeTab === n.label ? "on" : ""}
                onClick={() => handleMobileNav(n.label)}
              >
                <span>{n.label}</span>
                <span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </>
      )}
    </nav>
  );
}
