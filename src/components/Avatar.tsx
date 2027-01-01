"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";

/** Portrait whose head turns toward the cursor (tracked across the whole window). */
export default function Avatar() {
  const head = useRef<HTMLImageElement>(null);
  const body = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (
      matchMedia("(pointer: coarse)").matches ||
      matchMedia("(max-width: 767px)").matches
    ) {
      return;
    }
    let tx = 0, ty = 0, sx = 0, sy = 0, raf = 0;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = clamp((e.clientX / innerWidth) * 2 - 1);
      ty = clamp((e.clientY / innerHeight) * 2 - 1);
    };
    const reset = () => { tx = 0; ty = 0; };
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const loop = (t: number) => {
      sx += (tx - sx) * 0.08;
      sy += (ty - sy) * 0.08;
      const b = Math.sin(t / 1200) * 3;
      if (head.current)
        head.current.style.transform = `translate3d(${sx * 9}px,${sy * 5 + b}px,0) rotate(${sx * 3.5}deg) rotateY(${sx * 18}deg) rotateX(${-sy * 11}deg)`;
      if (body.current) body.current.style.transform = `translate3d(${-sx * 3}px,${b * 0.5}px,0)`;
      raf = requestAnimationFrame(loop);
    };

    addEventListener("pointermove", move);
    addEventListener("touchstart", reset, { passive: true });
    addEventListener("blur", reset);
    document.documentElement.addEventListener("mouseleave", reset);
    if (!calm) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      removeEventListener("touchstart", reset);
      removeEventListener("blur", reset);
      document.documentElement.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <div className="scene">
      <div className="pt">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={body} className="p-body" src="/avatar/center.png" alt={`Portrait of ${site.name}`} draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={head} className="p-head" src="/avatar/center.png" alt="" aria-hidden="true" draggable={false} />
      </div>
    </div>
  );
}
