"use client";

/**
 * LIZA SOBERANO / KILLSHOT x CROWD CONTROL DIGITAL: chapter 03, the drop-week paid plan.
 * Same CCD system as chapter 02 (shared ks.module.css). Example creative is AI-generated and labeled.
 */

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import s from "../liza-killshot-launch/ks.module.css";
import {
  A,
  PASSWORD,
  NAV,
  HERO,
  MARQUEE,
  MOMENTS,
  TIMELINE,
  PHASES,
  LEVERS,
  PAID,
  AUDIENCES,
  PH,
  CUTS,
  CREATIVE,
  AMPLIFY,
  FILM,
  TIERS,
  TRACKING,
  NEXT,
  SOURCES,
} from "@/lib/liza-killshot-drop-week/content";

const EASE = [0.16, 1, 0.3, 1] as const;
const MAIL = `mailto:${NEXT.email}?subject=${encodeURIComponent("KILLSHOT drop week")}`;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const pct = (d: number) => `${(d / TIMELINE.days) * 100}%`;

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
  const v = reduce ? value : n;
  return (
    <span ref={ref}>
      {prefix}
      {decimals ? v.toFixed(decimals) : fmt(v)}
      {suffix}
    </span>
  );
}

/** Scale-in bar: grows from 0 to `to` (0..1) when its track scrolls into view. */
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

function HBars({ rows, max, unit = "" }: { rows: { k: string; v: number; hi?: boolean }[]; max: number; unit?: string }) {
  return (
    <div className={s.hbars}>
      {rows.map((r, i) => (
        <div className={s.hbar} key={r.k} data-self={r.hi ? "" : undefined}>
          <div className={s.hbarK}>{r.k}</div>
          <div className={s.hbarT}>
            <Grow to={Math.max(0.004, r.v / max)} className={s.hbarF} delay={i * 0.06} />
          </div>
          <div className={s.hbarV}>
            {r.v}
            {unit}
          </div>
        </div>
      ))}
    </div>
  );
}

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

function Phone({ vid, poster, img, alt }: { vid?: string; poster?: string; img?: string; alt?: string }) {
  return (
    <div className={s.phone}>
      <div className={s.screen} data-r="916">
        {vid ? (
          <AutoVideo src={vid} poster={poster} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={alt ?? ""} loading="lazy" />
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Gate and chrome
 * ------------------------------------------------------------------------- */

const GATE_KEY = "ks3-unlocked";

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
        <div className={s.gateTitle}>KILLSHOT</div>
        <div className={s.gateBar} />
        <p className={s.intro} style={{ marginBottom: 26 }}>
          Drop week paid plan. Enter the password to continue.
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
        <span>Chapter 03 / Drop week</span>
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
        <span className={s.mono}>for Liza Soberano</span>
      </a>
      <nav className={s.navLinks} aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}>
            {n.label}
          </a>
        ))}
      </nav>
      <Link className={s.navCta} href="/liza-killshot-launch">
        Chapter 02
      </Link>
    </header>
  );
}

function Progress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className={s.progress} style={{ scaleX: x }} />;
}

