"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Position = { x: number; y: number };
type ThreadPoint = Position & { px: number; py: number };
type Thread = {
  offset: number;
  width: number;
  slack: number;
  phase: number;
  endX: number;
  endY: number;
  points: ThreadPoint[];
};
type Target = { element: HTMLElement; rect: DOMRect };
type Candidate = Target & { distance: number; gap: number; inside: boolean };

const targetSelector = "[data-thread-target]";

export default function PointerThreadEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    const canvasRefValue = canvasRef.current;
    if (!portalRoot || !canvasRefValue || window.matchMedia("(pointer: coarse)").matches) return;
    const canvas: HTMLCanvasElement = canvasRefValue;
    const contextRef = canvas.getContext("2d");
    if (!contextRef) return;
    const context: CanvasRenderingContext2D = contextRef;

    const pointCount = 16;
    const threadCount = 18;
    const spread = 70;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -999, y: -999, seen: false };
    const tip = { x: 0, y: 0 };
    const cursor = document.getElementById("cur");
    const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);
    const threads: Thread[] = Array.from({ length: threadCount }, (_, index) => ({
      offset: (index / (threadCount - 1) - 0.5) * spread + randomBetween(-6, 6),
      width: index % 5 === 0 ? randomBetween(2, 2.8) : randomBetween(0.6, 1.5),
      slack: index % 7 === 0 ? randomBetween(1.12, 1.22) : randomBetween(0.98, 1.03),
      phase: randomBetween(0, 6.28),
      endX: randomBetween(-5, 5),
      endY: randomBetween(-2, 8),
      points: Array.from({ length: pointCount }, () => ({ x: 0, y: 0, px: 0, py: 0 })),
    }));
    const hairs = Array.from({ length: 9 }, () => ({
      offset: randomBetween(-spread * 0.8, spread * 0.8),
      length: randomBetween(8, 34),
      phase: randomBetween(0, 6.28),
    }));

    let activeTarget: HTMLElement | null = null;
    let attached = false;
    let grow = 0;
    let rootS = 0;
    let animationFrame = 0;
    let framePending = false;

    function outline(distance: number, rect: DOMRect): Position {
      const radius = Math.max(1, rect.height / 2 - 5);
      const straight = rect.width - rect.height;
      const arc = Math.PI * radius;
      const perimeter = 2 * straight + 2 * arc;
      const x0 = rect.left + rect.height / 2;
      const x1 = rect.right - rect.height / 2;
      const centerY = rect.top + rect.height / 2;
      let position = ((distance % perimeter) + perimeter) % perimeter;

      if (position < straight) return { x: x0 + position, y: centerY - radius };
      position -= straight;
      if (position < arc) {
        const angle = -Math.PI / 2 + position / radius;
        return { x: x1 + Math.cos(angle) * radius, y: centerY + Math.sin(angle) * radius };
      }
      position -= arc;
      if (position < straight) return { x: x1 - position, y: centerY + radius };
      position -= straight;
      const angle = Math.PI / 2 + position / radius;
      return { x: x0 + Math.cos(angle) * radius, y: centerY + Math.sin(angle) * radius };
    }

    function perimeter(rect: DOMRect) {
      return 2 * (rect.width - rect.height) + 2 * Math.PI * (rect.height / 2 - 5);
    }

    function nearest(x: number, y: number, rect: DOMRect) {
      const length = perimeter(rect);
      let best = 0;
      let bestDistance = Infinity;
      for (let index = 0; index < 180; index += 1) {
        const distance = (index / 180) * length;
        const point = outline(distance, rect);
        const candidateDistance = Math.hypot(point.x - x, point.y - y);
        if (candidateDistance < bestDistance) {
          bestDistance = candidateDistance;
          best = distance;
        }
      }
      return { distance: best, gap: bestDistance };
    }

    function getVisibleTargets(): Target[] {
      if (document.querySelector("#in:not(.out)")) return [];
      return Array.from(document.querySelectorAll<HTMLElement>(targetSelector))
        .filter((element) => element.isConnected && !element.closest('[aria-hidden="true"], [inert]'))
        .map((element) => ({ element, rect: element.getBoundingClientRect() }))
        .filter(({ rect }) =>
          rect.width > 0 &&
          rect.height > 0 &&
          rect.right > 0 &&
          rect.bottom > 0 &&
          rect.left < window.innerWidth &&
          rect.top < window.innerHeight
        );
    }

    function closestTarget(x: number, y: number, targets: Target[]): Candidate | null {
      let closest: Candidate | null = null;
      for (const target of targets) {
        const { distance, gap } = nearest(x, y, target.rect);
        const inside =
          x > target.rect.left &&
          x < target.rect.right &&
          y > target.rect.top &&
          y < target.rect.bottom;
        if (!closest || gap < closest.gap) closest = { ...target, distance, gap, inside };
      }
      return closest;
    }

    function reset(rect: DOMRect) {
      threads.forEach((thread) => {
        const anchor = outline(rootS + thread.offset, rect);
        thread.points.forEach((point) => {
          point.x = point.px = anchor.x;
          point.y = point.py = anchor.y;
        });
      });
    }

    function simulate(thread: Thread, anchor: Position, end: Position, time: number) {
      const points = thread.points;
      const segmentLength =
        (Math.hypot(end.x - anchor.x, end.y - anchor.y) * thread.slack) / (pointCount - 1);
      for (let index = 1; index < pointCount - 1; index += 1) {
        const point = points[index];
        const velocityX = (point.x - point.px) * 0.86;
        const velocityY = (point.y - point.py) * 0.86;
        point.px = point.x;
        point.py = point.y;
        const wave = calm ? 0 : Math.sin(time * 0.006 + thread.phase + index * 0.7) * 0.12;
        point.x += velocityX + wave;
        point.y += velocityY + 0.12;
      }

      for (let iteration = 0; iteration < 12; iteration += 1) {
        points[0].x = anchor.x;
        points[0].y = anchor.y;
        points[pointCount - 1].x = end.x;
        points[pointCount - 1].y = end.y;
        for (let index = 0; index < pointCount - 1; index += 1) {
          const first = points[index];
          const second = points[index + 1];
          const dx = second.x - first.x;
          const dy = second.y - first.y;
          const distance = Math.hypot(dx, dy) || 1;
          const correction = ((distance - segmentLength) / distance) * 0.5;
          if (index > 0) {
            first.x += dx * correction;
            first.y += dy * correction;
          }
          if (index < pointCount - 2) {
            second.x -= dx * correction;
            second.y -= dy * correction;
          }
        }
      }

      points[0].x = anchor.x;
      points[0].y = anchor.y;
      points[pointCount - 1].x = end.x;
      points[pointCount - 1].y = end.y;
    }

    function stroke(points: ThreadPoint[], width: number, phase: number) {
      context.lineWidth = width;
      context.beginPath();
      const first = points[0];
      const lastPoint = points[points.length - 1];
      const length = Math.hypot(lastPoint.x - first.x, lastPoint.y - first.y) || 1;
      const normalX = -(lastPoint.y - first.y) / length;
      const normalY = (lastPoint.x - first.x) / length;
      const twisted = points.map((point, index) => {
        const progress = index / (points.length - 1);
        const amount =
          Math.sin(progress * Math.PI) *
          Math.sin(progress * 9 + phase) *
          Math.min(5, length * 0.04);
        return { x: point.x + normalX * amount, y: point.y + normalY * amount };
      });
      context.moveTo(twisted[0].x, twisted[0].y);
      for (let index = 1; index < twisted.length - 1; index += 1) {
        context.quadraticCurveTo(
          twisted[index].x,
          twisted[index].y,
          (twisted[index].x + twisted[index + 1].x) / 2,
          (twisted[index].y + twisted[index + 1].y) / 2,
        );
      }
      context.lineTo(lastPoint.x, lastPoint.y);
      context.stroke();
    }

    const hand = new Path2D(
      "M-4 3 C-4 -2 4 -2 4 3 L4 16 C5 13 11 13 11 18 C12 15.5 18 16 18 21 " +
        "C19 18.5 24 19 24 24 L24 33 C24 39 22 41 21 45 L21 49 L2 49 L2 45 " +
        "C-2 40 -6 33 -11 28 C-14 24 -10 20 -4 26 Z",
    );
    const knuckles = new Path2D("M5 29 L5 40 M11 29 L11 40 M17 29 L17 40");

    function setAttached(next: boolean, target?: HTMLElement) {
      if (attached === next && (!next || activeTarget === target)) return;
      activeTarget?.classList.remove("collab-attached");
      if (next) {
        if (activeTarget && activeTarget !== target) activeTarget.style.translate = "";
        activeTarget = target ?? null;
        activeTarget?.classList.add("collab-attached");
      }
      attached = next;
      cursor?.classList.toggle("collab-active", next);
    }

    function requestFrame() {
      if (framePending) return;
      framePending = true;
      animationFrame = requestAnimationFrame(frame);
    }

    function track(event: PointerEvent) {
      if (event.pointerType === "touch") {
        pointer.seen = false;
        requestFrame();
        return;
      }
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.seen = true;
      requestFrame();
    }

    function release() {
      pointer.seen = false;
      requestFrame();
    }

    function pointerUp(event: PointerEvent) {
      if (event.pointerType !== "mouse") release();
    }

    function resize() {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      requestFrame();
    }

    function drawHand(x: number, y: number, threadColor: string, handFill: string) {
      context.save();
      context.translate(x, y);
      context.shadowColor = threadColor;
      context.shadowBlur = 8;
      context.shadowOffsetY = 6;
      context.globalAlpha = 0.25;
      context.fillStyle = handFill;
      context.fill(hand);
      context.shadowColor = "transparent";
      context.globalAlpha = 1;
      context.strokeStyle = threadColor;
      context.lineWidth = 2.6;
      context.lineJoin = "round";
      context.lineCap = "round";
      context.stroke(hand);
      context.lineWidth = 2;
      context.stroke(knuckles);
      context.restore();
    }

    function frame(time: number) {
      framePending = false;
      const targets = getVisibleTargets();
      const candidate = pointer.seen ? closestTarget(pointer.x, pointer.y, targets) : null;

      if (activeTarget && !targets.some(({ element }) => element === activeTarget)) {
        setAttached(false);
        activeTarget.style.translate = "";
        activeTarget = null;
        grow = 0;
      }

      if (!attached && candidate && (candidate.gap < 80 || candidate.inside)) {
        const changedTarget = activeTarget !== candidate.element;
        setAttached(true, candidate.element);
        if (grow < 0.05 || changedTarget) {
          rootS = candidate.distance;
          reset(candidate.rect);
        }
      } else if (attached && activeTarget) {
        const rect = activeTarget.getBoundingClientRect();
        const closest = pointer.seen ? nearest(pointer.x, pointer.y, rect) : null;
        const inside =
          pointer.seen &&
          pointer.x > rect.left &&
          pointer.x < rect.right &&
          pointer.y > rect.top &&
          pointer.y < rect.bottom;
        if (!pointer.seen || !closest || (closest.gap > 330 && !inside)) setAttached(false);
      }

      grow += ((attached ? 1 : 0) - grow) * (attached ? 0.2 : 0.14);
      if (activeTarget) {
        const rect = activeTarget.getBoundingClientRect();
        if (attached && pointer.seen) {
          const closest = nearest(pointer.x, pointer.y, rect);
          const length = perimeter(rect);
          const difference = ((closest.distance - rootS) % length + length * 1.5) % length - length / 2;
          rootS += difference * 0.1;
        }

        const root = outline(rootS, rect);
        const goal = attached ? pointer : root;
        if (grow < 0.05) {
          tip.x = root.x;
          tip.y = root.y;
        }
        tip.x += (goal.x - tip.x) * 0.45;
        tip.y += (goal.y - tip.y) * 0.45;

        if (grow > 0.02) {
          threads.forEach((thread) => {
            const anchor = outline(rootS + thread.offset, rect);
            const end = { x: tip.x + thread.endX * grow, y: tip.y + thread.endY * grow };
            simulate(thread, anchor, end, time);
          });
        }

        const style = getComputedStyle(activeTarget);
        const threadColor = style.getPropertyValue("--collab-thread").trim() || style.color;
        const handFill = style.getPropertyValue("--collab-hand-fill").trim() || style.color;
        const overTarget =
          pointer.seen &&
          pointer.x > rect.left &&
          pointer.x < rect.right &&
          pointer.y > rect.top &&
          pointer.y < rect.bottom;

        context.clearRect(0, 0, window.innerWidth, window.innerHeight);
        if (grow > 0.02) {
          context.save();
          const insetX = Math.min(24, rect.width * 0.2);
          const insetY = Math.min(22, rect.height * 0.25);
          const clip = new Path2D();
          clip.rect(0, 0, window.innerWidth, window.innerHeight);
          clip.rect(
            rect.left + insetX,
            rect.top + insetY,
            Math.max(0, rect.width - insetX * 2),
            Math.max(0, rect.height - insetY * 2),
          );
          context.clip(clip, "evenodd");
          context.strokeStyle = threadColor;
          context.lineCap = "round";
          context.globalAlpha = Math.min(1, grow * 1.6);
          threads.forEach((thread) => stroke(thread.points, thread.width, thread.phase));
          context.lineWidth = 0.9;
          hairs.forEach((hair) => {
            const anchor = outline(rootS + hair.offset, rect);
            const sway = calm ? 0 : Math.sin(time * 0.004 + hair.phase) * 6;
            context.beginPath();
            context.moveTo(anchor.x, anchor.y);
            context.quadraticCurveTo(
              anchor.x + sway,
              anchor.y + hair.length * 0.7 * grow,
              anchor.x + sway * 0.4,
              anchor.y + hair.length * grow,
            );
            context.stroke();
          });
          context.restore();
        }

        if (attached) drawHand(pointer.x, pointer.y, threadColor, handFill);

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const offsets = activeTarget.style.translate
          .split(" ")
          .map((value) => Number.parseFloat(value) || 0);
        const offsetX = offsets[0] || 0;
        const offsetY = offsets[1] || 0;
        const targetX =
          attached && !calm && !overTarget
            ? Math.max(-12, Math.min(12, (pointer.x - (centerX - offsetX)) * 0.05))
            : 0;
        const targetY =
          attached && !calm && !overTarget
            ? Math.max(-9, Math.min(9, (pointer.y - (centerY - offsetY)) * 0.05))
            : 0;
        activeTarget.style.translate = `${offsetX + (targetX - offsetX) * 0.12}px ${
          offsetY + (targetY - offsetY) * 0.12
        }px`;

        if (!attached && grow <= 0.02) {
          activeTarget.classList.remove("collab-attached");
          activeTarget.style.translate = "";
          activeTarget = null;
          context.clearRect(0, 0, window.innerWidth, window.innerHeight);
        }
      } else {
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }

      if (attached || grow > 0.02) requestFrame();
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", track);
    window.addEventListener("pointerdown", track);
    window.addEventListener("pointerup", pointerUp);
    window.addEventListener("pointercancel", release);
    window.addEventListener("intro:done", requestFrame);
    document.documentElement.addEventListener("pointerleave", release);
    resize();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", track);
      window.removeEventListener("pointerdown", track);
      window.removeEventListener("pointerup", pointerUp);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("intro:done", requestFrame);
      document.documentElement.removeEventListener("pointerleave", release);
      activeTarget?.classList.remove("collab-attached");
      if (activeTarget) activeTarget.style.translate = "";
      cursor?.classList.remove("collab-active");
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [portalRoot]);

  return portalRoot
    ? createPortal(<canvas className="collaborate-canvas" ref={canvasRef} aria-hidden="true" />, portalRoot)
    : null;
}
