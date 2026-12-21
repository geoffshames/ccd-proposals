"use client";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Copy, SceneId } from "@/lib/sowo-debut/copy";
import { CHANNELS, DEBUT_WEEK, KPI, KR_DEFAULT, MAX, PRESETS, WEEK_SHARE, allIn, forecast, spend, status, type Mix, type PresetId } from "@/lib/sowo-debut/data";
import s from "./debut.module.css";

const IMG = (k: string) => `/images/sowo-debut/${k}.webp`;
const VID = (k: string) => `/videos/sowo-debut/${k}.mp4`;
const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const short = (n: number) => (n >= 1e6 ? (n / 1e6).toFixed(n % 1e6 ? 1 : 0) + "M" : n >= 1e5 ? Math.round(n / 1e3) + "K" : n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : String(Math.round(n)));
const SCENES: SceneId[] = ["hero", "reply", "cities", "six", "cues", "loadin", "desk", "next", "us", "close"];
const SET: Record<SceneId, string> = { hero: "base", reply: "ghost", cities: "cities", six: "six", cues: "rig", loadin: "loadin", desk: "desk", next: "arena", us: "base", close: "curtain" };

/* ---------- stage: one fixed theatre behind the whole page ---------- */

/* Centre of each instrument in the 2688 x 1520 picture. */
const CX = [553, 877, 1191, 1509, 1838, 2161];

