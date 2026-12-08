"use client";

/**
 * PANCHIKO x CROWD CONTROL DIGITAL: Kia Forum recommendations for Nettwerk.
 * CCD brand system only (#0A0A0A / #FAFAFA / #FD3737, N27 display, Work Sans, Geist Mono).
 * Styles start from the Senbla page and add a few blocks of their own (see the end of pk.module.css).
 * All imagery on this page is AI-generated and labeled; no band photos or key art are used.
 */

import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import s from "./pk.module.css";
import { PASSWORD, A, NAV, HERO, MARQUEE, SITUATION, BANDS, LESSONS, PLAN, SHOW_NIGHT, AFTER, CHANNELS, MODES, WHY, NEXT, SOURCES, PULLED } from "./content";

const EASE = [0.16, 1, 0.3, 1] as const;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const MAIL = `mailto:${NEXT.email}?subject=${encodeURIComponent("Panchiko x Crowd Control: Kia Forum")}`;
const GATE_KEY = "panchiko-unlocked";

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

function Stats({ items }: { items: { v: number; label: string; prefix?: string; suffix?: string; decimals?: number; text?: string }[] }) {
  return (
    <div className={s.stats}>
      {items.map((st) => (
        <div key={st.label}>
          <span className={s.statV}>{st.text ?? <Counter value={st.v} prefix={st.prefix} suffix={st.suffix} decimals={st.decimals} />}</span>
          <span className={s.statL}>{st.label}</span>
        </div>
      ))}
    </div>
  );
}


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
        <div className={s.gateTitle}>Panchiko</div>
        <div className={s.gateBar} />
        <p className={s.intro} style={{ marginBottom: 26 }}>
          Kia Forum recommendations. Enter the password to continue.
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
        <span>Kia Forum / May 14, 2027</span>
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
        <img className={s.heroImgEl} src={A.hero} alt="A packed round arena lit by phone lights, a band on a red-lit stage" />
      </motion.div>
      <div className={s.heroShade} />
      <div className={s.heroInner}>
        <Reveal>
          <div className={`${s.heroKicker} ${s.mono}`}>{HERO.kicker}</div>
        </Reveal>
        <h1 className={s.heroTitle} aria-label={HERO.title}>
          <span className={s.word}>
            <motion.span className={s.letter} initial={reduce ? false : { y: "108%" }} animate={{ y: "0%" }} transition={{ duration: 1.05, ease: EASE, delay: 0.15 }}>
              {HERO.title}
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
                    <Counter value={st.value} suffix={st.suffix} />
                  </span>
                  <span className={s.heroStatLabel}>{st.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className={`${s.heroMeta} ${s.mono}`}>
          <span>{HERO.date}</span>
          <span className={s.photoCredit}>Hero image generated with AI for this page</span>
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
  // The parent watches the viewport (the clipped words never intersect on their own) and staggers the children.
  const reduce = useReduced();
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      aria-label={text}
      style={{ display: className ? undefined : "inline" }}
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
      <span className={`${s.mono} ${s.xBandAi}`}>AI image</span>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 01 Situation
 * ------------------------------------------------------------------------- */

function Situation() {
  return (
    <section className={s.section} id="situation">
      <Head n="01" label="Where it stands" title="The Situation">
        {SITUATION.intro}
      </Head>
      <div className={s.sumGrid}>
        {SITUATION.cards.map((it, i) => (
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
          <h3 className={s.h3}>What we heard</h3>
          <span className={`${s.mono} ${s.dim}`}>From our Dec 4 call</span>
        </div>
        <ul className={s.facts}>
          {SITUATION.facts.map((f) => (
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
 * 02 Lessons from Miguel
 * ------------------------------------------------------------------------- */

function Lessons() {
  return (
    <section className={s.section} id="lessons">
      <Head n="02" label="What we learned" title="Lessons From Miguel at the Forum">
        {LESSONS.intro}
      </Head>
      <Reveal>
        <Stats items={LESSONS.stats} />
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.tableWrap}>
          <table className={`${s.table} ${s.lessonTable}`}>
            <thead>
              <tr>
                <th>Lesson</th>
                <th>What happened with Miguel</th>
                <th>What it means for Panchiko</th>
              </tr>
            </thead>
            <tbody>
              {LESSONS.rows.map((r, i) => (
                <tr key={r.k} data-self={i === LESSONS.rows.length - 1 ? "" : undefined}>
                  <td>{r.k}</td>
                  <td>{r.miguel}</td>
                  <td>{r.panchiko}</td>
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
 * 03 Plan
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
    }, 600);
    return () => clearInterval(t);
  }, [inView]);
  return (
    <section className={s.section} id="plan">
      <Head n="03" label="The plan" title="Four Phases to May 14">
        {PLAN.intro}
      </Head>
      <Reveal>
        <Timeline />
      </Reveal>
      <div className={`${s.phases} ${s.p4}`} ref={phasesRef}>
        {PLAN.phases.map((p, i) => (
          <div className={s.phase} key={p.k} data-on={on >= i ? "" : undefined}>
            <span className={s.phaseN}>Phase {i + 1}</span>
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
      <Reveal>
        <p className={s.note} style={{ marginTop: 20, maxWidth: "80ch" }}>
          {PLAN.note}
        </p>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 04 / 05 Tactic grids
 * ------------------------------------------------------------------------- */

type Tactic = { img: keyof typeof A; tag: string; h: string; b: string; foot: string };

function Tactics({ id, n, label, title, intro, items }: { id: string; n: string; label: string; title: string; intro: string; items: Tactic[] }) {
  return (
    <section className={s.section} id={id}>
      <Head n={n} label={label} title={title}>
        {intro}
      </Head>
      <div className={s.tactics}>
        {items.map((t, i) => (
          <Reveal key={t.h} delay={i * 0.08} style={{ display: "flex" }}>
            <div className={s.tactic} style={{ width: "100%" }}>
              <div className={s.tacticImg}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={A[t.img]} alt="" loading="lazy" />
                <em>AI image</em>
              </div>
              <div className={s.tacticBody}>
                <span className={`${s.mono} ${s.dim}`}>{t.tag}</span>
                <h4>{t.h}</h4>
                <p>{t.b}</p>
                <small>{t.foot}</small>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 06 Channels and ways to work together
 * ------------------------------------------------------------------------- */

function Channels() {
  return (
    <section className={s.section} id="channels">
      <Head n="06" label="Channel mix" title="Where the Spend Goes">
        {CHANNELS.intro}
      </Head>
      <Reveal>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Channel</th>
                <th>Role</th>
                <th>When</th>
              </tr>
            </thead>
            <tbody>
              {CHANNELS.rows.map((r) => (
                <tr key={r.c}>
                  <td>{r.c}</td>
                  <td>{r.role}</td>
                  <td>{r.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>Two ways to work together</h3>
        </div>
        <div className={s.modes}>
          {MODES.map((m) => (
            <div key={m.h}>
              <span className={`${s.mono} ${s.red}`}>{m.k}</span>
              <h4>{m.h}</h4>
              <p>{m.b}</p>
              <ul>
                {m.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 07 Why CCD + Next steps
 * ------------------------------------------------------------------------- */

function Next() {
  return (
    <>
      <section className={s.section} id="why">
        <Head n="07" label="Crowd Control" title="Why Crowd Control">
          {WHY.intro}
        </Head>
        <Reveal>
          <div className={s.why}>
            {WHY.points.map((p) => (
              <div key={p.h}>
                <h4>{p.h}</h4>
                <p>{p.b}</p>
              </div>
            ))}
          </div>
        </Reveal>
        {([
          ["Events and promoters", WHY.events],
          ["Artists", WHY.artists],
          ["Labels and agencies", WHY.labels],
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
          <img src={A.hero} alt="" loading="lazy" />
        </div>
        <section className={`${s.section} ${s.nextInner}`}>
          <Reveal>
            <Label n="08">Next steps</Label>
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
            {PULLED}
          </p>
        </details>
      </section>
      <footer className={`${s.footer} ${s.mono}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span>Prepared for Nettwerk by Crowd Control Digital</span>
        <span>December 2026</span>
      </footer>
    </>
  );
}

/* ----------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------- */

export default function PanchikoClient() {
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
      <Situation />
      <Band b={BANDS.charity} />
      <Lessons />
      <div className={s.rule} />
      <Plan />
      <Band b={BANDS.phones} />
      <Tactics id="show-night" n="04" label="Show night" title="In the Room" intro={SHOW_NIGHT.intro} items={SHOW_NIGHT.tactics} />
      <Band b={BANDS.night} />
      <Tactics id="after" n="05" label="The 48 hours after" title="After the Encore" intro={AFTER.intro} items={AFTER.tactics} />
      <div className={s.rule} />
      <Channels />
      <Next />
    </main>
  );
}
