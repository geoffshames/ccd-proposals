"use client";

/**
 * FKD UP! x AMC: the pitch as a screening. Laff Mobb Studios and Crowd Control Digital.
 * Scroll is the runtime: a timecode runs to the film's real length and names the reel on screen.
 * CCD brand system only (#0A0A0A / #FAFAFA / #FD3737, N27 display, Work Sans, Geist Mono).
 * Film stills and clips are from the finished film; activation imagery is AI-generated and labeled.
 */

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Lenis from "lenis";
import s from "./fkd.module.css";
import {
  PASSWORD, A, NAV, HERO, CLAIMS, REEL, STILLS, FILM, MOMENT, COMEDY_SHARE, COMEDY_TOP, COMPS, PROOF, CROWD, GROWTH, IMPROV, SCENES, PULSE, IDEAS, IDEAS_INTRO, IDEA_PHASES, CLOCK, MEASURE, type Idea,
  PLAN, MARKETS, MARQUEE_DEMO, BUDGET, ASK, WHY_AMC, STUDIO, TEAM, WHY, NEXT, PULLED,
} from "./content";
import { US_NATION, US_STATES, CITY_XY } from "@/lib/senbla/usmap";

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
const ramp = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReduced();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

function Slate({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className={`${s.slate} ${s.mono}`}>
      <b>Reel {n}</b>
      <i />
      {children}
    </div>
  );
}

function Head({ n, label, title }: { n: string; label: string; title: string }) {
  return (
    <Reveal className={s.head}>
      <Slate n={n}>{label}</Slate>
      <h2 className={s.h2}>{title}</h2>
    </Reveal>
  );
}