function SixSet({ lit }: { lit: number }) {
  return (
    <svg className={s.fill} viewBox="0 0 2688 1520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id="soft" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="26" /></filter>
        {CX.map((x, i) => (
          <mask key={x} id={`cone${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width="2688" height="1520">
            <path d={`M${x - 24} 120 L${x + 24} 120 L${x + 205} 1080 L${x + 170} 1330 L${x - 170} 1330 L${x - 205} 1080 Z`} fill="#fff" filter="url(#soft)" />
          </mask>
        ))}
      </defs>
      <g className={s.pan} style={{ "--tx": `${1344 - CX[lit]}px` } as CSSProperties}>
        <image href={IMG("six")} width="2688" height="1520" className={s.sixDim} />
        {CX.map((x, i) => <image key={x} href={IMG("six")} width="2688" height="1520" mask={`url(#cone${i})`} className={s.sixLit} style={{ opacity: lit === i ? 1 : 0 }} />)}
      </g>
    </svg>
  );
}

function Beams({ week, tall }: { week: number; tall?: boolean }) {
  const g = tall ? { w: 1520, h: 2688, x0: 270, x1: 1250, y: 594, f0: 190, f1: 1330, fy: 1690, r: 62 } : { w: 2688, h: 1520, x0: 480, x1: 2205, y: 290, f0: 330, f1: 2358, fy: 1128, r: 92 };
  return (
    <svg className={`${s.fill} ${tall ? s.tall : s.wide}`} viewBox={`0 0 ${g.w} ${g.h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        {["w", "r"].map((k) => (
          <linearGradient key={k} id={`b${k}${tall ? 1 : 0}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={k === "r" ? "#ff4a4a" : "#fff"} stopOpacity=".95" /><stop offset=".5" stopColor={k === "r" ? "#fd3737" : "#fff"} stopOpacity=".38" /><stop offset="1" stopColor={k === "r" ? "#fd3737" : "#fff"} stopOpacity=".12" />
          </linearGradient>
        ))}
        <filter id={`bl${tall ? 1 : 0}`} x="-30%" y="-5%" width="160%" height="110%"><feGaussianBlur stdDeviation="7" /></filter>
      </defs>
      {WEEK_SHARE.map((_, i) => {
        const x = g.x0 + ((g.x1 - g.x0) * i) / 10, f = g.f0 + ((g.f1 - g.f0) * i) / 10, on = i === week, k = on ? "r" : "w";
        return (
          <g key={i} className={s.beam} style={{ opacity: on ? 1 : i < week ? 0.42 : 0.13 }}>
            <path d={`M${x - 7} ${g.y + 22} L${x + 7} ${g.y + 22} L${f + g.r} ${g.fy} L${f - g.r} ${g.fy} Z`} fill={`url(#b${k}${tall ? 1 : 0})`} filter={`url(#bl${tall ? 1 : 0})`} />
            <ellipse cx={f} cy={g.fy} rx={g.r} ry={g.r * 0.13} fill={on ? "#fd3737" : "#fff"} opacity=".85" filter={`url(#bl${tall ? 1 : 0})`} />
            <rect x={x - 13} y={g.y - 8} width="26" height="34" rx="4" fill="#161616" stroke="#4a4a4a" strokeWidth="2" />
          </g>
        );
      })}
    </svg>
  );
}

function Pic({ k, eager }: { k: string; eager?: boolean }) {
  return (
    <picture>
      <source media="(orientation: portrait)" srcSet={IMG(`${k}-m`)} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.fill} src={IMG(k)} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}

function Stage({ scene, lit, week, city }: { scene: SceneId; lit: number; week: number; city: "kr" | "jp" }) {
  const [seen, setSeen] = useState<Set<string>>(() => new Set(["base", "curtain"]));
  const [film, setFilm] = useState<"wait" | "play" | "done">("wait");
  const [tall, setTall] = useState<boolean | null>(null);
  const idx = SCENES.indexOf(scene);
  useEffect(() => {
    setSeen((p) => { const n = new Set(p); [idx - 1, idx, idx + 1].forEach((i) => SCENES[i] && n.add(SET[SCENES[i]])); return n.size === p.size ? p : n; });
  }, [idx]);
  useEffect(() => {
    setTall(window.matchMedia("(orientation: portrait)").matches);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setFilm("done");
  }, []);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (tall === null || film !== "wait") return;
    const v = vid.current;
    if (!v) return;
    v.muted = true;
    v.play().then(() => setFilm("play")).catch(() => setFilm("done"));
    const t = setTimeout(() => setFilm((f) => (f === "wait" ? "done" : f)), 5000);
    return () => clearTimeout(t);
  }, [tall, film]);
  const cur = SET[scene];
  const lay = (k: string, el: ReactNode) => seen.has(k) && <div key={k} className={s.layer} data-on={cur === k ? "" : undefined}>{el}</div>;
  return (
    <div className={s.stage} aria-hidden="true">
      {lay("base", <><Pic k="base" eager />
        {film !== "done" && <div className={s.film} data-off={scene !== "hero" ? "" : undefined}><Pic k="curtain" eager />{tall !== null && <video ref={vid} className={s.fill} src={VID(tall ? "hero-m" : "hero")} muted playsInline preload="auto" onEnded={() => setFilm("done")} />}</div>}</>)}
      {lay("ghost", <Pic k="ghost" />)}
      {lay("cities", <><Pic k="cities" /><div className={s.cityDim} data-c={city} /></>)}
      {lay("six", <SixSet lit={lit} />)}
      {lay("rig", <><Pic k="rig" /><Beams week={week} /><Beams week={week} tall /></>)}
      {lay("loadin", <Pic k="loadin" />)}
      {lay("desk", <Pic k="desk" />)}
      {lay("arena", <Pic k="arena" />)}
      {lay("curtain", <Pic k="curtain" />)}
      <div className={s.house} />
    </div>
  );
}

/* ---------- page ---------- */

export default function SowoDebut({ c }: { c: Copy }) {
  const [scene, setScene] = useState<SceneId>("hero");
  const [lit, setLit] = useState(3);
  const [week, setWeek] = useState(DEBUT_WEEK);
  const [city, setCity] = useState<"kr" | "jp">("kr");
  const [mix, setMix] = useState<Mix>(PRESETS[1].mix);
  const [kr, setKr] = useState(KR_DEFAULT);
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const vh = window.innerHeight, h = document.documentElement;
      let now: SceneId = "hero", top = 0;
      for (const id of SCENES) { const r = document.getElementById(id)?.getBoundingClientRect(); if (r && r.top < vh * 0.5) { now = id; top = r.top; } }
      setScene(now);
      /* The set is bright as a scene opens, then dims so the detail below it reads clearly. */
      const past = Math.max(0, Math.min(1, (-top - vh * 0.06) / (vh * 0.4)));
      root.current?.style.setProperty("--house", String(past * 0.72));
      if (bar.current) bar.current.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - vh)})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  return (
    <div className={s.page} lang={c.locale} ref={root} data-scene={scene}>
      <Stage scene={scene} lit={lit} week={week} city={city} />
      <Nav c={c} scene={scene} bar={bar} />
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
      <Foot c={c} />
    </div>
  );
}

