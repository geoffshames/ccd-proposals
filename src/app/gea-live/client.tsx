"use client";

/**
 * GEA LIVE x CROWD CONTROL DIGITAL: pre-call audit. No pricing.
 * CCD brand system (#0A0A0A / #FAFAFA / #FD3737, N27 display, Work Sans, Geist Mono).
 * The Korra route is shared with the Senbla audit page (src/lib/korra-tour/route.ts).
 * All imagery on this page is AI-generated for the audit and labeled as such.
 */

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import s from "./gea.module.css";
import { KORRA_ROUTE, KORRA_NA, type KorraDate } from "@/lib/korra-tour/route";
import { MAP_VIEWBOX, MAP_NATION, MAP_STATES, MAP_CITY_XY } from "@/lib/gea-live/usmap";
import {
  MEDIA,
  PASSWORD,
  NAV,
  COUNTS,
  HERO,
  MARQUEE,
  SUMMARY,
  ROUTE,
  OVERLAP,
  PAID,
  OWNED,
  MHA,
  PLAN,
  CREATIVE,
  WHY,
  NEXT,
  SOURCES,
  BREAKS,
} from "@/lib/gea-live/content";

const EASE = [0.16, 1, 0.3, 1] as const;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const MAIL = `mailto:${NEXT.email}?subject=${encodeURIComponent("GEA Live x Crowd Control: audit walk-through")}&body=${encodeURIComponent(
  "Hi Crowd Control team,\n\nWe've read the GEA Live audit and would like to set up a walk-through.\n\nName and team:\nTimes that work:\n",
)}`;
const GATE_KEY = "gea-unlocked";

/* ----------------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------------- */

const noopSub = () => () => {};
function useReduced() {
  const pref = useReducedMotion();
  const mounted = useSyncExternalStore(noopSub, () => true, () => false);
  return mounted ? !!pref : false;
}

function Reveal({ children, delay = 0, y = 26, className, style }: { children: ReactNode; delay?: number; y?: number; className?: string; style?: CSSProperties }) {
  const reduce = useReduced();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function Counter({ value, decimals = 0, prefix = "", suffix = "" }: { value: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReduced();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.8, ease: EASE, onUpdate: setN });
    return () => c.stop();
  }, [inView, reduce, value]);
  return (
    <span ref={ref}>
      {prefix}
      {decimals ? (reduce ? value : n).toFixed(decimals) : fmt(reduce ? value : n)}
      {suffix}
    </span>
  );
}

function Grow({ to, axis = "x", className, style, delay = 0 }: { to: number; axis?: "x" | "y"; className?: string; style?: CSSProperties; delay?: number }) {
  const reduce = useReduced();
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const key = axis === "x" ? "scaleX" : "scaleY";
  const show = reduce || seen;
  return (
    <motion.span
      ref={ref}
      className={className}
      style={style}
      initial={{ [key]: reduce ? to : 0 }}
      animate={{ [key]: show ? to : 0 }}
      transition={{ duration: reduce ? 0 : 1.2, ease: EASE, delay: reduce ? 0 : delay }}
    />
  );
}

function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className={`${s.label} ${s.mono}`}>
      <b>{n}</b>
      {children}
    </div>
  );
}