function Editorial({ lede, body }: { lede: string[]; body: string[] }) {
  return (
    <div className={s.ed}>
      <Reveal>
        <p className={s.lede}>
          {lede[0]}
          <em>{lede[1]}</em>
        </p>
      </Reveal>
      <Reveal delay={0.1} className={s.body}>
        {body.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </Reveal>
    </div>
  );
}

function Nums({ items, n }: { items: { v: string; label: string; was?: string; src?: string }[]; n?: 3 }) {
  return (
    <div className={s.nums} data-n={n}>
      {items.map((it) => (
        <div key={it.label}>
          <span className={s.numV}>
            {it.v}
            {it.was ? <small>{it.was}</small> : null}
          </span>
          <span className={s.numL}>{it.label}</span>
          {it.src ? <span className={`${s.src} ${s.numS}`}>{it.src}</span> : null}
        </div>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Chrome: gate, top bar, progress, timecode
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
        <span>Private screening</span>
      </div>
      <div className={s.gateMid}>
        <div className={s.gateTitle}>FKD UP!</div>
        <div className={s.gateBar} />
        <p className={s.gateNote}>Enter the password to start the screening.</p>
        <form className={s.gateForm} onSubmit={submit} autoComplete="off">
          <input type="password" placeholder="Password" aria-label="Password" value={v} onChange={(e) => setV(e.target.value)} />
          <button type="submit">Roll</button>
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
    <header className={`${s.topbar} ${solid ? s.topbarSolid : ""}`}>
      <a className={s.brand} href="#top" aria-label="Back to top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
      </a>
      <nav className={s.navLinks} aria-label="Reels">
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
 * Cold open: the film plays inside the title, then the title opens
 * ------------------------------------------------------------------------- */

function Hero() {
  const reduce = useReduced();
  const ref = useRef<HTMLElement>(null);
  const g = useRef<SVGGElement>(null);
  const text = useRef<SVGTextElement>(null);
  const origin = useRef({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const maskOp = useTransform(() => 1 - ramp(scrollYProgress.get(), 0.36, 0.5));
  const introOp = useTransform(() => 1 - ramp(scrollYProgress.get(), 0, 0.08));
  const shadeOp = useTransform(() => ramp(scrollYProgress.get(), 0.46, 0.62));
  const copyOp = useTransform(() => ramp(scrollYProgress.get(), 0.52, 0.68));
  const copyY = useTransform(() => 44 - ramp(scrollYProgress.get(), 0.52, 0.68) * 44);

  useEffect(() => {
    const measure = () => {
      if (!text.current) return;
      const b = text.current.getBBox();
      // the stem of the D: a solid stroke to fall through
      origin.current = { x: b.x + b.width * 0.385, y: b.y + b.height * 0.5 };
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!g.current) return;
    const k = 1 + ramp(p, 0, 0.5) ** 2.2 * 34;
    const { x, y } = origin.current;
    g.current.setAttribute("transform", `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`);
  });

  return (
    <section className={s.kHero} ref={ref} id="top">
      <div className={s.kSticky}>
        <video className={s.kVideo} src={REEL.src} poster={REEL.poster} autoPlay muted loop playsInline preload="auto" />
        <svg className={s.kSvg} aria-hidden="true">
          <defs>
            <mask id="fkd-title" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#fff" />
              <g ref={g}>
                <text ref={text} x="50%" y="50%" textAnchor="middle" dominantBaseline="central" className={s.kText} fill="#000">
                  FKD UP!
                </text>
              </g>
            </mask>
          </defs>
          <motion.rect width="100%" height="100%" fill="#0a0a0a" mask="url(#fkd-title)" style={{ opacity: reduce ? 0 : maskOp }} />
        </svg>
        <motion.div className={s.kIntro} style={{ opacity: introOp }}>
          <span className={s.mono}>{HERO.kicker}</span>
          <span className={`${s.mono} ${s.kScroll}`}>
            Scroll to start
            <i />
          </span>
        </motion.div>
        <motion.div className={s.kShade} style={{ opacity: reduce ? 1 : shadeOp }} />
        <motion.div className={s.kCopy} style={reduce ? undefined : { opacity: copyOp, y: copyY }}>
          <h1 className={s.kLine}>
            <span className={s.srOnly}>FKD UP! </span>
            {HERO.lineA}
            <em>{HERO.lineB}</em>
          </h1>
          <div className={s.specs}>
            {HERO.specs.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <div className={s.kStats}>
            {HERO.stats.map((st) => (
              <div key={st.label}>
                <b>{st.text}</b>
                <span>{st.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Reel 01: the premise. Three panels that stack over each other.
 * ------------------------------------------------------------------------- */

function Premise() {
  return (
    <section className={s.premise} id="premise" aria-label="The premise">
      {CLAIMS.map((c) => (
        <article className={s.claim} key={c.n}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.img} alt="" loading="lazy" />
          <div className={s.claimShade} />
          <div className={s.claimIn}>
            <div>
              <Slate n="01">The premise / {c.n} of 03</Slate>
              <h2 className={s.claimH}>
                {c.a} <em>{c.b}</em>
              </h2>
              <p className={s.claimP}>{c.body}</p>
              <p className={s.src}>{c.src}</p>
            </div>
            <div className={s.claimBig}>
              {c.big}
              <span className={s.mono}>{c.was}</span>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Reel 02: the film. A pinned strip of real frames that runs sideways.
 * ------------------------------------------------------------------------- */

function FilmStrip() {
  const reduce = useReduced();
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const max = useRef(0);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  useEffect(() => {
    const m = () => {
      if (track.current) max.current = Math.max(0, track.current.scrollWidth - window.innerWidth);
    };
    m();
    const t = setTimeout(m, 600);
    window.addEventListener("resize", m);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", m);
    };
  }, []);
  const x = useTransform(() => (reduce ? 0 : -ramp(scrollYProgress.get(), 0.04, 0.96) * max.current));
  return (
    <div className={s.strip} ref={wrap}>
      <div className={s.stripSticky}>
        <div className={`${s.wrap} ${s.stripHead}`} style={{ width: "100%" }}>
          <div>
            <Slate n="02">The film</Slate>
            <h2 className={s.h2}>The Film</h2>
          </div>
          <p className={`${s.mono} ${s.dim}`}>{FILM.intro}</p>
        </div>
        <div>
          <div className={s.perf} />
          <motion.div className={s.stripTrack} ref={track} style={{ x, paddingBlock: 14 }}>
            {FILM.loops.map((l, i) => (
              <div className={s.fr} data-wide="" key={l.src}>
                <video src={l.src} poster={l.poster} autoPlay muted loop playsInline preload="metadata" />
                <span className={`${s.mono} ${s.frNo}`}>Clip {String(i + 1).padStart(2, "0")}</span>
                <span className={s.frTag}>
                  <b>{l.big}</b>
                  <span className={s.mono}>{l.line}</span>
                </span>
              </div>
            ))}
            {STILLS.map((src, i) => (
              <div className={s.fr} key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`Still from FKD UP!, frame ${i + 1}`} loading="lazy" />
                <span className={`${s.mono} ${s.frNo}`}>Frame {String(i + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </motion.div>
          <div className={s.perf} />
        </div>
        <div className={`${s.wrap} ${s.stripFoot} ${s.mono}`} style={{ width: "100%" }}>
          <span>Keep scrolling</span>
          <span>{FILM.note}</span>
        </div>
      </div>
    </div>
  );
}

function Film() {
  return (
    <section id="film">
      <FilmStrip />
      <div className={`${s.wrap} ${s.reel}`} style={{ paddingTop: "clamp(40px, 8vh, 90px)" }}>
        <Editorial lede={FILM.lede} body={FILM.body} />
        <Reveal>
          <ul className={s.spec}>
            {FILM.facts.map((f) => (
              <li key={f.k}>
                <b>{f.k}</b>
                <span>{f.v}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * The film in its own words: sound-on scenes and the film's own warning
 * ------------------------------------------------------------------------- */

function Scenes() {
  const [cur, setCur] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const c = SCENES.clips[cur];
  const pick = (i: number) => {
    setCur(i);
    setPlaying(true);
  };
  useEffect(() => {
    const v = ref.current;
    if (!v || !playing) return;
    v.currentTime = 0;
    v.muted = false;
    v.play().catch(() => setPlaying(false));
  }, [cur, playing]);
  return (
    <section className={`${s.wrap} ${s.reel} ${s.cont}`} aria-label="Scenes from the film">
      <Editorial lede={SCENES.lede} body={[SCENES.body, SCENES.story]} />
      <Reveal>
        <div className={s.scn}>
          <div className={s.scnStage}>
            <video ref={ref} key={c.k} src={`/fkd-up/scene_${c.k}.mp4`} poster={`/fkd-up/scene_${c.k}.jpg`} playsInline controls={playing} preload="none" onEnded={() => setPlaying(false)} />
            {!playing && (
              <button type="button" className={s.scnPlay} onClick={() => setPlaying(true)} aria-label={`Play ${c.title} with sound`}>
                <i aria-hidden="true" />
                <span className={s.mono}>Play with sound</span>
              </button>
            )}
            <span className={`${s.mono} ${s.scnTc}`}>From the film at {c.at}</span>
          </div>
          <ol className={s.scnList}>
            {SCENES.clips.map((x, i) => (
              <li key={x.k}>
                <button type="button" data-on={i === cur ? "" : undefined} onClick={() => pick(i)}>
                  <span className={`${s.mono} ${s.red}`}>{String(i + 1).padStart(2, "0")}</span>
                  <b>{x.title}</b>
                  <em>{x.line}</em>
                  <span className={`${s.mono} ${s.dim}`}>Becomes: {x.idea}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
      <Reveal>
        <div className={s.warn}>
          <div>
            <span className={`${s.mono} ${s.red}`}>Warning</span>
            <h3>{SCENES.containsHead}</h3>
            <span className={`${s.mono} ${s.dim}`}>{SCENES.containsNote}</span>
          </div>
          <ul>
            {SCENES.contains.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * The pulse: what people say happened to the studio comedy
 * ------------------------------------------------------------------------- */

function Pulse() {
  const [v, setV] = useState(0);
  const [open, setOpen] = useState(0);
  const max = PULSE.themes[0].share;
  useEffect(() => {
    const id = setInterval(() => setV((x) => (x + 1) % PULSE.voices.length), 4200);
    return () => clearInterval(id);
  }, []);
  return (
    <section className={`${s.wrap} ${s.reel} ${s.cont}`} aria-label="Social listening">
      <Editorial lede={PULSE.lede} body={PULSE.body} />
      <Reveal>
        <Nums items={PULSE.stats} />
      </Reveal>
      <Reveal>
        <div className={s.pulse}>
          <div className={s.panel}>
            <div className={`${s.panelHead} ${s.mono}`}>
              <span>{PULSE.themesHead}</span>
              <span className={s.dim}>Share of upvotes</span>
            </div>
            <ul className={s.thm}>
              {PULSE.themes.map((x) => (
                <li key={x.t} data-tone={x.tone}>
                  <span>{x.t}</span>
                  <i>
                    <motion.b initial={{ scaleX: 0 }} whileInView={{ scaleX: x.share / max }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, ease: EASE }} />
                  </i>
                  <b>{x.share.toFixed(1)}%</b>
                </li>
              ))}
            </ul>
            <p className={`${s.mono} ${s.dim} ${s.fine}`}>{PULSE.themesNote}</p>
          </div>
          <div className={`${s.panel} ${s.voice}`} aria-live="off">
            <div className={`${s.panelHead} ${s.mono}`}>
              <span>In their words</span>
              <span className={s.dim}>
                {v + 1} of {PULSE.voices.length}
              </span>
            </div>
            <motion.blockquote key={v} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              {PULSE.voices[v].q}
            </motion.blockquote>
            <span className={`${s.mono} ${s.red}`}>{PULSE.voices[v].up} upvotes, Reddit</span>
            <div className={s.voiceDots}>
              {PULSE.voices.map((_, i) => (
                <button key={i} type="button" aria-label={`Quote ${i + 1}`} data-on={i === v ? "" : undefined} onClick={() => setV(i)} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div className={s.ans}>
          <h3>{PULSE.answersHead}</h3>
          <div className={s.ansGrid}>
            {PULSE.answers.map((x, i) => (
              <button key={x.obj} type="button" data-on={i === open ? "" : undefined} onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)}>
                <span className={`${s.mono} ${s.dim}`}>They say, {x.up}</span>
                <b>{x.obj}</b>
                <p>{x.a}</p>
              </button>
            ))}
          </div>
          <p className={`${s.mono} ${s.dim} ${s.fine}`}>{PULSE.src}</p>
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Reel 05: the ideas. Each one comes from a scene.
 * ------------------------------------------------------------------------- */

function Ideas() {
  const [phase, setPhase] = useState<string>("All");
  const [open, setOpen] = useState<Idea | null>(null);
  const list = phase === "All" ? IDEAS : IDEAS.filter((x) => x.phase === phase);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <section className={`${s.wrap} ${s.reel}`} id="ideas">
      <Head n="05" label="The ideas" title="The Ideas" />
      <Editorial lede={IDEAS_INTRO.lede} body={[IDEAS_INTRO.body]} />
      <div className={s.flt} role="tablist" aria-label="Filter ideas by phase">
        {["All", ...IDEA_PHASES].map((p) => (
          <button key={p} type="button" role="tab" aria-selected={p === phase} data-on={p === phase ? "" : undefined} onClick={() => setPhase(p)}>
            {p}
            <span>{p === "All" ? IDEAS.length : IDEAS.filter((x) => x.phase === p).length}</span>
          </button>
        ))}
      </div>
      <div className={s.ideas}>
        {list.map((x) => (
          <motion.button layout key={x.t} type="button" className={s.idea} onClick={() => setOpen(x)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.img} alt="" loading="lazy" />
            <span className={`${s.mono} ${s.tag}`}>{x.ai ? "AI example image" : "From the film"}</span>
            <div>
              <span className={`${s.mono} ${s.red}`}>{x.phase}</span>
              <b>{x.t}</b>
              <em>{x.where}</em>
            </div>
          </motion.button>
        ))}
      </div>
      {open && (
        <div className={s.modal} role="dialog" aria-modal="true" aria-label={open.t} onClick={() => setOpen(null)} data-lenis-prevent>
          <div className={s.modalIn} onClick={(e) => e.stopPropagation()}>
            <div className={s.modalImg}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={open.img} alt="" />
              <span className={`${s.mono} ${s.tag}`}>{open.ai ? "AI example image" : "From the film"}</span>
            </div>
            <div className={s.modalTx}>
              <span className={`${s.mono} ${s.red}`}>{open.phase}</span>
              <h3>{open.t}</h3>
              <dl>
                <dt className={s.mono}>In the film</dt>
                <dd>{open.from}</dd>
                <dt className={s.mono}>What we do</dt>
                <dd>{open.what}</dd>
                <dt className={s.mono}>What AMC gets</dt>
                <dd>{open.amc}</dd>
                <dt className={s.mono}>Where</dt>
                <dd>{open.where}</dd>
              </dl>
              <button type="button" className={`${s.mono} ${s.modalX}`} onClick={() => setOpen(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Clock() {
  const [i, setI] = useState(2);
  const p = CLOCK.phases[i];
  const inPhase = IDEAS.filter((x) => x.phase === p.h);
  return (
    <div className={s.clock}>
      <div className={s.clockHead}>
        <h3>{CLOCK.head}</h3>
        <span className={`${s.mono} ${s.dim}`}>{CLOCK.sub}</span>
      </div>
      <div className={s.clockTabs} role="tablist" aria-label="Campaign phases">
        {CLOCK.phases.map((x, k) => (
          <button key={x.n} type="button" role="tab" aria-selected={k === i} data-on={k === i ? "" : undefined} onClick={() => setI(k)}>
            <span className={`${s.mono} ${s.red}`}>{x.n}</span>
            <b>{x.h}</b>
            <span className={`${s.mono} ${s.dim}`}>{x.when}</span>
          </button>
        ))}
      </div>
      <div className={s.clockBody}>
        <div>
          <p className={s.clockGoal}>{p.goal}</p>
          <ul className={s.clockIdeas}>
            {inPhase.map((x) => (
              <li key={x.t}>{x.t}</li>
            ))}
          </ul>
          <span className={`${s.mono} ${s.dim}`}>Measured by: {p.kpi}</span>
        </div>
        <ul className={s.wts}>
          {CLOCK.channels.map((c, k) => (
            <li key={c}>
              <span>{c}</span>
              <i>
                <motion.b animate={{ scaleX: p.w[k] / 5 }} transition={{ duration: 0.5, ease: EASE }} />
              </i>
            </li>
          ))}
          <li className={`${s.mono} ${s.dim} ${s.fine}`}>{CLOCK.note}</li>
        </ul>
      </div>
    </div>
  );
}

function Measure() {
  return (
    <section className={`${s.wrap} ${s.reel} ${s.cont}`} aria-label="Measurement">
      <div className={s.clockHead}>
        <h3>{MEASURE.head}</h3>
        <span className={`${s.mono} ${s.dim}`}>{MEASURE.sub}</span>
      </div>
      <ul className={s.msr}>
        {MEASURE.items.map((x, i) => (
          <li key={x.k}>
            <span className={`${s.mono} ${s.red}`}>{String(i + 1).padStart(2, "0")}</span>
            <b>{x.k}</b>
            <p>{x.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Reel 03: the moment. Market data.
 * ------------------------------------------------------------------------- */

function ShareChart() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const drawn = useTransform(() => (reduce ? 1 : Math.max(0.001, Math.min(1, scrollYProgress.get()))));
  const [head, setHead] = useState(reduce ? 29 : 0);
  useMotionValueEvent(drawn, "change", (v) => setHead(Math.round(v * 29)));
  const [hover, setHover] = useState<number | null>(null);
  const clipW = useTransform(() => 46 + drawn.get() * (1000 - 46 - 18) + 2);
  const W = 1000;
  const H = 400;
  const L = 46;
  const R = 18;
  const T = 18;
  const B = 34;
  const x = (yr: number) => L + ((yr - 1995) / (2024 - 1995)) * (W - L - R);
  const y = (v: number) => T + (1 - v / 25) * (H - T - B);
  const d = COMEDY_SHARE.map(([yr, v], i) => `${i ? "L" : "M"}${x(yr).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${d} L${x(2024)} ${y(0)} L${x(1995)} ${y(0)} Z`;
  const early = COMEDY_SHARE.filter(([yr]) => yr <= 2008);
  const late = COMEDY_SHARE.filter(([yr]) => yr >= 2017);
  const avg = (a: [number, number][]) => a.reduce((t, [, v]) => t + v, 0) / a.length;
  const aE = avg(early);
  const aL = avg(late);
  const cur = hover ?? head;
  const [cy, cv] = COMEDY_SHARE[cur];
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const yr = Math.round(1995 + ((px - L) / (W - L - R)) * 29);
    setHover(Math.max(0, Math.min(29, yr - 1995)));
  };
  return (
    <div className={s.panel} ref={ref}>
      <div className={`${s.panelHead} ${s.mono}`}>
        <span>Comedy&apos;s share of the domestic box office, 1995 to 2024</span>
        <span className={s.dim}>Source: The Numbers</span>
      </div>
      <svg className={s.chart} viewBox={`0 0 ${W} ${H}`} onPointerMove={onMove} onPointerLeave={() => setHover(null)} role="img" aria-label="Line chart of comedy's share of the domestic box office from 1995 to 2024, falling from around 20 percent to around 10 percent">
        <g className={s.grid}>
          {[0, 5, 10, 15, 20, 25].map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} />
              <text className={s.axis} x={L - 10} y={y(v) + 4} textAnchor="end">
                {v}%
              </text>
            </g>
          ))}
          {[1995, 2000, 2005, 2010, 2015, 2020, 2024].map((yr) => (
            <text key={yr} className={s.axis} x={x(yr)} y={H - 8} textAnchor="middle">
              {yr}
            </text>
          ))}
        </g>
        <defs>
          <clipPath id="fkdShareClip">
            <motion.rect x={0} y={0} height={H} width={clipW} />
          </clipPath>
        </defs>
        <path className={s.area} d={area} clipPath="url(#fkdShareClip)" />
        <line className={s.avg} x1={x(1995)} x2={x(2008)} y1={y(aE)} y2={y(aE)} />
        <text className={s.avgT} x={x(1995) + 6} y={y(aE) - 8}>
          1995 to 2008 average {aE.toFixed(1)}%
        </text>
        <line className={s.avg} x1={x(2017)} x2={x(2024)} y1={y(aL)} y2={y(aL)} />
        <text className={s.avgT} x={x(2024)} y={y(aL) + 20} textAnchor="end">
          2017 to 2024 average {aL.toFixed(1)}%
        </text>
        <path className={s.lineP} d={d} clipPath="url(#fkdShareClip)" />
        <line className={s.hair} x1={x(cy)} x2={x(cy)} y1={T} y2={y(0)} />
        <circle className={`${s.pt} ${s.ptOn}`} cx={x(cy)} cy={y(cv)} r={6} />
      </svg>
      <div className={s.tip}>
        <b>{cy}</b>
        <b className={s.red}>{cv.toFixed(1)}%</b>
        <span className={`${s.mono} ${s.dim}`}>{COMEDY_TOP[cy] ? `Top comedy: ${COMEDY_TOP[cy]}` : cy === 2020 || cy === 2021 || cy === 2022 ? "Pandemic years" : "Scroll to play it forward"}</span>
      </div>
    </div>
  );
}

function CompsChart() {
  const rows = useMemo(() => [...COMPS].map((c) => ({ ...c, x: c.ww / c.budget })).sort((a, b) => b.x - a.x), []);
  const max = Math.max(...rows.map((r) => r.ww));
  return (
    <div className={s.panel}>
      <div className={`${s.panelHead} ${s.mono}`}>
        <span>Budget against worldwide gross, $M</span>
        <span className={s.legend}>
          <span>
            <i /> Budget
          </span>
          <span>
            <i data-k="w" /> Gross
          </span>
        </span>
      </div>
      <div className={s.comps}>
        {rows.map((r, i) => (
          <div className={s.comp} key={r.t} title={`${r.t}: $${r.budget}M budget, $${r.ww}M worldwide`}>
            <span className={s.compT}>
              {r.t}
              <small>
                {r.y} / ${r.budget}M to ${Math.round(r.ww)}M
              </small>
            </span>
            <span className={s.compBars}>
              <motion.i data-k="b" style={{ width: `${(r.budget / max) * 100}%` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }} />
              <motion.i data-k="w" style={{ width: `${(r.ww / max) * 100}%` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.1 + i * 0.05, ease: EASE }} />
            </span>
            <span className={s.compX}>{r.x.toFixed(1)}x</span>
          </div>
        ))}
      </div>
      <p className={s.src} style={{ marginTop: 16 }}>
        Source: Box Office Mojo. Production budgets as reported.
      </p>
    </div>
  );
}

function Moment() {
  const c = MOMENT.creators;
  return (
    <section className={`${s.wrap} ${s.reel}`} id="moment">
      <Head n="03" label="The moment" title="The Moment" />
      <Editorial lede={MOMENT.lede} body={MOMENT.body} />
      <Reveal>
        <ShareChart />
      </Reveal>
      <div className={`${s.two} ${s.sub}`} style={{ marginTop: 16 }}>
        <Reveal>
          <CompsChart />
        </Reveal>
        <Reveal delay={0.08}>
          <div className={s.panel} style={{ height: "100%" }}>
            <div className={`${s.panelHead} ${s.mono}`}>
              <span>{c.title}</span>
            </div>
            <div className={s.hbars}>
              {c.bars.map((b, i) => (
                <div className={s.hbar} key={b.k}>
                  <span>{b.k}</span>
                  <div>
                    <motion.i style={{ width: `${b.v}%` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.12, ease: EASE }} />
                  </div>
                  <b>{b.v}%</b>
                </div>
              ))}
            </div>
            <ul className={s.facts3}>
              {c.facts.map((f) => (
                <li key={f.v}>
                  <b>{f.v}</b>
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
            <p className={s.src} style={{ marginTop: 16 }}>
              {c.src}
            </p>
          </div>
        </Reveal>
      </div>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>The audience coming back fastest</h3>
        </div>
        <Nums items={MOMENT.genz} />
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.callout}>
          <h3>{MOMENT.leawood.head}</h3>
          <div>
            <p>{MOMENT.leawood.body}</p>
            <span className={s.src}>{MOMENT.leawood.src}</span>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <figure className={s.quote}>
          <blockquote>&ldquo;{PROOF.quote.text}&rdquo;</blockquote>
          <figcaption className={`${s.mono} ${s.red}`}>{PROOF.quote.who}</figcaption>
        </figure>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Reel 04: the crowd
 * ------------------------------------------------------------------------- */

function GrowthChart() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const days = [0, 1, 32, 50, 69];
  const W = 700;
  const H = 360;
  const L = 20;
  const R = 70;
  const T = 30;
  const B = 36;
  const x = (d: number) => L + (d / 69) * (W - L - R);
  const y = (v: number) => T + (1 - v / 7000) * (H - T - B);
  const d = GROWTH.map((g, i) => `${i ? "L" : "M"}${x(days[i])} ${y(g.v)}`).join(" ");
  return (
    <div className={s.panel} style={{ height: "100%" }}>
      <div className={`${s.panelHead} ${s.mono}`}>
        <span>@FKDUPUniversity followers, ten weeks</span>
        <span className={s.dim}>$0 paid</span>
      </div>
      <svg ref={ref} className={s.chart} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Follower growth from 1,200 on September 3 to 6,500 on November 11">
        <g className={s.grid}>
          {[0, 2000, 4000, 6000].map((v) => (
            <line key={v} x1={L} x2={W - R} y1={y(v)} y2={y(v)} />
          ))}
        </g>
        <motion.path className={s.lineP} d={d} initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : undefined} transition={{ duration: 1.8, ease: EASE }} />
        {GROWTH.map((g, i) => (
          <motion.g key={g.d} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : undefined} transition={{ delay: 0.4 + i * 0.28 }}>
            <circle className={s.pt} cx={x(days[i])} cy={y(g.v)} r={5.5} />
            <text className={s.growthLbl} x={x(days[i]) + (i === 0 ? -6 : 10)} y={y(g.v) + (i === 0 ? 26 : -10)}>
              {fmt(g.v)}
            </text>
            {i !== 1 && (
              <text className={s.axis} x={x(days[i])} y={H - 8} textAnchor={i === 0 ? "start" : "middle"}>
                {g.d}
              </text>
            )}
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

function Crowd() {
  return (
    <section className={`${s.wrap} ${s.reel}`} id="crowd">
      <Head n="04" label="The crowd" title="The Crowd" />
      <Editorial lede={CROWD.lede} body={CROWD.body} />
      <div className={s.two}>
        <Reveal>
          <GrowthChart />
        </Reveal>
        <Reveal delay={0.08}>
          <div className={s.panel} style={{ height: "100%" }}>
            <div className={`${s.panelHead} ${s.mono}`}>
              <span>One post, 24 hours</span>
              <span className={s.dim}>Sep 4, 2026</span>
            </div>
            <ul className={s.facts3}>
              {CROWD.post.map((f) => (
                <li key={f.label}>
                  <b>{f.v}</b>
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
            <div className={`${s.panelHead} ${s.mono}`} style={{ marginTop: 26 }}>
              <span>Where Yola&apos;s audience is</span>
            </div>
            <ol className={s.cities}>
              {CROWD.cities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>@FKDUPUniversity</h3>
          <span className={`${s.mono} ${s.dim}`}>Live since July 2026</span>
        </div>
        <Nums items={CROWD.account} />
      </Reveal>
      <Reveal className={s.sub} delay={0.05}>
        <div className={s.subHead}>
          <h3 className={s.h3}>Dope As Yola</h3>
          <span className={`${s.mono} ${s.dim}`}>The Dean</span>
        </div>
        <Nums items={CROWD.yola} />
        <p className={s.src} style={{ marginTop: 14 }}>
          {CROWD.src}
        </p>
      </Reveal>

      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>The Improv</h3>
          <span className={`${s.mono} ${s.red}`}>{IMPROV.intro}</span>
        </div>
        <div className={s.improv}>
          <div className={s.improvImg}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={A.stage} alt="A comedian on a club stage" loading="lazy" />
            <span className={s.ai}>AI example image</span>
          </div>
          <div className={s.improvBody}>
            <p>{IMPROV.body}</p>
            <Nums items={IMPROV.stats.map((x) => ({ v: x.text, label: x.label }))} n={3} />
            <div className={s.tags}>
              {IMPROV.assets.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
            <p className={s.src}>{IMPROV.note}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Reel 05: the party. Real-time 3D.
 * ------------------------------------------------------------------------- */

/* ----------------------------------------------------------------------------
 * Reel 06: the rollout
 * ------------------------------------------------------------------------- */

const MARQUEE_XY: Record<string, [number, number]> = {
  "Los Angeles": CITY_XY["Los Angeles"] as [number, number],
  "New York": CITY_XY["Brooklyn"] as [number, number],
  Chicago: CITY_XY["Chicago"] as [number, number],
  Houston: CITY_XY["Sugar Land"] as [number, number],
};
function MarketMap() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <div className={s.map}>
      <div className={s.mapHud}>
        <span className={`${s.mono} ${s.dim}`}>{hover ? "Marquee market" : "Marquee markets"}</span>
        <b className={s.mapCity}>{hover ?? MARKETS.head}</b>
        {hover ? (
          <>
            <span className={s.mapNum}>{fmt(MARQUEE_DEMO[hover])}</span>
            <span className={`${s.mono} ${s.dim}`}>{MARKETS.demo}</span>
          </>
        ) : (
          <span className={`${s.mono} ${s.dim}`}>{MARKETS.sub}</span>
        )}
      </div>
      <svg className={s.mapSvg} viewBox="0 0 975 610" role="img" aria-label="Map of the United States with the four named marquee markets: Los Angeles, New York, Chicago and Houston">
        <path d={US_NATION} className={s.mapNation} />
        <path d={US_STATES} className={s.mapStates} />
        {MARKETS.marquee.map((c) => {
          const [x, y] = MARQUEE_XY[c];
          const right = x > 700;
          return (
            <g key={c} onMouseEnter={() => setHover(c)} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
              <circle cx={x} cy={y} r={24} fill="transparent" />
              <circle cx={x} cy={y} r={7} className={s.mapPulse} />
              <circle cx={x} cy={y} r={6} className={s.mapStar} />
              <text x={right ? x - 13 : x + 13} y={y - 11} textAnchor={right ? "end" : "start"} className={s.mapLbl}>
                {c}
              </text>
              <text x={right ? x - 13 : x + 13} y={y + 8} textAnchor={right ? "end" : "start"} className={s.axis}>
                {fmt(MARQUEE_DEMO[c])}
              </text>
            </g>
          );
        })}
      </svg>
      <div className={`${s.mono} ${s.mapLegend}`}>
        <span>{MARKETS.note}</span>
      </div>
    </div>
  );
}

function Rollout() {
  return (
    <section className={`${s.wrap} ${s.reel}`} id="rollout">
      <Head n="06" label="The rollout" title="The Rollout" />
      <Editorial lede={PLAN.lede} body={PLAN.body} />
      <div className={s.tiers}>
        {PLAN.tiers.map((t, i) => (
          <Reveal key={t.key} delay={i * 0.08} className={s.tier}>
            <div className={s.tierImg}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={A[t.img]} alt="" loading="lazy" />
              <span className={s.ai}>AI example image</span>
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
              <div className={s.tierPrice}>
                <b>{usd(t.price)}</b>
                <span>per market</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className={s.sub}>
        <Clock />
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>The markets</h3>
          <span className={`${s.mono} ${s.dim}`}>People aged 17 to 30, from the FKD UP! market list</span>
        </div>
        <MarketMap />
        <p className={s.src} style={{ marginTop: 14 }}>
          {PLAN.note}
        </p>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Reel 07: the number
 * ------------------------------------------------------------------------- */

const SEG = ["#fafafa", "#a9a9b1", "#5d5d66", "#fd3737", "#a02323"];

function Budget() {
  const acts = BUDGET.sizes.map((z) => ({ key: z.key, name: z.name, n: Number(z.lines[0].q.split(" ")[0]) + Number(z.lines[1].q.split(" ")[0]) }));
  return (
    <section className={`${s.wrap} ${s.reel}`} id="budget">
      <Head n="07" label="The number" title="The Number" />
      <Editorial lede={BUDGET.lede} body={[BUDGET.body]} />
      <div className={s.sizes}>
        {BUDGET.sizes.map((z, zi) => (
          <Reveal key={z.key} delay={zi * 0.08}>
            <div className={s.size} data-key={z.key} style={{ height: "100%" }}>
              <div className={s.sizeTop}>
                <span className={s.sizeName}>{z.name}</span>
                <span className={`${s.mono} ${z.key === "small" ? s.dim : s.red}`}>{z.tag}</span>
              </div>
              <div className={s.sizePrice}>${z.price / 1000}K</div>
              <p className={s.sizeBlurb}>{z.blurb}</p>
              <div className={s.alloc} aria-hidden="true">
                {z.lines.map((l, i) => (
                  <motion.i key={l.h} style={{ width: `${(l.amt / z.price) * 100}%`, background: SEG[i] }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease: EASE }} />
                ))}
              </div>
              <ul className={s.rows}>
                {z.lines.map((l, i) => (
                  <li key={l.h}>
                    <div>
                      <b>
                        <i style={{ background: SEG[i] }} />
                        {l.h}
                      </b>
                      <small>{l.q}</small>
                    </div>
                    <span>{usd(l.amt)}</span>
                  </li>
                ))}
              </ul>
              {z.bonus.length > 0 && (
                <ul className={s.bonus}>
                  <li className={`${s.mono} ${s.red}`}>Only in the jumbo</li>
                  {z.bonus.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>
      <div className={`${s.two} ${s.twoEq} ${s.sub}`}>
        <Reveal>
          <div className={s.panel} style={{ height: "100%" }}>
            <div className={`${s.panelHead} ${s.mono}`}>
              <span>Marquee stunts plus lobby takeovers</span>
            </div>
            <div className={s.acts}>
              {acts.map((a, i) => (
                <div className={s.act} data-key={a.key} key={a.key}>
                  <span>{a.name}</span>
                  <div>
                    <motion.i style={{ width: `${(a.n / 26) * 100}%` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.12, ease: EASE }} />
                  </div>
                  <b>{a.n}</b>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className={s.panel} style={{ height: "100%" }}>
            <div className={`${s.panelHead} ${s.mono}`}>
              <span>On top of every size</span>
            </div>
            <ul className={s.tierList}>
              {BUDGET.extras.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className={s.src} style={{ marginTop: 16 }}>
              {BUDGET.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Reel 08: the ask
 * ------------------------------------------------------------------------- */

function Ask() {
  return (
    <section className={`${s.wrap} ${s.reel}`} id="ask">
      <Head n="08" label="The ask" title="The Ask" />
      <Reveal>
        <p className={s.lede} style={{ marginBottom: "clamp(30px, 5vh, 56px)" }}>
          {ASK.lede[0]}
          <em>{ASK.lede[1]}</em>
        </p>
      </Reveal>
      <Reveal>
        <ol className={s.asks}>
          {ASK.items.map((a, i) => (
            <li key={a.h}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h4>{a.h}</h4>
              <p>{a.b}</p>
            </li>
          ))}
        </ol>
      </Reveal>
      <Reveal className={s.sub}>
        <div className={s.subHead}>
          <h3 className={s.h3}>Why AMC says yes</h3>
        </div>
        <div className={s.tags}>
          {WHY_AMC.map((w) => (
            <span key={w} data-hot="">
              {w}
            </span>
          ))}
        </div>
      </Reveal>
      <div className={s.sub}>
        <div className={s.ed} style={{ marginBottom: 28 }}>
          <Reveal>
            <p className={s.lede}>
              Film one
              <em>of many.</em>
            </p>
          </Reveal>
          <Reveal delay={0.1} className={s.body}>
            <p>{STUDIO.intro}</p>
            <p>{STUDIO.body}</p>
          </Reveal>
        </div>
        <Reveal>
          <ul className={s.pillars}>
            {STUDIO.pillars.map((p, i) => (
              <li key={p}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <Reveal className={s.sub}>
        <a className={s.fund} href={MAIL}>
          <span className={s.fundBig}>Fund the launch</span>
          <span className={s.mono}>$600,000. Fifty markets. One email.</span>
        </a>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Credits
 * ------------------------------------------------------------------------- */

function Credits() {
  return (
    <div className={s.credits}>
      <section className={`${s.wrap} ${s.reel}`} id="team">
        <Reveal className={s.head}>
          <div className={`${s.slate} ${s.mono}`}>
            <b>Credits</b>
            <i />
            The team
          </div>
          <h2 className={s.h2}>The Team</h2>
        </Reveal>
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

        <Reveal className={s.sub}>
          <div className={s.subHead}>
            <h3 className={s.h3}>Crowd Control</h3>
            <span className={`${s.mono} ${s.dim}`}>{WHY.intro}</span>
          </div>
          <div className={s.clients}>
            {[...WHY.events, ...WHY.brands].map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
        <Reveal className={s.sub}>
          <div className={s.subHead}>
            <h3 className={s.h3}>What we do</h3>
          </div>
          <div className={s.tags}>
            {WHY.services.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
      </section>

      <div className={s.next} id="next">
        <video src={REEL.src} poster={REEL.poster} autoPlay muted loop playsInline preload="none" />
        <div className={s.nextShade} />
        <section className={`${s.wrap} ${s.reel} ${s.nextIn}`}>
          <Reveal>
            <div className={`${s.slate} ${s.mono}`}>
              <b>Next</b>
              <i />
              {NEXT.line}
            </div>
            <h2 className={s.nextTitle}>Talk To Us</h2>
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

      <section className={s.wrap} style={{ paddingBlock: 40 }}>
        <p className={s.fine}>{PULLED}</p>
      </section>
      <footer className={`${s.footer} ${s.mono}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        <span>Laff Mobb Studios × Crowd Control Digital</span>
        <span>December 2026</span>
      </footer>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------- */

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
    const tick = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [open, reduce]);

  return (
    <main className={s.page}>
      <Gate open={open} onOpen={() => setOpen(true)} />
      <Progress />
      <TopBar active={active} />
      <Hero />
      <Premise />
      <Film />
      <Scenes />
      <Moment />
      <Pulse />
      <Crowd />
      <Ideas />
      <Rollout />
      <Budget />
      <Measure />
      <Ask />
      <Credits />
    </main>
  );
}
