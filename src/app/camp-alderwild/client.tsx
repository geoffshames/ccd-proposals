"use client";

/**
 * CAMP ALDERWILD x CROWD CONTROL DIGITAL: pre-call audit.
 * CCD brand system (#0A0A0A / #FAFAFA / #FD3737, N27 display, Work Sans, Geist Mono).
 * No event photography is used. Example creative in the Creative section is AI-generated
 * for this audit and labeled as such.
 */

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";
import s from "./ca.module.css";
import {
  IMG,
  PASSWORD,
  NAV,
  HERO,
  MARQUEE,
  MAP,
  SUMMARY,
  MOVE,
  WEBSITE,
  CHANNELS,
  SOCIAL_STATS,
  TOP_POSTS,
  SOCIAL_READS,
  PAID,
  SYSTEM,
  AUDIENCES,
  PHASES,
  MEASURE,
  CREATIVE,
  WHY,
  NEXT,
  SOURCES,
  AI_NOTE,
  HERO_IMG,
  BANDS,
  TELLURIDE,
  STRIP,
} from "@/lib/camp-alderwild/content";

const EASE = [0.16, 1, 0.3, 1] as const;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const MAIL = `mailto:${NEXT.email}?subject=${encodeURIComponent("Camp Alderwild x Crowd Control")}&body=${encodeURIComponent(
  "Hi Crowd Control,\n\nWe've read the Camp Alderwild audit and would like to talk.\n\nName and team:\nTimes that work:\n",
)}`;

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

function Grow({ to, className, delay = 0 }: { to: number; className?: string; delay?: number }) {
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
  const show = reduce || seen;
  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ scaleX: reduce ? to : 0 }}
      animate={{ scaleX: show ? to : 0 }}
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

/* ----------------------------------------------------------------------------
 * Gate and chrome
 * ------------------------------------------------------------------------- */

const GATE_KEY = "caw27-unlocked";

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
        <div className={s.gateTitle}>Camp Alderwild</div>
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
        <span>Pre-call audit / December 2026</span>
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
 * Colorado map
 * ------------------------------------------------------------------------- */

