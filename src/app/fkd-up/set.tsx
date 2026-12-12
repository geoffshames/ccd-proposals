"use client";

/**
 * FKD UP! x AMC: the interactive set pieces.
 * Knockout hero (the film plays inside the title), PG / R copy switch, film strip, flying cups,
 * the lobby game, popcorn-size budget and the redacted market map.
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import s from "./fkd.module.css";
import { BUDGET, FILM, GAME, HERO, MARKETS, PITCH, REEL, STILLS } from "./content";
import { US_NATION, US_STATES, CITY_XY } from "@/lib/senbla/usmap";

const EASE = [0.16, 1, 0.3, 1] as const;
const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/* ----------------------------------------------------------------------------
 * PG / R: one switch that rewrites the page's sharpest lines
 * ------------------------------------------------------------------------- */

type Rating = "r" | "pg";
const RatedCtx = createContext<{ rating: Rating; set: (r: Rating) => void }>({ rating: "r", set: () => {} });
export const useRated = () => useContext(RatedCtx);

export function RatedProvider({ children }: { children: ReactNode }) {
  const [rating, set] = useState<Rating>("r");
  const value = useMemo(() => ({ rating, set }), [rating]);
  return <RatedCtx.Provider value={value}>{children}</RatedCtx.Provider>;
}

export function T({ v }: { v: { r: string; pg: string } }) {
  const { rating } = useRated();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span key={rating} initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(6px)" }} transition={{ duration: 0.28 }} style={{ display: "inline" }}>
        {v[rating]}
      </motion.span>
    </AnimatePresence>
  );
}

