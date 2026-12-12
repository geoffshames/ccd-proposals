"use client";

/**
 * FKD UP! x AMC. Built like the film: a party that got out of hand, with the numbers to back it.
 * CCD palette only (black, white, red). Film footage stays in its own color; everything we draw is black, white and red.
 */

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Lenis from "lenis";
import s from "./fkd.module.css";
import { burst, burstFrom, flash, Sticker, Chant, useHearts } from "./party";
import {
  PASSWORD, NAV, GATE, HERO, FILM, CLIPS, clipSrc, clipPoster, CREDITS, CONTAINS, GAP, PULSE, AUD, IDEAS_HEAD, LEAD, IDEAS, IDEA_PHASES,
  ROLLOUT, BUDGET, ASK, NEXT, FOOT, TEAM, WHY, COMEDY_SHARE, COMEDY_TOP, COMPS, GROWTH, MARQUEE_DEMO, type Idea,
} from "./content";
import { US_NATION, US_STATES, CITY_XY } from "@/lib/senbla/usmap";

const EASE = [0.16, 1, 0.3, 1] as const;
const GATE_KEY = "fkd-up-amc-unlocked";
const MAIL = `mailto:${NEXT.email}?subject=${encodeURIComponent("FKD UP! x AMC")}`;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const usd = (n: number) => `$${fmt(n)}`;
const noopSub = () => () => {};
const V = "/fkd-up/v4";

const PILE = [
  "p_00_500", "p_07_1500", "p_19_2130", "p_02_560", "p_10_1600", "p_26_2980", "p_13_1840", "p_21_2170", "p_08_1545", "p_29_3110",
  "p_03_600", "p_16_2010", "p_37_4220", "p_11_1620", "p_24_2700", "p_30_3170", "p_06_1380", "p_20_2150", "p_09_1570", "p_27_3010",
  "p_01_515", "p_12_1640", "p_18_2110", "p_22_2190", "p_28_3040", "p_31_3410", "p_15_1960", "p_38_4790", "p_39_4810",
];

/* ------------------------------------------------------------------ basics */

function useReduced() {
  return useReducedMotion() ?? false;
}

