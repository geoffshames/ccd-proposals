"use client";

/**
 * SENBLA x CROWD CONTROL DIGITAL: pre-call digital audit of Senbla's US touring.
 * CCD brand system only (#0A0A0A / #FAFAFA / #FD3737, N27 display, Work Sans, Geist Mono).
 * The Korra route is the shared file also used by the GEA Live audit (src/lib/korra-tour/route.ts).
 * All imagery on this page is AI-generated and labeled; no show key art is reproduced.
 */

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import s from "./sb.module.css";
import { KORRA_ROUTE, KORRA_FACTS, type KorraDate } from "@/lib/korra-tour/route";
import {
  PASSWORD,
  A,
  NAV,
  HERO,
  MARQUEE,
  SUMMARY,
  KORRA,
  SONIC,
  ADS,
  SOCIAL,
  WEB,
  FANS,
  PLAN,
  CREATIVE,
  WHY,
  NEXT,
  SOURCES,
  PULLED,
} from "@/lib/senbla/content";

const EASE = [0.16, 1, 0.3, 1] as const;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const MAIL = `mailto:${NEXT.email}?subject=${encodeURIComponent("Senbla x Crowd Control: audit walk-through")}`;
const GATE_KEY = "senbla-unlocked";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const short = (iso: string) => {
  const d = parse(iso);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
};
const dow = (iso: string) => DOW[parse(iso).getUTCDay()];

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

/* ----------------------------------------------------------------------------
 * Gate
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
        <div className={s.gateTitle}>Senbla</div>
        <div className={s.gateBar} />
        <p className={s.intro} style={{ marginBottom: 26 }}>
          Digital audit. Enter the password to continue.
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
        <span>US touring audit</span>
        <span>Crowd Control Digital</span>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Chrome
 * ------------------------------------------------------------------------- */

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

/* ----------------------------------------------------------------------------
 * Hero
 * ------------------------------------------------------------------------- */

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
        <img className={s.heroImgEl} src={A.hero} alt="An orchestra plays beneath a cinema screen in a darkened historic theater, seen from the top balcony" />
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
            <p className={s.heroBody}>{HERO.body}</p>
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
          <span className={s.photoCredit}>Hero image generated with AI for this audit</span>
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
 * 02 Korra route (shared data)
 * ------------------------------------------------------------------------- */

const REGIONS = ["All", "West", "Southwest", "Central", "South", "East", "UK", "Europe"] as const;
type Region = (typeof REGIONS)[number];

function RouteStrip({ route }: { route: KorraDate[] }) {
  // One tick per show across the run, Jan 10 to the last date. Red = city-specific paid social seen.
  const first = parse(route[0].date).getTime();
  const last = parse(route[route.length - 1].date).getTime();
  const span = Math.max(1, last - first);
  const months = useMemo(() => {
    const out: { label: string; left: number }[] = [];
    const d = new Date(first);
    d.setUTCDate(1);
    while (d.getTime() <= last) {
      const left = ((Math.max(d.getTime(), first) - first) / span) * 100;
      out.push({ label: MONTHS[d.getUTCMonth()], left });
      d.setUTCMonth(d.getUTCMonth() + 1);
    }
    return out;
  }, [first, last, span]);
  return (
    <div className={s.strip} aria-hidden="true">
      <div className={s.stripTrack}>
        {route.map((r, i) => {
          const left = ((parse(r.date).getTime() - first) / span) * 100;
          const lane = r.region === "UK" || r.region === "Europe" ? 1 : 0;
          return <span key={`${r.date}-${r.city}-${i}`} className={s.stripTick} data-lane={lane} data-ad={KORRA.adsSeen[r.city] ? "" : undefined} style={{ left: `${left}%` }} />;
        })}
      </div>
      <div className={`${s.stripMonths} ${s.mono}`}>
        {months.map((m) => (
          <span key={m.label} style={{ left: `${m.left}%` }}>
            {m.label}
          </span>
        ))}
      </div>
      <div className={`${s.stripLegend} ${s.mono}`}>
        <span>
          <i data-k="na" />
          North America
        </span>
        <span>
          <i data-k="eu" />
          UK and Europe
        </span>
        <span>
          <i data-k="ad" />
          City-specific paid social seen
        </span>
      </div>
    </div>
  );
}