function Nav({ c, scene, bar }: { c: Copy; scene: SceneId; bar: React.RefObject<HTMLSpanElement | null> }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const shut = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const back = btn.current;
    document.body.style.overflow = "hidden";
    shut.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); back?.focus(); };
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
        <span className={s.bar} ref={bar} />
      </nav>
      {open && (
        <div className={s.menu} role="dialog" aria-modal="true" aria-label={c.menu} onClick={() => setOpen(false)}>
          <div className={s.menuIn} onClick={(e) => e.stopPropagation()}>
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
    <section id="hero" className={`${s.scene} ${s.hero}`}>
      <div className={s.heroIn}>
        <p className={s.ey}>{c.hero.ey}</p>
        <h1><span>{c.hero.h[0]}</span><span>{c.hero.h[1]}</span></h1>
        <div className={s.heroRow}>
          <p className={s.sub}>{c.hero.sub}</p>
          <dl>{c.hero.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}

function Reply({ c }: { c: Copy }) {
  const r = c.reply;
  return (
    <section id="reply" className={`${s.scene} ${s.reply}`}>
      <header><h2>{r.h}</h2><p className={s.lead}>{r.lead}</p></header>
      <div className={s.swap}>
        <div className={s.swapHead} aria-hidden="true"><span>{r.cols[0]}</span><span>{r.cols[1]}</span></div>
        {r.rows.map(([a, b]) => <div key={a} className={s.swapRow}><p>{a}</p><p>{b}</p></div>)}
      </div>
    </section>
  );
}

function Cities({ c, city, setCity }: { c: Copy; city: "kr" | "jp"; setCity: (v: "kr" | "jp") => void }) {
  const cur = c.cities.list.find((x) => x.id === city)!;
  return (
    <section id="cities" className={`${s.scene} ${s.set}`}>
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
    </section>
  );
}

function Six({ c, lit, setLit }: { c: Copy; lit: number; setLit: (n: number) => void }) {
  const m = c.six.m[lit];
  return (
    <section id="six" className={`${s.scene} ${s.set}`}>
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
    </section>
  );
}

function Cues({ c, week, setWeek, total }: { c: Copy; week: number; setWeek: (n: number) => void; total: number }) {
  const w = c.cues.w[week];
  const lab = c.locale === "ko" ? `${week + 1}${c.cues.week}` : `${c.cues.week} ${week + 1}`;
  return (
    <section id="cues" className={`${s.scene} ${s.set}`}>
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
    </section>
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
    <section id="loadin" className={`${s.scene} ${s.loadin}`}>
      <header className={s.left}><h2>{l.h}</h2><p className={s.lead}>{l.lead}</p></header>
      <div className={s.adsHead}><h3>{l.adsK}</h3><p>{l.adsNote}</p></div>
      <div className={s.ads}>{l.ads.map((a, i) => <Ad key={a.id} a={a} reel={i < 2 ? "ko" : "ja"} />)}</div>
      <div className={s.hand}>
        <div className={s.need}><h3>{l.needK}</h3>{l.need.map(([k, v]) => <p key={k}><b>{k}</b>{v}</p>)}</div>
        <div className={s.does}><h3>{l.doK}</h3>{l.does.map(([k, v]) => <p key={k}><b>{k}</b>{v}</p>)}</div>
      </div>
      <p className={s.big}>{l.one}</p>
    </section>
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
    <section id="desk" className={`${s.scene} ${s.desk}`}>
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
    </section>
  );
}

function Next({ c }: { c: Copy }) {
  return (
    <section id="next" className={`${s.scene} ${s.set} ${s.next}`}>
      <header className={s.left}><h2>{c.next.h}</h2><p className={s.lead}>{c.next.lead}</p></header>
      <div className={s.gap} />
      <div className={s.qs}>{c.next.q.map(([k, v]) => <div key={k}><h3>{k}</h3><p>{v}</p></div>)}</div>
      <p className={s.date}>{c.next.date}</p>
    </section>
  );
}

function Us({ c }: { c: Copy }) {
  const u = c.us;
  return (
    <section id="us" className={`${s.scene} ${s.us}`}>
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
    </section>
  );
}

function Close({ c }: { c: Copy }) {
  return (
    <section id="close" className={`${s.scene} ${s.close}`}>
      <h2>{c.close.h}</h2><p>{c.close.body}</p>
      <a className={s.cta} href={`mailto:hello@crowdcontroldigital.com?subject=${encodeURIComponent(c.hero.ey)}`}>{c.close.cta}</a>
      <a className={s.addr} href="mailto:hello@crowdcontroldigital.com">hello@crowdcontroldigital.com</a>
    </section>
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
