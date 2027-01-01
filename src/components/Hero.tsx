"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { useTypewriter } from "@/hooks/useTypewriter";
import Avatar from "./Avatar";

type HeroProps = {
  onNavigate: (tab: "Projects" | "Contact") => void;
};

export default function Hero({ onNavigate }: HeroProps) {
  const [go, setGo] = useState(false);
  const role = useTypewriter(site.roles, go);

  useEffect(() => {
    const start = () => setGo(true);
    window.addEventListener("intro:done", start);
    const fallback = setTimeout(start, 15000);
    return () => {
      window.removeEventListener("intro:done", start);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <section id="home">
      <div className="hero">
        <div>
          <h1>
            Hi, I&apos;m Aditya
            <br />
            Singh,
            <br />
            <span id="ty">
              {role}
              <span className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] animate-blink bg-ink" />
            </span>
          </h1>
          <p className="sub">{site.tagline}</p>
          <div className="cta">
            <button
              className="btn p"
              data-thread-target
              data-thread-color="orange"
              type="button"
              onClick={() => onNavigate("Projects")}
            >
              View My Work →
            </button>
            <button
              className="btn"
              data-thread-target
              data-thread-color="white"
              type="button"
              onClick={() => onNavigate("Contact")}
            >
              Contact me
            </button>
          </div>
          {site.linkedin && (
            <div className="soc">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                in
              </a>
            </div>
          )}
        </div>
        <Avatar />
      </div>
    </section>
  );
}
