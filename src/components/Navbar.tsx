"use client";

import { useEffect, useState } from "react";
import { nav, site, type PortfolioTab } from "@/data/site";

type NavbarProps = {
  activeTab: PortfolioTab;
  onNavigate: (tab: PortfolioTab) => void;
};

export default function Navbar({ activeTab, onNavigate }: NavbarProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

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

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("theme", nextTheme);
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
    </nav>
  );
}
