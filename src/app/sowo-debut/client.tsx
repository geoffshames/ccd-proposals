"use client";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Lenis from "lenis";
import type { Copy, SceneId } from "@/lib/sowo-debut/copy";
import { CHANNELS, DEBUT_WEEK, KPI, KR_DEFAULT, MAX, PRESETS, WEEK_SHARE, allIn, forecast, spend, status, type Mix, type PresetId } from "@/lib/sowo-debut/data";
import s from "./debut.module.css";

const IMG = (k: string) => `/images/sowo-debut/${k}.webp`;
const VID = (k: string) => `/videos/sowo-debut/${k}.mp4`;
const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const short = (n: number) => (n >= 1e6 ? (n / 1e6).toFixed(n % 1e6 ? 1 : 0) + "M" : n >= 1e5 ? Math.round(n / 1e3) + "K" : n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : String(Math.round(n)));
const SCENES: SceneId[] = ["hero", "reply", "cities", "six", "cues", "loadin", "desk", "next", "us", "close"];

/* ---------- stage: one fixed theatre behind the whole page ---------- */

/* Centre of each instrument in the 2688 x 1520 picture. */
const CX = [553, 877, 1191, 1509, 1838, 2161];

function SixSet({ lit }: { lit: number }) {
  return (
    <div className={`${s.frame} ${s.pan}`} style={{ "--tx": `${((1344 - CX[lit]) / 2688) * 100}%` } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.whole} src={IMG("six-dim")} alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {CX.map((x, i) => <img key={x} className={s.lit} src={IMG(`lit${i}`)} alt="" style={{ left: `${((x - 300) / 2688) * 100}%`, opacity: lit === i ? 1 : 0 }} />)}
    </div>
  );
}

const RIG = {
  wide: { w: 2688, h: 1520, x0: 480, x1: 2205, y: 290, f0: 330, f1: 2358, fy: 1128, r: 92 },
  tall: { w: 1520, h: 2688, x0: 270, x1: 1250, y: 594, f0: 190, f1: 1330, fy: 1690, r: 62 },
};
function Beams({ week, kind }: { week: number; kind: "wide" | "tall" }) {
  const g = RIG[kind], H = (g.fy - g.y) / 0.93, W = (g.r / 130) * 400;
  return (
    <div className={`${s.frame} ${kind === "tall" ? s.tall : s.wide}`}>
      {WEEK_SHARE.map((_, i) => {
        const x = g.x0 + ((g.x1 - g.x0) * i) / 10, f = g.f0 + ((g.f1 - g.f0) * i) / 10;
        const box: CSSProperties = { left: `${((x - W / 2) / g.w) * 100}%`, top: `${(g.y / g.h) * 100}%`, width: `${(W / g.w) * 100}%`, height: `${(H / g.h) * 100}%`, transform: `skewX(${(Math.atan((f - x) / (g.fy - g.y)) * 180) / Math.PI}deg)` };
        return (
          <div key={i}>
            <div className={s.beam} style={box}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG("beam-w")} alt="" style={{ opacity: i === week ? 0 : i < week ? 0.45 : 0.13 }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG("beam-r")} alt="" style={{ opacity: i === week ? 1 : 0 }} />
            </div>
            <i className={s.lamp} style={{ left: `${(x / g.w) * 100}%`, top: `${((g.y - 6) / g.h) * 100}%` }} />
          </div>
        );
      })}
    </div>
  );
}

function Pic({ k }: { k: string }) {
  return (
    <picture>
      <source media="(orientation: portrait)" srcSet={IMG(`${k}-m`)} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.fill} src={IMG(k)} alt="" decoding="async" />
    </picture>
  );
}

