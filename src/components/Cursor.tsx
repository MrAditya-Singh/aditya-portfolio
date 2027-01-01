"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let mx = 0, my = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    const over = (e: Event) => {
      const t = e.target as HTMLElement | null;
      el.classList.toggle("h", !!t?.closest("a,button,.pc,.sc,input,textarea"));
    };
    const loop = () => {
      cx += (mx - cx) * 0.15;
      cy += (my - cy) * 0.15;
      el.style.transform = `translate(${cx - 15}px,${cy - 15}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
    };
  }, []);

  return <div id="cur" ref={ref} aria-hidden="true" />;
}
