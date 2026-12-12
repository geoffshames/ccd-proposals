"use client";

/**
 * Party layer for the FKD UP! pitch: confetti, camera flash, draggable stickers and chant bands.
 * Everything here is decoration with a job: it carries the film's energy, and it all switches off for reduced motion.
 */

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { motion } from "framer-motion";
import s from "./fkd.module.css";

const COLORS = ["#fd3737", "#fafafa", "#ffffff", "#ff6b6b", "#c9c9cf"];

type P = { x: number; y: number; vx: number; vy: number; r: number; vr: number; w: number; h: number; c: string; life: number };

let canvas: HTMLCanvasElement | null = null;
let parts: P[] = [];
let raf = 0;

function reducedMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function ensure() {
  if (canvas) return canvas;
  canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100vw", height: "100vh", pointerEvents: "none", zIndex: "95" });
  document.body.appendChild(canvas);
  return canvas;
}

function tick() {
  const c = canvas;
  if (!c) return;
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (c.width !== innerWidth * dpr) {
    c.width = innerWidth * dpr;
    c.height = innerHeight * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter((p) => p.life > 0 && p.y < innerHeight + 40);
  for (const p of parts) {
    p.vy += 0.32;
    p.vx *= 0.985;
    p.vy *= 0.985;
    p.x += p.vx;
    p.y += p.vy;
    p.r += p.vr;
    p.life -= 1;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.r);
    ctx.scale(1, Math.cos(p.r * 1.7));
    ctx.globalAlpha = Math.min(1, p.life / 30);
    ctx.fillStyle = p.c;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }
  if (parts.length) raf = requestAnimationFrame(tick);
  else {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    raf = 0;
  }
}

/** Fire confetti from a point on screen. */
export function burst(x: number, y: number, n = 90, spread = 1) {
  if (typeof window === "undefined" || reducedMotion()) return;
  ensure();
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = (4 + Math.random() * 9) * spread;
    parts.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 7 * spread,
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.4,
      w: 5 + Math.random() * 7,
      h: 8 + Math.random() * 10,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      life: 110 + Math.random() * 60,
    });
  }
  if (!raf) raf = requestAnimationFrame(tick);
}

export function burstFrom(el: Element | null, n = 90) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, n);
}

/** A camera flash over the whole screen. */
export function flash() {
  if (typeof window === "undefined" || reducedMotion()) return;
  const d = document.createElement("div");
  d.setAttribute("aria-hidden", "true");
  d.className = s.flash;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 700);
}

/** A sticker you can peel off and move. */
export function Sticker({
  children,
  rot = -6,
  kind = "red",
  bounds,
  className = "",
  style,
}: {
  children: ReactNode;
  rot?: number;
  kind?: "red" | "white" | "black" | "round";
  bounds?: RefObject<HTMLElement | null>;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      className={`${s.sticker} ${className}`}
      data-kind={kind}
      style={{ rotate: rot, ...style }}
      drag
      dragConstraints={bounds}
      dragElastic={0.18}
      dragMomentum={false}
      whileHover={{ scale: 1.06, rotate: rot * 0.4 }}
      whileDrag={{ scale: 1.12, rotate: 0, zIndex: 30, cursor: "grabbing" }}
      onDragEnd={() => burstFrom(ref.current, 26)}
      aria-hidden="true"
    >
      {children}
    </motion.div>
  );
}

/** A full-width party banner of repeating chants. */
export function Chant({ items, tilt = -2, reverse = false, tone = "red" }: { items: string[]; tilt?: number; reverse?: boolean; tone?: "red" | "white" | "black" }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={s.chant} data-tone={tone} style={{ transform: `rotate(${tilt}deg)` }} aria-hidden="true">
      <div className={s.chantTrack} data-rev={reverse ? "" : undefined}>
        {row.map((t, i) => (
          <span key={i}>
            {t}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Rising hearts for the livestream frame. */
export function useHearts(host: RefObject<HTMLElement | null>, on: boolean) {
  useEffect(() => {
    if (!on || reducedMotion()) return;
    const el = host.current;
    if (!el) return;
    const id = setInterval(() => {
      const h = document.createElement("i");
      h.className = s.heart;
      h.textContent = "♥";
      h.style.left = `${70 + Math.random() * 24}%`;
      h.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
      h.style.fontSize = `${18 + Math.random() * 22}px`;
      el.appendChild(h);
      setTimeout(() => h.remove(), 3200);
    }, 260);
    return () => clearInterval(id);
  }, [host, on]);
}