function Film() {
  const [tall, setTall] = useState<boolean | null>(null);
  const [off, setOff] = useState(false);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setOff(true);
      else setTall(window.matchMedia("(orientation: portrait)").matches);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => {
    const v = vid.current;
    if (tall === null || !v) return;
    v.muted = true;
    v.play().catch(() => setOff(true));
    const t = setTimeout(() => { if (v.currentTime < 0.1) setOff(true); }, 5000);
    return () => clearTimeout(t);
  }, [tall]);
  /* The last second of film melts into the still, so there is no cut at the end. */
  return (
    <div className={s.film} data-off={off ? "" : undefined}>
      <Pic k="curtain" />
      {tall !== null && <video ref={vid} className={s.fill} src={VID(tall ? "hero-m" : "hero")} muted playsInline preload="auto" onTimeUpdate={(e) => { if (e.currentTarget.currentTime > 5) setOff(true); }} onEnded={() => setOff(true)} />}
    </div>
  );
}

function Stage({ lit, week, city }: { lit: number; week: number; city: "kr" | "jp" }) {
  /* The opening set loads first; the rest follow once the page is up, so nothing decodes mid-scroll. */
  const [all, setAll] = useState(false);
  useEffect(() => {
    const go = () => setAll(true);
    if (document.readyState === "complete") { const t = setTimeout(go, 200); return () => clearTimeout(t); }
    window.addEventListener("load", go, { once: true });
    const t = setTimeout(go, 3500);
    return () => { window.removeEventListener("load", go); clearTimeout(t); };
  }, []);
  const set: Record<SceneId, ReactNode> = {
    hero: <><Pic k="base" /><Film /></>,
    reply: <Pic k="ghost" />,
    cities: <><Pic k="cities" /><div className={s.cityDim} data-c={city} /></>,
    six: <SixSet lit={lit} />,
    cues: <><Pic k="rig" /><Beams week={week} kind="wide" /><Beams week={week} kind="tall" /></>,
    loadin: <Pic k="loadin" />, desk: <Pic k="desk" />, next: <Pic k="arena" />, us: <Pic k="base" />, close: <Pic k="curtain" />,
  };
  return (
    <div className={s.stage} aria-hidden="true">
      {SCENES.map((id, i) => <div key={id} data-layer={id} className={s.layer}>{(all || i < 2) && set[id]}<div className={s.shade} data-k={id} /></div>)}
      <div data-house className={s.house} />
    </div>
  );
}

/* ---------- motion: everything below is a pure function of scroll position ---------- */

const HOLD: Partial<Record<SceneId, number>> = { hero: 1.5, cities: 1.8, six: 1.8, cues: 1.8 };
/* How dark a set gets while its text is read. Interactive sets stay lit so you can see what you change. */
const READ: Partial<Record<SceneId, number>> = { cities: 0.2, six: 0.12, cues: 0.12, next: 0.45, close: 0.7 };
const DIM: Partial<Record<SceneId, number>> = { us: 0.66 };
const ease = (x: number) => { const t = x < 0 ? 0 : x > 1 ? 1 : x; return t * t * (3 - 2 * t); };