export function RatingSwitch() {
  const { rating, set } = useRated();
  return (
    <div className={s.rate} role="group" aria-label="Copy rating">
      <button type="button" aria-pressed={rating === "pg"} onClick={() => set("pg")}>
        PG
      </button>
      <button type="button" aria-pressed={rating === "r"} onClick={() => set("r")}>
        R
      </button>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Hero: the film plays inside the title, then you fall through the letters
 * ------------------------------------------------------------------------- */

function Count({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: setN });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {prefix}
      {Math.round(n).toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function KnockoutHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Function-form transforms on purpose: range-form opacity gets bound to the page scroll timeline, not this section.
  const ramp = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));
  const scale = useTransform(() => (reduce ? 1 : 1 + ramp(scrollYProgress.get(), 0, 0.5) ** 2 * 21));
  const maskOp = useTransform(() => 1 - ramp(scrollYProgress.get(), 0.34, 0.5));
  const introOp = useTransform(() => 1 - ramp(scrollYProgress.get(), 0, 0.1));
  const shadeOp = useTransform(() => ramp(scrollYProgress.get(), 0.44, 0.62));
  const copyOp = useTransform(() => ramp(scrollYProgress.get(), 0.5, 0.68));
  const copyY = useTransform(() => 40 - ramp(scrollYProgress.get(), 0.5, 0.68) * 40);
  return (
    <section className={s.kHero} ref={ref} id="top">
      <div className={s.kSticky}>
        <video className={s.kVideo} src={REEL.src} poster={REEL.poster} autoPlay muted loop playsInline preload="auto" />
        <motion.div className={s.kMask} style={{ opacity: reduce ? 0 : maskOp }} aria-hidden="true">
          <motion.div className={s.kTitle} style={{ scale }}>
            FKD UP!
          </motion.div>
        </motion.div>
        <motion.div className={s.kIntro} style={{ opacity: reduce ? 0 : introOp }}>
          <span className={s.mono}>{HERO.kicker}</span>
          <span className={`${s.mono} ${s.kScroll}`}>Scroll to fall in</span>
        </motion.div>
        <motion.div className={s.kShade} style={{ opacity: reduce ? 1 : shadeOp }} />
        <motion.div className={s.kCopy} style={reduce ? undefined : { opacity: copyOp, y: copyY }}>
          <Turnkey />
          <h1 className={s.kLine}>
            <span className={s.srOnly}>FKD UP! </span>
            <T v={HERO.line} />
          </h1>
          <p className={s.kSub}>
            <T v={HERO.sub} />
          </p>
          <div className={s.heroStats}>
            {HERO.stats.map((st) => (
              <div key={st.label}>
                <span className={s.heroStat}>{"text" in st && st.text ? st.text : <Count to={st.value} prefix={st.prefix} suffix={st.suffix} />}</span>
                <span className={s.heroStatLabel}>{st.label}</span>
              </div>
            ))}
          </div>
          <div className={`${s.heroMeta} ${s.mono}`}>
            <span>{HERO.date}</span>
            <span>Footage from the finished film</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Turnkey() {
  return (
    <div className={s.turnkey} aria-label="Turnkey">
      <span>Turnkey</span>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * The pitch: three lines, one screen each
 * ------------------------------------------------------------------------- */

export function Pitch() {
  return (
    <section className={s.pitch} aria-label="The pitch">
      {PITCH.map((p, i) => (
        <motion.div key={p.n} className={s.pitchRow} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-15% 0px" }} transition={{ duration: 0.9, ease: EASE, delay: i * 0.05 }}>
          <span className={`${s.mono} ${s.red}`}>{p.n}</span>
          <p>
            <T v={p} />
          </p>
        </motion.div>
      ))}
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Film: hover-to-play clips and a draggable strip of real stills
 * ------------------------------------------------------------------------- */

function LoopCard({ it, i }: { it: (typeof FILM.loops)[number]; i: number }) {
  const v = useRef<HTMLVideoElement>(null);
  const play = () => v.current?.play().catch(() => {});
  const stop = () => {
    if (!v.current) return;
    v.current.pause();
  };
  return (
    <motion.div className={s.loop} onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop} onTouchStart={play} tabIndex={0} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}>
      <video ref={v} src={it.src} poster={it.poster} muted loop playsInline preload="none" />
      <span className={s.loopShade} />
      <span className={s.loopTop}>
        <span className={`${s.mono} ${s.red}`}>{String(i + 1).padStart(2, "0")}</span>
        <span className={s.sumBig}>{it.big}</span>
      </span>
      <span className={s.loopText}>
        <h3>{it.head}</h3>
        <p>{it.body}</p>
      </span>
      <span className={`${s.mono} ${s.loopHint}`}>Hover to play</span>
    </motion.div>
  );
}

export function FilmStrip() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [max, setMax] = useState(0);
  useEffect(() => {
    const measure = () => {
      if (wrap.current && track.current) setMax(Math.max(0, track.current.scrollWidth - wrap.current.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return (
    <>
      <div className={s.loops}>
        {FILM.loops.map((it, i) => (
          <LoopCard key={it.src} it={it} i={i} />
        ))}
      </div>
      <div className={s.strip2} ref={wrap}>
        <motion.div className={s.strip2Track} ref={track} drag="x" dragConstraints={{ left: -max, right: 0 }} dragElastic={0.08}>
          {STILLS.map((src, i) => (
            <div className={s.frame} key={src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`Still from FKD UP!, frame ${i + 1}`} loading="lazy" draggable={false} />
              <span className={s.mono}>{String(i + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </motion.div>
      </div>
      <p className={`${s.mono} ${s.stripNote}`}>
        <span>Drag the strip</span>
        <span>{FILM.note}</span>
      </p>
    </>
  );
}

/* ----------------------------------------------------------------------------
 * Flying cups: scroll hard and red cups get thrown across the page
 * ------------------------------------------------------------------------- */

type Cup = { x: number; y: number; vx: number; vy: number; r: number; vr: number; size: number; live: boolean };

function drawCup(ctx: CanvasRenderingContext2D, c: Cup) {
  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.rotate(c.r);
  const w = c.size;
  const h = c.size * 1.25;
  ctx.beginPath();
  ctx.moveTo(-w / 2, -h / 2);
  ctx.lineTo(w / 2, -h / 2);
  ctx.lineTo(w * 0.34, h / 2);
  ctx.lineTo(-w * 0.34, h / 2);
  ctx.closePath();
  ctx.fillStyle = "#fd3737";
  ctx.fill();
  ctx.fillStyle = "#fafafa";
  ctx.fillRect(-w / 2 - 1, -h / 2 - 3, w + 2, 5);
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.fillRect(-w * 0.44, -h * 0.18, w * 0.88, 2);
  ctx.fillRect(-w * 0.4, h * 0.08, w * 0.8, 2);
  ctx.restore();
}

export function Cups() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);
  const cups = useRef<Cup[]>([]);
  const { scrollY } = useScroll();
  const last = useRef(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    const d = y - last.current;
    last.current = y;
    if (reduce || Math.abs(d) < 90 || cups.current.filter((c) => c.live).length > 7) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const fromLeft = Math.random() > 0.5;
    cups.current.push({
      x: fromLeft ? -30 : w + 30,
      y: h * (0.35 + Math.random() * 0.5),
      vx: (fromLeft ? 1 : -1) * (5 + Math.random() * 7),
      vy: -(9 + Math.random() * 8) - Math.min(10, Math.abs(d) / 20),
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.4,
      size: 22 + Math.random() * 20,
      live: true,
    });
  });
  useEffect(() => {
    if (reduce) return;
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = window.innerWidth * dpr;
      cv.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener("resize", size);
    const tick = () => {
      const list = cups.current;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const c of list) {
        if (!c.live) continue;
        c.vy += 0.42;
        c.x += c.vx;
        c.y += c.vy;
        c.r += c.vr;
        if (c.y > window.innerHeight + 80) c.live = false;
        drawCup(ctx, c);
      }
      if (list.length > 60) cups.current = list.filter((c) => c.live);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, [reduce]);
  return <canvas ref={ref} className={s.cups} aria-hidden="true" />;
}

/* ----------------------------------------------------------------------------
 * The lobby game
 * ------------------------------------------------------------------------- */

const GW = 900;
const GH = 420;
const THROWS = 5;

export function Darts() {
  const { rating } = useRated();
  const g = GAME[rating];
  const ref = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { margin: "-10% 0px" });
  const st = useRef({ t: 0, aim: GW / 2, dart: null as null | { x: number; y: number }, stuck: [] as { dx: number; hit: boolean }[], flash: 0 });
  const [left, setLeft] = useState(THROWS);
  const [hits, setHits] = useState(0);
  const leftRef = useRef(THROWS);

  const reset = useCallback(() => {
    st.current.stuck = [];
    st.current.dart = null;
    leftRef.current = THROWS;
    setLeft(THROWS);
    setHits(0);
  }, []);

  const throwIt = useCallback(() => {
    if (st.current.dart || leftRef.current <= 0) return;
    st.current.dart = { x: st.current.aim, y: GH - 40 };
    leftRef.current -= 1;
    setLeft(leftRef.current);
  }, []);

  useEffect(() => {
    if (!inView) return;
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    let raf = 0;
    const targetX = (t: number) => GW / 2 + Math.sin(t * 0.021) * (GW * 0.36) + Math.sin(t * 0.047) * 40;
    const TY = 96;
    const dartShape = (x: number, y: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = "#fafafa";
      ctx.beginPath();
      ctx.roundRect(-9, -46, 18, 46, 9);
      ctx.fill();
      ctx.fillStyle = "#fd3737";
      ctx.beginPath();
      ctx.roundRect(-14, -2, 28, 10, 4);
      ctx.fill();
      ctx.restore();
    };
    const tick = () => {
      const S = st.current;
      S.t += 1;
      const tx = targetX(S.t);
      ctx.clearRect(0, 0, GW, GH);
      // floor line and aim guide
      ctx.strokeStyle = "#262626";
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.moveTo(S.aim, GH - 60);
      ctx.lineTo(S.aim, TY + 70);
      ctx.stroke();
      ctx.setLineDash([]);
      // the cup target
      ctx.save();
      ctx.translate(tx, TY);
      if (S.flash > 0) {
        ctx.fillStyle = `rgba(253,55,55,${S.flash / 24})`;
        ctx.beginPath();
        ctx.arc(0, 0, 90 + (24 - S.flash) * 3, 0, Math.PI * 2);
        ctx.fill();
        S.flash -= 1;
      }
      ctx.beginPath();
      ctx.moveTo(-52, -58);
      ctx.lineTo(52, -58);
      ctx.lineTo(36, 58);
      ctx.lineTo(-36, 58);
      ctx.closePath();
      ctx.fillStyle = "#fd3737";
      ctx.fill();
      ctx.fillStyle = "#fafafa";
      ctx.fillRect(-56, -64, 112, 10);
      ctx.font = "700 26px N27, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("UP!", 0, 12);
      for (const d of S.stuck) if (d.hit) dartShape(d.dx, 70);
      ctx.restore();
      // flying dart
      if (S.dart) {
        S.dart.y -= 19;
        dartShape(S.dart.x, S.dart.y);
        if (S.dart.y <= TY + 70) {
          const dx = S.dart.x - tx;
          const hit = Math.abs(dx) < 44;
          S.stuck.push({ dx, hit });
          if (hit) {
            S.flash = 24;
            setHits((h) => h + 1);
          }
          S.dart = null;
        }
      } else if (leftRef.current > 0) {
        dartShape(S.aim, GH - 14);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  const move = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    st.current.aim = Math.max(30, Math.min(GW - 30, ((clientX - r.left) / r.width) * GW));
  };
  const done = left === 0;
  const verdict = hits >= 4 ? "Dean's List." : hits >= 2 ? "Passing grade." : "Academic probation.";
  return (
    <div className={s.game} ref={wrap}>
      <div className={s.gameHead}>
        <div>
          <span className={`${s.mono} ${s.red}`}>Play it</span>
          <h3 className={s.h3}>{g.name}</h3>
          <p>{g.line}</p>
        </div>
        <div className={s.gameScore}>
          <span>
            <b>{hits}</b>
            <i className={s.mono}>Hits</i>
          </span>
          <span>
            <b>{left}</b>
            <i className={s.mono}>Throws left</i>
          </span>
        </div>
      </div>
      <canvas
        ref={ref}
        width={GW}
        height={GH}
        className={s.gameCanvas}
        role="button"
        tabIndex={0}
        aria-label={`${g.name}: move to aim, click or press space to throw`}
        onPointerMove={(e) => move(e.clientX)}
        onPointerDown={(e) => {
          move(e.clientX);
          throwIt();
        }}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            throwIt();
          }
          if (e.key === "ArrowLeft") st.current.aim = Math.max(30, st.current.aim - 30);
          if (e.key === "ArrowRight") st.current.aim = Math.min(GW - 30, st.current.aim + 30);
        }}
      />
      <div className={`${s.gameFoot} ${s.mono}`}>
        <span>{done ? `${hits} of ${THROWS}. ${verdict}` : "Move to aim. Click to throw."}</span>
        <button type="button" onClick={reset}>
          {done ? "Play again" : "Reset"}
        </button>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Budget: three sizes, priced like popcorn
 * ------------------------------------------------------------------------- */

function Bucket({ scale, on }: { scale: number; on: boolean }) {
  return (
    <svg viewBox="0 0 120 150" className={s.bucket} style={{ height: `${scale * 100}%` }} aria-hidden="true">
      <g className={s.kernels} data-on={on ? "" : undefined}>
        {[
          [28, 34, 13],
          [48, 24, 15],
          [70, 26, 14],
          [90, 36, 12],
          [38, 40, 12],
          [60, 38, 14],
          [80, 44, 12],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <path d="M14 48 L106 48 L92 146 L28 146 Z" className={s.bucketBody} data-on={on ? "" : undefined} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${26 + i * 22} 48 L${38 + i * 22} 48 L${44 + i * 14.5} 146 L${35 + i * 14.5} 146 Z`} className={s.bucketStripe} />
      ))}
    </svg>
  );
}

export function Sizes() {
  const [pick, setPick] = useState("large");
  const size = BUDGET.sizes.find((z) => z.key === pick) ?? BUDGET.sizes[1];
  const [shown, setShown] = useState(size.price);
  useEffect(() => {
    const c = animate(shown, size.price, { duration: 0.7, ease: EASE, onUpdate: setShown });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.price]);
  const scales: Record<string, number> = { small: 0.5, large: 0.8, jumbo: 1 };
  return (
    <div className={s.sizes}>
      <div className={s.sizeRow} role="group" aria-label="Launch size">
        {BUDGET.sizes.map((z) => (
          <button key={z.key} type="button" className={s.size} aria-pressed={pick === z.key} data-key={z.key} onClick={() => setPick(z.key)}>
            <span className={s.sizeArt}>
              <Bucket scale={scales[z.key]} on={pick === z.key} />
            </span>
            <span className={`${s.mono} ${s.sizeTag}`}>{z.tag}</span>
            <span className={s.sizeName}>{z.name}</span>
            <span className={s.sizePrice}>${z.price / 1000}K</span>
          </button>
        ))}
      </div>
      <div className={s.budget}>
        <div>
          <span className={s.total}>{usd(shown)}</span>
          <span className={s.totalSub}>{size.blurb}</span>
          <AnimatePresence initial={false}>
            {size.bonus.length > 0 && (
              <motion.div key="bonus" className={s.bonus} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                <div className={`${s.mono} ${s.red}`}>Only in the jumbo</div>
                <ul className={s.tierList}>
                  {size.bonus.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
          <div style={{ marginTop: 30 }}>
            <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 12 }}>
              On top of every size
            </div>
            <ul className={s.tierList}>
              {BUDGET.extras.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <ul className={s.lines}>
            <AnimatePresence mode="popLayout" initial={false}>
              {size.lines.map((l) => (
                <motion.li key={`${size.key}-${l.h}`} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                  <span>
                    <b>{l.h}</b>
                    <small>{l.q}</small>
                  </span>
                  <span className={s.q} />
                  <span className={s.amt}>{usd(l.amt)}</span>
                </motion.li>
              ))}
            </AnimatePresence>
            <li data-total="">
              <span>
                <b>Total</b>
                <small>50 markets</small>
              </span>
              <span className={s.q} />
              <span className={s.amt}>{usd(size.price)}</span>
            </li>
          </ul>
          <p className={s.note} style={{ marginTop: 16 }}>
            {BUDGET.note}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Markets: marquee cities named, the rest redacted
 * ------------------------------------------------------------------------- */

const MARQUEE_XY: Record<string, [number, number]> = {
  "Los Angeles": CITY_XY["Los Angeles"] as [number, number],
  "New York": CITY_XY["Brooklyn"] as [number, number],
  Chicago: CITY_XY["Chicago"] as [number, number],
  Houston: CITY_XY["Sugar Land"] as [number, number],
};

// Scrambled on purpose: these are decoys spread across the country, not the market list.
const DECOYS: [number, number][] = [
  [92, 250], [118, 300], [140, 180], [150, 285], [205, 395], [230, 240], [262, 330], [300, 205], [322, 290], [345, 385],
  [372, 150], [398, 250], [420, 330], [440, 430], [462, 190], [488, 285], [505, 370], [528, 470], [548, 225], [570, 310],
  [590, 400], [612, 255], [632, 345], [650, 440], [668, 300], [690, 385], [705, 255], [722, 330], [740, 420], [752, 290],
  [770, 360], [782, 245], [798, 315], [806, 470], [815, 395], [826, 300], [838, 345], [848, 262], [770, 505], [884, 200],
  [600, 470], [470, 480], [282, 400], [182, 270], [545, 150], [700, 440],
];

const GLYPHS = "█▓▒░#%&@$";
function Scramble({ run }: { run: boolean }) {
  const [txt, setTxt] = useState("████████");
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => {
      setTxt(Array.from({ length: 8 }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join(""));
    }, 70);
    return () => clearInterval(id);
  }, [run]);
  return <>{txt}</>;
}

export function RedactedMap({ mail }: { mail: string }) {
  const [hover, setHover] = useState<{ kind: "m" | "d"; i: number } | null>(null);
  const [denied, setDenied] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { once: true, margin: "-15% 0px" });
  const cur = hover?.kind === "m" ? MARKETS.marquee[hover.i] : null;
  return (
    <div className={s.xMap} ref={wrap}>
      <div className={s.xMapHud}>
        <span className={`${s.mono} ${s.dim}`}>{hover ? (cur ? "Marquee market" : "Market") : "50 markets"}</span>
        <b className={s.xMapCity}>{cur ?? (hover ? <Scramble run /> : "Explore the map")}</b>
        <span className={`${s.mono} ${cur ? s.red : s.dim}`}>{cur ? "Full stunt. Filmed for every other market." : hover ? "Classified" : "4 named. 46 classified."}</span>
        <AnimatePresence>
          {denied > 0 && (
            <motion.span key={denied} className={`${s.mono} ${s.stamp}`} initial={{ scale: 2.2, opacity: 0, rotate: -14 }} animate={{ scale: 1, opacity: 1, rotate: -6 }} transition={{ type: "spring", stiffness: 380, damping: 16 }}>
              Access denied
            </motion.span>
          )}
        </AnimatePresence>
        <a className={`${s.mono} ${s.xMapReplay}`} href={mail}>
          Request clearance
        </a>
      </div>
      <svg className={s.xMapSvg} viewBox="0 0 975 610" role="img" aria-label="Map of the United States with four named marquee markets and 46 redacted markets">
        <path d={US_NATION} className={s.xMapNation} />
        <path d={US_STATES} className={s.xMapStates} />
        {DECOYS.map(([x, y], i) => (
          <g key={i} onMouseEnter={() => setHover({ kind: "d", i })} onMouseLeave={() => setHover(null)} onClick={() => setDenied((d) => d + 1)} style={{ cursor: "not-allowed" }}>
            <circle cx={x} cy={y} r={13} fill="transparent" />
            <motion.rect
              x={x - 9}
              y={y - 3.5}
              width={18}
              height={7}
              className={s.redact}
              data-hover={hover?.kind === "d" && hover.i === i ? "" : undefined}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : undefined}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.03 }}
              style={{ transformBox: "fill-box", transformOrigin: "left center" }}
            />
          </g>
        ))}
        {MARKETS.marquee.map((c, i) => {
          const [x, y] = MARQUEE_XY[c];
          const right = x > 700;
          return (
            <g key={c} onMouseEnter={() => setHover({ kind: "m", i })} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
              <circle cx={x} cy={y} r={18} fill="transparent" />
              <circle cx={x} cy={y} r={7} className={s.xMapPulse} />
              <circle cx={x} cy={y} r={5.5} className={s.xMapDot} data-ad="" data-on="" />
              <text x={right ? x - 12 : x + 12} y={y - 10} textAnchor={right ? "end" : "start"} className={s.mapLabel}>
                {c}
              </text>
            </g>
          );
        })}
      </svg>
      <div className={`${s.mono} ${s.xMapLegend}`}>
        <span>
          <i style={{ background: "var(--red)" }} />
          Marquee stunt
        </span>
        <span>
          <i style={{ borderRadius: 0, height: 6, width: 16 }} />
          Redacted market
        </span>
        <span>{MARKETS.note}</span>
      </div>
    </div>
  );
}