function CoMap({ labels = true, animated = true }: { labels?: boolean; animated?: boolean }) {
  const reduce = useReduced();
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const draw = reduce || !animated ? 1 : inView ? 1 : 0;
  const { old, next, cities } = MAP;
  const denver = cities.find((c) => c.big)!;
  return (
    <svg ref={ref} className={s.coSvg} viewBox="-20 -30 760 470" role="img" aria-label="Map of Colorado showing Telluride in the southwest and Hummingbird Ranch near Rye, south of Denver, Colorado Springs and Pueblo">
      <rect x="0" y="0" width="700" height="400" fill="none" stroke="#333333" strokeWidth="1.5" />
      {[1, 2, 3].map((i) => (
        <line key={`v${i}`} x1={i * 175} y1="0" x2={i * 175} y2="400" stroke="#1f1f1f" strokeWidth="1" />
      ))}
      {[1].map((i) => (
        <line key={`h${i}`} x1="0" y1={i * 200} x2="700" y2={i * 200} stroke="#1f1f1f" strokeWidth="1" />
      ))}
      {/* old trip: Denver to Telluride */}
      <motion.path
        d={`M ${denver.x} ${denver.y} C ${denver.x - 120} ${denver.y + 40}, ${old.x + 120} ${old.y - 120}, ${old.x} ${old.y}`}
        fill="none"
        stroke="#4a4a4a"
        strokeWidth="2"
        strokeDasharray="6 7"
        initial={{ pathLength: animated && !reduce ? 0 : 1 }}
        animate={{ pathLength: draw }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      {/* new trip: Denver to Rye */}
      <motion.path
        d={`M ${denver.x} ${denver.y} L ${cities[2].x} ${cities[2].y} L ${cities[3].x} ${cities[3].y} L ${next.x} ${next.y}`}
        fill="none"
        stroke="#fd3737"
        strokeWidth="3"
        initial={{ pathLength: animated && !reduce ? 0 : 1 }}
        animate={{ pathLength: draw }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
      />
      {cities.map((c) => (
        <g key={c.k}>
          <rect x={c.x - (c.big ? 5 : 3.5)} y={c.y - (c.big ? 5 : 3.5)} width={c.big ? 10 : 7} height={c.big ? 10 : 7} fill="#fafafa" />
          {labels && (
            <text x={c.x + 14} y={c.y + 4}>
              {c.k}
            </text>
          )}
        </g>
      ))}
      <g>
        <rect x={old.x - 6} y={old.y - 6} width="12" height="12" fill="none" stroke="#8d8d96" strokeWidth="2" />
        {labels && (
          <>
            <text className={s.coBig} x={old.x - 6} y={old.y + 40} style={{ fill: "#b8b8c0" }}>
              {old.k}
            </text>
            <text x={old.x - 6} y={old.y + 60}>
              {old.sub}
            </text>
          </>
        )}
      </g>
      <g>
        <rect x={next.x - 8} y={next.y - 8} width="16" height="16" fill="#fd3737" />
        {labels && (
          <>
            <text className={`${s.coBig} ${s.coRed}`} x={next.x + 18} y={next.y + 8}>
              {next.k}
            </text>
            <text x={next.x + 18} y={next.y + 28}>
              {next.sub}
            </text>
          </>
        )}
      </g>
      {labels && (
        <text x="0" y="-10">
          Colorado
        </text>
      )}
    </svg>
  );
}

/* ----------------------------------------------------------------------------
 * Hero
 * ------------------------------------------------------------------------- */

function Band({ b }: { b: (typeof BANDS)[keyof typeof BANDS] }) {
  return (
    <div className={s.imgBand}>
      <img src={b.img} alt="" loading="lazy" />
      <div className={s.imgBandShade} />
      <div className={s.imgBandInner}>
        <Reveal>
          <span className={`${s.mono} ${s.imgBandSub}`}>{b.sub}</span>
          <div className={s.imgBandLine}>{b.line}</div>
        </Reveal>
      </div>
      <span className={`${s.mono} ${s.aiNote}`}>{AI_NOTE}</span>
    </div>
  );
}

function Strip() {
  return (
    <div className={s.strip}>
      {STRIP.map((p) => (
        <figure key={p.img} className={s.stripFig}>
          <img src={p.img} alt={p.alt} loading="lazy" />
          <figcaption className={s.mono}>{p.cap}</figcaption>
        </figure>
      ))}
      <span className={`${s.mono} ${s.aiNote}`}>{AI_NOTE}</span>
    </div>
  );
}

function Hero() {
  const reduce = useReduced();
  const words = HERO.title.split(" ");
  return (
    <section className={s.hero} id="top">
      <motion.div
        className={s.heroMedia}
        initial={reduce ? false : { scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
      >
        <img src={HERO_IMG} alt="" />
      </motion.div>
      <div className={s.heroShade} />
      <span className={`${s.mono} ${s.aiNote} ${s.aiNoteHero}`}>{AI_NOTE}</span>
      <div className={s.heroInner}>
        <Reveal>
          <div className={`${s.heroKicker} ${s.mono}`}>{HERO.kicker}</div>
        </Reveal>
        <h1 className={s.heroTitle} aria-label={HERO.title}>
          {words.map((w, i) => (
            <span className={s.word} key={w} aria-hidden="true">
              <motion.span
                className={s.letter}
                initial={reduce ? false : { y: "108%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.05, ease: EASE, delay: 0.15 + i * 0.09 }}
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
          <span>{HERO.date}</span>
          <span>Prepared by Crowd Control Digital</span>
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
 * 02 The move
 * ------------------------------------------------------------------------- */

function Move() {
  const max = Math.max(...MOVE.drive.map((d) => d.v));
  return (
    <section className={s.section} id="move">
      <Head n="02" label="The move" title="The Move">
        {MOVE.intro}
      </Head>
      <div className={s.grid2}>
        <Reveal>
          <div className={s.coWrap}>
            <CoMap />
            <div className={`${s.coLegend} ${s.mono}`}>
              <span>
                <i style={{ background: "#fd3737" }} />
                Denver to Hummingbird Ranch
              </span>
              <span>
                <i style={{ border: "2px dashed #4a4a4a" }} />
                Denver to Telluride
              </span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className={s.h3} style={{ marginBottom: 22 }}>
            The drive
          </h3>
          <div className={s.drive}>
            {MOVE.drive.map((d, i) => (
              <div className={s.driveRow} key={d.k} data-old={d.old ? "" : undefined}>
                <div>{d.k}</div>
                <div className={s.driveT}>
                  <Grow to={d.v / max} className={s.driveF} delay={i * 0.12} />
                </div>
                <div className={s.driveV}>{d.label}</div>
              </div>
            ))}
          </div>
          <p className={s.note} style={{ marginTop: 18 }}>
            {MOVE.driveNote}
          </p>
        </Reveal>
      </div>

      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>Telluride and Hummingbird Ranch</h3>
          <span className={`${s.mono} ${s.dim}`}>As published</span>
        </div>
        <div className={s.cmp}>
          <div className={`${s.cmpRow} ${s.cmpHead}`}>
            <b />
            <span>Telluride</span>
            <span>Hummingbird Ranch</span>
          </div>
          {MOVE.compare.map((r) => (
            <div className={s.cmpRow} key={r.k}>
              <b>{r.k}</b>
              <span>{r.a}</span>
              <span>{r.b}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <div className={s.sub}>
        <Reveal>
          <div className={s.subHead}>
            <h3 className={s.h3}>{TELLURIDE.head}</h3>
            <span className={`${s.mono} ${s.dim}`}>{TELLURIDE.credit}</span>
          </div>
        </Reveal>
        <div className={s.ttGrid}>
          {TELLURIDE.photos.map((ph, i) => (
            <Reveal key={ph.src} delay={i * 0.1}>
              <figure className={s.ttFig}>
                <img src={ph.src} alt={ph.alt} loading="lazy" />
                <figcaption className={s.mono}>{ph.cap}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className={s.sub}>
        <div className={s.pts}>
          {MOVE.points.map((p) => (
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
 * 03 Website
 * ------------------------------------------------------------------------- */

function Website() {
  return (
    <section className={s.section} id="website">
      <Head n="03" label="Website audit" title="Website">
        {WEBSITE.intro}
      </Head>
      <Reveal>
        <div className={s.story}>
          {WEBSITE.story.map((r) => (
            <div className={s.storyRow} key={r.where}>
              <b>{r.where}</b>
              <p>{r.says}</p>
              <span className={s.tag} data-s={r.state}>
                {r.state === "current" ? "2027" : r.state === "stale" ? "2026" : "Thin"}
              </span>
            </div>
          ))}
        </div>
        <p className={s.note} style={{ marginTop: 14, maxWidth: "90ch" }}>
          {WEBSITE.storyNote}
        </p>
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>Fix list, before a dollar is spent</h3>
          <span className={`${s.mono} ${s.dim}`}>Crowd Control handles all of it in the first two weeks</span>
        </div>
        <ol className={s.fixes}>
          {WEBSITE.fixes.map((f) => (
            <li className={s.fix} key={f.t}>
              <span>{f.t}</span>
              <span>{f.w}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 04 Social
 * ------------------------------------------------------------------------- */

function Social() {
  return (
    <section className={s.section} id="social">
      <Head n="04" label="Social audit" title="Social Channels">
        A small, loved Instagram, an underbuilt TikTok, and a headliner account with seven times the reach.
      </Head>

      <Reveal>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Channel</th>
                <th>Handle</th>
                <th>Followers</th>
                <th>Posts</th>
                <th>Last post</th>
                <th>State</th>
              </tr>
            </thead>
            <tbody>
              {CHANNELS.map((c) => (
                <tr key={c.handle + c.name}>
                  <td>{c.name}</td>
                  <td className={s.muted} data-l="Handle">
                    {c.handle}
                  </td>
                  <td data-l="Followers">
                    <span className={s.tableNum}>{c.followers}</span>
                  </td>
                  <td className={s.muted} data-l="Posts">
                    {c.posts}
                  </td>
                  <td className={s.muted} style={{ whiteSpace: "nowrap" }} data-l="Last post">
                    {c.last || "Not pulled"}
                  </td>
                  <td className={s.muted} data-l="State">
                    {c.state}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal className={s.sub}>
        <div className={s.sStats}>
          {SOCIAL_STATS.map((st) => (
            <div key={st.l}>
              <span className={s.sStatV}>
                <Counter value={st.v} decimals={st.d} suffix={st.s} />
              </span>
              <span className={s.sStatL}>{st.l}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <div className={s.sub}>
        <Reveal>
          <div className={s.subHead}>
            <h3 className={s.h3}>Top recent posts</h3>
            <span className={`${s.mono} ${s.dim}`}>Opens the post</span>
          </div>
        </Reveal>
        <Reveal>
          <div className={s.plist}>
            {TOP_POSTS.map((p, i) => (
              <a className={s.prow} key={p.href} href={p.href} target="_blank" rel="noreferrer">
                <span className={s.prowN}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.prowWhere}>{p.where}</span>
                <span className={s.prowWhat}>
                  {p.what}
                  <small>{p.note}</small>
                </span>
                <span className={s.prowM}>{p.metric}</span>
                <span className={s.prowGo} aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal className={s.sub}>
        <div className={s.pts}>
          {SOCIAL_READS.map((p) => (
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
 * 05 Paid and tickets
 * ------------------------------------------------------------------------- */

function Paid() {
  return (
    <section className={s.section} id="paid">
      <Head n="05" label="Paid media and ticketing" title="Paid And Tickets">
        {PAID.intro}
      </Head>
      <Reveal>
        <div className={s.pf}>
          {PAID.findings.map((f) => (
            <div key={f.k}>
              <span className={`${s.mono} ${s.dim}`}>{f.k}</span>
              <span className={s.pfV}>{f.v}</span>
              <p>{f.note}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 06 Plan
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
      if (i >= PHASES.length - 1) clearInterval(t);
    }, 260);
    return () => clearInterval(t);
  }, [inView]);
  return (
    <section className={s.section} id="plan">
      <Head n="06" label="The plan" title="The Plan">
        {SYSTEM.intro}
      </Head>

      <Reveal>
        <div className={s.flow}>
          {SYSTEM.nodes.map((n, i) => (
            <div className={s.flowNode} key={n.k}>
              <div className={s.flowHead}>
                <span className={s.flowDot} />
                {i < SYSTEM.nodes.length - 1 && (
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

      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>Audiences</h3>
        </div>
        <div className={s.aud}>
          {AUDIENCES.map((a) => (
            <div key={a.k}>
              <h4>{a.k}</h4>
              <p>{a.b}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <div className={s.sub}>
        <Reveal>
          <div className={s.subHead}>
            <h3 className={s.h3}>Flight plan</h3>
            <span className={`${s.mono} ${s.dim}`}>December 2026 to August 2027</span>
          </div>
        </Reveal>
        <div className={s.phases} ref={phasesRef}>
          {PHASES.map((p, i) => (
            <div className={s.phase} key={p.k} data-on={on >= i ? "" : undefined}>
              <span className={s.phaseN}>Phase {i}</span>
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
          <h3 className={s.h3}>What we report, weekly</h3>
        </div>
        <ol className={s.measure}>
          {MEASURE.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 07 Creative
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
  const vsrc = ad.video ? `${IMG}/video/${ad.video}` : "";
  const poster = `${IMG}/video/${ad.poster}`;
  // eslint-disable-next-line @next/next/no-img-element
  const media = vsrc ? <AutoVideo src={vsrc} poster={poster} /> : <img src={poster} alt="" />;
  if (ad.ratio === "34") {
    return (
      <div className={s.phone}>
        <div className={s.screen} data-r="34">
          <div className={s.feedTop}>
            <span className={s.feedAvatar}>CA</span>
            <span className={s.feedName}>
              campalderwild
              <small>Sponsored</small>
            </span>
          </div>
          <div className={s.feedMedia}>
            {media}
            <span className={s.aiBadge}>AI example</span>
            <div className={s.ov}>
              <span />
              <div>
                <div className={s.ovBig}>{ad.big}</div>
                <div className={s.ovSmall}>
                  {ad.small.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className={s.feedCta}>
            <span>{ad.cta}</span>
            <span aria-hidden="true">›</span>
          </div>
          <p className={s.feedCopy}>
            <b>campalderwild</b> Three days at Hummingbird Ranch. August 20 to 22, 2027.
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className={s.phone}>
      <div className={s.screen} data-r="916">
        {media}
        <span className={s.aiBadge} style={{ top: 44 }}>
          AI example
        </span>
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
      <Head n="07" label="Example creative" title="Example Creative">
        {CREATIVE.intro}
      </Head>
      <Reveal>
        <div className={`${s.aiLabel} ${s.mono}`} style={{ marginBottom: 34 }}>
          <i />
          {CREATIVE.label}
        </div>
      </Reveal>
      <div className={s.phones}>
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
      </div>
      <div className={`${s.stills} ${s.sub}`}>
        {CREATIVE.stills.map((st, i) => (
          <Reveal key={st.img} delay={i * 0.08}>
            <div className={s.still}>
              <div className={s.stillMedia}>
                <span className={s.aiBadge}>AI example</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${IMG}/creative/${st.img}`} alt={st.line} loading="lazy" />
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
 * 08 Why, Next
 * ------------------------------------------------------------------------- */

function Next() {
  return (
    <>
      <section className={s.section} id="why">
        <Head n="08" label="Crowd Control" title="Why Crowd Control">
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
        <div className={`${s.grid2} ${s.sub}`}>
          <Reveal>
            <h3 className={s.h3} style={{ marginBottom: 18 }}>
              What we do
            </h3>
            <ul className={s.svc}>
              {WHY.services.map((x, i) => (
                <li key={x}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className={s.clientRow}>
              <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 16 }}>
                Events and festivals
              </div>
              <div className={s.clients}>
                {WHY.events.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
            <div className={s.clientRow}>
              <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 16 }}>
                Artists and tours
              </div>
              <div className={s.clients}>
                {WHY.artists.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Band b={BANDS.golden} />

      <section className={s.section} id="next">
        <Reveal>
          <Label n="09">Next steps</Label>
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
            <div className={s.talk}>Talk To Us</div>
            <p className={s.intro} style={{ margin: "20px 0 26px" }}>
              Reply by email and we&apos;ll set up a walk-through with the team.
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

      <section className={s.section} style={{ paddingTop: 40 }}>
        <details className={s.sources}>
          <summary className={s.mono}>Sources and method</summary>
          <ol>
            {SOURCES.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
          <p className={s.note} style={{ marginTop: 18 }}>
            Figures pulled December 1, 2026. Engagement rate is likes plus comments over current followers, using the median of the last 12 posts. Instagram shares, saves and reach are not public. Example creative in section 07 was generated with AI for this audit and is directional only; the two Telluride photos in section 02 are from @campalderwild on Instagram, and no Camp Alderwild marks are used.
          </p>
        </details>
      </section>
      <footer className={`${s.footer} ${s.mono}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span>Prepared for Camp Alderwild by Crowd Control Digital</span>
        <span>December 2026</span>
      </footer>
    </>
  );
}

/* ----------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------- */

export default function CampAlderwildClient() {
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
  const open = true || stored || unlocked;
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
      <Band b={BANDS.drive} />
      <Move />
      <div className={s.rule} />
      <Website />
      <Band b={BANDS.day} />
      <Social />
      <Strip />
      <Paid />
      <Band b={BANDS.camp} />
      <Plan />
      <Band b={BANDS.night} />
      <Creative />
      <Next />
    </main>
  );
}