function useTheatre(root: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = <T extends HTMLElement>(x: string) => el.querySelector<T>(x)!;
    const secs = SCENES.map((id) => document.getElementById(id)!);
    const inner = secs.map((x) => x.firstElementChild as HTMLElement);
    const layers = SCENES.map((id) => q(`[data-layer="${id}"]`));
    const house = q("[data-house]"), bar = q("[data-bar]"), probe = q("[data-probe]");
    el.dataset.live = "";
    let v = 1, max = 1, now = -1, tops: number[] = [], hs: number[] = [];
    const last = SCENES.length - 1;
    const put = (n: HTMLElement, o: number) => { const t = o < 0.002 ? "0" : o > 0.998 ? "1" : o.toFixed(3); if (n.style.opacity !== t) n.style.opacity = t; };

    const draw = () => {
      const y = window.scrollY;
      const mix = SCENES.map((_, i) => (i ? ease((y - (tops[i] - 1.1 * v)) / (1.05 * v)) : 1));
      let full = 0;
      mix.forEach((m, i) => { if (m >= 1) full = i; });
      let dim = 0, cur = 0;
      SCENES.forEach((id, i) => {
        const inn = i ? ease((y - (tops[i] - 0.56 * v)) / (0.54 * v)) : 1;
        const out = i < last ? 1 - ease((y - (tops[i + 1] - 1.16 * v)) / (0.56 * v)) : 1;
        put(inner[i], inn * out);
        const pe = inn * out > 0.35 ? "" : "none";
        if (inner[i].style.pointerEvents !== pe) inner[i].style.pointerEvents = pe;
        /* Next layer is kept warm just before it is needed; covered layers are dropped. */
        const vis = i >= full && i <= full + 2 ? "visible" : "hidden";
        if (layers[i].style.visibility !== vis) layers[i].style.visibility = vis;
        put(layers[i], mix[i]);
        const base = DIM[id] ?? 0, over = hs[i] - v;
        const d = over > 0.12 * v ? base + ((READ[id] ?? 0.86) - base) * ease((y - tops[i] - 0.04 * v) / Math.min(0.6 * v, Math.max(over, 0.25 * v))) : base;
        dim += (d - dim) * mix[i];
        if (y > tops[i] - 0.45 * v) cur = i;
      });
      put(house, dim);
      bar.style.transform = `scaleX(${Math.min(1, y / max)})`;
      if (cur !== now) { now = cur; window.dispatchEvent(new CustomEvent("scene", { detail: SCENES[cur] })); }
    };

    const measure = () => {
      v = probe.offsetHeight;
      hs = inner.map((n) => n.offsetHeight);
      secs.forEach((x, i) => { x.style.height = `${hs[i] + (i < last ? (HOLD[SCENES[i]] ?? 1.45) * v : 0)}px`; inner[i].style.top = `${Math.min(0, v - hs[i])}px`; });
      tops = secs.map((x) => x.getBoundingClientRect().top + window.scrollY);
      max = Math.max(1, document.documentElement.scrollHeight - v);
      draw();
    };
    measure();
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && document.getElementById(id)) window.scrollTo(0, tops[SCENES.indexOf(id as SceneId)] ?? 0);

    const ro = new ResizeObserver(measure);
    inner.forEach((n) => ro.observe(n));
    ro.observe(probe);
    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };
    window.addEventListener("scroll", onScroll, { passive: true });

    /* Wheel steps are smoothed on desktop. Touch keeps its own native momentum. */
    let lenis: Lenis | null = null, loop = 0;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: true });
      const tick = (t: number) => { lenis!.raf(t); loop = requestAnimationFrame(tick); };
      loop = requestAnimationFrame(tick);
    }
    const lock = (e: Event) => { if ((e as CustomEvent).detail) lenis?.stop(); else lenis?.start(); };
    window.addEventListener("menu", lock);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(loop); lenis?.destroy(); window.removeEventListener("scroll", onScroll); window.removeEventListener("menu", lock); };
  }, [root]);
}

function Scene({ id, className = "", children }: { id: SceneId; className?: string; children: ReactNode }) {
  return <section id={id} className={s.scene}><div className={`${s.inner} ${className}`}>{children}</div></section>;
}

/* ---------- page ---------- */

export default function SowoDebut({ c }: { c: Copy }) {
  const [lit, setLit] = useState(3);
  const [week, setWeek] = useState(DEBUT_WEEK);
  const [city, setCity] = useState<"kr" | "jp">("kr");
  const [mix, setMix] = useState<Mix>(PRESETS[1].mix);
  const [kr, setKr] = useState(KR_DEFAULT);
  const root = useRef<HTMLDivElement>(null);
  useTheatre(root);
  return (
    <div className={s.page} lang={c.locale} ref={root}>
      <i data-probe className={s.probe} aria-hidden="true" />
      <Stage lit={lit} week={week} city={city} />
      <Nav c={c} />
      <main>
        <Hero c={c} />
        <Reply c={c} />
        <Cities c={c} city={city} setCity={setCity} />
        <Six c={c} lit={lit} setLit={setLit} />
        <Cues c={c} week={week} setWeek={setWeek} total={spend(mix)} />
        <LoadIn c={c} />
        <Desk c={c} mix={mix} setMix={setMix} kr={kr} setKr={setKr} />
        <Next c={c} />
        <Us c={c} />
        <Close c={c} />
      </main>
    </div>
  );
}