function Head({ n, label, title, children }: { n: string; label: string; title: string; children?: ReactNode }) {
  return (
    <div className={s.sectionHead}>
      <Reveal>
        <Label n={n}>{label}</Label>
        <h2 className={s.h2}>{title}</h2>
      </Reveal>
      {children && (
        <Reveal delay={0.1}>
          <div className={s.intro}>{children}</div>
        </Reveal>
      )}
    </div>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const short = (iso: string) => {
  const dt = parse(iso);
  return `${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}`;
};
const dow = (iso: string) => ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][parse(iso).getUTCDay()];
const mhaMode = (d: KorraDate) => (d.mha ? "venue" : d.mhaMetro ? "metro" : undefined);
/** MHA 2026 date ("Oct 1" or "Venue, Oct 1") to ISO. */
const mhaIso = (d: KorraDate) => {
  const raw = d.mha ?? d.mhaMetro?.split(", ").pop() ?? "";
  const [mon, day] = raw.split(" ");
  const mi = MONTHS.indexOf(mon);
  if (mi < 0) return "";
  return `2026-${String(mi + 1).padStart(2, "0")}-${String(Number(day)).padStart(2, "0")}`;
};
const daysBetween = (a: string, b: string) => Math.round((parse(b).getTime() - parse(a).getTime()) / 86400000);

/* ----------------------------------------------------------------------------
 * Gate and chrome
 * ------------------------------------------------------------------------- */

function Gate({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const [v, setV] = useState("");
  const [err, setErr] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (v.trim().toUpperCase() === PASSWORD) {
      try {
        sessionStorage.setItem(GATE_KEY, "1");
      } catch {}
      onOpen();
    } else {
      setErr(true);
      setV("");
      setTimeout(() => setErr(false), 1800);
    }
  };
  return (
    <div className={s.gate} data-open={open ? "" : undefined} aria-hidden={open}>
      <div className={`${s.gateRow} ${s.mono}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span>Private</span>
      </div>
      <div className={s.gateMid}>
        <div className={s.gateTitle}>GEA Live</div>
        <div className={s.gateBar} />
        <p className={s.intro} style={{ marginBottom: 26 }}>
          Pre-call audit. Enter the password to continue.
        </p>
        <form className={s.gateForm} onSubmit={submit} autoComplete="off">
          <input type="password" placeholder="Password" aria-label="Password" value={v} onChange={(e) => setV(e.target.value)} />
          <button type="submit">Enter</button>
        </form>
        <div className={`${s.gateErr} ${s.mono}`} data-show={err ? "" : undefined}>
          Incorrect password
        </div>
      </div>
      <div className={`${s.gateRow} ${s.mono}`}>
        <span>December 2026</span>
        <span>Crowd Control Digital</span>
      </div>
    </div>
  );
}

function TopBar() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return (
    <header className={`${s.topbar} ${solid ? s.topbarSolid : ""}`}>
      <a className={s.brand} href="#top" aria-label="Back to top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span className={s.mono}>for GEA Live</span>
      </a>
      <nav className={s.navLinks} aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className={s.navCta} href={MAIL}>
        Talk To Us
      </a>
    </header>
  );
}

function Progress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className={s.progress} style={{ scaleX: x }} />;
}

/* ----------------------------------------------------------------------------
 * Hero
 * ------------------------------------------------------------------------- */

function Hero() {
  const reduce = useReduced();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.14]);
  const words = HERO.title.split(" ");
  const [revealed, setRevealed] = useState(false);
  return (
    <section className={s.hero} ref={ref} id="top">
      <motion.div className={s.heroMedia} style={{ y, scale }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.fillImg} src={MEDIA.hero} alt="An orchestra plays under a giant cinema screen showing a swirling ocean wave in a packed historic theater" fetchPriority="high" />
      </motion.div>
      <div className={s.heroShade} />
      <div className={s.heroInner}>
        <Reveal>
          <div className={`${s.heroKicker} ${s.mono}`}>{HERO.kicker}</div>
        </Reveal>
        <h1 className={s.heroTitle} aria-label={HERO.title} data-revealed={reduce || revealed ? "" : undefined}>
          {words.map((w, i) => (
            <span className={s.word} key={w} aria-hidden="true">
              <motion.span
                className={s.letter}
                initial={reduce ? false : { y: "108%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.05, ease: EASE, delay: 0.15 + i * 0.09 }}
                onAnimationComplete={i === words.length - 1 ? () => setRevealed(true) : undefined}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className={s.heroRow}>
          <Reveal delay={0.35}>
            <div className={s.heroLine}>{HERO.line}</div>
            <p className={s.heroSub}>{HERO.sub}</p>
            <p className={s.heroBody}>{HERO.body}</p>
          </Reveal>
          <Reveal delay={0.5}>
            <div className={s.heroStats}>
              {HERO.stats.map((st) => (
                <div key={st.label}>
                  <span className={s.heroStat}>
                    <Counter value={st.value} decimals={st.decimals} suffix={st.suffix} />
                  </span>
                  <span className={s.heroStatLabel}>{st.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className={`${s.heroMeta} ${s.mono}`}>
          <span className={s.heroMetaL}>
            <span>{HERO.date}</span>
            <Countdown />
          </span>
          <span className={s.aiCredit}>Image: AI example made for this audit</span>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const reduce = useReduced();
  const x = useMotionValue(0);
  const track = useRef<HTMLDivElement>(null);
  useAnimationFrame((_, delta) => {
    if (reduce || !track.current) return;
    const half = track.current.scrollWidth / 2;
    let next = x.get() - delta * 0.05;
    if (-next >= half) next += half;
    x.set(next);
  });
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className={s.marquee} aria-hidden="true">
      <motion.div className={s.marqueeTrack} ref={track} style={{ x }}>
        {[...row, ...row].map((t, i) => (
          <span className={s.marqueeItem} key={i}>
            {t}
            <i className={s.marqueeDot} />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * 01 Summary
 * ------------------------------------------------------------------------- */

function Summary() {
  return (
    <section className={s.section} id="summary">
      <Head n="01" label="Summary" title="Summary">
        {SUMMARY.intro}
      </Head>
      <div className={s.sumGrid}>
        {SUMMARY.items.map((it, i) => (
          <Reveal key={it.n} delay={(i % 3) * 0.08} style={{ display: "flex" }}>
            <a className={s.sumCard} href={`#${it.to}`} style={{ width: "100%" }}>
              <span className={s.sumN}>{it.n}</span>
              <h3>{it.head}</h3>
              <p>{it.body}</p>
              <span className={`${s.sumGo} ${s.mono}`}>See the data</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 02 Korra route
 * ------------------------------------------------------------------------- */

const REGIONS = ["All North America", "West", "Southwest", "Central", "South", "East", "UK + Europe"] as const;
type Region = (typeof REGIONS)[number];

/** Dates per week, January 4 to March 21, 2027 (weeks start Monday). */
const WEEK0 = parse("2027-01-04").getTime();
const NA_WEEKS = (() => {
  const w: KorraDate[][] = [];
  KORRA_NA.forEach((d) => {
    const i = Math.floor((parse(d.date).getTime() - WEEK0) / (7 * 86400000));
    (w[i] = w[i] || []).push(d);
  });
  return w.filter(Boolean);
})();
// Most shows inside a three-week window, and the day it happens
const PUSH_PEAK = (() => {
  let best = { n: 0, day: KORRA_NA[0].date };
  const t0 = parse("2026-12-01").getTime();
  const t1 = parse(KORRA_NA[KORRA_NA.length - 1].date).getTime();
  for (let t = t0; t <= t1; t += 86400000) {
    const n = KORRA_NA.filter((d) => {
      const x = parse(d.date).getTime();
      return x >= t && x <= t + 21 * 86400000;
    }).length;
    if (n > best.n) best = { n, day: new Date(t).toISOString().slice(0, 10) };
  }
  return best;
})();

function WeekCal() {
  return (
    <div className={s.wk}>
      <div className={s.wkTop}>
        <div>
          <h3 className={s.h3}>A new city almost every night</h3>
          <p className={s.wkLede}>
            {NA_WEEKS.length} weeks, {KORRA_NA.length} cities, four to six openings a week. The route never sits still, so no single national push can carry it.
          </p>
        </div>
        <div className={s.wkStat}>
          <b>
            <Counter value={PUSH_PEAK.n} />
          </b>
          <p>
            cities are inside their final three weeks at the same time on {short(PUSH_PEAK.day)}. Each one needs its own ads, budget and countdown.
          </p>
        </div>
      </div>
      <div className={`${s.legend} ${s.mono}`}>
        <span>
          <i style={{ background: "var(--red)" }} />
          MHA played the same building
        </span>
        <span>
          <i style={{ background: "#8a2424" }} />
          MHA played the same metro
        </span>
        <span>
          <i style={{ border: "1px solid #fafafa" }} />
          New to GEA
        </span>
      </div>
      <div className={s.wkGrid}>
        {NA_WEEKS.map((w, i) => (
          <Reveal key={i} delay={(i % 3) * 0.06} className={s.wkCard}>
            <div className={s.wkHead}>
              <span className={`${s.mono} ${s.dim}`}>Week {i + 1}</span>
              <span className={s.mono}>{short(w[0].date)} to {short(w[w.length - 1].date)}</span>
            </div>
            <div className={s.wkCount}>
              {w.length}
              <em>{w.length === 1 ? "city" : "cities"}</em>
            </div>
            <ul>
              {w.map((d) => (
                <li key={d.date + d.city} data-m={mhaMode(d)}>
                  <i />
                  <span className={s.mono}>{dow(d.date)} {parse(d.date).getUTCDate()}</span>
                  <b>{d.city}</b>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Route map: the 42 North American nights drawn in date order
 * ------------------------------------------------------------------------- */

const MAP_STOPS = KORRA_NA.filter((d) => MAP_CITY_XY[d.city]).map((d) => ({ d, xy: MAP_CITY_XY[d.city] }));
const MAP_D = MAP_STOPS.map((p, i) => `${i ? "L" : "M"}${p.xy[0]} ${p.xy[1]}`).join(" ");
const MAP_STATES_N = new Set(KORRA_NA.map((d) => d.st)).size;

function RouteMap() {
  const reduce = useReduced();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const prog = useMotionValue(0);
  const [step, setStep] = useState(-1);
  const [hover, setHover] = useState<number | null>(null);
  const [runs, setRuns] = useState(0);
  const last = MAP_STOPS.length - 1;

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      prog.set(1);
      setStep(last);
      return;
    }
    prog.set(0);
    setStep(0);
    const ctl = animate(prog, 1, {
      duration: 9,
      ease: "linear",
      onUpdate: (v) => setStep(Math.min(last, Math.floor(v * last + 0.001))),
    });
    return () => ctl.stop();
  }, [inView, reduce, runs, prog, last]);

  const cur = MAP_STOPS[Math.max(0, hover ?? step)];
  const done = step >= last;
  return (
    <div className={s.rmap} ref={ref}>
      <div className={s.rmapHead}>
        <div>
          <h3 className={s.h3}>{MAP_STOPS.length} nights, one route</h3>
          <p className={s.rmapSub}>
            {MAP_STATES_N} states in {daysBetween(KORRA_NA[0].date, KORRA_NA[KORRA_NA.length - 1].date) + 1} days. Red dots are cities MHA in Concert played this fall.
          </p>
        </div>
        <div className={`${s.rmapNow} ${s.mono}`} aria-live="polite">
          <span className={s.rmapNowN}>
            {String(Math.max(0, hover ?? step) + 1).padStart(2, "0")}
            <em>/{MAP_STOPS.length}</em>
          </span>
          <span>
            {dow(cur.d.date)} {short(cur.d.date)}
          </span>
          <b>
            {cur.d.city}, {cur.d.st}
          </b>
          <span className={s.dim}>{cur.d.venue}</span>
        </div>
      </div>
      <div className={s.rmapStage}>
        <svg viewBox={MAP_VIEWBOX} className={s.rmapSvg} role="img" aria-label="Map of the Legend of Korra in Concert North American route, January 10 to March 7, 2027">
          <path d={MAP_NATION} className={s.rmapNation} />
          <path d={MAP_STATES} className={s.rmapStates} />
          <motion.path d={MAP_D} className={s.rmapLine} style={{ pathLength: prog }} />
          {MAP_STOPS.map((p, i) => {
            const mode = mhaMode(p.d);
            const on = i <= step;
            return (
              <g
                key={p.d.date + p.d.city}
                className={s.rmapDot}
                data-on={on ? "" : undefined}
                data-mode={mode}
                data-cur={i === (hover ?? step) && (hover !== null || !done) ? "" : undefined}
                transform={`translate(${p.xy[0]} ${p.xy[1]})`}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onClick={() => setHover(i)}
              >
                <circle r="16" className={s.rmapHit} />
                <circle r="13" className={s.rmapPulse} />
                <circle r={mode ? 6 : 4.5} className={s.rmapPin} />
              </g>
            );
          })}
        </svg>
      </div>
      <div className={`${s.rmapFoot} ${s.mono}`}>
        <div className={s.legend}>
          <span>
            <i style={{ background: "var(--red)" }} />
            MHA played the same building
          </span>
          <span>
            <i style={{ background: "#8a2424" }} />
            Same metro
          </span>
          <span>
            <i style={{ border: "1px solid #fafafa" }} />
            New to GEA
          </span>
        </div>
        <button type="button" className={s.rmapReplay} onClick={() => setRuns((r) => r + 1)} disabled={!done}>
          Replay the route
        </button>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Photo breaks between sections
 * ------------------------------------------------------------------------- */

function Interlude({ img, line, sub, alt }: { img: string; line: string; sub: string; alt: string }) {
  const reduce = useReduced();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1.12, 1.12, 1.12] : [1.2, 1.12, 1.2]);
  return (
    <section className={s.break} ref={ref}>
      <motion.div className={s.breakMedia} style={{ y, scale }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.fillImg} src={img} alt={alt} loading="lazy" />
      </motion.div>
      <div className={s.breakShade} />
      <div className={s.breakInner}>
        <Reveal>
          <p className={s.breakLine}>{line}</p>
        </Reveal>
        <Reveal delay={0.12}>
          <p className={s.breakSub}>{sub}</p>
        </Reveal>
      </div>
      <span className={`${s.breakCredit} ${s.mono}`}>AI example made for this audit</span>
    </section>
  );
}

function Countdown() {
  const days = useSyncExternalStore(
    noopSub,
    () => Math.max(0, Math.ceil((parse(KORRA_NA[0].date).getTime() + 20 * 3600000 - Date.now()) / 86400000)),
    () => -1,
  );
  if (days < 0) return <span />;
  return (
    <span className={s.countdown}>
      <i />
      {days === 0 ? `${KORRA_NA[0].city} opens tonight` : `${KORRA_NA[0].city} opens in ${days} days`}
    </span>
  );
}

function Route() {
  const [region, setRegion] = useState<Region>("All North America");
  const rows = useMemo(() => {
    if (region === "All North America") return KORRA_NA;
    if (region === "UK + Europe") return KORRA_ROUTE.filter((d) => d.region === "UK" || d.region === "Europe");
    return KORRA_ROUTE.filter((d) => d.region === region);
  }, [region]);
  const count = (r: Region) =>
    r === "All North America" ? KORRA_NA.length : r === "UK + Europe" ? KORRA_ROUTE.filter((d) => d.region === "UK" || d.region === "Europe").length : KORRA_ROUTE.filter((d) => d.region === r).length;
  return (
    <section className={s.section} id="route">
      <Head n="02" label="The Legend of Korra in Concert" title="City by City">
        {ROUTE.intro}
      </Head>

      <Reveal>
        <div className={s.changes}>
          {ROUTE.changes.map((c) => (
            <div key={c.k}>
              <b>{c.v}</b>
              <span>{c.k}</span>
              <p>{c.n}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <RouteMap />

      <WeekCal />

      <div className={s.sub}>
        <Reveal>
          <div className={s.subHead}>
            <h3 className={s.h3}>Every date</h3>
            <span className={`${s.mono} ${s.dim}`}>Source: legendofkorrainconcert.com, December 1, 2026</span>
          </div>
          <div className={s.filters} role="group" aria-label="Filter by region">
            {REGIONS.map((r) => (
              <button key={r} className={s.filter} aria-pressed={region === r} onClick={() => setRegion(r)}>
                {r} <i>{count(r)}</i>
              </button>
            ))}
          </div>
        </Reveal>
        <div className={s.dates}>
          {rows.map((d) => (
            <div className={s.date} key={d.date + d.city} data-m={mhaMode(d)}>
              <div className={s.dateWhen}>
                {short(d.date)}
                <small>{dow(d.date)}</small>
              </div>
              <div className={s.dateCity}>
                {d.city}
                <small>{d.st}</small>
                {d.soon && <span className={s.soon}>Coming soon</span>}
              </div>
              <div className={s.dateVenue}>{d.venue}</div>
              <div className={s.dateMha}>
                <i />
                {d.mha ? `MHA here ${d.mha}` : d.mhaMetro ? `MHA nearby: ${d.mhaMetro}` : d.region === "UK" || d.region === "Europe" ? "Overseas leg" : "First GEA show here this season"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 03 Overlap
 * ------------------------------------------------------------------------- */

function Overlap() {
  const rows = KORRA_NA.filter((d) => d.mha || d.mhaMetro)
    .map((d) => ({ d, a: mhaIso(d), days: daysBetween(mhaIso(d), d.date) }))
    .sort((x, y) => x.d.date.localeCompare(y.d.date));
  const max = 160;
  return (
    <section className={s.section} id="overlap">
      <Head n="03" label="The MHA to Korra overlap" title={`${COUNTS.overlap} Warm Markets`}>
        {OVERLAP.intro}
      </Head>
      <Reveal>
        <div className={`${s.legend} ${s.mono}`}>
          <span>
            <i style={{ background: "var(--paper)" }} />
            MHA in Concert, same building
          </span>
          <span>
            <i style={{ border: "2px solid var(--paper)" }} />
            MHA in Concert, same metro
          </span>
          <span>
            <i style={{ background: "var(--red)" }} />
            Korra
          </span>
        </div>
        <div className={`${s.gapAxis} ${s.mono}`}>
          <span>Korra city</span>
          <span>
            <span>MHA show</span>
            <span>+160 days</span>
          </span>
          <span style={{ textAlign: "right" }}>Gap</span>
        </div>
      </Reveal>
      <div>
        {rows.map(({ d, a, days }, i) => (
          <div className={s.gapRow} key={d.date + d.city} data-m={mhaMode(d)}>
            <div className={s.gapCity}>
              {d.city}
              <small>
                MHA {short(a)} / Korra {short(d.date)}
              </small>
            </div>
            <div className={s.gapTrack}>
              <Grow to={days / max} className={s.gapFill} delay={Math.min(i * 0.03, 0.5)} />
              <span className={s.gapA} />
              <span className={s.gapB} style={{ left: `${(days / max) * 100}%` }} />
            </div>
            <div className={s.gapDays}>
              {days}
              <small>days</small>
            </div>
          </div>
        ))}
      </div>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>How we would use it</h3>
        </div>
        <div className={s.how}>
          {OVERLAP.how.map((h) => (
            <div key={h.h}>
              <h4>{h.h}</h4>
              <p>{h.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 04 Paid today
 * ------------------------------------------------------------------------- */

function Paid() {
  const tmax = Math.max(...PAID.timeline.map((t) => t.n));
  const wmax = Math.max(...PAID.who.map((w) => w.v));
  return (
    <section className={s.section} id="paid">
      <Head n="04" label="Meta Ad Library" title="Paid Today">
        {PAID.intro}
      </Head>
      <Reveal>
        <div className={s.stats}>
          {PAID.stats.map((st) => (
            <div key={st.l}>
              <span className={s.statV} style={st.v === 0 ? { color: "var(--red)" } : undefined}>
                <Counter value={st.v} suffix={st.s} />
              </span>
              <span className={s.statL}>{st.l}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <div className={`${s.grid2} ${s.sub}`}>
        <Reveal>
          <div className={s.subHead}>
            <h3 className={s.h3}>When Korra ads started</h3>
          </div>
          <div className={s.months}>
            {PAID.timeline.map((t, i) => (
              <div className={s.monthCol} key={t.m}>
                <span className={s.monthVal} data-zero={t.n === 0 ? "" : undefined}>
                  {t.n}
                </span>
                {t.n === 0 ? (
                  <span className={s.monthBar} data-zero="" style={{ height: 2 }} />
                ) : (
                  <Grow to={1} axis="y" className={s.monthBar} style={{ height: `${(t.n / tmax) * 78}%`, display: "block" }} delay={i * 0.08} />
                )}
              </div>
            ))}
          </div>
          <div className={`${s.monthLabels} ${s.mono}`}>
            {PAID.timeline.map((t) => (
              <span key={t.m}>{t.m} 2026</span>
            ))}
          </div>
          <p className={s.note} style={{ marginTop: 16 }}>
            {PAID.timelineNote}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={s.subHead}>
            <h3 className={s.h3}>Who is running them</h3>
          </div>
          <div className={s.hbars}>
            {PAID.who.map((w, i) => (
              <div className={s.hbar} key={w.k} data-hi={i < 2 ? "" : undefined}>
                <span className={s.hbarK}>
                  {w.k}
                  <small>{w.n}</small>
                </span>
                <span className={s.hbarT}>
                  <Grow to={w.v / wmax} className={s.hbarF} delay={i * 0.06} />
                </span>
                <span className={s.hbarV}>{w.v}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal className={s.sub}>
        <div className={s.reads}>
          {PAID.reads.map((r) => (
            <div key={r.h}>
              <h4>{r.h}</h4>
              <p>{r.b}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>What is in market</h3>
          <span className={`${s.mono} ${s.dim}`}>Opens the ad in the Meta Ad Library</span>
        </div>
        <div className={s.adCards}>
          {PAID.examples.map((e) => (
            <a className={s.adCard} key={e.href} href={e.href} target="_blank" rel="noreferrer">
              <span className={s.adWho}>{e.who}</span>
              <span className={`${s.adMeta} ${s.mono}`}>
                <span>{e.fmt}</span>
                <span>{e.when}</span>
              </span>
              <p className={s.adCopy}>{e.copy}</p>
              <span className={`${s.adGo} ${s.mono}`}>View in Ad Library</span>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 05 Owned channels
 * ------------------------------------------------------------------------- */

function Owned() {
  return (
    <section className={s.section} id="owned">
      <Head n="05" label="Owned channels" title="Where Fans Land">
        {OWNED.intro}
      </Head>
      <div className={s.ownRows}>
        {OWNED.rows.map((r, i) => (
          <Reveal key={r.k} delay={i * 0.04}>
            <div className={s.ownRow}>
              <h4>{r.k}</h4>
              <span className={s.ownTag} data-v={r.v}>
                {r.v}
              </span>
              <p>{r.n}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>One audience, eleven shows</h3>
        </div>
        <div className={s.slate}>
          {OWNED.catalog.map((c) => (
            <span key={c} data-on={/Korra|Hero Academia|Jujutsu|Demon|Avatar/.test(c) ? "" : undefined}>
              {c}
            </span>
          ))}
        </div>
        <p className={s.note} style={{ marginTop: 18, maxWidth: "70ch" }}>
          {OWNED.catalogNote}
        </p>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 06 My Hero Academia in Concert
 * ------------------------------------------------------------------------- */

function Mha() {
  return (
    <section className={s.section} id="mha">
      <Head n="06" label="GEA's own show" title="My Hero Academia in Concert">
        {MHA.intro}
      </Head>
      <div className={s.mhaGrid}>
        <Reveal>
          <div className={s.mhaMedia}>
            <span className={s.aiBadge}>AI example</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.fillImg} src={MEDIA.mhaBand} alt="A live band and string section play under green lightning visuals while the crowd cheers" loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={s.mhaStats}>
            {MHA.stats.map((st) => (
              <div key={st.l}>
                <span className={s.statV}>
                  <Counter value={st.v} />
                </span>
                <span className={s.statL}>{st.l}</span>
              </div>
            ))}
          </div>
          <div className={s.mhaNext}>
            {MHA.next.map((n) => (
              <div key={n.h}>
                <h4>{n.h}</h4>
                <p>{n.b}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 07 Plan
 * ------------------------------------------------------------------------- */

function Plan() {
  const phasesRef = useRef<HTMLDivElement>(null);
  const inView = useInView(phasesRef, { once: true, margin: "-15% 0px" });
  const [on, setOn] = useState(-1);
  useEffect(() => {
    if (!inView) return;
    let i = -1;
    const t = setInterval(() => {
      i += 1;
      setOn(i);
      if (i >= PLAN.phases.length - 1) clearInterval(t);
    }, 260);
    return () => clearInterval(t);
  }, [inView]);
  return (
    <section className={s.section} id="plan">
      <Head n="07" label="How we would run it" title="Every City, One System">
        {PLAN.intro}
      </Head>
      <div>
        <Reveal>
          <div className={s.subHead}>
            <h3 className={s.h3}>Each market, five stages</h3>
            <span className={`${s.mono} ${s.dim}`}>Repeated for all {COUNTS.na} North American dates</span>
          </div>
        </Reveal>
        <div className={s.phases} ref={phasesRef}>
          {PLAN.phases.map((p, i) => (
            <div className={s.phase} key={p.k} data-on={on >= i ? "" : undefined}>
              <span className={s.phaseN}>Stage {i + 1}</span>
              <h4>{p.k}</h4>
              <span className={s.phaseWhen}>{p.when}</span>
              <ul>
                {p.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>Audiences</h3>
        </div>
        <div className={s.aud}>
          {PLAN.audiences.map((a) => (
            <div key={a.k}>
              <h4>{a.k}</h4>
              <p>{a.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>What we report, weekly</h3>
        </div>
        <ol className={s.measure}>
          {PLAN.measure.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 08 Creative
 * ------------------------------------------------------------------------- */

function AutoVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduce = useReduced();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView && !reduce) v.play().catch(() => {});
    else v.pause();
  }, [inView, reduce]);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" />;
}

function Phone({ ad }: { ad: (typeof CREATIVE.ads)[number] }) {
  return (
    <div className={s.phone}>
      <div className={s.screen} data-r="916">
        <AutoVideo src={ad.video} poster={ad.poster} />
        <div className={s.ov}>
          {ad.top ? <span className={s.ovTop}>{ad.top}</span> : <span />}
          <div>
            <div className={s.ovBig}>{ad.big}</div>
            <div className={s.ovSmall}>
              {ad.small.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
            <div className={s.ovCta}>{ad.cta}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Creative() {
  return (
    <section className={s.section} id="creative">
      <Head n="08" label="Example creative" title="Example Creative">
        {CREATIVE.intro}
      </Head>
      <Reveal>
        <div className={`${s.aiLabel} ${s.mono}`} style={{ marginBottom: 34 }}>
          <i />
          {CREATIVE.label}
        </div>
      </Reveal>
      <div className={s.creativeRow}>
        {CREATIVE.ads.map((ad, i) => (
          <Reveal key={ad.k} delay={i * 0.08}>
            <div className={s.phoneWrap}>
              <Phone ad={ad} />
              <div className={s.phoneMeta}>
                <span className={`${s.mono} ${s.red}`}>{ad.fmt}</span>
                <h4>{ad.k}</h4>
                <p>{ad.why}</p>
              </div>
            </div>
          </Reveal>
        ))}
        {CREATIVE.stills.map((st, i) => (
          <Reveal key={st.img} delay={i * 0.08}>
            <div className={s.still}>
              <div className={s.stillMedia} style={{ aspectRatio: "4 / 5" }}>
                <span className={s.aiBadge}>AI example</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={s.fillImg} src={st.img} alt={st.line} loading="lazy" />
                <span className={s.stillLine}>{st.line}</span>
              </div>
              <div className={s.phoneMeta}>
                <span className={`${s.mono} ${s.red}`}>{st.k}</span>
                <p>{st.why}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 09 Why, 10 Next
 * ------------------------------------------------------------------------- */

function Next() {
  return (
    <>
      <section className={s.section} id="why">
        <Head n="09" label="Crowd Control" title="Why Crowd Control">
          {WHY.intro}
        </Head>
        <div className={s.grid2}>
          <Reveal>
            <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 12 }}>
              What we do
            </div>
            <ul className={s.services}>
              {WHY.services.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className={`${s.why} ${s.why2}`}>
              {WHY.points.map((p) => (
                <div key={p.h}>
                  <h4>{p.h}</h4>
                  <p>{p.b}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal className={s.sub}>
          <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 16 }}>
            Events and promoters
          </div>
          <div className={s.clients}>
            {WHY.events.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <div className={`${s.mono} ${s.dim}`} style={{ margin: "34px 0 16px" }}>
            Artists
          </div>
          <div className={s.clients}>
            {WHY.artists.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <div className={`${s.mono} ${s.dim}`} style={{ margin: "34px 0 16px" }}>
            Brands
          </div>
          <div className={s.clients}>
            {WHY.clients.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
      </section>

      <div className={s.nextWrap} id="next">
        <div className={s.nextBg}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.fillImg} src={MEDIA.marquee} alt="" loading="lazy" />
        </div>
        <section className={`${s.section} ${s.nextInner}`}>
          <Reveal>
            <Label n="10">Next steps</Label>
            <h2 className={s.nextTitle}>Next Steps</h2>
          </Reveal>
          <Reveal className={s.sub} style={{ marginTop: 44 }}>
            <div className={s.steps}>
              {NEXT.steps.map((st, i) => (
                <div key={st.h}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h4>{st.h}</h4>
                  <p>{st.b}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <div className={`${s.grid2} ${s.sub}`} style={{ marginTop: 56 }}>
            <Reveal>
              <h3 className={s.h3} style={{ marginBottom: 18 }}>
                What we&apos;d need to start
              </h3>
              <ul className={s.need}>
                {NEXT.need.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className={s.h3} style={{ marginBottom: 18 }}>
                Talk To Us
              </h3>
              <p className={s.intro} style={{ marginBottom: 26 }}>
                Reply by email and we&apos;ll set up a walk-through with the GEA team.
              </p>
              <div className={s.btns}>
                <a className={s.btn} href={MAIL}>
                  Talk To Us <span aria-hidden="true">→</span>
                </a>
                <a className={s.btnGhost} href={MAIL}>
                  {NEXT.email}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <section className={s.section} style={{ paddingTop: 40 }}>
        <details className={s.sources}>
          <summary className={s.mono}>Sources and method</summary>
          <ol>
            {SOURCES.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
          <p className={s.note} style={{ marginTop: 18 }}>
            Figures pulled December 1, 2026. The Ad Library scans return the 40 longest-running matching ads, so counts are a floor, not a census. MHA venue overlap compares the official Korra dates with the published MHA in Concert US dates. All imagery on this page was generated with AI for this audit and is directional only; GEA Live, Paramount and Toho own their show marks and footage.
          </p>
        </details>
      </section>
      <footer className={`${s.footer} ${s.mono}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span>Prepared for GEA Live by Crowd Control Digital</span>
        <span>December 2026</span>
      </footer>
    </>
  );
}

/* ----------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------- */

export default function GeaLiveClient() {
  const stored = useSyncExternalStore(
    noopSub,
    () => {
      try {
        return sessionStorage.getItem(GATE_KEY) === "1";
      } catch {
        return false;
      }
    },
    () => false,
  );
  const [unlocked, setOpen] = useState(false);
  const open = stored || unlocked;
  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <main className={s.page}>
      <Gate open={open} onOpen={() => setOpen(true)} />
      <Progress />
      <TopBar />
      <Hero />
      <Marquee />
      <Summary />
      <Interlude {...BREAKS.fans} />
      <Route />
      <div className={s.rule} />
      <Overlap />
      <Interlude {...BREAKS.lights} />
      <Paid />
      <div className={s.rule} />
      <Owned />
      <div className={s.rule} />
      <Mha />
      <div className={s.rule} />
      <Plan />
      <div className={s.rule} />
      <Creative />
      <Interlude {...BREAKS.ovation} />
      <Next />
    </main>
  );
}
