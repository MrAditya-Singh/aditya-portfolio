"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

const WORD = "PORTFOLIO";

export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const e = root.current;
    if (!e) return;
    const announce = () => setTimeout(() => window.dispatchEvent(new Event("intro:done")), 0);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGone(true);
      announce();
      return;
    }

    const q = <T extends HTMLElement>(s: string) => e.querySelector(s) as T;
    const wd = q<HTMLElement>("#iwd");
    const wrap = q<HTMLElement>("#iw");
    const dot = q<HTMLElement>("#id");
    const bar = q<HTMLElement>("#ib");
    const label = q<HTMLElement>("#il");
    const nav = q<HTMLElement>("#inav");
    const skip = q<HTMLButtonElement>("#isk");
    const cv = q<HTMLCanvasElement>("#ip");
    const ctx = cv.getContext("2d")!;
    const W = innerWidth;
    const H = innerHeight;

    let dead = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) =>
      timers.push(setTimeout(() => { if (!dead) fn(); }, ms));

    document.body.style.overflow = "hidden";

    const finish = () => {
      if (dead) return;
      dead = true;
      timers.forEach(clearTimeout);
      e.classList.add("out");
      document.body.style.overflow = "";
      announce();
      setTimeout(() => setGone(true), 1100);
    };
    const onKey = (k: KeyboardEvent) => { if (k.key === "Enter" || k.key === "Escape") finish(); };
    skip.addEventListener("click", finish);
    addEventListener("keydown", onKey);

    wd.innerHTML = Array.from(site.brand).map((c) => `<span class="lt">${c}</span>`).join("");

    /* ── fast mobile intro (< 0.8s) ── */
    if (matchMedia("(max-width: 767px)").matches) {
      wd.querySelectorAll<HTMLElement>(".lt").forEach((l) => {
        l.style.opacity = "1";
      });
      wrap.animate(
        [{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "scale(1)" }],
        { duration: 280, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }
      );
      at(700, finish);
      return () => {
        dead = true;
        timers.forEach(clearTimeout);
        skip.removeEventListener("click", finish);
        removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      };
    }

    /* ── particle portrait ── */
    let n = 0, conv = false, convAt = 0, pmx = -999, pmy = -999;
    let X = new Float32Array(0), Y = new Float32Array(0), TX = new Float32Array(0), TY = new Float32Array(0);
    let K = new Float32Array(0), DL = new Float32Array(0), AX = new Float32Array(0), AY = new Float32Array(0);
    let B = new Uint8Array(0);
    const onMove = (v: PointerEvent) => { pmx = v.clientX; pmy = v.clientY; };
    addEventListener("pointermove", onMove);

    const build = (img: HTMLImageElement) => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const s = W < 700 ? 5 : 4;
      const hH = H * 1.3;
      const hW = (hH * img.naturalWidth) / img.naturalHeight;
      const ox = (W - hW) / 2;
      const oy = H * 0.02;
      const cols = Math.ceil(hW / s);
      const rows = Math.ceil(hH / s);
      const oc = document.createElement("canvas");
      oc.width = cols;
      oc.height = rows;
      const o = oc.getContext("2d")!;
      o.drawImage(img, 0, 0, cols, rows);
      const d = o.getImageData(0, 0, cols, rows).data;
      let P: [number, number, number][] = [];
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = (j * cols + i) * 4;
          const l = (0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2]) / 255;
          const v = Math.min(1, Math.max(0, (l - 0.2) / 0.4));
          const px = ox + i * s + Math.random() * s;
          const py = oy + j * s + Math.random() * s;
          if (px < 0 || px > W || py < 0 || py > H || Math.random() > v * v * 1.1) continue;
          P.push([px, py, v]);
        }
      }
      if (P.length > 12000) {
        const keep = 12000 / P.length;
        P = P.filter(() => Math.random() < keep);
      }
      n = P.length;
      X = new Float32Array(n); Y = new Float32Array(n); TX = new Float32Array(n); TY = new Float32Array(n);
      B = new Uint8Array(n); K = new Float32Array(n); DL = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        X[i] = Math.random() * W; Y[i] = Math.random() * H;
        TX[i] = P[i][0]; TY[i] = P[i][1];
        B[i] = Math.min(3, Math.floor(P[i][2] * 4));
        K[i] = 0.02 + Math.random() * 0.05;
        DL[i] = Math.random() * 1200;
      }
      AX = new Float32Array(900).map(() => Math.random() * W);
      AY = new Float32Array(900).map(() => Math.random() * H);
    };

    const img = new Image();
    img.onload = () => { if (!dead) build(img); };
    img.src = "/avatar/particles.jpg";

    const frame = (t: number) => {
      if (dead) return;
      ctx.clearRect(0, 0, W, H);
      const el = conv ? t - convAt : -1;
      for (let i = 0; i < n; i++) {
        if (conv && el > DL[i]) {
          X[i] += (TX[i] - X[i]) * K[i];
          Y[i] += (TY[i] - Y[i]) * K[i];
          const dx = X[i] - pmx, dy = Y[i] - pmy, d2 = dx * dx + dy * dy;
          if (d2 < 6400) {
            const f = (1 - d2 / 6400) * 0.09;
            X[i] += dx * f;
            Y[i] += dy * f;
          }
        } else {
          X[i] += Math.sin(t / 900 + i) * 0.3;
          Y[i] += Math.cos(t / 1100 + i * 1.3) * 0.3;
        }
      }
      ctx.fillStyle = "#fff";
      for (let qd = 0; qd < 4; qd++) {
        ctx.globalAlpha = 0.3 + qd * 0.22;
        for (let i = 0; i < n; i++) if (B[i] === qd) ctx.fillRect(X[i], Y[i], 1.7, 1.7);
      }
      ctx.globalAlpha = 0.35;
      for (let i = 0; i < AX.length; i++) {
        AY[i] -= 0.25;
        if (AY[i] < 0) { AY[i] = H; AX[i] = Math.random() * W; }
        ctx.fillRect(AX[i], AY[i], 1.3, 1.3);
      }
      requestAnimationFrame(frame);
    };

    /* ── name → PORTFOLIO scramble ── */
    const scramble = (to: string, dur: number, cb: () => void) => {
      const from = site.brand;
      const C = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const t0 = performance.now();
      const step = (t: number) => {
        if (dead) return;
        const p = Math.min(1, (t - t0) / dur);
        const res = Math.floor(p * 1.1 * to.length);
        if (res >= to.length) { wd.textContent = to; cb(); return; }
        let out = "";
        const len = Math.min(to.length, Math.max(from.length, res + 1));
        for (let i = 0; i < len; i++)
          out += i < res ? to[i] : i === res ? C[(Math.random() * 26) | 0] : from[i] || C[(Math.random() * 26) | 0];
        wd.textContent = out;
        requestAnimationFrame(step);
      };
      step(t0);
    };

    /* ── timeline ── */
    at(400, () => { dot.style.opacity = "1"; dot.style.transform = "scale(1)"; });
    at(1300, () =>
      bar.animate(
        [{ opacity: 0, transform: "scaleY(0)" }, { opacity: 1, transform: "scaleY(1)" }],
        { duration: 500, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }
      )
    );
    at(2100, () => {
      bar.animate(
        [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translate(-70px,90px) rotate(-80deg)" }],
        { duration: 800, easing: "ease-in", fill: "forwards" }
      );
      dot.animate([{ transform: "scale(1)" }, { transform: "scale(1.8)" }, { transform: "scale(1)" }], { duration: 600 });
    });
    at(2500, () =>
      wd.querySelectorAll<HTMLElement>(".lt").forEach((l, i) => {
        const r = () => Math.random() - 0.5;
        l.animate(
          [
            { opacity: 0, transform: `translate(${r() * 500}px,${r() * 400}px) rotate(${r() * 360}deg) scale(1.8)`, filter: "blur(10px)" },
            { opacity: 1, transform: "none", filter: "blur(0)" },
          ],
          { duration: 1000, delay: i * 140, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }
        );
      })
    );
    at(3200, () => { dot.style.opacity = "0"; });
    at(4700, () =>
      scramble(WORD, 1500, () => {
        wrap.style.top = "72%";
        label.style.opacity = "1";
        nav.style.opacity = "1";
      })
    );
    at(6300, () => { cv.style.opacity = "1"; requestAnimationFrame(frame); });
    at(7000, () => { conv = true; convAt = performance.now(); });
    at(10800, finish);

    return () => {
      dead = true;
      timers.forEach(clearTimeout);
      skip.removeEventListener("click", finish);
      removeEventListener("keydown", onKey);
      removeEventListener("pointermove", onMove);
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div id="in" ref={root} role="presentation">
      <div id="ig" />
      <canvas id="ip" />
      <div id="inav">
        <span>{site.name.toUpperCase()}</span>
        <span className="lk">
          <a className="r">HOME</a>
          <a>ABOUT</a>
          <a>SKILLS</a>
          <a>PROJECTS</a>
          <a>ACHIEVEMENTS</a>
          <a>CONTACT</a>
        </span>
      </div>
      <i id="id" />
      <i id="ib" />
      <div id="iw">
        <p id="iwd" aria-label={`${site.name} portfolio`} />
        <span id="il">
          <b>AI/ML</b> <em>Engineer</em>
        </span>
      </div>
      <button id="isk" type="button">
        Skip intro ↗
      </button>
    </div>
  );
}