function Korra() {
  const [region, setRegion] = useState<Region>("All");
  const na = KORRA_ROUTE.filter((d) => d.region !== "UK" && d.region !== "Europe");
  const intl = KORRA_ROUTE.length - na.length;
  const adCities = na.filter((d) => KORRA.adsSeen[d.city]).length;
  const rows = region === "All" ? KORRA_ROUTE : KORRA_ROUTE.filter((d) => d.region === region);
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: KORRA_ROUTE.length };
    KORRA_ROUTE.forEach((d) => (c[d.region] = (c[d.region] ?? 0) + 1));
    return c;
  }, []);
  return (
    <section className={s.section} id="korra">
      <Head n="02" label="The Legend of Korra in Concert" title="The Korra Tour">
        {KORRA.intro}
      </Head>
      <Reveal>
        <Stats
          items={[
            { v: na.length, label: `North American dates, ${short(na[0].date)} to ${short(na[na.length - 1].date)}, 2027` },
            { v: intl, label: "UK and European dates in the same window" },
            { v: adCities, label: "North American cities with city-specific Korra ads in the Meta Ad Library" },
            { v: KORRA.daysToOpen, label: `days from this audit to the first show, ${KORRA_FACTS.start}` },
          ]}
        />
      </Reveal>

      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>The route</h3>
          <span className={`${s.mono} ${s.dim}`}>{KORRA_ROUTE.length} shows across 10 weeks</span>
        </div>
        <RouteStrip route={KORRA_ROUTE} />
      </Reveal>

      <div className={s.sub}>
        <Reveal>
          <div className={s.chips} role="tablist" aria-label="Filter by region">
            {REGIONS.filter((r) => counts[r]).map((r) => (
              <button key={r} type="button" role="tab" aria-selected={region === r} className={s.chip} data-on={region === r ? "" : undefined} onClick={() => setRegion(r)}>
                {r} <b>{counts[r]}</b>
              </button>
            ))}
          </div>
        </Reveal>
        <div className={s.routeList}>
          {rows.map((r, i) => {
            const ad = KORRA.adsSeen[r.city];
            const warm = r.mha ? `MHA in Concert played here ${r.mha}` : r.mhaMetro ? `MHA played nearby: ${r.mhaMetro}` : "";
            return (
              <div className={s.routeRow} key={`${r.date}-${r.city}-${i}`} data-ad={ad ? "" : undefined}>
                <span className={s.routeDate}>
                  <b>{short(r.date)}</b>
                  <small className={s.mono}>{dow(r.date)}</small>
                </span>
                <span className={s.routeCity}>
                  <b>{r.city}</b>
                  <small>
                    {r.venue}, {r.st}
                  </small>
                </span>
                <span className={s.routeNote}>
                  {ad ? <em className={s.mono}>Ad seen: {ad}</em> : <em className={`${s.mono} ${s.dim}`}>No city ad seen</em>}
                  {warm && <small>{warm}</small>}
                  {r.soon && <small>Tickets not on sale yet</small>}
                </span>
              </div>
            );
          })}
        </div>
        <p className={s.note} style={{ marginTop: 16 }}>
          {KORRA.routeNote}
        </p>
      </div>

      <div className={`${s.grid2} ${s.sub}`}>
        <Reveal>
          <h3 className={s.h3} style={{ marginBottom: 18 }}>
            What we see
          </h3>
          <ul className={s.proof}>
            {KORRA.see.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className={s.h3} style={{ marginBottom: 18 }}>
            One market at a time
          </h3>
          <ol className={s.fixes}>
            {KORRA.play.map((p) => (
              <li className={s.fix} key={p.k}>
                <b>{p.k}</b>
                <span>{p.when}</span>
              </li>
            ))}
          </ol>
          <p className={s.note} style={{ marginTop: 16 }}>
            {KORRA.playNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 03 Sonic
 * ------------------------------------------------------------------------- */

function Sonic() {
  return (
    <section className={s.section} id="sonic">
      <Head n="03" label="Senbla's own tour" title={SONIC.title}>
        {SONIC.intro}
      </Head>
      <Reveal>
        <Stats items={SONIC.stats} />
      </Reveal>
      <div className={`${s.grid2} ${s.sub}`}>
        <Reveal>
          <h3 className={s.h3} style={{ marginBottom: 18 }}>
            What worked
          </h3>
          <ul className={s.proof}>
            {SONIC.worked.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className={s.h3} style={{ marginBottom: 18 }}>
            Where the US run leaks
          </h3>
          <div className={s.gaps}>
            {SONIC.leaks.map((g) => (
              <div className={s.gap} key={g.k}>
                <b>{g.k}</b>
                <span>{g.b}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      {SONIC.next && (
        <Reveal className={s.sub}>
          <div className={s.callout}>{SONIC.next}</div>
        </Reveal>
      )}
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 04 Paid media
 * ------------------------------------------------------------------------- */

function Ads() {
  return (
    <section className={s.section} id="ads">
      <Head n="04" label="Meta Ad Library" title="Paid Media">
        {ADS.intro}
      </Head>
      <Reveal>
        <div className={s.duel}>
          {ADS.duel.map((d) => (
            <div key={d.label}>
              <span className={s.duelV}>
                <Counter value={d.v} />
              </span>
              <span className={s.statL}>{d.label}</span>
            </div>
          ))}
        </div>
      </Reveal>
      <div className={s.sub}>
        <Reveal>
          <div className={s.subHead}>
            <h3 className={s.h3}>Who is selling the US shows</h3>
            <span className={`${s.mono} ${s.dim}`}>Ad headlines as they run</span>
          </div>
        </Reveal>
        <div className={s.adList}>
          {ADS.us.map((a, i) => (
            <Reveal key={`${a.who}-${i}`} delay={(i % 3) * 0.06}>
              <a className={s.adCard} href={a.href} target="_blank" rel="noreferrer">
                <span className={`${s.mono} ${s.dim}`}>{a.who}</span>
                <blockquote>{a.head}</blockquote>
                <span className={s.adWhy}>{a.note}</span>
                <span className={`${s.mono} ${s.red}`}>{a.when}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal className={s.sub}>
        <div className={s.callout}>{ADS.take}</div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 05 Social
 * ------------------------------------------------------------------------- */

function Social() {
  return (
    <section className={s.section} id="social">
      <Head n="05" label="Social audit" title="Social Channels">
        {SOCIAL.intro}
      </Head>
      <Reveal>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Account</th>
                <th>Channel</th>
                <th>Followers</th>
                <th>What it posts</th>
              </tr>
            </thead>
            <tbody>
              {SOCIAL.rows.map((c) => (
                <tr key={`${c.account}-${c.channel}`} data-self={c.self ? "" : undefined}>
                  <td>{c.account}</td>
                  <td className={s.muted} data-l="Channel">
                    {c.channel}
                  </td>
                  <td data-l="Followers">
                    <span className={s.tableNum}>{c.followers}</span>
                  </td>
                  <td className={s.muted} data-l="Posts">
                    {c.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.obs}>
          {SOCIAL.obs.map((o) => (
            <div key={o.h}>
              <h4>{o.h}</h4>
              <p>{o.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 06 Websites and ticket path
 * ------------------------------------------------------------------------- */

function Web() {
  return (
    <section className={s.section} id="web">
      <Head n="06" label="Websites" title="Ticket Path">
        {WEB.intro}
      </Head>
      <div className={s.fixesWrap}>
        <Reveal>
          <ol className={s.fixes}>
            {WEB.checks.map((c) => (
              <li className={s.fix} key={c.k}>
                <span className={s.fixBody}>
                  <b>{c.k}</b>
                  <small>{c.b}</small>
                </span>
                <span data-ok={c.ok ? "" : undefined}>{c.ok ? "Working" : "Fix"}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 07 Fans
 * ------------------------------------------------------------------------- */

function Fans() {
  return (
    <section className={s.section} id="fans">
      <Head n="07" label="Fan sentiment" title="What Fans Say">
        {FANS.intro}
      </Head>
      <Reveal>
        <div className={s.quotes}>
          {FANS.quotes.map((q) => (
            <a className={s.quote} key={q.q} data-tone={q.tone} href={q.href} target="_blank" rel="noreferrer">
              <blockquote>{q.q}</blockquote>
              <footer className={s.mono}>
                <span>{q.src}</span>
                <span>{q.tone === "pos" ? "Praise" : q.tone === "neg" ? "Friction" : "Question"}</span>
              </footer>
            </a>
          ))}
        </div>
      </Reveal>
      {FANS.take && (
        <Reveal className={s.sub}>
          <div className={s.callout}>{FANS.take}</div>
        </Reveal>
      )}
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * 08 Plan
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
      <Head n="08" label="The approach" title="The Approach">
        {PLAN.intro}
      </Head>
      <Reveal>
        <div className={s.flow}>
          {PLAN.layers.map((n) => (
            <div className={s.flowNode} key={n.k}>
              <div className={s.flowHead}>
                <span className={s.flowDot} />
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
          {PLAN.audiences.map((a) => (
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
            <h3 className={s.h3}>Every city, same clock</h3>
            <span className={`${s.mono} ${s.dim}`}>Counted back from each show date</span>
          </div>
        </Reveal>
        <div className={s.phases} ref={phasesRef}>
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
      </div>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>What we report, weekly, per city</h3>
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
 * 09 Creative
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
        <span className={s.aiBadge}>AI example</span>
        <div className={s.ov}>
          <span className={s.ovTop}>{ad.top}</span>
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
      <Head n="09" label="Example creative" title="Example Creative">
        {CREATIVE.intro}
      </Head>
      <Reveal>
        <div className={`${s.aiLabel} ${s.mono}`} style={{ marginBottom: 34 }}>
          <i />
          {CREATIVE.label}
        </div>
      </Reveal>
      <div className={s.phones} data-n={CREATIVE.ads.length}>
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
      <div className={`${s.stills} ${s.sub}`} data-n={CREATIVE.stills.length}>
        {CREATIVE.stills.map((st, i) => (
          <Reveal key={st.img} delay={(i % 2) * 0.08}>
            <div className={s.still}>
              <div className={s.stillMedia}>
                <span className={s.aiBadge}>AI example</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={st.img} alt={st.alt} loading="lazy" />
                <span className={s.stillLine}>
                  {st.line}
                  {st.sub && <small>{st.sub}</small>}
                </span>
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
 * 10 Why + Next
 * ------------------------------------------------------------------------- */

function Next() {
  return (
    <>
      <section className={s.section} id="why">
        <Head n="10" label="Crowd Control" title="Why Crowd Control">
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
        <Reveal className={s.sub}>
          <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 16 }}>
            Events and promoters
          </div>
          <div className={s.clients}>
            {WHY.events.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
        <Reveal className={s.sub}>
          <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 16 }}>
            Select clients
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
          <img src={A.next} alt="" loading="lazy" />
        </div>
        <section className={`${s.section} ${s.nextInner}`}>
          <Reveal>
            <Label n="11">Next steps</Label>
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
        <span>Prepared for Senbla by Crowd Control Digital</span>
        <span>December 2026</span>
      </footer>
    </>
  );
}

/* ----------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------- */

export default function SenblaClient() {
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
      <div className={s.rule} />
      <Korra />
      <div className={s.rule} />
      <Sonic />
      <div className={s.rule} />
      <Ads />
      <div className={s.rule} />
      <Social />
      <div className={s.rule} />
      <Web />
      <div className={s.rule} />
      <Fans />
      <div className={s.rule} />
      <Plan />
      <div className={s.rule} />
      <Creative />
      <div className={s.rule} />
      <Next />
    </main>
  );
}