function Hero() {
  const reduce = useReduced();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.14]);
  return (
    <section className={s.hero} ref={ref} id="top">
      <motion.div className={s.heroMedia} style={{ y, scale }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.heroImg} src={A.rooftopPoster} alt="Example official-video frame: a woman on a rooftop at night" />
      </motion.div>
      <div className={s.heroShade} />
      <div className={s.heroInner}>
        <Reveal>
          <div className={`${s.heroKicker} ${s.mono}`}>{HERO.kicker}</div>
        </Reveal>
        <h1 className={s.heroTitle} aria-label={HERO.title}>
          <span className={s.word} aria-hidden="true">
            <motion.span className={s.letter} initial={reduce ? false : { y: "108%" }} animate={{ y: "0%" }} transition={{ duration: 1.05, ease: EASE, delay: 0.15 }}>
              {HERO.title}
            </motion.span>
          </span>
        </h1>
        <div className={s.heroRow}>
          <Reveal delay={0.35}>
            <div className={s.heroLine}>{HERO.line}</div>
            <p className={s.heroSub}>{HERO.sub}</p>
            <Link className={`${s.chapLink} ${s.mono}`} href="/liza-killshot-launch">
              Chapter 02: <b>The launch plan</b> <span aria-hidden="true">→</span>
            </Link>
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
          <span>{HERO.date}</span>
          <span className={s.photoCredit}>AI example frame, directional only</span>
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

function ProofRow({ items }: { items: { v: number; prefix?: string; suffix?: string; decimals?: number; label: string; note?: string; src: string }[] }) {
  return (
    <Reveal className={s.sub}>
      <div className={`${s.proofK} ${s.mono}`}>The proof</div>
      <div className={s.proofStats} style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((p) => (
          <div key={p.label}>
            <span className={s.statV}>
              <Counter value={p.v} prefix={p.prefix} suffix={p.suffix} decimals={p.decimals} />
            </span>
            <span className={s.statL}>{p.label}</span>
            {p.note && <span className={s.pNote}>{p.note}</span>}
            <span className={`${s.pSrc} ${s.mono}`}>{p.src}</span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/* 01 The week ------------------------------------------------------------- */

function Week() {
  return (
    <section className={s.section} id="week">
      <Head n="01" label="The week" title="The Week">
        Four beats from the tease to the wrap. Paid starts with the cover art and stops before Dec 15.
      </Head>
      <div className={`${s.sumGrid} ${s.sumGrid4}`}>
        {MOMENTS.map((m, i) => (
          <Reveal key={m.n} delay={i * 0.08} style={{ display: "flex" }}>
            <div className={s.sumCard} style={{ width: "100%", minHeight: 260 }}>
              <span className={s.mBig}>{m.n}</span>
              <span className={s.mWhen}>{m.when}</span>
              <h3>{m.head}</h3>
              <p>{m.body}</p>
              <span className={s.mGoal}>{m.goal}</span>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>The calendar</h3>
          <span className={`${s.mono} ${s.dim}`}>Premiere: Friday, December 4</span>
        </div>
        <div className={s.tl}>
          <div className={s.tlTrack}>
            <Grow to={TIMELINE.marks[TIMELINE.marks.length - 1].d / TIMELINE.days} className={s.tlFill} style={{ right: 0 }} />
            <div className={s.tlHold} style={{ left: pct(TIMELINE.hold.from), width: pct(TIMELINE.hold.to - TIMELINE.hold.from) }} />
            {TIMELINE.marks.map((m) => (
              <div key={m.k} className={s.tlMark} data-kind={m.kind} style={{ left: pct(m.d) }} />
            ))}
            {TIMELINE.marks.map((m, i) => (
              <div
                key={`l-${m.k}`}
                className={s.tlLab}
                data-kind={m.kind}
                data-pos={m.pos}
                style={{ left: pct(m.d), transform: i === 0 ? "translateX(-10px)" : undefined, textAlign: i === 0 ? "left" : "center" }}
              >
                <b>{m.k}</b>
                <span className={s.mono}>{m.sub}</span>
              </div>
            ))}
            <div className={s.tlLab} data-kind="hold" data-pos="down" style={{ left: pct((TIMELINE.hold.from + TIMELINE.hold.to) / 2) }}>
              <b>{TIMELINE.hold.k}</b>
              <span className={s.mono}>{TIMELINE.hold.sub}</span>
            </div>
          </div>
          <div className={`${s.tlTicks} ${s.mono}`}>
            {TIMELINE.ticks.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <div className={`${s.stats} ${s.stats3}`}>
          {TIMELINE.why.map((w) => (
            <div key={w.k}>
              <span className={s.statV}>{w.k}</span>
              <span className={s.statL}>{w.v}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* 02 Plan ----------------------------------------------------------------- */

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
      if (i >= PHASES.length - 1) clearInterval(t);
    }, 260);
    return () => clearInterval(t);
  }, [inView]);
  return (
    <section className={s.section} id="plan">
      <Head n="02" label="The plan" title="The Plan">
        Five levers, three phases. Every one of them points at the official video.
      </Head>
      <Reveal>
        <div className={s.flow} style={{ gridTemplateColumns: `repeat(${LEVERS.length}, minmax(0, 1fr))` }}>
          {LEVERS.map((n, i) => (
            <div className={s.flowNode} key={n.k}>
              <div className={s.flowHead}>
                <span className={s.flowDot} />
                {i < LEVERS.length - 1 && (
                  <span className={s.flowLine} style={{ left: 14 }}>
                    <Grow to={1} className={s.flowLineFill} delay={0.2 + i * 0.18} />
                  </span>
                )}
              </div>
              <h4>{n.k}</h4>
              <ul>
                {n.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
      <div className={s.sub}>
        <Reveal>
          <div className={s.subHead}>
            <h3 className={s.h3}>Phase by phase</h3>
            <span className={`${s.mono} ${s.dim}`}>Share of media</span>
          </div>
        </Reveal>
        <div className={s.phases} ref={phasesRef} style={{ gridTemplateColumns: `repeat(${PHASES.length}, minmax(0, 1fr))` }}>
          {PHASES.map((p, i) => (
            <div className={s.phase} key={p.k} data-on={on >= i ? "" : undefined}>
              <span className={s.phaseN}>Phase {String(i + 1).padStart(2, "0")}</span>
              <h4>{p.k}</h4>
              <span className={s.phaseWhen}>
                {p.when} <span className={s.red}>/ {p.share}% of media</span>
              </span>
              <ul>
                {p.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 03 Paid ----------------------------------------------------------------- */

function Mix({ rows }: { rows: { k: string; v: number }[] }) {
  const tone = (i: number) => (i === 0 ? "var(--red)" : i === rows.length - 1 ? "var(--ink3)" : "rgba(253,55,55,0.45)");
  return (
    <>
      <div className={s.mix}>
        {rows.map((m, i) => (
          <span key={m.k} style={{ width: `${m.v}%`, background: tone(i), color: i === 0 ? "var(--ink)" : "var(--paper)" }}>
            {m.v}%
          </span>
        ))}
      </div>
      <div className={`${s.tgtLeg} ${s.mono}`}>
        {rows.map((m, i) => (
          <span key={m.k}>
            <i style={{ background: tone(i), outline: i === rows.length - 1 ? "1px solid var(--line2)" : undefined }} />
            {m.k} {m.v}%
          </span>
        ))}
      </div>
    </>
  );
}

function Paid() {
  const c = PAID.cpm;
  return (
    <section className={s.section} id="paid">
      <Head n="03" label="Where we run" title="Paid Media">
        YouTube leads. Meta and TikTok send people to it. Paid always runs behind what is already working.
      </Head>
      <Reveal>
        <div className={s.jobs}>
          {PAID.jobs.map((j) => (
            <div key={j.k}>
              <b>{j.k}</b>
              <strong>{j.v}</strong>
              <p>{j.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <div className={`${s.grid2} ${s.sub}`}>
        <Reveal>
          <div className={s.subHead}>
            <h3 className={s.h3}>Platform mix</h3>
          </div>
          <Mix rows={PAID.platforms} />
        </Reveal>
        <Reveal delay={0.1}>
          <div className={s.subHead}>
            <h3 className={s.h3}>Market mix</h3>
          </div>
          <Mix rows={PAID.markets} />
        </Reveal>
      </div>
      <Reveal>
        <div className={s.pills} style={{ marginTop: 26 }}>
          {PAID.rules.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </div>
      </Reveal>
      <div className={`${s.grid2} ${s.sub}`}>
        <Reveal>
          <div className={`${s.proofK} ${s.mono}`}>Why we start after Cyber Monday</div>
          <div className={s.duel}>
            <div>
              <span className={s.duelV}>+45%</span>
              <span className={s.statL}>{c.label}</span>
            </div>
            <div>
              <span className={s.duelV}>
                €{c.before.toFixed(2)} → €{c.after.toFixed(2)}
              </span>
              <span className={s.statL}>Fall baseline to Black Friday week. {c.src}</span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={`${s.proofK} ${s.mono}`}>Why YouTube leads</div>
          <div className={s.duel}>
            <div>
              <span className={s.duelV}>
                <Counter value={PAID.yt.v} decimals={1} suffix="M" />
              </span>
              <span className={s.statL}>
                {PAID.yt.label}. {PAID.yt.src}
              </span>
            </div>
            <div>
              <span className={s.duelV}>
                <Counter value={PAID.hrs.v} suffix=" hrs" />
              </span>
              <span className={s.statL}>
                {PAID.hrs.label}. {PAID.hrs.src}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* 04 Audiences ------------------------------------------------------------ */

function Audiences() {
  return (
    <section className={s.section} id="audiences">
      <Head n="04" label="Who we reach" title="Audiences">
        Liza&apos;s home market drives the first day. Four more audiences carry it into the U.S.
      </Head>
      <Reveal>
        <div className={`${s.aud} ${s.aud3}`}>
          {AUDIENCES.map((t) => (
            <div key={t.k}>
              <span className={`${s.mono} ${s.red}`}>{t.k}</span>
              <h4 style={{ marginTop: 10 }}>{t.h}</h4>
              <span className={`${s.mono} ${s.dim}`} style={{ display: "block", fontSize: 11, marginBottom: 10 }}>
                {t.where}
              </span>
              <p>{t.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <div className={`${s.grid2} ${s.sub}`}>
        <Reveal className={s.panel}>
          <div className={s.panelHead}>
            <h4>Ad reach in the Philippines</h4>
            <span className={`${s.mono} ${s.dim}`}>Millions, 2026</span>
          </div>
          <HBars rows={PH.reach} max={100} unit="M" />
        </Reveal>
        <Reveal className={s.panel} delay={0.1}>
          <div className={s.panelHead}>
            <h4>Filipino Americans</h4>
            <span className={`${s.mono} ${s.dim}`}>Thousands, by metro</span>
          </div>
          <HBars rows={PH.diaspora.map((d, i) => ({ ...d, hi: i === 0 }))} max={520} unit="K" />
        </Reveal>
      </div>
    </section>
  );
}

/* 05 Creative ------------------------------------------------------------- */

function Creative() {
  return (
    <section className={s.section} id="creative">
      <Head n="05" label="Cut from the video" title="The Creative">
        Every ad comes from the real 35mm footage and Todd&apos;s hand-drawn art. No AI in the ads, so paid tells the same craftsmanship story.
      </Head>
      <Reveal>
        <div className={`${s.aud} ${s.aud3}`}>
          {CUTS.map((t) => (
            <div key={t.k}>
              <span className={`${s.mono} ${s.red}`}>{t.k}</span>
              <h4 style={{ marginTop: 10 }}>{t.h}</h4>
              <p>{t.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <div className={`${s.aiLabel} ${s.mono}`} style={{ marginBottom: 34 }}>
          <i />
          Format examples from chapter 02, AI-generated and directional only. Live ads use the real footage.
        </div>
      </Reveal>
      <div className={s.phones}>
        {CREATIVE.phones.map((ph, i) => (
          <Reveal key={ph.k} delay={i * 0.08}>
            <div className={s.phoneWrap}>
              <Phone vid={ph.vid} poster={ph.poster} img={ph.img} alt={ph.k} />
              <div className={s.phoneMeta}>
                <span className={`${s.mono} ${s.red}`}>{ph.fmt}</span>
                <h4>{ph.k}</h4>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* 06 Amplify -------------------------------------------------------------- */

function Amplify() {
  return (
    <section className={s.section} id="amplify">
      <Head n="06" label="Everyone posts" title="Amplify">
        {AMPLIFY.intro}
      </Head>
      <div className={s.react}>
        <Reveal>
          <div className={s.reactImg}>
            <span className={s.aiBadge}>AI example</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={A.reaction} alt="Example reaction video thumbnail" loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={s.cal}>
            {AMPLIFY.rows.map((w, i) => (
              <div className={s.calRow} key={w.k} data-self={i === 0 ? "" : undefined}>
                <b>{w.when}</b>
                <div>
                  <h4>{w.k}</h4>
                  <p>{w.b}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <ProofRow items={AMPLIFY.proof} />
    </section>
  );
}

/* 07 Film ----------------------------------------------------------------- */

function Film() {
  return (
    <section className={s.section} id="film">
      <Head n="07" label="The handoff" title="The New IP">
        {FILM.intro}
      </Head>
      <div className={s.film}>
        <Reveal>
          <div className={s.filmImg}>
            <span className={s.aiBadge}>AI example</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={A.film} alt="Example: a creator stitching the Killer Queens announcement" loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className={s.proof}>
            {FILM.plays.map((x) => (
              <li key={x} style={{ fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)", fontFamily: "var(--display)", textTransform: "uppercase", letterSpacing: "-0.01em" }}>
                {x}
              </li>
            ))}
          </ul>
          <div className={s.callout} style={{ marginTop: 28 }}>
            <strong>The video is the proof of concept.</strong> Everyone who watches becomes an audience we can reach again when the film news lands.
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* 08 Budget --------------------------------------------------------------- */

function Budget() {
  const [i, setI] = useState(1);
  const t = TIERS[i];
  return (
    <section className={s.section} id="budget">
      <Head n="08" label="Set the budget" title="The Budget">
        Pick the YouTube goal for drop week. Liza brings about 1M on her own; media covers the rest.
      </Head>
      <Reveal className={s.panel}>
        <div className={s.tgtTabs}>
          {TIERS.map((x, j) => (
            <button key={x.v} type="button" aria-pressed={i === j} onClick={() => setI(j)}>
              {x.v} views{x.rec ? " / Recommended" : ""}
            </button>
          ))}
        </div>
        <div className={s.grid2} style={{ alignItems: "end" }}>
          <div>
            <div className={s.tgtV}>{t.v}</div>
            <div className={`${s.mono} ${s.dim}`} style={{ marginTop: 12 }}>
              YouTube views by Dec 14 / <span className={s.red}>{t.media} media</span>
            </div>
            <div className={s.tgtBar}>
              <span style={{ width: `${t.org}%`, background: "var(--paper)" }} />
              <span style={{ width: `${t.ph}%`, background: "var(--red)" }} />
              <span style={{ width: `${t.us}%`, background: "rgba(253,55,55,0.45)" }} />
            </div>
            <div className={`${s.tgtLeg} ${s.mono}`}>
              <span>
                <i style={{ background: "var(--paper)" }} />
                Organic
              </span>
              <span>
                <i style={{ background: "var(--red)" }} />
                Paid PH
              </span>
              <span>
                <i style={{ background: "rgba(253,55,55,0.45)" }} />
                Paid U.S.
              </span>
            </div>
          </div>
          <div>
            <h3 className={s.h3} style={{ marginBottom: 18 }}>
              {t.h}
            </h3>
            <ul className={s.need} style={{ gridTemplateColumns: "1fr" }}>
              {t.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <p className={s.note} style={{ marginTop: 16 }}>
          Estimates at about $3K per 1M blended views, two-thirds Philippines and one-third U.S. Media spend only, split 60/25/15 across YouTube, Meta and TikTok. A proposal for the team to set, not a forecast.
        </p>
      </Reveal>
    </section>
  );
}

/* 09 Tracking ------------------------------------------------------------- */

function Tracking() {
  return (
    <section className={s.section} id="tracking">
      <Head n="09" label="Rally points" title="Tracking">
        Numbers the whole team can check every day, with rally points to hit along the way.
      </Head>
      <Reveal>
        <div className={`${s.sumGrid} ${s.sumGrid4}`}>
          {TRACKING.rally.map((r) => (
            <div className={s.sumCard} key={r.k} style={{ minHeight: 200 }}>
              <span className={s.mWhen}>{r.k}</span>
              <span className={s.tgtV} style={{ fontSize: "clamp(3rem, 6vw, 5rem)", margin: "14px 0" }}>
                {r.v}
              </span>
              <p>{r.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <p className={s.note} style={{ marginTop: 16 }}>
          Directional rally points for the 6M tier. We set the final ones once the tier is picked.
        </p>
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.pills}>
          {TRACKING.pills.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* Next -------------------------------------------------------------------- */

function Next() {
  return (
    <>
      <div className={s.nextWrap} id="next">
        <div className={s.nextBg}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={A.actionPoster} alt="" />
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
                What we need this week
              </h3>
              <ul className={s.need} style={{ gridTemplateColumns: "1fr" }}>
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
                {NEXT.email}
              </p>
              <div className={s.btns}>
                <a className={s.btn} href={MAIL}>
                  Talk To Us <span aria-hidden="true">→</span>
                </a>
                <Link className={s.btnGhost} href="/liza-killshot-launch">
                  Chapter 02
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <section className={s.section} style={{ paddingTop: 40 }}>
        <details className={s.sources}>
          <summary className={s.mono}>Sources</summary>
          <ol>
            {SOURCES.map((x) => (
              <li key={x.u}>
                <a className={s.refLink} href={x.u} target="_blank" rel="noreferrer">
                  {x.t}
                </a>
              </li>
            ))}
          </ol>
          <p className={s.note} style={{ marginTop: 18 }}>
            Instagram follower count from a third-party tracker, October 2026. The Black Friday CPM figure is vendor data. Media estimates use about $3K per 1M blended YouTube views and are directional. Example creative was generated with AI for chapter 02 and is directional only; live ads use the real footage.
          </p>
        </details>
      </section>
      <footer className={`${s.footer} ${s.mono}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span>Prepared for Liza Soberano by Crowd Control Digital</span>
        <span>December 2026</span>
      </footer>
    </>
  );
}

export default function KillshotDropWeekClient() {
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
      <Week />
      <Plan />
      <div className={s.rule} />
      <Paid />
      <div className={s.rule} />
      <Audiences />
      <div className={s.rule} />
      <Creative />
      <div className={s.rule} />
      <Amplify />
      <div className={s.rule} />
      <Film />
      <div className={s.rule} />
      <Budget />
      <div className={s.rule} />
      <Tracking />
      <Next />
    </main>
  );
}
