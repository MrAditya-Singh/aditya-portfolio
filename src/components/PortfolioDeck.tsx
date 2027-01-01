"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { nav, type PortfolioTab } from "@/data/site";
import About from "./About";
import Achievements from "./Achievements";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Footer from "./Footer";
import Hero from "./Hero";
import Intro from "./Intro";
import Navbar from "./Navbar";
import Projects from "./Projects";
import PointerThreadEffect from "./PointerThreadEffect";
import Skills from "./Skills";

function canScrollInDirection(target: EventTarget | null, deltaX: number, deltaY: number) {
  let node = target instanceof HTMLElement ? target : null;
  const horizontal = Math.abs(deltaX) > Math.abs(deltaY);
  while (node && node !== document.body) {
    const style = window.getComputedStyle(node);
    if (horizontal) {
      const scrollable = /(auto|scroll)/.test(style.overflowX) && node.scrollWidth > node.clientWidth + 1;
      if (scrollable) {
        if (deltaX > 0 && node.scrollLeft + node.clientWidth < node.scrollWidth - 1) return true;
        if (deltaX < 0 && node.scrollLeft > 1) return true;
      }
    } else {
      const scrollable = /(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1;
      if (scrollable) {
        if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1) return true;
        if (deltaY < 0 && node.scrollTop > 1) return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export default function PortfolioDeck() {
  const [activeTab, setActiveTab] = useState<PortfolioTab>("Home");
  const [isMobile, setIsMobile] = useState(false);
  const activeIndex = nav.findIndex((tab) => tab.label === activeTab);
  const activeIndexRef = useRef(activeIndex);
  const wheelLockUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  activeIndexRef.current = activeIndex;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const navigateTo = useCallback(
    (tab: PortfolioTab) => {
      setActiveTab(tab);
      if (window.matchMedia("(max-width: 767px)").matches) {
        const target = nav.find((item) => item.label === tab);
        if (target) {
          document.getElementById(target.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    [],
  );

  const goToIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(nav.length - 1, index));
      navigateTo(nav[clamped].label);
    },
    [navigateTo],
  );

  useEffect(() => {
    if (!isMobile) return;
    const observers: IntersectionObserver[] = [];
    nav.forEach((tab) => {
      const section = document.getElementById(tab.id);
      if (!section) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveTab(tab.label);
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
      );
      observer.observe(section);
      observers.push(observer);
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key !== "ArrowLeft" &&
        event.key !== "ArrowRight" &&
        event.key !== "Home" &&
        event.key !== "End"
      ) {
        return;
      }
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName))
      ) {
        return;
      }
      if (document.querySelector("dialog[open]") || document.querySelector("#in:not(.out)")) return;

      event.preventDefault();
      if (event.key === "Home") goToIndex(0);
      else if (event.key === "End") goToIndex(nav.length - 1);
      else goToIndex(activeIndexRef.current + (event.key === "ArrowRight" ? 1 : -1));
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;
      if (document.querySelector("dialog[open]") || document.querySelector("#in:not(.out)")) return;
      if (canScrollInDirection(event.target, event.deltaX, event.deltaY)) return;

      const dominantDelta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(dominantDelta) < 2) return;

      event.preventDefault();
      const now = performance.now();
      if (now < wheelLockUntilRef.current) return;

      wheelAccumRef.current += dominantDelta;
      if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
      wheelResetTimerRef.current = setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 180);

      if (Math.abs(wheelAccumRef.current) >= 28) {
        const direction = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        wheelLockUntilRef.current = now + 620;
        goToIndex(activeIndexRef.current + direction);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
      if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
    };
  }, [goToIndex, isMobile]);

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    if (isMobile) return;
    if (document.querySelector("dialog[open]") || document.querySelector("#in:not(.out)")) return;
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (isMobile) return;
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goToIndex(activeIndexRef.current + (dx < 0 ? 1 : -1));
    }
  };

  return (
    <div className="app-shell h-screen w-screen flex flex-col overflow-hidden">
      <Intro />
      <Cursor />
      <PointerThreadEffect />
      <Navbar activeTab={activeTab} onNavigate={navigateTo} />
      <main
        className="deck-viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="deck-track"
          style={isMobile ? undefined : { transform: `translateX(-${(activeIndex * 100) / nav.length}%)` }}
        >
          {nav.map((tab) => (
            <div
              className="deck-panel"
              key={tab.id}
              role={isMobile ? undefined : "tabpanel"}
              aria-label={tab.label}
              aria-hidden={isMobile ? undefined : activeTab !== tab.label}
              inert={isMobile ? undefined : activeTab !== tab.label}
            >
              {tab.label === "Home" && <Hero onNavigate={navigateTo} />}
              {tab.label === "About" && <About />}
              {tab.label === "Skills" && <Skills />}
              {tab.label === "Projects" && <Projects />}
              {tab.label === "Achievements" && <Achievements />}
              {tab.label === "Contact" && <Contact />}
            </div>
          ))}
        </div>

        <aside className="deck-side-nav" aria-label="Slide pagination">
          <button
            type="button"
            className="deck-side-arrow"
            aria-label="Previous slide"
            title={activeIndex > 0 ? `Previous: ${nav[activeIndex - 1].label}` : "First slide"}
            disabled={activeIndex === 0}
            onClick={() => goToIndex(activeIndex - 1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>

          <div className="deck-side-dots" role="group" aria-label="Jump to slide">
            {nav.map((tab, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`deck-side-dot${isActive ? " is-active" : ""}`}
                  aria-label={`Go to ${tab.label}`}
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => goToIndex(index)}
                >
                  <span className="deck-side-tooltip" aria-hidden="true">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="deck-side-arrow"
            aria-label="Next slide"
            title={
              activeIndex < nav.length - 1
                ? `Next: ${nav[activeIndex + 1].label}`
                : "Last slide"
            }
            disabled={activeIndex >= nav.length - 1}
            onClick={() => goToIndex(activeIndex + 1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </aside>
      </main>
      <Footer
        page={activeIndex}
        totalPages={nav.length}
        onPageChange={goToIndex}
      />
    </div>
  );
}