function Nav({ c }: { c: Copy }) {
  const [scene, setScene] = useState<SceneId>("hero");
  useEffect(() => {
    const on = (e: Event) => setScene((e as CustomEvent<SceneId>).detail);
    window.addEventListener("scene", on);
    return () => window.removeEventListener("scene", on);
  }, []);
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const shut = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const back = btn.current;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("menu", { detail: true }));
    shut.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.dispatchEvent(new CustomEvent("menu", { detail: false })); window.removeEventListener("keydown", k); back?.focus(); };
  }, [open]);
  return (
    <>
      <nav className={s.nav}>
        <a href="#hero" className={s.marks} aria-label="Transparent Arts × Crowd Control">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.ta} src="/brand/TA-LOGO-WHITE.png" alt="Transparent Arts" /><i aria-hidden="true">×</i>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.cc} src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
        </a>
        <button ref={btn} className={s.cueBtn} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} aria-label={c.menu}>
          <i aria-hidden="true" /><span>{c.scenes[scene]}</span>
        </button>
        <a href={c.altHref} className={s.lang}>{c.altLabel}</a>
        <a href="#close" className={s.talk}>{c.talk}</a>
        <span className={s.bar} data-bar />
      </nav>
      {open && (
        <div className={s.menu} role="dialog" aria-modal="true" aria-label={c.menu} onClick={() => setOpen(false)}>
          <div className={s.menuIn} data-lenis-prevent onClick={(e) => e.stopPropagation()}>
            <button ref={shut} className={s.x} onClick={() => setOpen(false)} aria-label={c.closeLabel}>×</button>
            {SCENES.map((id) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} data-on={id === scene ? "" : undefined}>{c.scenes[id]}</a>)}
          </div>
        </div>
      )}
    </>
  );
}

