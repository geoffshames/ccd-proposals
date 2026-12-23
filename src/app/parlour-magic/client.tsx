"use client";

/**
 * PARLOUR MAGIC x CROWD CONTROL DIGITAL: social audit and proposal.
 * All copy arrives as props from the gated server page, so unreleased album details
 * never reach a visitor who has not entered the password.
 */

import Image from "next/image";
import { createContext, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import s from "./pm.module.css";
import { VideoBoxProvider, useVideoBox, type VideoItem } from "./video-box";
import type { Content } from "@/lib/parlour-magic/content";

const IMG = "/images/parlour-magic";
const P = (id: string) => `${IMG}/posts/${id}.webp`;
const PH = (f: string) => `${IMG}/photos/${f}.webp`;
const CR = (f: string) => `${IMG}/creative/${f}.webp`;
const EASE = [0.16, 1, 0.3, 1] as const;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const usd = (n: number) => `$${fmt(n)}`;

const Ctx = createContext<Content | null>(null);
const useC = () => useContext(Ctx)!;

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
    <motion.div className={className} style={style} initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.9, ease: EASE, delay }}>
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

function Grow({ to, axis = "x", className, style, delay = 0, children }: { to: number; axis?: "x" | "y"; className?: string; style?: CSSProperties; delay?: number; children?: ReactNode }) {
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
    <motion.span ref={ref} className={className} style={style} initial={{ [key]: reduce ? to : 0 }} animate={{ [key]: show ? to : 0 }} transition={{ duration: reduce ? 0 : 1.2, ease: EASE, delay: reduce ? 0 : delay }}>
      {children}
    </motion.span>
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

function SubHead({ title, aside }: { title: string; aside?: string }) {
  return (
    <div className={s.subHead}>
      <h3 className={s.h3}>{title}</h3>
      {aside && <span className={`${s.mono} ${s.dim}`}>{aside}</span>}
    </div>
  );
}

const PlayIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path fill="currentColor" d="M4 2.5v11l9-5.5z" />
  </svg>
);


function HBars({ rows, max, fmtV, unit = "" }: { rows: { k: string; v: number; n?: string; self?: boolean; hi?: boolean }[]; max: number; fmtV?: (v: number) => string; unit?: string }) {
  return (
    <div className={s.hbars}>
      {rows.map((r, i) => (
        <div className={s.hbar} key={r.k} data-self={r.self ? "" : undefined} data-hi={r.hi ? "" : undefined}>
          <div className={s.hbarK}>
            {r.k}
            {r.n && <small>{r.n}</small>}
          </div>
          <div className={s.hbarT}>
            <Grow to={Math.max(0.004, r.v / max)} className={s.hbarF} delay={i * 0.05} />
          </div>
          <div className={s.hbarV}>
            {fmtV ? fmtV(r.v) : r.v}
            {unit}
          </div>
        </div>
      ))}
    </div>
  );
}


function Break({ src, alt, line, sub, pos = "50% 50%" }: { src: string; alt: string; line: string; sub?: string; pos?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);
  return (
    <div className={s.breakImg} ref={ref}>
      <motion.div style={{ position: "absolute", inset: "-10% 0", y }}>
        <Image src={PH(src)} alt={alt} fill sizes="100vw" style={{ objectFit: "cover", objectPosition: pos }} />
      </motion.div>
      <div className={s.breakText}>
        <Reveal>
          <p>{line}</p>
          {sub && <span className={`${s.mono} ${s.muted}`}>{sub}</span>}
        </Reveal>
      </div>
    </div>
  );
}


function Progress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className={s.progress} style={{ scaleX: x }} />;
}

/* ---------------------------------------------------------------- posts */

const idOf = (href: string) => href.match(/instagram\.com\/(?:reel|p)\/([\w-]+)/)?.[1] ?? "";

function useItem() {
  const c = useC();
  return (href: string, title: string, metric?: string, context?: string, extra?: Partial<VideoItem>): VideoItem => {
    const id = idOf(href);
    const kind = metric && /comments/.test(metric) ? "comments" : "plays";
    return { href, title, views: metric?.replace(/ (plays|comments)$/, ""), platform: "Instagram", metric: kind, context, poster: c.thumbs.includes(id) ? P(id) : undefined, teardown: c.teardowns[id], ...extra };
  };
}