function Reveal({ children, delay = 0, className, y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReduced();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.8, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

function Head({ n, label, title, body, stickers }: { n: string; label: string; title: string[]; body?: string[]; stickers?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <header className={s.head} ref={ref}>
      <Reveal>
        <span className={s.headTag}>
          <b>{n}</b>
          {label}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className={s.headTitle}>
          <span>{title[0]}</span>
          {title[1] && <em>{title[1]}</em>}
        </h2>
      </Reveal>
      {body && body.length > 0 && (
        <Reveal delay={0.1} className={s.headBody} >
          {body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>
      )}
      {stickers}
    </header>
  );
}

/* ------------------------------------------------------------------ gate */

function Gate({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const [v, setV] = useState("");
  const [err, setErr] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (v.trim().toUpperCase() === PASSWORD) {
      try {
        sessionStorage.setItem(GATE_KEY, "1");
      } catch {}
      burstFrom(btn.current, 160);
      onOpen();
    } else {
      setErr(true);
      setV("");
      setTimeout(() => setErr(false), 1800);
    }
  };
  return (
    <div className={s.gate} data-open={open ? "" : undefined} aria-hidden={open}>
      <div className={s.gateCard}>
        <span className={s.gateWarn}>{GATE.head}</span>
        <p>{GATE.body}</p>
        <form className={s.gateForm} onSubmit={submit} autoComplete="off" data-err={err ? "" : undefined}>
          <input type="password" placeholder="Password" aria-label="Password" value={v} onChange={(e) => setV(e.target.value)} />
          <button type="submit" ref={btn}>
            Enter the party
          </button>
        </form>
        <span className={s.gateErr} data-show={err ? "" : undefined}>
          Wrong password. You are not on the list.
        </span>
      </div>
      <div className={s.gateFoot}>
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span>Prepared for AMC</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ chrome */

function useActive() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

function TopBar({ active }: { active: string }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={s.topbar} data-solid={solid ? "" : undefined}>
      <a className={s.brand} href="#top" aria-label="Back to top">
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
      </a>
      <nav className={s.nav} aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className={s.navCta} href="#talk">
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

/* ------------------------------------------------------------------ hero */

function Hero({ open }: { open: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const sc = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  return (
    <section className={s.hero} id="top" ref={ref}>
      <motion.div className={s.heroMedia} style={reduce ? undefined : { y, scale: sc }}>
        <video src={HERO.reel} poster={HERO.poster} autoPlay muted loop playsInline preload="auto" />
      </motion.div>
      <div className={s.heroStrobe} aria-hidden="true" />
      <div className={s.heroShade} aria-hidden="true" />
      <div className={s.heroIn}>
        <motion.span className={s.heroKicker} initial={{ opacity: 0 }} animate={open ? { opacity: 1 } : undefined} transition={{ delay: 0.3 }}>
          {HERO.kicker}
        </motion.span>
        <h1 className={s.heroTitle} aria-label="FKD UP!">
          {["F", "K", "D", " ", "U", "P", "!"].map((c, i) => (
            <motion.span key={i} initial={{ y: "110%", rotate: 8 }} animate={open ? { y: "0%", rotate: 0 } : undefined} transition={{ delay: 0.35 + i * 0.06, duration: 0.9, ease: EASE }}>
              {c}
            </motion.span>
          ))}
        </h1>
        <div className={s.heroLow}>
          <ul className={s.heroSpecs}>
            {HERO.specs.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <div className={s.heroCard}>
            <span className={s.heroCardHead}>{HERO.containsHead}</span>
            <ul>
              {HERO.contains.map((x, i) => (
                <motion.li key={x} initial={{ opacity: 0, x: -10 }} animate={open ? { opacity: 1, x: 0 } : undefined} transition={{ delay: 1.1 + i * 0.35, duration: 0.5 }} data-last={i === HERO.contains.length - 1 ? "" : undefined}>
                  {x}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className={s.heroStickers} aria-hidden="true">
        <Sticker bounds={ref} rot={-12} kind="round" style={{ top: "15%", right: "7%" }}>
          <b>R</b>
          <small>Restricted</small>
        </Sticker>
        <Sticker bounds={ref} rot={7} kind="white" style={{ top: "11%", right: "22%" }}>
          Class of 2027
        </Sticker>
        <Sticker bounds={ref} rot={-5} kind="red" style={{ top: "14%", left: "40%" }}>
          Hard R is back
        </Sticker>
      </div>
      <span className={s.heroHint} aria-hidden="true">
        Peel the stickers. Scroll for the party.
      </span>
    </section>
  );
}

/* ------------------------------------------------------------------ photo pile */

function rand(i: number, k: number) {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function Pile() {
  const box = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(16);
  const [seed, setSeed] = useState(1);
  const [top, setTop] = useState<Record<number, number>>({});
  const z = useRef(100);
  const [w, setW] = useState(1200);
  useEffect(() => {
    const on = () => setW(box.current?.clientWidth ?? 1200);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  const small = w < 700;
  const pw = small ? 150 : 260;
  const ph = small ? 130 : 210;
  const hgt = small ? 520 : 640;
  const pos = (i: number) => ({
    x: rand(i, seed) * Math.max(10, w - pw - 10),
    y: rand(i, seed + 7) * Math.max(10, hgt - ph - 20),
    r: (rand(i, seed + 3) - 0.5) * 30,
  });
  const take = (e: React.MouseEvent) => {
    flash();
    burst(e.clientX, e.clientY, 60);
    setShown((n) => Math.min(PILE.length, n + 1));
    z.current += 1;
    setTop((t) => ({ ...t, [Math.min(PILE.length, shown + 1) - 1]: z.current }));
  };
  return (
    <section className={s.pileSec} aria-label="The night in photos">
      <div className={s.pileHead}>
        <h2>
          The night,
          <em> in photos.</em>
        </h2>
        <p>Every print is a frame from the finished film. Drag them around. Take another. Shake the pile.</p>
        <div className={s.pileBtns}>
          <button type="button" onClick={take}>
            Take a photo
          </button>
          <button type="button" onClick={(e) => { setSeed((x) => x + 1); burst(e.clientX, e.clientY, 40); }}>
            Shake the pile
          </button>
          <span>
            {shown} of {PILE.length} shots
          </span>
        </div>
      </div>
      <div className={s.pile} ref={box} style={{ height: hgt }}>
        {PILE.slice(0, shown).map((k, i) => {
          const p = pos(i);
          const t = Number(k.split("_")[2]);
          return (
            <motion.figure
              key={k}
              className={s.print}
              style={{ width: pw, zIndex: top[i] ?? i + 1 }}
              initial={{ x: p.x, y: -260, rotate: p.r * 2, opacity: 0 }}
              animate={{ x: p.x, y: p.y, rotate: p.r, opacity: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 16, delay: i < 16 ? i * 0.04 : 0 }}
              drag
              dragConstraints={box}
              dragMomentum
              dragElastic={0.2}
              whileDrag={{ scale: 1.08, rotate: 0 }}
              onPointerDown={() => {
                z.current += 1;
                setTop((o) => ({ ...o, [i]: z.current }));
              }}
            >
              <img src={`${V}/pile/${k}.jpg`} alt="" draggable={false} />
              <span className={s.printStamp}>{`'26 12 11`}</span>
              <figcaption>{`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")} into the film`}</figcaption>
            </motion.figure>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 01 the film */

function Theater() {
  const [cur, setCur] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const c = CLIPS[cur];
  useEffect(() => {
    const v = ref.current;
    if (!v || !playing) return;
    v.muted = false;
    v.currentTime = 0;
    v.play().catch(() => setPlaying(false));
  }, [cur, playing]);
  return (
    <div className={s.theater}>
      <div className={s.screen}>
        <video ref={ref} key={c.k} src={clipSrc(c.k)} poster={clipPoster(c.k)} playsInline preload="none" controls={playing} onEnded={() => setPlaying(false)} />
        {!playing && (
          <button type="button" className={s.screenCover} onClick={(e) => { setPlaying(true); burst(e.clientX, e.clientY, 50); }} aria-label={`Play ${c.title} with sound`}>
            <span className={s.screenAt}>From the film at {c.at}</span>
            <span className={s.screenTitle}>{c.title}</span>
            <span className={s.screenLine}>{c.line}</span>
            <span className={s.play}>
              <i aria-hidden="true" />
              Play with sound
            </span>
          </button>
        )}
      </div>
      <ol className={s.reel}>
        {CLIPS.map((x, i) => (
          <li key={x.k}>
            <ClipTile c={x} i={i} on={i === cur} pick={() => { setCur(i); setPlaying(true); }} />
          </li>
        ))}
      </ol>
    </div>
  );
}

function ClipTile({ c, i, on, pick }: { c: (typeof CLIPS)[number]; i: number; on: boolean; pick: () => void }) {
  const v = useRef<HTMLVideoElement>(null);
  const [hov, setHov] = useState(false);
  return (
    <button
      type="button"
      className={s.tile}
      data-on={on ? "" : undefined}
      onClick={pick}
      onMouseEnter={() => {
        setHov(true);
        v.current?.play().catch(() => {});
      }}
      onMouseLeave={() => {
        setHov(false);
        if (v.current) {
          v.current.pause();
          v.current.currentTime = 0;
        }
      }}
    >
      <span className={s.tileMedia}>
        <img src={clipPoster(c.k)} alt="" />
        <video ref={v} src={hov ? clipSrc(c.k) : undefined} muted playsInline loop preload="none" data-show={hov ? "" : undefined} />
      </span>
      <span className={s.tileTx}>
        <span className={s.tileN}>{String(i + 1).padStart(2, "0")}</span>
        <b>{c.title}</b>
        <span className={s.tileMeta}>
          {c.at} in, {c.dur}
        </span>
      </span>
    </button>
  );
}

function Credits() {
  return (
    <div className={s.credits}>
      {CREDITS.map((x, i) => (
        <Reveal key={x.k} delay={i * 0.04} className={s.credRow}>
          <span>{x.k}</span>
          <b>{x.v}</b>
        </Reveal>
      ))}
    </div>
  );
}

function Contains() {
  return (
    <div className={s.contains}>
      <img src={`${V}/st_rays.jpg`} alt="" className={s.containsBg} />
      <div className={s.containsIn}>
        <span className={s.gateWarn}>Warning</span>
        <h3>{CONTAINS.head}</h3>
        <ul>
          {CONTAINS.list.map((x, i) => (
            <Reveal key={x} delay={i * 0.08} y={12}>
              <li data-last={i === CONTAINS.list.length - 1 ? "" : undefined}>{x}</li>
            </Reveal>
          ))}
        </ul>
        <span className={s.containsNote}>{CONTAINS.note}</span>
      </div>
    </div>
  );
}

function Film() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section className={s.sec} id="film" ref={ref}>
      <div className={s.wrap}>
        <Head
          n={FILM.n}
          label={FILM.label}
          title={FILM.title}
          body={FILM.body}
          stickers={
            <Sticker bounds={ref} rot={9} kind="round" className={s.headSticker}>
              <b>91</b>
              <small>Minutes</small>
            </Sticker>
          }
        />
        <Reveal>
          <Theater />
        </Reveal>
        <div className={s.filmLow}>
          <Credits />
          <Contains />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 02 the gap */

function ShareChart() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const [hover, setHover] = useState<number | null>(null);
  const W = 1200;
  const H = 540;
  const L = 58;
  const R = 210;
  const T = 104;
  const B = 46;
  const PW = W - L - R;
  const x = (yr: number) => L + ((yr - 1995) / 29) * PW;
  const y = (v: number) => T + (1 - v / 25) * (H - T - B);
  const d = COMEDY_SHARE.map(([yr, v], i) => `${i ? "L" : "M"}${x(yr).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${d} L${x(2024)} ${y(0)} L${x(1995)} ${y(0)} Z`;
  const avg = (a: number, b: number) => {
    const r = COMEDY_SHARE.filter(([yr]) => yr >= a && yr <= b);
    return r.reduce((t, [, v]) => t + v, 0) / r.length;
  };
  const aE = avg(1995, 2008);
  const aL = avg(2017, 2024);
  const drop = Math.round((1 - aL / aE) * 100);
  const marks = [
    { yr: 2003, t: "Bruce Almighty" },
    { yr: 2009, t: "The Hangover" },
    { yr: 2020, t: "Theaters close" },
  ];
  const cur = hover ?? 29;
  const [cy, cv] = COMEDY_SHARE[cur];
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const yr = Math.round(1995 + ((px - L) / PW) * 29);
    setHover(Math.max(0, Math.min(29, yr - 1995)));
  };
  return (
    <div className={s.chartCard} ref={ref}>
      <div className={s.chartTop}>
        <div>
          <span className={s.chartLabel}>Comedy&apos;s share of the North American box office</span>
          <div className={s.chartRead}>
            <b>{cy}</b>
            <b className={s.red}>{cv.toFixed(1)}%</b>
            <span>{COMEDY_TOP[cy] ? `Top comedy: ${COMEDY_TOP[cy]}` : cy >= 2020 && cy <= 2022 ? "Pandemic years" : "Move across the chart"}</span>
          </div>
        </div>
        <div className={s.chartDrop}>
          <b>&minus;{drop}%</b>
          <span>average share, 2017–2024 against 1995–2008</span>
        </div>
      </div>
      <svg className={s.chart} viewBox={`0 0 ${W} ${H}`} onPointerMove={onMove} onPointerLeave={() => setHover(null)} role="img" aria-label={`Comedy's share of the domestic box office from 1995 to 2024, averaging ${aE.toFixed(1)}% from 1995 to 2008 and ${aL.toFixed(1)}% from 2017 to 2024`}>
        <rect x={x(1995)} y={T} width={x(2008) - x(1995)} height={H - T - B} className={s.bandA} />
        <rect x={x(2017)} y={T} width={x(2024) - x(2017)} height={H - T - B} className={s.bandB} />
        <text x={x(1995) + 2} y={30} className={s.railT}>
          1995–2008
        </text>
        <text x={x(1995) + 2} y={54} className={s.railV}>
          {aE.toFixed(1)}% average
        </text>
        <text x={x(2024)} y={30} className={s.railT} textAnchor="end">
          2017–2024
        </text>
        <text x={x(2024)} y={54} className={`${s.railV} ${s.railRed}`} textAnchor="end">
          {aL.toFixed(1)}% average
        </text>
        {[0, 5, 10, 15, 20, 25].map((v) => (
          <g key={v}>
            <line x1={L} x2={L + PW} y1={y(v)} y2={y(v)} className={s.gridL} />
            <text x={L - 12} y={y(v) + 4} textAnchor="end" className={s.axisT}>
              {v}%
            </text>
          </g>
        ))}
        {[1995, 2000, 2005, 2010, 2015, 2020, 2024].map((yr) => (
          <text key={yr} x={x(yr)} y={H - 14} textAnchor="middle" className={s.axisT}>
            {yr}
          </text>
        ))}
        <line x1={x(1995)} x2={x(2008)} y1={y(aE)} y2={y(aE)} className={s.avgL} />
        <line x1={x(2017)} x2={x(2024)} y1={y(aL)} y2={y(aL)} className={`${s.avgL} ${s.avgRed}`} />
        <motion.path d={area} className={s.areaP} initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : undefined} transition={{ duration: 1, delay: 1.4 }} />
        <motion.path d={d} className={s.lineP} initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : undefined} transition={{ duration: 2, ease: EASE }} />
        {marks.map((m) => {
          const v = COMEDY_SHARE[m.yr - 1995][1];
          return (
            <g key={m.yr}>
              <line x1={x(m.yr)} x2={x(m.yr)} y1={78} y2={y(v) - 8} className={s.leader} />
              <text x={x(m.yr)} y={72} textAnchor="middle" className={s.markT}>
                {m.t}, {m.yr}
              </text>
              <circle cx={x(m.yr)} cy={y(v)} r={5} className={s.markDot} />
            </g>
          );
        })}
        <line x1={x(cy)} x2={x(cy)} y1={T} y2={y(0)} className={s.hair} />
        <circle cx={x(cy)} cy={y(cv)} r={8} className={s.hairDot} />
        <g transform={`translate(${L + PW + 34} ${y(aE)})`}>
          <line x1={-26} x2={-6} y1={0} y2={0} className={s.gutterL} />
          <text x={0} y={5} className={s.gutterT}>
            {aE.toFixed(1)}%
          </text>
        </g>
        <g transform={`translate(${L + PW + 34} ${y(aL)})`}>
          <line x1={-26} x2={-6} y1={0} y2={0} className={`${s.gutterL} ${s.avgRed}`} />
          <text x={0} y={5} className={`${s.gutterT} ${s.railRed}`}>
            {aL.toFixed(1)}%
          </text>
        </g>
      </svg>
      <p className={s.chartSrc}>Source: The Numbers, domestic market share by genre, 1995 to 2024.</p>
    </div>
  );
}

function Comps() {
  const lo = Math.log10(8);
  const hi = Math.log10(600);
  const pos = (v: number) => `${((Math.log10(v) - lo) / (hi - lo)) * 100}%`;
  const rows = [...COMPS].sort((a, b) => b.ww / b.budget - a.ww / a.budget);
  return (
    <div className={s.chartCard}>
      <div className={s.chartTop}>
        <div>
          <span className={s.chartLabel}>Nine R-rated comedies: what they cost, what they made</span>
          <div className={s.compKey}>
            <span>
              <i data-k="b" /> Budget
            </span>
            <span>
              <i data-k="g" /> Worldwide gross
            </span>
          </div>
        </div>
      </div>
      <div className={s.comps}>
        <div className={s.compAxis}>
          <span />
          <div>
            {[10, 25, 50, 100, 250, 500].map((t) => (
              <i key={t} style={{ left: pos(t) }}>
                ${t}M
              </i>
            ))}
          </div>
          <span />
        </div>
        {rows.map((c, i) => (
          <Reveal key={c.t} delay={i * 0.05} y={10} className={s.compRow}>
            <span className={s.compName}>
              <b>{c.t}</b>
              <small>
                {c.y}, ${c.budget}M to ${Math.round(c.ww)}M
              </small>
            </span>
            <div className={s.compTrack}>
              {[10, 25, 50, 100, 250, 500].map((t) => (
                <i key={t} className={s.compTick} style={{ left: pos(t) }} />
              ))}
              <span className={s.compBar} style={{ left: pos(c.budget), right: `calc(100% - ${pos(c.ww)})` }} />
              <span className={s.compB} style={{ left: pos(c.budget) }} />
              <span className={s.compG} style={{ left: pos(c.ww) }} />
            </div>
            <b className={s.compX}>{(c.ww / c.budget).toFixed(1)}x</b>
          </Reveal>
        ))}
      </div>
      <p className={s.chartSrc}>Source: Box Office Mojo. Production budgets as reported. Scale is logarithmic.</p>
    </div>
  );
}

function Gap() {
  return (
    <section className={s.sec} id="gap">
      <div className={s.wrap}>
        <Head n={GAP.n} label={GAP.label} title={GAP.title} body={GAP.body} />
        <Reveal>
          <ShareChart />
        </Reveal>
        <Reveal>
          <Comps />
        </Reveal>
        <div className={s.big4}>
          {GAP.genz.map((g, i) => (
            <Reveal key={g.v} delay={i * 0.06} className={s.big4Cell}>
              <b>{g.v}</b>
              <span>{g.label}</span>
              <small>{g.src}</small>
            </Reveal>
          ))}
        </div>
        <div className={s.leawood}>
          <Reveal className={s.leawoodQuote}>
            <img src={`${V}/st_flag.jpg`} alt="" />
            <blockquote>
              <p>&ldquo;{GAP.quote.text}&rdquo;</p>
              <cite>{GAP.quote.who}</cite>
            </blockquote>
          </Reveal>
          <Reveal delay={0.08} className={s.leawoodTx}>
            <span className={s.chartLabel}>Why AMC, why now</span>
            <h3>{GAP.leawood.head}</h3>
            <p>{GAP.leawood.body}</p>
            <small>{GAP.leawood.src}</small>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 03 the pulse */

function Phone() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { margin: "-20% 0px" });
  const [n, setN] = useState(0);
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    if (!seen) return;
    let alive = true;
    let i = n;
    const step = () => {
      if (!alive) return;
      setTyping(true);
      setTimeout(() => {
        if (!alive) return;
        setTyping(false);
        i = i >= PULSE.chat.length ? 1 : i + 1;
        setN(i);
        setTimeout(step, i >= PULSE.chat.length ? 4200 : 1500);
      }, 1100);
    };
    const t = setTimeout(step, 400);
    return () => {
      alive = false;
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);
  const msgs = PULSE.chat.slice(0, n);
  return (
    <div className={s.phone} ref={ref}>
      <div className={s.phoneTop}>
        <span className={s.phoneAvatar}>?</span>
        <div>
          <b>where did comedies go</b>
          <small>23 threads, 299 replies</small>
        </div>
      </div>
      <div className={s.phoneBody}>
        {msgs.map((m, i) => (
          <motion.div key={`${i}-${m.q}`} className={s.bubble} initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.35, ease: EASE }}>
            <p>{m.q}</p>
            <span className={s.bubbleUp}>&#9650; {m.up}</span>
          </motion.div>
        ))}
        {typing && (
          <div className={s.typing} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        )}
      </div>
      <div className={s.phoneBar} aria-hidden="true">
        <span>Reply to the thread</span>
      </div>
    </div>
  );
}

function Pulse() {
  return (
    <section className={s.sec} id="pulse">
      <div className={s.wrap}>
        <Head n={PULSE.n} label={PULSE.label} title={PULSE.title} body={PULSE.body} />
        <div className={s.pulseGrid}>
          <Reveal className={s.themes}>
            <span className={s.chartLabel}>What people say killed the studio comedy</span>
            <ul>
              {PULSE.themes.map((t, i) => (
                <li key={t.t} data-k={t.k}>
                  <div className={s.themeTop}>
                    <b>{t.t}</b>
                    <span>{t.share.toFixed(1)}%</span>
                  </div>
                  <small>{t.d}</small>
                  <i>
                    <motion.b initial={{ scaleX: 0 }} whileInView={{ scaleX: t.share / PULSE.themes[0].share }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.08, ease: EASE }} />
                  </i>
                </li>
              ))}
            </ul>
            <p className={s.chartSrc}>{PULSE.themesNote}</p>
          </Reveal>
          <Reveal delay={0.1} className={s.phoneWrap}>
            <Phone />
          </Reveal>
        </div>
        <div className={s.objections}>
          <h3 className={s.subHead}>Three objections, answered</h3>
          {PULSE.answers.map((a, i) => (
            <div key={a.them} className={s.objRow}>
              <Reveal y={16} className={s.objThem}>
                <span>Reddit, {a.up}</span>
                <p>{a.them}</p>
              </Reveal>
              <Reveal y={16} delay={0.25 + i * 0.05} className={s.objUs}>
                <span>Us</span>
                <p>{a.us}</p>
              </Reveal>
            </div>
          ))}
        </div>
        <div className={s.statLine}>
          {PULSE.stats.map((x) => (
            <span key={x.label}>
              <b>{x.v}</b> {x.label}
            </span>
          ))}
        </div>
        <p className={s.chartSrc}>{PULSE.src}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 04 the audience */

function Count({ to, on, dur = 2.4 }: { to: number; on: boolean; dur?: number }) {
  const mv = useMotionValue(0);
  const [v, setV] = useState(0);
  useMotionValueEvent(mv, "change", (x) => setV(x));
  useEffect(() => {
    if (!on) return;
    const c = animate(mv, to, { duration: dur, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [on, to, dur, mv]);
  return <>{fmt(v)}</>;
}

function Live() {
  const ref = useRef<HTMLDivElement>(null);
  const hearts = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { margin: "-20% 0px" });
  const [done, setDone] = useState(false);
  const [ci, setCi] = useState(0);
  useHearts(hearts, seen);
  useEffect(() => {
    if (!seen) return;
    const t = setTimeout(() => {
      setDone(true);
      burstFrom(ref.current, 120);
    }, 2600);
    return () => clearTimeout(t);
  }, [seen]);
  useEffect(() => {
    if (!seen) return;
    const id = setInterval(() => setCi((x) => x + 1), 1400);
    return () => clearInterval(id);
  }, [seen]);
  const vis = [0, 1, 2].map((k) => AUD.comments[(ci + k) % AUD.comments.length]);
  return (
    <div className={s.live} ref={ref}>
      <img src={`${V}/pile/p_19_2130.jpg`} alt="" className={s.liveBg} />
      <div className={s.liveShade} aria-hidden="true" />
      <div className={s.liveTop}>
        <span className={s.livePill}>Live</span>
        <span className={s.liveHandle}>{AUD.live.handle}</span>
        <span className={s.liveCount}>
          <Count to={2000000} on={seen} />
          <small>{AUD.live.reachLabel}</small>
        </span>
      </div>
      <div className={s.liveHearts} ref={hearts} aria-hidden="true" />
      <ul className={s.liveChat}>
        {vis.map((c, k) => (
          <motion.li key={`${ci}-${k}`} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: k * 0.05 }}>
            <b>fkdupuniversity</b> {c}
          </motion.li>
        ))}
      </ul>
      <motion.div className={s.liveWin} initial={{ scale: 0, rotate: -8 }} animate={done ? { scale: 1, rotate: -4 } : { scale: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14 }}>
        2,000,000+ a month
        <small>{AUD.live.paid}</small>
      </motion.div>
    </div>
  );
}

function Growth() {
  const W = 640;
  const H = 300;
  const L = 18;
  const R = 18;
  const T = 44;
  const B = 44;
  const max = 7000;
  const x = (i: number) => L + (i / (GROWTH.length - 1)) * (W - L - R);
  const y = (v: number) => T + (1 - v / max) * (H - T - B);
  const d = GROWTH.map((g, i) => `${i ? "L" : "M"}${x(i)} ${y(g.v)}`).join(" ");
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <div className={s.growth} ref={ref}>
      <span className={s.chartLabel}>Followers, September to November, $0 spent</span>
      <svg viewBox={`0 0 ${W} ${H}`} className={s.growthSvg} role="img" aria-label="Follower growth from 1,200 to 6,500 in ten weeks">
        <motion.path d={`${d} L${x(GROWTH.length - 1)} ${y(0)} L${x(0)} ${y(0)} Z`} className={s.areaP} initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : undefined} transition={{ delay: 1 }} />
        <motion.path d={d} className={s.lineP} initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : undefined} transition={{ duration: 1.6, ease: EASE }} />
        {GROWTH.map((g, i) => (
          <g key={g.d}>
            <circle cx={x(i)} cy={y(g.v)} r={6} className={s.markDot} />
            <text x={x(i)} y={y(g.v) - 16} textAnchor={i === 0 ? "start" : i === GROWTH.length - 1 ? "end" : "middle"} className={s.growV}>
              {fmt(g.v)}
            </text>
            <text x={x(i)} y={H - 14} textAnchor={i === 0 ? "start" : i === GROWTH.length - 1 ? "end" : "middle"} className={s.axisT}>
              {g.d}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function Audience() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section className={s.sec} id="audience" ref={ref}>
      <div className={s.wrap}>
        <Head
          n={AUD.n}
          label={AUD.label}
          title={AUD.title}
          body={AUD.body}
          stickers={
            <Sticker bounds={ref} rot={-8} kind="white" className={s.headSticker}>
              Dean&apos;s list
            </Sticker>
          }
        />
        <Reveal>
          <Live />
        </Reveal>
        <div className={s.audGrid}>
          <Reveal>
            <Growth />
          </Reveal>
          <Reveal delay={0.08} className={s.yola}>
            <span className={s.chartLabel}>Dope As Yola, the Dean</span>
            <div className={s.yolaNums}>
              {AUD.yola.map((x) => (
                <div key={x.label}>
                  <b>{x.v}</b>
                  <span>{x.label}</span>
                </div>
              ))}
            </div>
            <span className={s.chartLabel}>Where his audience is</span>
            <ol className={s.cities}>
              {AUD.cities.map((c, i) => (
                <li key={c}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {c}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
        <Reveal className={s.improv}>
          <div className={s.improvImg}>
            <img src="/fkd-up/ai_stage.jpg" alt="" />
            <span className={s.tag}>AI example image</span>
          </div>
          <div className={s.improvTx}>
            <h3>{AUD.improv.head}</h3>
            <p>{AUD.improv.body}</p>
            <div className={s.improvNums}>
              {AUD.improv.stats.map((x) => (
                <div key={x.label}>
                  <b>{x.v}</b>
                  <span>{x.label}</span>
                </div>
              ))}
            </div>
            <small>{AUD.improv.note}</small>
          </div>
        </Reveal>
        <p className={s.chartSrc}>{AUD.src}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 05 the ideas */

function Lead() {
  const [film, setFilm] = useState(false);
  return (
    <div className={s.lead}>
      <button type="button" className={s.leadCard} onMouseEnter={() => setFilm(true)} onMouseLeave={() => setFilm(false)} onClick={() => setFilm((f) => !f)} aria-label="Show the scene from the film">
        <img src={LEAD.img2} alt="" data-show={film ? "" : undefined} />
        <span className={s.leadTitleCard} data-hide={film ? "" : undefined}>
          {LEAD.card.map((l, i) => (
            <span key={l} data-big={i === 0 ? "" : undefined}>
              {l}
            </span>
          ))}
        </span>
        <span className={s.leadHint}>{film ? "From the film, 72:22" : "Hover for the scene"}</span>
      </button>
      <div className={s.leadTx}>
        <span className={s.headTag}>
          <b>01</b>
          {LEAD.kicker}
        </span>
        <h3>{LEAD.title}</h3>
        <p className={s.leadFrom}>{LEAD.from}</p>
        {LEAD.what.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <div className={s.leadAmc}>
          <span>What AMC gets</span>
          <p>{LEAD.amc}</p>
        </div>
      </div>
    </div>
  );
}

function Ideas() {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<string>("All");
  const [open, setOpen] = useState<Idea | null>(null);
  const list = phase === "All" ? IDEAS : IDEAS.filter((x) => x.phase === phase);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  return (
    <section className={s.sec} id="ideas" ref={ref}>
      <div className={s.wrap}>
        <Head n={IDEAS_HEAD.n} label={IDEAS_HEAD.label} title={IDEAS_HEAD.title} body={IDEAS_HEAD.body} />
        <Reveal>
          <Lead />
        </Reveal>
        <div className={s.flt} role="tablist" aria-label="Filter ideas by phase">
          {["All", ...IDEA_PHASES].map((p) => (
            <button key={p} type="button" role="tab" aria-selected={p === phase} data-on={p === phase ? "" : undefined} onClick={() => setPhase(p)}>
              {p}
              <span>{p === "All" ? IDEAS.length : IDEAS.filter((x) => x.phase === p).length}</span>
            </button>
          ))}
        </div>
        <motion.div layout className={s.flyers}>
          {list.map((x, i) => (
            <motion.button
              layout
              key={x.t}
              type="button"
              className={s.flyer}
              style={{ rotate: ((i * 37) % 7) - 3 }}
              whileHover={{ rotate: 0, y: -8, scale: 1.02 }}
              onClick={() => setOpen(x)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <span className={s.tape} aria-hidden="true" />
              <span className={s.flyerImg}>
                <img src={x.img} alt="" loading="lazy" />
                <span className={s.tag}>{x.src === "ai" ? "AI example image" : "From the film"}</span>
              </span>
              <span className={s.flyerTx}>
                <span className={s.flyerPhase}>{x.phase}</span>
                <b>{x.t}</b>
                <small>{x.where}</small>
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>
      {open && (
        <div className={s.modal} role="dialog" aria-modal="true" aria-label={open.t} onClick={() => setOpen(null)} data-lenis-prevent>
          <motion.div className={s.modalIn} onClick={(e) => e.stopPropagation()} initial={{ opacity: 0, y: 30, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.4, ease: EASE }}>
            <div className={s.modalImg}>
              {open.vid ? <video src={open.vid} poster={open.img} autoPlay muted loop playsInline /> : <img src={open.img} alt="" />}
              <span className={s.tag}>{open.src === "ai" ? (open.vid ? "AI example" : "AI example image") : "From the film"}</span>
            </div>
            <div className={s.modalTx}>
              <span className={s.flyerPhase}>{open.phase}</span>
              <h3>{open.t}</h3>
              <dl>
                <dt>In the film</dt>
                <dd>{open.from}</dd>
                <dt>What we do</dt>
                <dd>{open.what}</dd>
                <dt>What AMC gets</dt>
                <dd>{open.amc}</dd>
                <dt>Where</dt>
                <dd>{open.where}</dd>
              </dl>
              <button type="button" className={s.modalX} onClick={() => setOpen(null)}>
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ 06 the rollout */

const TIER_VIDEO = [`${V}/act_fountain.mp4`, `${V}/act_lobby.mp4`, `${V}/act_quad.mp4`];

function Tiers() {
  return (
    <div className={s.tiers}>
      {ROLLOUT.tiers.map((t, i) => (
        <Reveal key={t.h} delay={i * 0.08} className={s.tier}>
          <div className={s.tierMedia}>
            <video src={TIER_VIDEO[i]} poster={t.img} autoPlay muted loop playsInline preload="none" />
            <span className={s.tag}>AI example</span>
          </div>
          <div className={s.tierTx}>
            <span className={s.flyerPhase}>{t.tag}</span>
            <h3>{t.h}</h3>
            <p>{t.b}</p>
            <ul>
              {t.list.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <div className={s.tierPrice}>
              <b>{usd(t.price)}</b>
              <span>per market</span>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function Clock() {
  const [i, setI] = useState(2);
  const p = ROLLOUT.clock.phases[i];
  const ideas = [LEAD.title, ...IDEAS.map((x) => x.t)].filter((t) => (t === LEAD.title ? p.h === "The reveal" : IDEAS.find((x) => x.t === t)?.phase === p.h));
  return (
    <div className={s.clock}>
      <h3 className={s.subHead}>The campaign clock</h3>
      <div className={s.clockTabs} role="tablist" aria-label="Campaign phases">
        {ROLLOUT.clock.phases.map((x, k) => (
          <button key={x.n} type="button" role="tab" aria-selected={k === i} data-on={k === i ? "" : undefined} onClick={() => setI(k)}>
            <span>{x.n}</span>
            <b>{x.h}</b>
            <small>{x.when}</small>
          </button>
        ))}
      </div>
      <div className={s.clockBody}>
        <div className={s.clockLeft}>
          <p className={s.clockGoal}>{p.goal}</p>
          <ul className={s.clockIdeas}>
            {ideas.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <span className={s.clockKpi}>Measured by {p.kpi.toLowerCase()}</span>
        </div>
        <ul className={s.wts}>
          {ROLLOUT.clock.channels.map((c, k) => (
            <li key={c}>
              <span>{c}</span>
              <i>
                <motion.b animate={{ scaleX: p.w[k] / 5 }} transition={{ duration: 0.5, ease: EASE }} />
              </i>
            </li>
          ))}
          <li className={s.wtsNote}>{ROLLOUT.clock.note}</li>
        </ul>
      </div>
    </div>
  );
}

const MARQUEE_XY: Record<string, [number, number]> = {
  "Los Angeles": CITY_XY["Los Angeles"] as [number, number],
  "New York": CITY_XY["Brooklyn"] as [number, number],
  Chicago: CITY_XY["Chicago"] as [number, number],
  Houston: CITY_XY["Sugar Land"] as [number, number],
};

function MapBlock() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <div className={s.mapBlock}>
      <div className={s.mapSide}>
        <h3 className={s.subHead}>The marquee four</h3>
        <ul>
          {ROLLOUT.marquee.map((c) => (
            <li key={c} data-on={hover === c ? "" : undefined} onMouseEnter={() => setHover(c)} onMouseLeave={() => setHover(null)}>
              <b>{c}</b>
              <span>{fmt(MARQUEE_DEMO[c])} people aged 17 to 30</span>
            </li>
          ))}
        </ul>
        <p className={s.chartSrc}>{ROLLOUT.mapNote}</p>
      </div>
      <svg className={s.mapSvg} viewBox="0 0 975 610" role="img" aria-label="Map of the United States with the four marquee markets: Los Angeles, New York, Chicago and Houston">
        <path d={US_NATION} className={s.mapNation} />
        <path d={US_STATES} className={s.mapStates} />
        {ROLLOUT.marquee.map((c) => {
          const [mx, my] = MARQUEE_XY[c];
          const on = hover === c;
          return (
            <g key={c} onMouseEnter={() => setHover(c)} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
              <circle cx={mx} cy={my} r={30} fill="transparent" />
              <circle cx={mx} cy={my} r={on ? 26 : 14} className={s.mapPulse} />
              <circle cx={mx} cy={my} r={on ? 9 : 7} className={s.mapStar} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Rollout() {
  return (
    <section className={s.sec} id="rollout">
      <div className={s.wrap}>
        <Head n={ROLLOUT.n} label={ROLLOUT.label} title={ROLLOUT.title} body={ROLLOUT.body} />
        <Tiers />
        <Reveal>
          <Clock />
        </Reveal>
        <Reveal>
          <MapBlock />
        </Reveal>
        <div className={s.measure}>
          <h3 className={s.subHead}>What AMC sees, by market and by week</h3>
          <ol>
            {ROLLOUT.measure.map((m, i) => (
              <Reveal key={m.k} delay={i * 0.05} y={12}>
                <li>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <b>{m.k}</b>
                  <p>{m.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 07 the number */

const SEG = ["#fafafa", "#9d9da6", "#55555d", "#fd3737", "#9e1f1f"];

function Budget() {
  const [k, setK] = useState(1);
  const z = BUDGET.sizes[k];
  const mv = useMotionValue(z.price);
  const [shown, setShown] = useState(z.price);
  useMotionValueEvent(mv, "change", (v) => setShown(v));
  useEffect(() => {
    const c = animate(mv, z.price, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [z.price, mv]);
  const lines = BUDGET.sizes[2].lines.map((l) => z.lines.find((x) => x.h === l.h) ?? { ...l, amt: 0, q: "Not included" });
  return (
    <section className={s.sec} id="budget">
      <div className={s.wrap}>
        <Head n={BUDGET.n} label={BUDGET.label} title={BUDGET.title} body={BUDGET.body} />
        <Reveal className={s.builder}>
          <div className={s.sizes} role="tablist" aria-label="Launch size">
            {BUDGET.sizes.map((x, i) => (
              <button
                key={x.key}
                type="button"
                role="tab"
                aria-selected={i === k}
                data-on={i === k ? "" : undefined}
                onClick={(e) => {
                  setK(i);
                  if (i > 0) burst(e.clientX, e.clientY, i === 2 ? 140 : 70);
                }}
              >
                <span>{x.tag}</span>
                <b>{x.name}</b>
                <small>{usd(x.price)}</small>
              </button>
            ))}
          </div>
          <div className={s.buildMain}>
            <div className={s.buildPrice}>
              <b>{usd(shown)}</b>
              <span>{z.name} launch, all fifty markets</span>
            </div>
            <div className={s.stack} aria-label="Budget allocation">
              {z.lines.map((l) => (
                <motion.i key={l.h} layout style={{ background: SEG[l.c], flexGrow: l.amt }} title={`${l.h}: ${usd(l.amt)}`} transition={{ duration: 0.6, ease: EASE }} />
              ))}
            </div>
            <div className={s.counts}>
              {[
                { v: z.counts.stunts, l: "Marquee stunts" },
                { v: z.counts.lobbies, l: "Lobby takeovers" },
                { v: z.counts.kits, l: "Campus kits" },
                { v: 50, l: "Markets covered" },
              ].map((c) => (
                <div key={c.l}>
                  <motion.b key={`${c.l}-${c.v}`} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                    {c.v}
                  </motion.b>
                  <span>{c.l}</span>
                </div>
              ))}
            </div>
            <ul className={s.lines}>
              {lines.map((l) => (
                <li key={l.h} data-off={l.amt === 0 ? "" : undefined}>
                  <i style={{ background: SEG[l.c] }} />
                  <span>
                    <b>{l.h}</b>
                    <small>{l.q}</small>
                  </span>
                  <em>{l.amt ? usd(l.amt) : "Not included"}</em>
                </li>
              ))}
            </ul>
            {z.bonus.length > 0 && (
              <motion.div className={s.bonus} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <span>Only in the jumbo</span>
                <ul>
                  {z.bonus.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
          <div className={s.extras}>
            <span>On top of every size</span>
            <ul>
              {BUDGET.extras.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <small>{BUDGET.note}</small>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 08 the ask */

function Ask() {
  const cta = useRef<HTMLAnchorElement>(null);
  return (
    <section className={s.sec} id="ask">
      <div className={s.wrap}>
        <Head n={ASK.n} label={ASK.label} title={ASK.title} />
        <ol className={s.asks}>
          {ASK.items.map((a, i) => (
            <Reveal key={a.h} delay={i * 0.06}>
              <li>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <b>{a.h}</b>
                <p>{a.b}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <div className={s.slate}>
          <Reveal className={s.slateTx}>
            <h3>{ASK.slateHead}</h3>
            <p>{ASK.slate}</p>
          </Reveal>
          <ul className={s.pillars}>
            {ASK.pillars.map((p, i) => (
              <Reveal key={p} delay={i * 0.04} y={10}>
                <li>{p}</li>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className={s.team}>
          <h3 className={s.subHead}>The team</h3>
          <div className={s.teamGrid}>
            {TEAM.map((t) => (
              <Reveal key={t.nm} className={s.person}>
                <b>{t.nm}</b>
                <span>{t.rl}</span>
                <ul>
                  {t.li.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
        <div className={s.agency}>
          <div>
            <h3 className={s.subHead}>Crowd Control</h3>
            <p>{WHY.intro}</p>
            <ul className={s.services}>
              {WHY.services.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className={s.clients}>
            {[...WHY.events, ...WHY.brands].map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </div>
      <div className={s.finale} id="talk">
        <img src={`${V}/st_party.jpg`} alt="" className={s.finaleBg} />
        <div className={s.finaleIn}>
          <span className={s.gateWarn}>Viewer discretion is advised</span>
          <p>{NEXT.line}</p>
          <a ref={cta} href={MAIL} className={s.finaleCta} onMouseEnter={() => burstFrom(cta.current, 40)}>
            Talk To Us
          </a>
          <a href={MAIL} className={s.finaleMail}>
            {NEXT.email}
          </a>
        </div>
      </div>
      <footer className={s.foot}>
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <p>{FOOT}</p>
      </footer>
    </section>
  );
}

/* ------------------------------------------------------------------ party mode */

function PartyMode({ open }: { open: boolean }) {
  const [on, setOn] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-fkd-party", on);
    const a = audio.current;
    if (!a) return;
    if (on) {
      a.volume = 0.7;
      a.play().catch(() => setOn(false));
    } else a.pause();
  }, [on]);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => burst(Math.random() * innerWidth, innerHeight * (0.1 + Math.random() * 0.3), 50), 1800);
    return () => clearInterval(id);
  }, [on]);
  if (!open) return null;
  return (
    <>
      <audio ref={audio} src={`${V}/party.mp3`} loop preload="none" />
      {on && <div className={s.partyStrobe} aria-hidden="true" />}
      <button
        ref={btn}
        type="button"
        className={s.partyBtn}
        data-on={on ? "" : undefined}
        aria-pressed={on}
        onClick={() => {
          setOn((x) => !x);
          if (!on) burstFrom(btn.current, 120);
        }}
      >
        <i aria-hidden="true">
          <b />
          <b />
          <b />
          <b />
        </i>
        {on ? "Party mode on" : "Party mode"}
        <small>{on ? "Tap to calm down" : "Sound on, from the film"}</small>
      </button>
    </>
  );
}

/* ------------------------------------------------------------------ page */

export default function FkdUpClient() {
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
  const reduce = useReduced();
  const active = useActive();

  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open || reduce) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: true });
    let raf = 0;
    const t = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(t);
    };
    raf = requestAnimationFrame(t);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [open, reduce]);

  const chants = useMemo(
    () => ({
      a: ["FKD UP University is now enrolling", "Hard R is back", "Laff Mobb presents", "Class of 2027", "Bring your friends"],
      b: ["Sold like a concert", "Fifty markets", "One night", "Every Improv club", "Opening weekend"],
      c: ["Me + Dolphin", "An anthropomorphic film", "Coming to AMC", "Viewer discretion is advised"],
    }),
    [],
  );

  return (
    <main className={s.page}>
      <Gate open={open} onOpen={() => setOpen(true)} />
      <Progress />
      <TopBar active={active} />
      <PartyMode open={open} />
      <Hero open={open} />
      <Chant items={chants.a} tilt={-2} />
      <Pile />
      <Film />
      <Chant items={chants.c} tilt={2} reverse tone="white" />
      <Gap />
      <Pulse />
      <Chant items={chants.a} tilt={-1.5} tone="black" />
      <Audience />
      <Ideas />
      <Chant items={chants.b} tilt={2} reverse />
      <Rollout />
      <Budget />
      <Ask />
    </main>
  );
}