function Hero({ c }: { c: Copy }) {
  return (
    <Scene id="hero" className={s.hero}>
      <div className={s.heroIn}>
        <p className={s.ey}>{c.hero.ey}</p>
        <h1><span>{c.hero.h[0]}</span><span>{c.hero.h[1]}</span></h1>
        <div className={s.heroRow}>
          <p className={s.sub}>{c.hero.sub}</p>
          <dl>{c.hero.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
    </Scene>
  );
}

function Reply({ c }: { c: Copy }) {
  const r = c.reply;
  return (
    <Scene id="reply" className={s.reply}>
      <header><h2>{r.h}</h2><p className={s.lead}>{r.lead}</p></header>
      <div className={s.swap}>
        <div className={s.swapHead} aria-hidden="true"><span>{r.cols[0]}</span><span>{r.cols[1]}</span></div>
        {r.rows.map(([a, b]) => <div key={a} className={s.swapRow}><p>{a}</p><p>{b}</p></div>)}
      </div>
    </Scene>
  );
}

function Cities({ c, city, setCity }: { c: Copy; city: "kr" | "jp"; setCity: (v: "kr" | "jp") => void }) {
  const cur = c.cities.list.find((x) => x.id === city)!;
  return (
    <Scene id="cities" className={s.set}>
      <header className={s.mid}><h2>{c.cities.h}</h2><p className={s.lead}>{c.cities.lead}</p></header>
      <div className={s.gap} />
      <div className={s.cityPick} role="group" aria-label={c.cities.pick}>
        {c.cities.list.map((x) => <button key={x.id} aria-pressed={x.id === city} onClick={() => setCity(x.id)}><b>{x.name}</b><span>{x.tag} {x.share}</span></button>)}
      </div>
      <div className={`${s.panel} ${s.city}`} key={cur.id} aria-live="polite">
        <p className={s.why}>{cur.why}</p>
        <dl>
          <div><dt>{cur.labels[1]}</dt><dd>{cur.role}</dd></div>
          <div><dt>{cur.labels[2]}</dt><dd>{cur.where}</dd></div>
          <div><dt>{cur.labels[3]}</dt><dd>{cur.show}</dd></div>
        </dl>
      </div>
    </Scene>
  );
}

function Six({ c, lit, setLit }: { c: Copy; lit: number; setLit: (n: number) => void }) {
  const m = c.six.m[lit];
  return (
    <Scene id="six" className={s.set}>
      <header className={s.mid}><h2>{c.six.h}</h2><p className={s.lead}>{c.six.lead}</p></header>
      {/* Desktop: the lights themselves are the buttons. */}
      <div className={`${s.gap} ${s.gapSix}`}>
        <div className={s.hot} aria-hidden="true">{CX.map((x, i) => <button key={x} tabIndex={-1} style={{ left: `calc(50% + ${(x - 1344) / 2688} * max(100vw, 100vh * 2688 / 1520))` }} onClick={() => setLit(i)} onMouseEnter={() => setLit(i)} />)}</div>
      </div>
      <div className={`${s.panel} ${s.sixPanel}`}>
        <div className={s.names} role="group" aria-label={c.six.pick}>{c.six.m.map((x, i) => <button key={x.name} aria-pressed={i === lit} onClick={() => setLit(i)}>{x.name}</button>)}</div>
        <div className={s.sixIn} key={lit} aria-live="polite">
          <div><h3>{m.name}</h3><p className={s.plays}>{m.plays}</p></div>
          <div><h4>{c.six.fmtK}</h4><p>{m.fmt}</p></div>
          <div><h4>{c.six.mkK}</h4><p className={s.mk}>{m.mk}</p></div>
        </div>
      </div>
    </Scene>
  );
}

function Cues({ c, week, setWeek, total }: { c: Copy; week: number; setWeek: (n: number) => void; total: number }) {
  const w = c.cues.w[week];
  const lab = c.locale === "ko" ? `${week + 1}${c.cues.week}` : `${c.cues.week} ${week + 1}`;
  return (
    <Scene id="cues" className={s.set}>
      <div className={s.gapCue} />
      <header className={`${s.mid} ${s.cueHead}`}><h2>{c.cues.h}</h2><p className={s.lead}>{c.cues.lead}</p></header>
      <div className={`${s.panel} ${s.cuePanel}`}>
        <div className={s.scrub}>
          <button onClick={() => setWeek(Math.max(0, week - 1))} disabled={week === 0} aria-label={c.cues.prev}>←</button>
          <div className={s.track}>
            <input type="range" min={0} max={10} step={1} value={week} onChange={(e) => setWeek(+e.target.value)} aria-label={c.cues.week} aria-valuetext={`${lab}, ${w.d}`} style={{ "--p": `${week * 10}%` } as CSSProperties} />
            <div className={s.ticks} aria-hidden="true">{WEEK_SHARE.map((_, i) => <i key={i} data-d={i === DEBUT_WEEK ? "" : undefined} data-on={i === week ? "" : undefined}>{i + 1}</i>)}</div>
          </div>
          <button onClick={() => setWeek(Math.min(10, week + 1))} disabled={week === 10} aria-label={c.cues.next}>→</button>
        </div>
        <div className={s.cueIn} aria-live="polite">
          <div className={s.when}><h3>{w.d}</h3><p>{week === DEBUT_WEEK ? <b>{c.cues.debut}</b> : lab}</p><p className={s.wk}>{c.cues.spend}<strong>{usd((total * WEEK_SHARE[week]) / 100)}</strong></p></div>
          <div><h4>{c.cues.you}</h4><p>{w.you}</p></div>
          <div><h4>{c.cues.we}</h4><p>{w.we}</p>{w.note && <p className={s.note}><b>{c.cues.note}</b>{w.note}</p>}</div>
        </div>
      </div>
    </Scene>
  );
}

function Ad({ a, reel }: { a: Copy["loadin"]["ads"][number]; reel?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.muted = true;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure className={s.ad}>
      <div className={s.adPic}>
        <video ref={v} src={VID(a.id)} poster={IMG(`ad-${a.id}`)} muted loop playsInline preload="none" aria-label={a.src} />
        <p lang={reel}>{a.cap}</p>
      </div>
      <figcaption><b>{a.mk}</b><span>{a.tr}</span><span className={s.dim}>{a.src}</span></figcaption>
    </figure>
  );
}

function LoadIn({ c }: { c: Copy }) {
  const l = c.loadin;
  return (
    <Scene id="loadin" className={s.loadin}>
      <header className={s.left}><h2>{l.h}</h2><p className={s.lead}>{l.lead}</p></header>
      <div className={s.adsHead}><h3>{l.adsK}</h3><p>{l.adsNote}</p></div>
      <div className={s.ads}>{l.ads.map((a, i) => <Ad key={a.id} a={a} reel={i < 2 ? "ko" : "ja"} />)}</div>
      <div className={s.hand}>
        <div className={s.need}><h3>{l.needK}</h3>{l.need.map(([k, v]) => <p key={k}><b>{k}</b>{v}</p>)}</div>
        <div className={s.does}><h3>{l.doK}</h3>{l.does.map(([k, v]) => <p key={k}><b>{k}</b>{v}</p>)}</div>
      </div>
      <p className={s.big}>{l.one}</p>
    </Scene>
  );
}

function Desk({ c, mix, setMix, kr, setKr }: { c: Copy; mix: Mix; setMix: (m: Mix) => void; kr: number; setKr: (n: number) => void }) {
  const d = c.desk;
  const f = useMemo(() => forecast(mix, kr), [mix, kr]);
  const b = allIn(mix);
  const preset = PRESETS.find((p) => CHANNELS.every((k) => p.mix[k] === mix[k]))?.id;
  const pick = (id: PresetId) => { setMix(PRESETS.find((p) => p.id === id)!.mix); setKr(KR_DEFAULT); };
  const mail = () => {
    const lines = [c.mail.hi, "", c.mail.body, "", `${preset ? d.presets[preset][0] : d.custom}: ${usd(b.total)}`, ...CHANNELS.map((k) => `${d.ch[k][0]}: ${usd(mix[k])}`), `${d.kr} ${kr}% / ${d.jp} ${100 - kr}%`, "", c.mail.end];
    return `mailto:hello@crowdcontroldigital.com?subject=${encodeURIComponent(c.mail.subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  };
  return (
    <Scene id="desk" className={s.desk}>
      <header className={s.mid}><h2>{d.h}</h2><p className={s.lead}>{d.lead}</p></header>
      <div className={s.gapDesk} />
      <div className={s.console}>
        <div className={s.presets} role="group" aria-label={d.h}>
          {PRESETS.map((p) => <button key={p.id} aria-pressed={preset === p.id} onClick={() => pick(p.id)}><span>{d.presets[p.id][0]}</span><strong>{usd(allIn(p.mix).total)}</strong><em>{d.presets[p.id][1]}</em></button>)}
        </div>
        <div className={s.meters}>
          {KPI.map((k) => {
            const r = f[k.id], st = status(r, k.target), pc = (n: number) => `${Math.min(100, (n / k.max) * 100)}%`;
            return (
              <div key={k.id} className={s.meter} data-st={st}>
                <h4>{d.kpi[k.id]}</h4>
                <p className={s.read}>{short(r[0])}–{short(r[1])}</p>
                <div className={s.scale} aria-hidden="true">
                  <i className={s.tgt} style={{ left: pc(k.target[0]), width: `calc(${pc(k.target[1])} - ${pc(k.target[0])})` }} />
                  <i className={s.rng} style={{ left: pc(r[0]), width: `max(4px, calc(${pc(r[1])} - ${pc(r[0])}))` }} />
                </div>
                <p className={s.tgtTxt}><b>{d.st[st]}</b><span>{d.target} {short(k.target[0])}–{short(k.target[1])}, {k.id === "st" ? d.month : d.by}</span></p>
              </div>
            );
          })}
        </div>
        <div className={s.faders}>
          {CHANNELS.map((k) => (
            <label key={k} className={s.fader}>
              <output>{usd(mix[k])}</output>
              <input type="range" min={0} max={MAX[k]} step={500} value={mix[k]} onChange={(e) => setMix({ ...mix, [k]: +e.target.value })} aria-label={d.ch[k][0]} aria-valuetext={usd(mix[k])} style={{ "--p": `${(mix[k] / MAX[k]) * 100}%` } as CSSProperties} />
              <span><b>{d.ch[k][0]}</b><em>{d.ch[k][1]}</em></span>
            </label>
          ))}
        </div>
        <label className={s.split}>
          <span className={s.splitK}>{d.split}</span>
          <span className={s.splitRow}><b>{d.kr} {kr}%</b><input type="range" min={20} max={80} step={5} value={100 - kr} onChange={(e) => setKr(100 - +e.target.value)} aria-label={d.split} aria-valuetext={`${d.kr} ${kr}%, ${d.jp} ${100 - kr}%`} style={{ "--p": `${((80 - kr) / 60) * 100}%` } as CSSProperties} /><b>{d.jp} {100 - kr}%</b></span>
        </label>
        <div className={s.bill}>
          <dl>
            <div><dt>{d.bill[0]}</dt><dd>{usd(b.spend)}</dd></div><div><dt>{d.bill[1]}</dt><dd>{usd(b.fee)}</dd></div><div><dt>{d.bill[2]}</dt><dd>{usd(b.retainer)}</dd></div>
          </dl>
          <div className={s.sum}><p>{preset ? d.presets[preset][0] : d.custom}, {d.bill[3]}</p><strong>{usd(b.total)}</strong></div>
          <a className={s.cta} href={mail()}>{d.approve}</a>
        </div>
      </div>
      <p className={s.honest}>{d.honest}</p>
      <div className={s.rules}><h3>{d.rulesK}</h3><div>{d.rules.map(([k, v]) => <p key={k}><b>{k}</b>{v}</p>)}</div></div>
      <p className={s.fine}>{d.how}</p>
    </Scene>
  );
}

function Next({ c }: { c: Copy }) {
  return (
    <Scene id="next" className={`${s.set} ${s.next}`}>
      <header className={s.left}><h2>{c.next.h}</h2><p className={s.lead}>{c.next.lead}</p></header>
      <div className={s.gap} />
      <div className={s.qs}>{c.next.q.map(([k, v]) => <div key={k}><h3>{k}</h3><p>{v}</p></div>)}</div>
      <p className={s.date}>{c.next.date}</p>
    </Scene>
  );
}

function Us({ c }: { c: Copy }) {
  const u = c.us;
  return (
    <Scene id="us" className={s.us}>
      <h2>{u.h}</h2>
      <div className={s.duo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div><img className={s.duoTa} src="/brand/TA-LOGO-WHITE.png" alt="Transparent Arts" /><p>{u.ta}</p></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div><img className={s.duoCc} src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" /><p>{u.ccd}</p></div>
      </div>
      <h3>{u.servicesK}</h3>
      <ul className={s.svc}>{u.services.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}</ul>
      {([[u.musicK, u.music, true], [u.liveK, u.live, false], [u.brandsK, u.brands, false]] as [string, string[], boolean][]).map(([k, l, big]) => <div key={k} className={s.names2} data-big={big ? "" : undefined}><h3>{k}</h3><p>{l.map((n) => <span key={n}>{n}</span>)}</p></div>)}
    </Scene>
  );
}

function Close({ c }: { c: Copy }) {
  return (
    <Scene id="close" className={s.close}>
      <div className={s.call}>
      <h2>{c.close.h}</h2><p>{c.close.body}</p>
      <a className={s.cta} href={`mailto:hello@crowdcontroldigital.com?subject=${encodeURIComponent(c.hero.ey)}`}>{c.close.cta}</a>
      <a className={s.addr} href="mailto:hello@crowdcontroldigital.com">hello@crowdcontroldigital.com</a>
      </div>
      <Foot c={c} />
    </Scene>
  );
}

function Foot({ c }: { c: Copy }) {
  return (
    <footer className={s.foot}>
      <details><summary>{c.foot.k}</summary><p>{c.foot.note}</p><ul>{c.foot.sources.map((x) => <li key={x}>{x}</li>)}</ul></details>
      <p>{c.foot.prepared}</p>
    </footer>
  );
}