type PostT = { href: string; img: string; who: string; metric: string; note: string; x?: string };

function PostGrid({ posts, label, low }: { posts: readonly PostT[]; label: string; low?: boolean }) {
  const c = useC();
  const item = useItem();
  const open = useVideoBox();
  const group = { label, items: posts.map((p) => item(p.href, p.who, p.metric, p.note, { low })) };
  return (
    <div className={s.posts}>
      {posts.map((p, i) => (
        <Reveal key={p.href} delay={(i % 4) * 0.06} style={{ display: "flex" }}>
          <a className={s.post} href={p.href} target="_blank" rel="noreferrer" onClick={open(group, i)} data-low={low ? "" : undefined} style={{ width: "100%" }}>
            <div className={s.postMedia}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={P(p.img)} alt="" loading="lazy" />
              {low && <span className={`${s.lowTag} ${s.mono}`}>Low performer</span>}
              <span className={s.postPlay}>
                <PlayIcon />
              </span>
            </div>
            <div className={s.postBody}>
              <span className={`${s.postWho} ${s.mono}`}>{p.who}</span>
              <span className={s.postMetric}>{p.metric}</span>
              {p.x && <span className={s.postX}>{p.x}</span>}
              {c.teardowns[idOf(p.href)] && <span className={s.tdFlag}>Full breakdown</span>}
              <span className={s.postNote}>{p.note}</span>
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

function Cards({ items, n }: { items: readonly { h: string; b: string }[]; n?: 2 | 3 | 4 }) {
  return (
    <div className={s.why} data-cols={n ?? 4}>
      {items.map((x) => (
        <div key={x.h}>
          <h4>{x.h}</h4>
          <p>{x.b}</p>
        </div>
      ))}
    </div>
  );
}

function Band({ imgs }: { imgs: { src: string; alt: string; pos?: string }[] }) {
  return (
    <div className={s.band}>
      {imgs.map((im) => (
        <div key={im.src}>
          <Image src={PH(im.src)} alt={im.alt} fill sizes="(max-width: 1000px) 50vw, 25vw" style={{ objectFit: "cover", objectPosition: im.pos || "50% 40%" }} />
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- chrome */

function TopBar() {
  const c = useC();
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    c.nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [c.nav]);
  return (
    <header className={`${s.topbar} ${solid ? s.topbarSolid : ""}`}>
      <a className={s.brand} href="#top" aria-label="Back to top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span className={s.mono}>for Parlour Magic</span>
      </a>
      <nav className={s.navLinks} aria-label="Sections">
        {c.nav.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className={s.navCta} href={c.next.book} target="_blank" rel="noreferrer">
        Talk To Us
      </a>
    </header>
  );
}

function Hero() {
  const { hero } = useC();
  const reduce = useReduced();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const [done, setDone] = useState(false);
  const words = hero.title.split(" ");
  return (
    <section className={s.hero} ref={ref} id="top">
      <motion.div className={s.heroMedia} style={{ y }}>
        <Image src={PH("booth")} alt="Luc Bokor-Smith in sunglasses in a dark karaoke booth beside a man wearing a horse head, glasses covering the table" fill priority sizes="100vw" style={{ objectPosition: "50% 45%" }} />
      </motion.div>
      <div className={s.heroShade} />
      <div className={s.heroInner}>
        <Reveal>
          <div className={`${s.heroKicker} ${s.mono}`}>{hero.kicker}</div>
        </Reveal>
        <h1 className={s.heroTitle} aria-label={hero.title} data-revealed={reduce || done ? "" : undefined}>
          {words.map((w, i) => (
            <span className={s.word} key={w} aria-hidden="true">
              <motion.span className={s.letter} initial={reduce ? false : { y: "108%" }} animate={{ y: "0%" }} transition={{ duration: 1.05, ease: EASE, delay: 0.15 + i * 0.09 }} onAnimationComplete={i === words.length - 1 ? () => setDone(true) : undefined}>
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className={s.heroRow}>
          <Reveal delay={0.35}>
            <div className={s.heroLine}>{hero.line}</div>
            <p className={s.heroSub}>{hero.sub}</p>
            <p className={s.heroBody}>{hero.body}</p>
          </Reveal>
          <Reveal delay={0.5}>
            <div className={s.heroStats}>
              {hero.stats.map((st) => (
                <div key={st.label}>
                  <span className={s.heroStat}>
                    <Counter value={st.value} />
                  </span>
                  <span className={s.heroStatLabel}>{st.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className={`${s.heroMeta} ${s.mono}`}>
          <span>{hero.date}</span>
          <span className={s.photoCredit}>{hero.credit}</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- sections */

function Summary() {
  const { summary } = useC();
  return (
    <section className={s.section} id="summary">
      <Head n="01" label="Summary" title="Summary">
        {summary.intro}
      </Head>
      <div className={s.sumGrid}>
        {summary.items.map((it, i) => (
          <Reveal key={it.n} delay={(i % 3) * 0.08} style={{ display: "flex" }}>
            <a className={s.sumCard} href={`#${it.to}`} style={{ width: "100%" }}>
              <span className={s.sumN}>{it.n}</span>
              <h3>{it.head}</h3>
              <p>{it.body}</p>
              <span className={`${s.sumGo} ${s.mono}`}>See more</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CadBars({ counts, max, months }: { counts: number[]; max: number; months: string[] }) {
  return (
    <div className={s.pmCad}>
      {counts.map((v, i) => (
        <div key={months[i]}>
          <b>{v}</b>
          <motion.span style={{ height: `${Math.max(1, (v / max) * 100)}%`, transformOrigin: "50% 100%" }} data-zero={v ? undefined : ""} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE, delay: i * 0.03 }} />
          <small>{months[i]}</small>
        </div>
      ))}
    </div>
  );
}

function Social() {
  const { social } = useC();
  const max = Math.max(...social.cadence.ig, ...social.cadence.tt);
  return (
    <section className={s.section} id="social">
      <Head n="02" label="Channels" title="Social Audit">
        {social.intro}
      </Head>
      <Reveal>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Channel</th>
                <th>Handle</th>
                <th>Followers</th>
                <th>Last post</th>
                <th>Where it stands</th>
              </tr>
            </thead>
            <tbody>
              {social.channels.map((c) => (
                <tr key={c.name}>
                  <td>{c.name}</td>
                  <td className={s.muted} data-l="Handle">
                    {c.handle}
                  </td>
                  <td data-l="Followers">
                    <span className={s.tableNum}>{c.followers}</span>
                  </td>
                  <td className={s.muted} style={{ whiteSpace: "nowrap" }} data-l="Last post">
                    {c.last}
                  </td>
                  <td className={s.muted} data-l="Where it stands">
                    {c.state}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal className={s.sub}>
        <SubHead title="Posts per month" aside="2026" />
        <div className={s.pmCadGrid}>
          <div>
            <span className={`${s.mono} ${s.muted}`}>Instagram</span>
            <CadBars counts={social.cadence.ig} max={max} months={social.cadence.months} />
          </div>
          <div>
            <span className={`${s.mono} ${s.muted}`}>TikTok</span>
            <CadBars counts={social.cadence.tt} max={max} months={social.cadence.months} />
          </div>
        </div>
        <p className={s.callout} style={{ marginTop: 22 }}>
          {social.cadence.note}
        </p>
      </Reveal>

      <Reveal className={s.sub}>
        <SubHead title="TikTok reach, before and after June" />
        <div className={s.duel}>
          {[social.paid.before, social.paid.after].map((d) => (
            <div key={d.v}>
              <span className={s.duelV}>{d.v}</span>
              <span className={s.statL}>{d.l}</span>
            </div>
          ))}
        </div>
        <p className={s.callout} style={{ marginTop: 22 }}>
          {social.paid.note}
        </p>
      </Reveal>

      <div className={s.sub}>
        <Reveal>
          <SubHead title="Most commented posts of 2026" aside="Tap for the video and breakdown" />
        </Reveal>
        <PostGrid posts={social.top} label="Most commented posts of 2026" />
        <p className={s.callout} style={{ marginTop: 22 }}>
          {social.girard}
        </p>
      </div>
      <div className={s.sub}>
        <Reveal>
          <SubHead title="Lowest reach since September" />
        </Reveal>
        <PostGrid posts={social.low} label="Lowest reach since September" low />
      </div>
    </section>
  );
}

function Peers() {
  const { peers } = useC();
  type Id = "ppf" | "cpk" | "plays" | "f";
  const [m, setM] = useState<Id>("ppf");
  const meta = peers.metrics.find((x) => x.id === m)!;
  const rows = useMemo(() => [...peers.rows].sort((a, b) => b[m] - a[m]), [m, peers.rows]);
  const max = rows[0][m];
  return (
    <section className={s.section} id="peers">
      <Head n="03" label="Benchmark" title="Peers">
        {peers.intro}
      </Head>
      <Reveal>
        <div className={s.explorer}>
          <div className={s.tabs} role="group" aria-label="Choose a metric">
            {peers.metrics.map((x) => (
              <button key={x.id} aria-pressed={m === x.id} onClick={() => setM(x.id as Id)}>
                {x.k}
              </button>
            ))}
          </div>
          <div>
            {rows.map((p) => (
              <motion.div layout transition={{ duration: 0.6, ease: EASE }} className={s.exRow} key={p.k} data-self={"self" in p ? "" : undefined}>
                <span className={s.exK}>{p.k}</span>
                <span className={s.exT}>
                  <span className={s.exF} style={{ width: `${Math.max(0.6, (p[m] / max) * 100)}%` }} />
                </span>
                <span className={s.exV}>{meta.d ? p[m].toFixed(meta.d) : fmt(p[m])}</span>
              </motion.div>
            ))}
          </div>
          <p className={s.note} style={{ marginTop: 16 }}>
            {meta.note} {peers.note}
          </p>
        </div>
      </Reveal>
      <div className={s.sub}>
        <Reveal>
          <SubHead title="What breaks out for them" aside="Tap for the video and breakdown" />
        </Reveal>
        <PostGrid posts={peers.breakouts} label="Peer breakouts" />
      </div>
      <Reveal className={s.sub}>
        <Cards items={peers.patterns} />
      </Reveal>
    </section>
  );
}

function Fans() {
  const { fans } = useC();
  return (
    <section className={s.section} id="fans">
      <Head n="04" label="Listening" title="The Fans">
        {fans.intro}
      </Head>
      <Reveal>
        <Cards items={fans.themes} n={3} />
      </Reveal>
      <Reveal className={s.sub}>
        <SubHead title="In their words" aside="Public comments, 2026" />
        <div className={s.quotes}>
          {fans.quotes.map((q) => (
            <a className={s.quote} key={q.q} href={q.href} target="_blank" rel="noreferrer">
              <blockquote>&ldquo;{q.q}&rdquo;</blockquote>
              <footer className={s.mono}>{q.w}</footer>
            </a>
          ))}
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <SubHead title={fans.cities.title} />
        <div className={s.grid2}>
          <div>
            <HBars rows={fans.cities.rows.map((r) => ({ k: r.k, v: r.v, hi: !r.p, n: r.p ? "Played in 2026" : "Not on the 2026 recap" }))} max={fans.cities.rows[0].v} fmtV={fmt} />
          </div>
          <div>
            <p className={s.callout}>{fans.cities.read}</p>
            <p className={s.note} style={{ marginTop: 18 }}>
              {fans.cities.note}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Video() {
  const { video } = useC();
  return (
    <section className={s.section} id="video">
      <Head n="05" label="Video review" title="The Videos">
        {video.intro}
      </Head>
      <Reveal>
        <div className={`${s.trio} ${s.trio4}`}>
          {video.findings.map((f) => (
            <div key={f.v}>
              <b>{f.v}</b>
              <span className={s.pmLead}>{f.h}</span>
              <span>{f.b}</span>
            </div>
          ))}
        </div>
      </Reveal>
      <div className={s.sub}>
        <Reveal>
          <SubHead title="Four to watch again" aside="Tap for the video and breakdown" />
        </Reveal>
        <PostGrid posts={video.list} label="Four to watch again" />
      </div>
    </section>
  );
}

function Direction() {
  const { direction: d } = useC();
  return (
    <section className={s.section} id="direction">
      <Head n="06" label="Creative direction" title="Creative Direction">
        {d.intro}
      </Head>
      <Reveal>
        <h3 className={s.posLine}>
          {d.position.pre}
          <em>{d.position.em}</em>
          {d.position.post}
        </h3>
        <p className={s.intro} style={{ marginTop: 26, maxWidth: "78ch" }}>
          {d.position.b}
        </p>
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.eraBlock}>
          <div className={s.eraMedia}>
            <Image src={CR("cover-7f3k")} alt="New album cover, a yellow floppy disk with a holographic label" fill sizes="(max-width: 1000px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
          <div className={s.pmParts}>
            {d.parts.map((p) => (
              <div key={p.k}>
                <span className={`${s.mono} ${s.red}`}>{p.r}</span>
                <h4>{p.k}</h4>
                <p>{p.b}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <SubHead title="Luc's rules" aside="From our call" />
        <Cards items={d.rules} n={3} />
      </Reveal>
      <Reveal className={s.sub}>
        <SubHead title="Five series" />
        <div className={s.pmSeries}>
          {d.series.map((x, i) => (
            <div key={x.h}>
              <b className={s.mono}>{String(i + 1).padStart(2, "0")}</b>
              <h4>{x.h}</h4>
              <p>{x.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <SubHead title="Platform roles" />
        <div className={s.platforms}>
          {d.platforms.map((p) => (
            <div className={s.platform} key={p.k}>
              <b>{p.k}</b>
              <span>{p.r}</span>
              <p>{p.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Shoots() {
  const { shoots: x } = useC();
  return (
    <section className={s.section} id="shoots">
      <Head n="07" label="January 1 to 3" title="January Shoot Plan">
        {x.intro}
      </Head>
      <div className={s.pmDays}>
        {x.days.map((d, i) => (
          <Reveal key={d.day} delay={i * 0.08}>
            <div className={s.pmDay}>
              <span className={`${s.mono} ${s.red}`}>{d.day}</span>
              <h3>{d.place}</h3>
              <span className={s.pmWhen}>{d.when}</span>
              <p className={s.pmGoal}>{d.goal}</p>
              <ol>
                {d.blocks.map((b) => (
                  <li key={b.t}>
                    <b className={s.mono}>{b.t}</b>
                    <span>{b.b}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className={s.sub}>
        <div className={s.trio}>
          {x.yields.map((y) => (
            <div key={y.v}>
              <b>{y.v}</b>
              <span>{y.l}</span>
            </div>
          ))}
        </div>
      </Reveal>
      <div className={`${s.grid2} ${s.sub}`}>
        <Reveal>
          <h3 className={s.h3}>{x.moment.h}</h3>
          <p className={s.intro} style={{ marginTop: 20 }}>
            {x.moment.b}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className={s.h3}>{x.questions.h}</h3>
          <p className={s.note} style={{ margin: "12px 0 10px" }}>
            {x.questions.note}
          </p>
          <ol className={s.pmQs}>
            {x.questions.items.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function Plan() {
  const { plan } = useC();
  return (
    <section className={s.section} id="plan">
      <Head n="08" label="January to June 2027" title="The Plan">
        {plan.intro}
      </Head>
      <div className={`${s.phases} ${s.phases4}`}>
        {plan.phases.map((p, i) => (
          <div className={s.phase} key={p.k} data-on="">
            <span className={s.phaseN}>Phase {i + 1}</span>
            <h4>{p.k}</h4>
            <span className={s.phaseWhen}>{p.when}</span>
            <ul>
              {p.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Reveal className={s.sub}>
        <SubHead title="A sample week" aside="Up to five posts" />
        <div className={s.pmWeek}>
          {plan.week.map((w) => (
            <div key={w.d}>
              <span className={`${s.mono} ${s.red}`}>{w.d}</span>
              <h4>{w.s}</h4>
              <p>{w.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <SubHead title="Targets" aside="Set against the peer benchmark" />
        <div className={s.tableWrap}>
          <table className={`${s.table} ${s.kpis}`}>
            <thead>
              <tr>
                <th>Measure</th>
                <th>Today</th>
                <th>Target</th>
                <th>By</th>
              </tr>
            </thead>
            <tbody>
              {plan.kpis.map((k) => (
                <tr key={k.k}>
                  <td>{k.k}</td>
                  <td data-l="Today">
                    <span className={s.tableNum}>{k.now}</span>
                  </td>
                  <td data-l="Target">
                    <span className={s.tableNum}>{k.to}</span>
                  </td>
                  <td className={s.muted} data-l="By">
                    {k.when}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.callout} style={{ marginTop: 22 }}>
          {plan.note}
        </p>
      </Reveal>
    </section>
  );
}

function SoundVideo({ name, label }: { name: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduce = useReduced();
  const [sound, setSound] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView && (!reduce || sound)) v.play().catch(() => {});
    else v.pause();
  }, [inView, reduce, sound]);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    const next = !sound;
    if (next) {
      document.querySelectorAll("video").forEach((o) => {
        if (o !== v) o.muted = true;
      });
      v.currentTime = 0;
    }
    v.muted = !next;
    setSound(next);
    v.play().catch(() => {});
  };
  return (
    <button type="button" className={s.pmVideo} onClick={toggle} aria-label={`${label}: ${sound ? "mute" : "play with sound"}`}>
      <video ref={ref} src={`${IMG}/video/${name}.mp4`} poster={CR(`${name}-frame`)} muted loop playsInline preload="metadata" onVolumeChange={(e) => setSound(!e.currentTarget.muted)} />
      <span className={s.mono}>{sound ? "Sound on" : "Tap for sound"}</span>
    </button>
  );
}

function Creative() {
  const { creative: c } = useC();
  return (
    <section className={s.section} id="creative">
      <Head n="09" label="Examples" title="Example Creative">
        {c.intro}
      </Head>
      <Reveal>
        <div className={`${s.aiLabel} ${s.mono}`} style={{ marginBottom: 34 }}>
          <i />
          {c.label}
        </div>
      </Reveal>
      <div className={`${s.phones} ${s.phones3}`}>
        {c.videos.map((v, i) => (
          <Reveal key={v.k} delay={i * 0.08}>
            <div className={s.phoneWrap}>
              <div className={s.phone}>
                <div className={s.screen} data-r="916">
                  <SoundVideo name={v.video} label={v.k} />
                </div>
              </div>
              <div className={s.phoneMeta}>
                <span className={`${s.mono} ${s.red}`}>{v.fmt}</span>
                <h4>{v.k}</h4>
                <p>{v.why}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <div className={`${s.stills} ${s.sub}`} data-cols="4">
        {c.stills.map((st, i) => (
          <Reveal key={st.img} delay={i * 0.06}>
            <div className={s.still}>
              <div className={s.stillMedia}>
                <span className={s.aiBadge}>AI example</span>
                <Image src={CR(st.img)} alt={st.why} fill sizes="(max-width: 700px) 100vw, 25vw" style={{ objectFit: "cover" }} />
              </div>
              <div className={s.phoneMeta}>
                <span className={`${s.mono} ${s.red}`}>{st.k}</span>
                <h4>{st.line}</h4>
                <p>{st.why}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const { pricing: p } = useC();
  return (
    <section className={s.section} id="pricing">
      <Head n="10" label="Scope and price" title="Scope and Pricing">
        {p.intro}
      </Head>
      <Reveal>
        <div className={s.baseCard}>
          <div className={s.baseLeft}>
            <span className={`${s.mono} ${s.red}`}>{p.base.k}</span>
            <div className={s.tierPrice}>
              <b>{usd(p.base.retainer)}</b>
              <span>per month</span>
            </div>
            <p className={s.tierLead}>{p.base.lead}</p>
          </div>
          <ul className={s.baseList}>
            {p.base.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <SubHead title="Priced separately" aside="Always approved first" />
        <div className={s.addons} data-cols="3">
          {p.extra.map((x) => (
            <div key={x.k}>
              <span className={`${s.mono} ${s.red}`}>{x.g}</span>
              <h4>{x.k}</h4>
              <div className={s.addPrice}>
                <b>{x.price}</b>
                {x.unit && <span>{x.unit}</span>}
              </div>
              <p>{x.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <SubHead title="Who handles what" />
        <div className={s.pmSplit}>
          {p.split.map((g) => (
            <div key={g.who}>
              <h4>{g.who}</h4>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <SubHead title="Terms" />
        <Cards items={p.terms} n={3} />
      </Reveal>
    </section>
  );
}

function Team() {
  const { team: t } = useC();
  return (
    <section className={s.section} id="team">
      <Head n="11" label="Working together" title="The Team">
        {t.intro}
      </Head>
      <Reveal>
        <div className={s.pmPeople}>
          {t.people.map((p) => (
            <div key={p.n}>
              <span className={`${s.mono} ${s.red}`}>{p.r}</span>
              <h4>{p.n}</h4>
              <p>{p.b}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal className={s.sub}>
        <SubHead title="How it runs" />
        <Cards items={t.flow} n={3} />
      </Reveal>
      <div className={`${s.grid2} ${s.sub}`}>
        <Reveal>
          <h3 className={s.h3}>About Crowd Control</h3>
          <p className={s.intro} style={{ margin: "20px 0 26px" }}>
            {t.about}
          </p>
          <ul className={s.pmServices}>
            {t.services.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className={s.h3} style={{ marginBottom: 20 }}>
            Select clients
          </h3>
          {t.clients.map((g) => (
            <div key={g.g} style={{ marginBottom: 26 }}>
              <div className={`${s.mono} ${s.dim}`} style={{ marginBottom: 12 }}>
                {g.g}
              </div>
              <div className={s.clients}>
                {g.n.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Next() {
  const { next: x, sources, method } = useC();
  const mail = `mailto:${x.email}?subject=${encodeURIComponent("Parlour Magic x Crowd Control")}`;
  return (
    <>
      <div className={s.nextWrap} id="next">
        <div className={s.nextBg}>
          <Image src={PH("window")} alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
        </div>
        <section className={`${s.section} ${s.nextInner}`}>
          <Reveal>
            <Label n="12">Next steps</Label>
            <h2 className={s.nextTitle}>Next Steps</h2>
          </Reveal>
          <Reveal className={s.sub} style={{ marginTop: 44 }}>
            <div className={s.steps}>
              {x.steps.map((st, i) => (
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
                What we need to start
              </h3>
              <ul className={s.need}>
                {x.need.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className={s.h3} style={{ marginBottom: 18 }}>
                Talk To Us
              </h3>
              <p className={s.intro} style={{ marginBottom: 26 }}>
                Pick a time that works, or reply by email.
              </p>
              <div className={s.btns}>
                <a className={s.btn} href={x.book} target="_blank" rel="noreferrer">
                  Book a call
                </a>
                <a className={s.btnGhost} href={mail}>
                  {x.email}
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
            {sources.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
          <p className={s.note} style={{ marginTop: 18 }}>
            {method}
          </p>
        </details>
      </section>
      <footer className={`${s.footer} ${s.mono}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span>Prepared for Parlour Magic</span>
        <span>December 2026</span>
      </footer>
    </>
  );
}

export default function ParlourMagicClient({ content }: { content: Content }) {
  return (
    <Ctx.Provider value={content}>
      <VideoBoxProvider>
        <main className={s.page}>
          <Progress />
          <TopBar />
          <Hero />
          <Summary />
          <Band
            imgs={[
              { src: "sofa", alt: "Luc on a red leather sofa in a pinstripe suit and sunglasses", pos: "50% 45%" },
              { src: "blue", alt: "Luc in silhouette against a blue light wall" },
              { src: "phonebox", alt: "Luc on a green payphone in a lit booth while a horse-headed man waits outside", pos: "50% 45%" },
              { src: "pink", alt: "The band in suits on a pink stage with colored dots on the floor", pos: "50% 45%" },
            ]}
          />
          <Social />
          <Peers />
          <Break src="glasses" alt="Black and white photograph of Luc and a horse-headed man touching glasses" line="The world is already built." sub="It needs a schedule" pos="50% 40%" />
          <Fans />
          <Video />
          <Direction />
          <Band
            imgs={[
              { src: "red", alt: "The band lit in deep red, Luc in front in a white suit", pos: "50% 45%" },
              { src: "smoke", alt: "Luc in silhouette against a red and white patterned wall" },
              { src: "window", alt: "Luc looking out of a dark karaoke room at a red neon sign" },
              { src: "street", alt: "Luc outside a brightly lit free information center in Tokyo at night", pos: "50% 55%" },
            ]}
          />
          <Shoots />
          <Plan />
          <Creative />
          <Pricing />
          <Team />
          <Next />
        </main>
      </VideoBoxProvider>
    </Ctx.Provider>
  );
}
