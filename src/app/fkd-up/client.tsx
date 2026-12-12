"use client";

/**
 * FKD UP! x AMC: launch pitch for AMC's new distribution arm, from Laff Mobb Studios and Crowd Control Digital.
 * CCD brand system only (#0A0A0A / #FAFAFA / #FD3737, N27 display, Work Sans, Geist Mono).
 * Styles start from the Panchiko page and add a few blocks of their own (see the end of fkd.module.css).
 * All imagery on this page is AI-generated and labeled; no film stills or key art are used.
 */

import { Fragment, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import s from "./fkd.module.css";
import { PASSWORD, A, NAV, HERO, MARQUEE, FILM, STUDIO, IMPROV, KINETIC, PROOF, PLAYBOOK, BANDS, AUDIENCE, PLAN, BUDGET, KIT_MARKETS, MARKETS, WHY_AMC, ASK, TEAM, WHY, NEXT, PULLED } from "./content";

const EASE = [0.16, 1, 0.3, 1] as const;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const usd = (n: number) => `$${fmt(n)}`;
const MAIL = `mailto:${NEXT.email}?subject=${encodeURIComponent("FKD UP! x AMC")}`;
const GATE_KEY = "fkd-up-amc-unlocked";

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

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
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
      {fmt(reduce ? value : n)}
      {suffix}
    </span>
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

function Stats({ items }: { items: { v: number; label: string; prefix?: string; suffix?: string; text?: string }[] }) {
  return (
    <div className={s.stats}>
      {items.map((st) => (
        <div key={st.label}>
          <span className={s.statV}>{st.text ?? <Counter value={st.v} prefix={st.prefix} suffix={st.suffix} />}</span>
          <span className={s.statL}>{st.label}</span>
        </div>
      ))}
    </div>
  );
}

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
        <div className={s.gateTitle}>FKD UP!</div>
        <div className={s.gateBar} />
        <p className={s.intro} style={{ marginBottom: 26 }}>
          A launch plan for AMC. Enter the password to continue.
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
        <span>Laff Mobb Presents</span>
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
      </a>
      <nav className={s.navLinks} aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className={s.navCta} href="#next">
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

function Hero() {
  const reduce = useReduced();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.12]);
  return (
    <section className={s.hero} ref={ref} id="top">
      <motion.div className={s.heroMedia} style={{ y, scale }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.heroImgEl} src={A.hero} alt="A young crowd laughing in a packed, dark movie theater" />
      </motion.div>
      <div className={s.heroShade} />
      <motion.div
        className={s.badge}
        aria-hidden="true"
        initial={reduce ? false : { scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.9 }}
      >
        <motion.svg viewBox="0 0 200 200" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>
          <defs>
            <path id="fkBadge" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text>
            <textPath href="#fkBadge">NOW ENROLLING / FILM ONE OF MANY / LAFF MOBB STUDIOS / </textPath>
          </text>
        </motion.svg>
        <span>UP!</span>
      </motion.div>
      <div className={s.heroInner}>
        <Reveal>
          <div className={`${s.heroKicker} ${s.mono}`}>{HERO.kicker}</div>
        </Reveal>
        <h1 className={s.heroTitle} aria-label={HERO.title}>
          <span className={s.word}>
            <motion.span className={s.letter} initial={reduce ? false : { y: "108%" }} animate={{ y: "0%" }} transition={{ duration: 1.05, ease: EASE, delay: 0.15 }}>
              FKD <span className={s.red}>UP!</span>
            </motion.span>
          </span>
        </h1>
        <div className={s.heroRow}>
          <Reveal delay={0.35}>
            <div className={s.heroLine}>{HERO.line}</div>
            <p className={s.heroSub}>{HERO.sub}</p>
          </Reveal>
          <Reveal delay={0.5}>
            <div className={s.heroStats}>
              {HERO.stats.map((st) => (
                <div key={st.label}>
                  <span className={s.heroStat}>
                    {"text" in st && st.text ? st.text : <Counter value={st.value} prefix={st.prefix} suffix={st.suffix} />}
                  </span>
                  <span className={s.heroStatLabel}>{st.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className={`${s.heroMeta} ${s.mono}`}>
          <span>{HERO.date}</span>
          <span className={s.photoCredit}>AI example image</span>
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

type BandData = { img: string; kicker: string; line: string; alt: string };

function Words({ text, className }: { text: string; className?: string }) {
  const reduce = useReduced();
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      aria-label={text}
      initial={reduce ? "show" : "hide"}
      whileInView="show"
      viewport={{ once: true, margin: "-8% 0px" }}
      variants={{ hide: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className={s.wWrap} aria-hidden="true">
            <motion.span className={s.wIn} variants={{ hide: { y: "110%" }, show: { y: "0%", transition: { duration: 0.9, ease: EASE } } }}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}

function Band({ b }: { b: BandData }) {
  const reduce = useReduced();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1.1, 1.1, 1.1] : [1.22, 1.1, 1.18]);
  return (
    <section className={s.xBand} ref={ref} aria-label={b.line}>
      <motion.div className={s.xBandMedia} style={{ y, scale }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={b.img} alt={b.alt} loading="lazy" />
      </motion.div>
      <div className={s.xBandShade} />
      <div className={s.xBandInner}>
        <Reveal>
          <div className={`${s.mono} ${s.xBandKicker}`}>{b.kicker}</div>
        </Reveal>
        <Words text={b.line} className={s.xBandLine} />
      </div>
      <span className={`${s.mono} ${s.xBandAi}`}>AI example image</span>
    </section>
  );
}

function Film() {
  return (
    <section className={s.section} id="film">
      <Head n="01" label="The film" title="Ready to Release">
        {FILM.intro}
      </Head>
      <div className={s.sumGrid}>
        {FILM.cards.map((it, i) => (
          <Reveal key={it.n} delay={(i % 3) * 0.08} style={{ display: "flex" }}>
            <div className={s.sumCard} style={{ width: "100%", position: "relative", overflow: "hidden", isolation: "isolate" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={s.sumImg} src={A[it.img]} alt="" loading="lazy" />
              <span className={s.sumShade} />
              <span className={s.sumTop}>
                <span className={`${s.mono} ${s.red}`}>{it.n}</span>
                <span className={s.sumBig}>{it.big}</span>
              </span>
              <span className={s.sumText}>
                <h3>{it.head}</h3>
                <p>{it.body}</p>
              </span>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>At a glance</h3>
        </div>
        <ul className={s.facts}>
          {FILM.facts.map((f) => (
            <li key={f.k}>
              <b>{f.k}</b>
              <span>{f.v}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 02 The studio
 * ------------------------------------------------------------------------- */

function Studio() {
  return (
    <section className={s.section} id="studio">
      <Head n="02" label="The studio" title="Film One of Many">
        {STUDIO.intro}
      </Head>
      <Reveal>
        <div className={`${s.why} ${s.why3}`}>
          {STUDIO.pillars.map((p) => (
            <div key={p.h}>
              <h4>{p.h}</h4>
              <p>{p.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 04 The Improv
 * ------------------------------------------------------------------------- */

function Improv() {
  return (
    <section className={s.section} id="improv">
      <Head n="04" label="The Improv" title="Every Improv Stage">
        {IMPROV.intro}
      </Head>
      <Reveal>
        <Stats items={IMPROV.stats} />
      </Reveal>
      <div className={`${s.grid2} ${s.sub}`}>
        <Reveal>
          <div style={{ position: "relative" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={A.stage} alt="" loading="lazy" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", border: "1px solid var(--line)", display: "block" }} />
            <span className={s.mono} style={{ position: "absolute", left: 12, bottom: 10, fontSize: 10, opacity: 0.75 }}>
              AI example image
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className={s.h3} style={{ marginBottom: 18 }}>
            What we can use
          </h3>
          <ul className={s.need}>
            {IMPROV.assets.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p className={s.mono} style={{ marginTop: 18, fontSize: 11, opacity: 0.6 }}>
            {IMPROV.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 03 Audience
 * ------------------------------------------------------------------------- */

function Audience() {
  return (
    <section className={s.section} id="audience">
      <Head n="03" label="The audience" title="Already Watching">
        {AUDIENCE.intro}
      </Head>
      <Reveal>
        <div className={`${s.mono} ${s.red}`} style={{ marginBottom: 14 }}>
          @FKDUPUniversity
        </div>
        <Stats items={AUDIENCE.brand} />
        <p className={s.note} style={{ marginTop: 14 }}>
          {AUDIENCE.brandNote}
        </p>
      </Reveal>
      <Reveal className={s.sub}>
        <div className={`${s.mono} ${s.red}`} style={{ marginBottom: 14 }}>
          Dope As Yola&apos;s new comedy page
        </div>
        <Stats items={AUDIENCE.stats} />
        <p className={s.note} style={{ marginTop: 14 }}>
          {AUDIENCE.note}
        </p>
      </Reveal>
      <Reveal className={s.sub}>
        <div className={`${s.modes} ${s.modes3}`}>
          {AUDIENCE.points.map((p, i) => (
            <div key={p.h}>
              <span className={`${s.mono} ${s.red}`}>{String(i + 1).padStart(2, "0")}</span>
              <h4>{p.h}</h4>
              <p>{p.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 03 The plan
 * ------------------------------------------------------------------------- */

function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReduced();
  return (
    <div className={s.tl} ref={ref}>
      <motion.div
        className={s.tlTrack}
        initial={reduce ? { width: "100%" } : { width: "0%" }}
        animate={inView ? { width: "100%" } : undefined}
        transition={{ duration: 2.2, ease: EASE }}
      />
      {PLAN.timeline.map((t) => (
        <div className={s.tlStop} key={t.k} data-key={t.key ? "" : undefined}>
          <b>{t.k}</b>
          <span>{t.v}</span>
        </div>
      ))}
    </div>
  );
}

function Plan() {
  return (
    <section className={s.section} id="plan">
      <Head n="07" label="The plan" title="Market by Market">
        {PLAN.intro}
      </Head>
      <div className={s.tiers}>
        {PLAN.tiers.map((t, i) => (
          <Reveal key={t.key} delay={i * 0.08} style={{ display: "flex" }} className={s.tier}>
            <div className={s.tierImg}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={A[t.img]} alt="" loading="lazy" />
              <em>AI example image</em>
            </div>
            <div className={s.tierBody}>
              <span className={`${s.mono} ${s.red}`}>{t.tag}</span>
              <h4>{t.h}</h4>
              <p>{t.b}</p>
              <ul className={s.tierList}>
                {t.list.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <div className={s.chips}>
                {(t.markets.length ? t.markets : ["39 college markets"]).map((m) => (
                  <span key={m} data-hot={t.key === "marquee" ? "" : undefined}>
                    {m}
                  </span>
                ))}
              </div>
              <div className={s.tierPrice}>
                <b>{usd(t.price)}</b>
                <span>per market</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>The countdown</h3>
          <span className={`${s.mono} ${s.dim}`}>Counted back from opening weekend</span>
        </div>
        <Timeline />
        <p className={s.note} style={{ marginTop: 20, maxWidth: "80ch" }}>
          {PLAN.note}
        </p>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 04 Budget
 * ------------------------------------------------------------------------- */

const MARQUEE_BASE = PLAN.tiers[0].markets;
const LOBBY = PLAN.tiers[1];
const KIT = PLAN.tiers[2];

function marqueeFor(count: number) {
  const base = MARQUEE_BASE.slice(0, Math.min(count, MARQUEE_BASE.length));
  const extra = BUDGET.options.find((o) => o.marquee === count)?.extra;
  return extra ? [...base, extra] : base;
}

function Budget({ pick, setPick }: { pick: number; setPick: (n: number) => void }) {
  const marquee = marqueeFor(pick);
  const lines = [
    { h: "Marquee stunts", sub: marquee.join(", "), q: `${marquee.length} × ${usd(PLAN.tiers[0].price)}`, amt: marquee.length * PLAN.tiers[0].price },
    { h: "Lobby takeovers", sub: LOBBY.markets.join(", "), q: `${LOBBY.markets.length} × ${usd(LOBBY.price)}`, amt: LOBBY.markets.length * LOBBY.price },
    { h: "Campus kits", sub: `${KIT_MARKETS.length} college markets`, q: `${KIT_MARKETS.length} × ${usd(KIT.price)}`, amt: KIT_MARKETS.length * KIT.price },
  ];
  const total = lines.reduce((a, l) => a + l.amt, 0);
  const count = marquee.length + LOBBY.markets.length + KIT_MARKETS.length;
  return (
    <section className={s.section} id="budget">
      <Head n="08" label="The budget" title="One Number">
        {BUDGET.intro}
      </Head>
      <div className={s.budget}>
        <Reveal>
          <div className={s.toggle} role="group" aria-label="Launch budget">
            {BUDGET.options.map((o) => (
              <button key={o.marquee} type="button" aria-pressed={pick === o.marquee} onClick={() => setPick(o.marquee)}>
                {o.label}
              </button>
            ))}
          </div>
          <span className={s.total}>{usd(total)}</span>
          <span className={s.totalSub}>
            {count} markets, {marquee.length} of them with full marquee stunts. Proposed by Crowd Control.
          </span>
          <div className={s.sub} style={{ marginTop: 34 }}>
            <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 12 }}>
              On top of the budget
            </div>
            <ul className={s.tierList}>
              {BUDGET.extras.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className={s.lines}>
            {lines.map((l) => (
              <li key={l.h}>
                <span>
                  <b>{l.h}</b>
                  <small>{l.sub}</small>
                </span>
                <span className={s.q}>{l.q}</span>
                <span className={s.amt}>{usd(l.amt)}</span>
              </li>
            ))}
            <li data-total="">
              <span>
                <b>Total</b>
                <small>{count} markets</small>
              </span>
              <span className={s.q} />
              <span className={s.amt}>{usd(total)}</span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 05 Markets
 * ------------------------------------------------------------------------- */

type Row = { city: string; tier: "marquee" | "lobby" | "kit" };
const TIER_NAME: Record<Row["tier"], string> = { marquee: "Marquee stunt", lobby: "Lobby takeover", kit: "Campus kit" };

function Markets({ pick }: { pick: number }) {
  const [filter, setFilter] = useState<"all" | Row["tier"]>("all");
  const rows = useMemo<Row[]>(
    () => [
      ...marqueeFor(pick).map((city) => ({ city, tier: "marquee" as const })),
      ...LOBBY.markets.map((city) => ({ city, tier: "lobby" as const })),
      ...KIT_MARKETS.map((city) => ({ city, tier: "kit" as const })),
    ],
    [pick],
  );
  const shown = filter === "all" ? rows : rows.filter((r) => r.tier === filter);
  const tabs: ["all" | Row["tier"], string][] = [
    ["all", `All ${rows.length}`],
    ["marquee", "Marquee"],
    ["lobby", "Lobby"],
    ["kit", "Campus kit"],
  ];
  return (
    <section className={s.section} id="markets">
      <Head n="09" label="The markets" title="Where It Plays">
        {MARKETS.intro}
      </Head>
      <Reveal>
        <div className={s.mktTabs} role="group" aria-label="Filter markets">
          {tabs.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {label}
            </button>
          ))}
        </div>
        <div className={s.tableWrap}>
          <table className={`${s.table} ${s.mktTable}`}>
            <thead>
              <tr>
                <th>Market</th>
                <th>Tier</th>
                <th>Why it&apos;s here</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.city} data-tier={r.tier}>
                  <td>{r.city}</td>
                  <td>{TIER_NAME[r.tier]}</td>
                  <td>{MARKETS.why[r.tier]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 06 Why AMC + the ask
 * ------------------------------------------------------------------------- */

function Ask() {
  return (
    <section className={s.section} id="ask">
      <Head n="10" label="The ask" title="Easy Yes">
        {ASK.intro}
      </Head>
      <Reveal>
        <div className={`${s.why} ${s.why3}`}>
          {WHY_AMC.map((p) => (
            <div key={p.h}>
              <h4>{p.h}</h4>
              <p>{p.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <div className={`${s.grid2} ${s.sub}`}>
        <Reveal>
          <h3 className={s.h3} style={{ marginBottom: 18 }}>
            What we&apos;re asking
          </h3>
          <ol className={s.askList}>
            {ASK.items.map((a) => (
              <li key={a.h}>
                <h4>{a.h}</h4>
                <p>{a.b}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className={s.h3} style={{ marginBottom: 18 }}>
            What we bring
          </h3>
          <ul className={s.need}>
            {ASK.bring.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 07 Team, Crowd Control, contact
 * ------------------------------------------------------------------------- */

function Close() {
  return (
    <>
      <section className={s.section} id="team">
        <Head n="11" label="The team" title="Who's Behind It" />
        <Reveal>
          <div className={s.team}>
            {TEAM.map((t) => (
              <div key={t.nm}>
                <h4>{t.nm}</h4>
                <span className={`${s.mono} ${s.red}`}>{t.rl}</span>
                <ul>
                  {t.li.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className={s.section} id="why">
        <Head n="12" label="Crowd Control" title="Why Crowd Control">
          {WHY.intro}
        </Head>
        {([
          ["Events and promoters", WHY.events],
          ["Brands and entertainment", WHY.brands],
        ] as const).map(([k, list]) => (
          <Reveal className={s.sub} key={k}>
            <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 16 }}>
              {k}
            </div>
            <div className={s.clients}>
              {list.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </Reveal>
        ))}
        <Reveal className={s.sub}>
          <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 16 }}>
            What we do
          </div>
          <div className={s.services}>
            {WHY.services.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
      </section>

      <div className={s.nextWrap} id="next">
        <div className={s.nextBg}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={A.backdrop} alt="" loading="lazy" />
        </div>
        <section className={`${s.section} ${s.nextInner}`}>
          <Reveal>
            <Label n="13">Next steps</Label>
            <h2 className={s.nextTitle}>Talk To Us</h2>
          </Reveal>
          <Reveal className={s.sub} style={{ marginTop: 34, maxWidth: 720 }}>
            <p className={s.intro} style={{ marginBottom: 26 }}>
              {NEXT.line}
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
        </section>
      </div>

      <section className={s.section} style={{ paddingTop: 40 }}>
        <p className={s.note} style={{ maxWidth: "90ch" }}>
          {PULLED}
        </p>
      </section>
      <footer className={`${s.footer} ${s.mono}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span>Laff Mobb Studios × Crowd Control Digital</span>
        <span>December 2026</span>
      </footer>
    </>
  );
}

/* ----------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------- */

/* ----------------------------------------------------------------------------
 * Kinetic band: two rows of giant type that slide against each other on scroll
 * ------------------------------------------------------------------------- */

function Kinetic() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["4%", "-38%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], reduce ? ["-20%", "-20%"] : ["-40%", "2%"]);
  const row = KINETIC.join("  /  ") + "  /  ";
  return (
    <section ref={ref} className={s.kinetic} aria-label={KINETIC[0]}>
      <motion.div className={s.kRow} style={{ x: x1 }}>
        {row}
        {row}
      </motion.div>
      <motion.div className={`${s.kRow} ${s.kOutline}`} style={{ x: x2 }}>
        {row}
        {row}
      </motion.div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 05 Proof: research and social listening
 * ------------------------------------------------------------------------- */

function ShiftChart() {
  const max = 25;
  return (
    <div className={s.shift}>
      <div className={s.mono} style={{ color: "var(--muted)", marginBottom: 22 }}>
        {PROOF.shift.title}
      </div>
      <div className={s.shiftBars}>
        {PROOF.shift.bars.map((b, i) => (
          <div key={b.k} className={s.shiftCol}>
            <span className={s.shiftVal}>
              <Counter value={b.v} suffix="%" />
            </span>
            <motion.span
              className={s.shiftBar}
              data-low={i === 1 ? "" : undefined}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.1, delay: i * 0.35, ease: EASE }}
              style={{ height: `${(b.v / max) * 100}%` }}
            />
            <span className={s.mono}>{b.k}</span>
          </div>
        ))}
      </div>
      <p className={s.shiftLine}>{PROOF.shift.line}</p>
      <p className={s.mono} style={{ color: "var(--dim)", marginTop: 10 }}>
        Source: {PROOF.shift.src}
      </p>
    </div>
  );
}

function Proof() {
  return (
    <section className={s.section} id="proof">
      <Head n="05" label="The proof" title="They Want It Back">
        {PROOF.intro}
      </Head>
      <div className={s.proofTop}>
        <Reveal>
          <ShiftChart />
        </Reveal>
        <div className={s.proofStats}>
          {PROOF.stats.map((st, i) => (
            <Reveal key={st.text + st.label} delay={(i % 2) * 0.08}>
              <motion.div className={s.pStat} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                <span className={s.pStatV}>{st.text}</span>
                <span className={s.pStatL}>{st.label}</span>
                <span className={s.pStatS}>{st.src}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>
            <span className={s.pulse} aria-hidden="true" />
            Social listening
          </h3>
        </div>
        <div className={s.themes}>
          {PROOF.themes.map((t, i) => (
            <motion.span
              key={t}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
            >
              {t}
            </motion.span>
          ))}
        </div>
      </Reveal>
      <div className={s.listen}>
        {PROOF.listening.map((l, i) => (
          <Reveal key={l.head} delay={(i % 3) * 0.08} style={{ display: "flex" }}>
            <motion.article
              className={s.lCard}
              whileHover={{ rotate: i % 2 ? 1.2 : -1.2, y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <span className={s.lBig}>{l.big}</span>
              <span className={`${s.mono} ${s.red}`}>{l.where}</span>
              <h4>{l.head}</h4>
              <p>{l.body}</p>
            </motion.article>
          </Reveal>
        ))}
      </div>
      <p className={s.mono} style={{ color: "var(--dim)", marginTop: 22 }}>
        {PROOF.note}
      </p>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 06 Playbook: the marketing plan, plus a sticker wall to play with
 * ------------------------------------------------------------------------- */

const STICKER_POS = [
  { l: "6%", t: "14%", r: -8 },
  { l: "30%", t: "58%", r: 6 },
  { l: "52%", t: "12%", r: -4 },
  { l: "72%", t: "52%", r: 9 },
  { l: "14%", t: "62%", r: 5 },
  { l: "80%", t: "10%", r: -10 },
  { l: "40%", t: "30%", r: 3 },
  { l: "62%", t: "72%", r: -6 },
];

function Stickers() {
  const wall = useRef<HTMLDivElement>(null);
  return (
    <div className={s.wall} ref={wall}>
      <span className={`${s.mono} ${s.wallHint}`}>Go ahead, move them around</span>
      {PLAYBOOK.stickers.map((t, i) => {
        const p = STICKER_POS[i % STICKER_POS.length];
        return (
          <motion.button
            type="button"
            key={t}
            className={s.sticker}
            data-v={i % 3}
            drag
            dragConstraints={wall}
            dragElastic={0.25}
            whileDrag={{ scale: 1.15, rotate: 0, zIndex: 5 }}
            whileHover={{ scale: 1.08 }}
            initial={{ scale: 0, rotate: p.r * 3, opacity: 0 }}
            whileInView={{ scale: 1, rotate: p.r, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "spring", stiffness: 260, damping: 14, delay: i * 0.07 }}
            style={{ left: p.l, top: p.t }}
            aria-label={`Sticker: ${t}`}
          >
            {t}
          </motion.button>
        );
      })}
    </div>
  );
}

function Playbook() {
  return (
    <section className={s.section} id="playbook">
      <Head n="06" label="The playbook" title="Built To Go Viral">
        {PLAYBOOK.intro}
      </Head>
      <div className={s.phases}>
        {PLAYBOOK.phases.map((ph, i) => (
          <Reveal key={ph.n} delay={i * 0.08} style={{ display: "flex" }}>
            <motion.div className={s.phase} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
              <span className={s.phaseN}>{ph.n}</span>
              <span className={`${s.mono} ${s.red}`}>{ph.when}</span>
              <h4>{ph.h}</h4>
              <p>{ph.b}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
      <Reveal className={s.sub}>
        <Stickers />
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>Every channel, all at once</h3>
        </div>
        <div className={`${s.why} ${s.why3}`}>
          {PLAYBOOK.channels.map((c) => (
            <div key={c.h}>
              <h4>{c.h}</h4>
              <p>{c.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Confetti when the gate opens
 * ------------------------------------------------------------------------- */

function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        x: ((i * 37) % 100) + (i % 7) * 0.4,
        d: 1.6 + ((i * 13) % 10) / 6,
        w: 6 + (i % 4) * 3,
        r: (i * 47) % 360,
        c: i % 3 === 0 ? "var(--paper)" : "var(--red)",
        delay: ((i * 7) % 10) / 25,
      })),
    [],
  );
  return (
    <div className={s.confetti} aria-hidden="true">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          style={{ left: `${b.x}%`, width: b.w, height: b.w * 0.45, background: b.c }}
          initial={{ y: "-10vh", rotate: b.r, opacity: 1 }}
          animate={{ y: "110vh", rotate: b.r + 540, opacity: [1, 1, 0] }}
          transition={{ duration: b.d, delay: b.delay, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}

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
  const [pick, setPick] = useState(4);
  const [party, setParty] = useState(false);
  const open = stored || unlocked;
  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <main className={s.page}>
      <Gate
        open={open}
        onOpen={() => {
          setOpen(true);
          setParty(true);
        }}
      />
      {party && <Confetti />}
      <Progress />
      <TopBar />
      <Hero />
      <Marquee />
      <Film />
      <Studio />
      <Band b={BANDS.laugh} />
      <Audience />
      <div className={s.rule} />
      <Improv />
      <Kinetic />
      <Proof />
      <div className={s.rule} />
      <Playbook />
      <div className={s.rule} />
      <Plan />
      <div className={s.rule} />
      <Budget pick={pick} setPick={setPick} />
      <Markets pick={pick} />
      <div className={s.rule} />
      <Ask />
      <Band b={BANDS.street} />
      <Close />
    </main>
  );
}
