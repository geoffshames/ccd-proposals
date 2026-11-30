export const dynamic = "force-static";

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Miguel Vietnam Audience Report | Crowd Control Digital</title>
<meta name="description" content="Miguel's chart history, fan activity and listener reach in Vietnam and Southeast Asia." />
<meta name="robots" content="noindex, nofollow" />
<meta property="og:title" content="Miguel: Vietnam Audience Report" />
<meta property="og:description" content="#1 on Spotify Vietnam. Charting in Vietnam every year since 2022. Prepared by Crowd Control Digital." />
<meta property="og:type" content="website" />
<meta property="og:image" content="https://proposal.crowdcontroldigital.com/images/miguel-vietnam/og.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="https://proposal.crowdcontroldigital.com/images/miguel-vietnam/og.jpg" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
<link rel="preload" as="image" href="/images/miguel-vietnam/hero.jpg" />
<style>
  @font-face{ font-family:N27; src:url('/brand/N27-Bold.otf') format('opentype'); font-weight:700;font-style:normal;font-display:swap; }
  :root{
    --bg:#0A0A0A; --card:#151515; --card-2:#111; --accent:#FD3737; --accent-dim:rgba(253,55,55,.10);
    --ink:#FAFAFA; --secondary:#777; --muted:rgba(255,255,255,.58); --line:#1e1e1e; --line-2:#2a2a2a; --line-hover:#3a3a3a;
    --fh:'N27','Work Sans',sans-serif; --fs:'Work Sans',system-ui,-apple-system,sans-serif;
    --fm:'Geist Mono',ui-monospace,SFMono-Regular,Menlo,monospace; --max:1240px;
  }
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--fs);font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
  body.locked{overflow:hidden;height:100vh}
  a{color:inherit;text-decoration:none}
  h1,h2,h3,h4{font-family:var(--fh);font-weight:700;text-transform:uppercase;letter-spacing:-.01em;margin:0;line-height:1.02}
  ::selection{background:rgba(253,55,55,.3);color:#fff}
  .tex,.glow{position:fixed;inset:0;pointer-events:none;z-index:0}
  .tex{background-image:linear-gradient(rgba(51,51,51,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(51,51,51,.07) 1px,transparent 1px);background-size:80px 80px}
  .glow{background:radial-gradient(120% 75% at 50% -8%, rgba(253,55,55,.08), transparent 58%)}
  .mono{font-family:var(--fm);text-transform:uppercase;letter-spacing:.22em;font-size:11px;color:var(--muted)}
  .mono.dim{color:rgba(255,255,255,.42);font-size:10px}
  .accent{color:var(--accent)}
  .bar{height:2px;width:64px;background:var(--accent)}
  .wrap{max-width:var(--max);margin:0 auto;padding:0 28px}
  .cc-logo{height:22px;width:auto;display:block}

  /* gate */
  .gate{position:fixed;inset:0;z-index:90;display:flex;flex-direction:column;justify-content:space-between;padding:40px clamp(24px,6vw,90px);background:var(--bg);transition:opacity .7s ease, visibility .7s ease;overflow:hidden}
  .gate::before{content:"";position:absolute;inset:0;background:url('/images/miguel-vietnam/city.jpg') center/cover no-repeat;opacity:.16;filter:grayscale(.2)}
  .gate::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--bg) 25%,rgba(10,10,10,.6) 70%,rgba(10,10,10,.3))}
  .gate>*{position:relative;z-index:1}
  .gate.open{opacity:0;visibility:hidden}
  .gate-row{display:flex;justify-content:space-between;gap:12px;align-items:center}
  .gate-center{flex:1;display:flex;flex-direction:column;justify-content:center;max-width:820px}
  .gate-title{font-family:var(--fh);font-size:clamp(3.4rem,13vw,10rem);line-height:.88;letter-spacing:-.02em}
  .gate-title .sm{display:block;font-size:clamp(1rem,2.6vw,1.8rem);color:var(--accent);letter-spacing:.02em;margin-top:14px}
  .gate-center .bar{margin:26px 0 22px}
  .gate-sub{color:var(--muted);font-size:16px;margin:0 0 26px;max-width:520px}
  .gate-form{display:flex;gap:10px}
  .gate-form input{flex:1;max-width:260px;background:rgba(255,255,255,.04);border:1px solid var(--line-hover);color:var(--ink);padding:14px 18px;font-family:var(--fm);font-size:13px;letter-spacing:.28em;text-transform:uppercase;outline:none;transition:border-color .2s}
  .gate-form input:focus{border-color:var(--accent)}
  .gate-form button{background:var(--accent);color:#fff;border:0;padding:0 26px;font-family:var(--fm);font-size:12px;text-transform:uppercase;letter-spacing:.14em;cursor:pointer;transition:background .2s}
  .gate-form button:hover{background:#ff4f4f}
  .gate-err{height:16px;margin-top:14px;color:var(--accent);opacity:0;transition:opacity .2s}
  .gate-err.show{opacity:1}
  .gate-foot{display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap}
  .gate-foot .fv{font-size:14px;color:var(--ink);margin-top:6px}
  .gate-foot .r{text-align:right}

  .shell{position:relative;z-index:1;opacity:0;transition:opacity .9s ease}
  body.unlocked .shell{opacity:1}

  /* progress */
  .prog{position:fixed;top:0;left:0;height:2px;background:var(--accent);width:0;z-index:60}

  /* cover */
  .cover{position:relative;min-height:100vh;display:flex;flex-direction:column;justify-content:space-between;padding:40px clamp(24px,5vw,80px) 48px;overflow:hidden}
  .cover-bg{position:absolute;inset:-6% -2% -2% -2%;background:url('/images/miguel-vietnam/hero.jpg') 70% center/cover no-repeat;transform-origin:70% 50%;will-change:transform}
  .cover-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,10,10,.96) 0%,rgba(10,10,10,.78) 34%,rgba(10,10,10,.15) 70%,rgba(10,10,10,.35) 100%),linear-gradient(180deg,rgba(10,10,10,.55) 0%,transparent 22%,transparent 70%,var(--bg) 100%)}
  .cover-top,.cover-mid,.cover-foot{position:relative;z-index:2;max-width:1340px;width:100%;margin:0 auto}
  .cover-top{display:flex;justify-content:space-between;gap:18px;align-items:center}
  .cover-mid{flex:1;display:flex;flex-direction:column;justify-content:center;padding:56px 0 30px}
  .cover-title{font-family:var(--fh);font-size:clamp(4rem,15vw,13rem);line-height:.84;letter-spacing:-.025em}
  .cover-title .ln{display:block;overflow:hidden}
  .cover-title .ln span{display:inline-block}
  .cover-title .sm{display:block;font-size:clamp(1.05rem,2.6vw,1.9rem);color:var(--accent);letter-spacing:.03em;margin-top:18px;overflow:hidden}
  .cover-strap{margin-top:30px;max-width:640px}
  .cover-strap p{font-family:var(--fh);text-transform:none;font-size:clamp(1.3rem,2.4vw,1.95rem);line-height:1.15;margin:16px 0 0}
  .cover-strap p b{color:var(--accent);font-weight:700}
  .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-top:1px solid var(--line-2);border-bottom:1px solid var(--line-2);background:rgba(10,10,10,.55);backdrop-filter:blur(10px)}
  .kpi{padding:22px 22px 20px;border-right:1px solid var(--line-2)}
  .kpi:last-child{border-right:0}
  .kpi .n{font-family:var(--fh);font-size:clamp(2.2rem,4.4vw,3.6rem);line-height:.95;letter-spacing:-.02em}
  .kpi .n .hash{color:var(--accent)}
  .kpi .l{font-family:var(--fm);font-size:10px;text-transform:uppercase;letter-spacing:.14em;color:var(--muted);margin-top:10px;display:block;line-height:1.5}
  .scroll-cue{position:absolute;right:clamp(24px,5vw,80px);bottom:150px;z-index:2;display:flex;flex-direction:column;align-items:center;gap:10px}
  .scroll-cue .ln{width:1px;height:56px;background:linear-gradient(var(--accent),transparent);animation:cue 2.2s ease-in-out infinite;transform-origin:top}
  @keyframes cue{0%{transform:scaleY(0)}50%{transform:scaleY(1)}100%{transform:scaleY(0);transform-origin:bottom}}
  @media(max-width:860px){.kpis{grid-template-columns:repeat(2,1fr)}.kpi:nth-child(2){border-right:0}.kpi:nth-child(-n+2){border-bottom:1px solid var(--line-2)}.scroll-cue{display:none}}

  /* nav */
  .navbar{position:sticky;top:0;z-index:40;background:rgba(10,10,10,.86);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
  .navbar-in{max-width:var(--max);margin:0 auto;padding:13px 28px;display:flex;align-items:center;gap:18px}
  .nb-brand{font-family:var(--fh);text-transform:uppercase;font-size:13px;letter-spacing:.03em}
  .nb-jump{display:flex;gap:18px;margin-left:auto}
  .nb-jump a{font-family:var(--fh);font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);transition:color .2s}
  .nb-jump a:hover,.nb-jump a.on{color:var(--ink)}
  .nb-jump a.on{box-shadow:inset 0 -2px 0 var(--accent)}
  @media(max-width:900px){.nb-jump{display:none}}

  /* sections */
  .sec{padding-top:120px;padding-bottom:40px;position:relative}
  .sec-head{display:grid;grid-template-columns:120px 1fr;gap:20px;margin-bottom:46px}
  .sec-head .num{font-family:var(--fm);font-size:13px;color:var(--accent);letter-spacing:.14em;padding-top:10px}
  .sec-head h2{font-size:clamp(2.2rem,5.6vw,4.6rem)}
  .sec-head .lead{color:var(--muted);font-size:18px;max-width:760px;margin:18px 0 0}
  .sec-head .lead b{color:var(--ink)}
  @media(max-width:700px){.sec-head{grid-template-columns:1fr;gap:6px}.sec{padding-top:84px}}
  .reveal{opacity:0;transform:translateY(34px)}

  /* 01 sweet dreams */
  .sd{display:grid;grid-template-columns:1.05fr 1fr;gap:28px;align-items:stretch}
  @media(max-width:960px){.sd{grid-template-columns:1fr}}
  .climb{position:relative;background:var(--card-2);border:1px solid var(--line-2);padding:34px 34px 30px;overflow:hidden;min-height:440px;display:flex;flex-direction:column;justify-content:space-between}
  .climb::after{content:"";position:absolute;right:-120px;top:-120px;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,rgba(253,55,55,.22),transparent 65%);pointer-events:none}
  .climb .tag{font-family:var(--fm);font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
  .climb .big{font-family:var(--fh);font-size:clamp(8rem,22vw,17rem);line-height:.8;letter-spacing:-.05em;margin:18px 0 6px;display:flex;align-items:flex-start}
  .climb .big .hash{font-size:.42em;color:var(--accent);margin-top:.08em;margin-right:.04em}
  .climb .what{font-family:var(--fh);font-size:clamp(1.3rem,2.4vw,1.9rem);text-transform:uppercase;line-height:1.05}
  .climb .when{color:var(--muted);font-size:15px;margin-top:10px}
  .ladder{position:absolute;right:26px;top:30px;bottom:30px;width:34px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end}
  .ladder i{display:block;height:1px;background:var(--line-hover);width:14px}
  .ladder i:nth-child(5n+1){width:26px;background:#555}
  .ladder .dot{position:absolute;right:-4px;width:9px;height:9px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 6px rgba(253,55,55,.18),0 0 26px rgba(253,55,55,.8)}
  .sd-side{display:grid;grid-template-rows:auto 1fr;gap:18px}
  .sd-stats{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .st{background:var(--card-2);border:1px solid var(--line-2);padding:20px 20px 18px}
  .st .n{font-family:var(--fh);font-size:2.3rem;line-height:1;letter-spacing:-.02em}
  .st .n .hash{color:var(--accent)}
  .st .l{font-family:var(--fm);font-size:9.5px;text-transform:uppercase;letter-spacing:.13em;color:var(--secondary);margin-top:9px;display:block;line-height:1.5}
  .race{background:var(--card-2);border:1px solid var(--line-2);padding:22px 22px 18px}
  .race h3{font-size:15px;letter-spacing:.02em}
  .race .cap{color:var(--muted);font-size:13.5px;margin:6px 0 16px}
  .rrow{display:grid;grid-template-columns:118px 1fr 40px;gap:12px;align-items:center;padding:6px 0}
  .rrow .c{font-family:var(--fm);font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}
  .rrow.vn .c{color:var(--ink)}
  .rrow .t{height:8px;background:#1a1a1a;position:relative;overflow:hidden}
  .rrow .f{position:absolute;left:0;top:0;bottom:0;width:0;background:#4a4a4a}
  .rrow.vn .f{background:var(--accent);box-shadow:0 0 18px rgba(253,55,55,.55)}
  .rrow .v{font-family:var(--fh);font-size:15px;text-align:right}
  .rrow.vn .v{color:var(--accent)}

  /* 02 timeline */
  .tl{position:relative;padding-left:0}
  .tl-track{position:relative;margin-left:150px}
  .tl-line{position:absolute;left:0;top:6px;bottom:6px;width:1px;background:var(--line-2)}
  .tl-fill{position:absolute;left:0;top:6px;width:1px;height:0;background:var(--accent);box-shadow:0 0 12px rgba(253,55,55,.7)}
  .ev{position:relative;padding:0 0 38px 40px}
  .ev::before{content:"";position:absolute;left:-5px;top:7px;width:11px;height:11px;border-radius:50%;background:var(--bg);border:1px solid #555;transition:all .4s}
  .ev.lit::before{background:var(--accent);border-color:var(--accent);box-shadow:0 0 0 5px rgba(253,55,55,.15)}
  .ev .yr{position:absolute;left:-150px;top:0;width:120px;text-align:right;font-family:var(--fh);font-size:1.5rem;line-height:1;color:#3a3a3a;transition:color .4s}
  .ev.lit .yr{color:var(--ink)}
  .ev .yr small{display:block;font-family:var(--fm);font-size:10px;letter-spacing:.14em;color:var(--secondary);margin-top:6px}
  .ev .card{background:var(--card-2);border:1px solid var(--line-2);padding:18px 20px;display:grid;grid-template-columns:1fr auto;gap:16px;align-items:center;max-width:820px;transition:border-color .3s}
  .ev.lit .card{border-color:#333}
  .ev.top .card{border-color:rgba(253,55,55,.5);background:linear-gradient(90deg,rgba(253,55,55,.08),transparent 60%)}
  .ev .song{font-family:var(--fh);font-size:1.25rem;text-transform:uppercase;line-height:1.1}
  .ev .meta{color:var(--muted);font-size:14px;margin-top:6px}
  .ev .pk{text-align:right}
  .ev .pk .n{font-family:var(--fh);font-size:2.4rem;line-height:1;letter-spacing:-.02em}
  .ev .pk .n .hash{color:var(--accent);font-size:.6em;vertical-align:.32em;margin-right:2px}
  .ev .pk .l{font-family:var(--fm);font-size:9px;letter-spacing:.13em;text-transform:uppercase;color:var(--secondary);display:block;margin-top:6px}
  @media(max-width:700px){.tl-track{margin-left:12px}.ev .yr{position:static;text-align:left;width:auto;margin-bottom:10px}.ev{padding-left:24px}}

  /* 03 kpop */
  .kp{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  @media(max-width:900px){.kp{grid-template-columns:1fr}}
  .kcard{position:relative;background:var(--card-2);border:1px solid var(--line-2);padding:26px 24px 24px;overflow:hidden;transition:transform .35s ease,border-color .35s}
  .kcard:hover{transform:translateY(-4px);border-color:#3a3a3a}
  .kcard .k{font-family:var(--fm);font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--accent)}
  .kcard .n{font-family:var(--fh);font-size:clamp(2.6rem,5vw,3.8rem);line-height:1;letter-spacing:-.03em;margin:16px 0 8px}
  .kcard h3{font-size:1.15rem;line-height:1.1}
  .kcard p{color:var(--muted);font-size:14.5px;margin:10px 0 0;line-height:1.55}
  .kcard .vid{margin-top:18px;aspect-ratio:16/9;background:#0d0d0d;border:1px solid var(--line-2);position:relative;cursor:pointer;overflow:hidden}
  .kcard .vid img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.1) brightness(.7);transition:filter .4s,transform .6s}
  .kcard .vid:hover img{filter:grayscale(.2) brightness(.85);transform:scale(1.04)}
  .kcard .vid .pl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
  .kcard .vid .pl span{width:54px;height:54px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;box-shadow:0 0 30px rgba(253,55,55,.6)}
  .kcard .vid .pl span::after{content:"";border-left:14px solid #fff;border-top:9px solid transparent;border-bottom:9px solid transparent;margin-left:4px}
  .kcard .vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
  .callout{margin-top:22px;border-left:2px solid var(--accent);padding:18px 22px;background:linear-gradient(90deg,rgba(253,55,55,.07),transparent 70%);max-width:900px}
  .callout p{margin:0;font-size:17px}
  .callout p b{color:var(--accent)}

  /* 04 vietsub */
  .vs-top{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:22px}
  @media(max-width:800px){.vs-top{grid-template-columns:1fr}}
  .vs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px}
  .vs{background:var(--card-2);border:1px solid var(--line-2);padding:16px 16px 14px;display:flex;flex-direction:column;gap:8px;transition:border-color .25s,transform .25s}
  .vs:hover{border-color:rgba(253,55,55,.55);transform:translateY(-3px)}
  .vs .tt{font-size:14px;line-height:1.4;color:var(--ink)}
  .vs .ch{font-family:var(--fm);font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--secondary)}
  .vs .row{display:flex;justify-content:space-between;align-items:baseline;margin-top:auto}
  .vs .vw{font-family:var(--fh);font-size:1.2rem}
  .vs .yr{font-family:var(--fm);font-size:10px;letter-spacing:.12em;color:var(--accent)}
  .years{display:flex;gap:4px;align-items:flex-end;height:120px;margin:8px 0 28px;border-bottom:1px solid var(--line-2)}
  .years .y{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:6px}
  .years .y .b{width:100%;max-width:56px;background:#2c2c2c;height:0}
  .years .y.hot .b{background:var(--accent)}
  .years .y .lb{font-family:var(--fm);font-size:10px;color:var(--secondary);letter-spacing:.08em;padding-bottom:6px}

  /* 05 comments */
  .cm{display:grid;grid-template-columns:360px 1fr;gap:24px;align-items:start}
  @media(max-width:900px){.cm{grid-template-columns:1fr}}
  .ring{position:relative;background:var(--card-2);border:1px solid var(--line-2);padding:28px;display:flex;flex-direction:column;align-items:center;text-align:center}
  .ring svg{width:220px;height:220px;transform:rotate(-90deg)}
  .ring .ct{position:absolute;top:28px;left:0;right:0;height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center}
  .ring .ct .n{font-family:var(--fh);font-size:3.2rem;line-height:1}
  .ring .ct .l{font-family:var(--fm);font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--secondary);margin-top:6px}
  .ring p{color:var(--muted);font-size:14px;margin:18px 0 0}
  .marq{overflow:hidden;position:relative;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
  .marq-row{display:flex;gap:12px;width:max-content;animation:mq 70s linear infinite;margin-bottom:12px}
  .marq-row.r2{animation-duration:85s;animation-direction:reverse}
  .marq:hover .marq-row{animation-play-state:paused}
  @keyframes mq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  .q{background:var(--card-2);border:1px solid var(--line-2);padding:16px 18px;width:340px;flex:none}
  .q .tx{font-size:15px;line-height:1.45;color:var(--ink)}
  .q .on{font-family:var(--fm);font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin-top:10px;display:block}
  .cm-break{margin-top:18px;display:grid;grid-template-columns:1fr;gap:8px}
  .cbr{display:grid;grid-template-columns:200px 1fr 64px;gap:12px;align-items:center}
  .cbr .c{font-size:13.5px;color:var(--muted)}
  .cbr .t{height:6px;background:#1a1a1a;position:relative}
  .cbr .f{position:absolute;inset:0 auto 0 0;width:0;background:var(--accent)}
  .cbr .v{font-family:var(--fm);font-size:12px;text-align:right}

  /* 06 sea */
  .sea{display:grid;grid-template-columns:1.25fr 1fr;gap:24px}
  @media(max-width:960px){.sea{grid-template-columns:1fr}}
  .radar{position:relative;background:var(--card-2);border:1px solid var(--line-2);aspect-ratio:1/1.02;overflow:hidden}
  .radar svg{position:absolute;inset:0;width:100%;height:100%}
  .radar .lg{position:absolute;left:18px;bottom:16px;font-family:var(--fm);font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--secondary)}
  .pulse{transform-box:fill-box;transform-origin:center;animation:pl 2.8s ease-out infinite}
  @keyframes pl{0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.6);opacity:0}}
  .lst{display:flex;flex-direction:column;gap:12px}
  .mk{background:var(--card-2);border:1px solid var(--line-2);padding:16px 18px}
  .mk .top{display:flex;justify-content:space-between;align-items:baseline}
  .mk .nm{font-family:var(--fh);font-size:1.1rem;text-transform:uppercase}
  .mk .vl{font-family:var(--fh);font-size:1.5rem}
  .mk .sub{font-family:var(--fm);font-size:10px;letter-spacing:.11em;text-transform:uppercase;color:var(--secondary);margin-top:4px}
  .mk .t{height:4px;background:#1a1a1a;margin-top:12px;position:relative}
  .mk .f{position:absolute;inset:0 auto 0 0;width:0;background:var(--accent)}
  .mk.tot{border-color:rgba(253,55,55,.5);background:linear-gradient(90deg,rgba(253,55,55,.09),transparent 70%)}

  /* method */
  .method{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
  @media(max-width:800px){.method{grid-template-columns:1fr}}
  .mbox{border:1px solid var(--line-2);padding:22px;background:var(--card-2)}
  .mbox h3{font-size:14px;letter-spacing:.03em;margin-bottom:10px}
  .mbox p,.mbox li{color:var(--muted);font-size:14.5px;line-height:1.6}
  .mbox ul{margin:0;padding-left:18px}
  .mbox b{color:var(--ink)}

  footer{margin-top:90px;border-top:1px solid var(--line);padding:34px 0 70px}
  .ft{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}
  .ft .fn{color:var(--secondary);font-size:13px;max-width:640px;line-height:1.6;margin:14px 0 0}
  .ft a.mail{font-family:var(--fh);text-transform:uppercase;font-size:14px;border-bottom:1px solid var(--accent);padding-bottom:3px}
</style>
</head>
<body class="locked">
<div class="tex"></div><div class="glow"></div><div class="prog" id="prog"></div>

<div class="gate" id="gate">
  <div class="gate-row"><img class="cc-logo" src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control Digital" /><span class="mono">Private</span></div>
  <div class="gate-center">
    <div class="gate-title">MIGUEL<span class="sm">VIETNAM AUDIENCE REPORT</span></div>
    <div class="bar"></div>
    <p class="gate-sub">Chart history, fan activity and listener reach for Miguel in Vietnam and Southeast Asia. Enter the password to continue.</p>
    <form class="gate-form" id="gateForm" autocomplete="off">
      <input id="gateInput" type="password" placeholder="Password" aria-label="Password" />
      <button type="submit">Enter</button>
    </form>
    <div class="gate-err mono" id="gateErr">Incorrect password</div>
  </div>
  <div class="gate-foot">
    <div><div class="mono dim">Prepared For</div><div class="fv">Red Light Management</div></div>
    <div class="r"><div class="mono dim">Prepared By</div><div class="fv">Crowd Control Digital</div></div>
  </div>
</div>

<div class="shell">
  <section class="cover" id="top">
    <div class="cover-bg" id="coverBg"></div>
    <div class="cover-shade"></div>
    <div class="cover-top"><img class="cc-logo" src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control Digital" /><span class="mono">November 30, 2026</span></div>
    <div class="cover-mid">
      <h1 class="cover-title"><span class="ln"><span class="cw">MIGUEL</span></span><span class="sm"><span class="cw2" style="display:inline-block">VIETNAM AUDIENCE REPORT</span></span></h1>
      <div class="cover-strap">
        <div class="bar cs"></div>
        <p class="cs">Number one on <b>Spotify Vietnam</b>, on the charts there every year since 2022, and a Vietnamese fanbase that has been translating his songs since 2017.</p>
      </div>
    </div>
    <div class="cover-foot">
      <div class="kpis">
        <div class="kpi"><div class="n"><span class="hash">#</span><span class="cnt" data-to="1" data-from="50">1</span></div><span class="l">Spotify Daily Top 50 Vietnam, "Sweet Dreams"</span></div>
        <div class="kpi"><div class="n"><span class="cnt" data-to="5">5</span> YRS</div><span class="l">Charting in Vietnam, 2022 to 2026</span></div>
        <div class="kpi"><div class="n"><span class="cnt" data-to="541">541</span></div><span class="l">Days on Apple Music Vietnam Dance, "Don't Forget My Love"</span></div>
        <div class="kpi"><div class="n"><span class="cnt" data-to="9.4" data-dec="1">9.4</span>M</div><span class="l">Monthly Spotify listeners across Southeast Asia</span></div>
      </div>
    </div>
    <div class="scroll-cue"><span class="mono dim">Scroll</span><span class="ln"></span></div>
  </section>

  <nav class="navbar">
    <div class="navbar-in">
      <span class="nb-brand">Miguel <span class="accent">/</span> Vietnam</span>
      <div class="nb-jump" id="nbJump">
        <a href="#s1">Sweet Dreams</a><a href="#s2">Chart History</a><a href="#s3">K-Pop</a><a href="#s4">Fan Content</a><a href="#s5">Southeast Asia</a><a href="#s6">Method</a>
      </div>
    </div>
  </nav>

  <!-- 01 -->
  <section class="sec wrap" id="s1">
    <div class="sec-head reveal"><div class="num">01</div><div><h2>Sweet Dreams in Vietnam</h2><p class="lead">j-hope's "Sweet Dreams (feat. Miguel)" went to <b>number one on Spotify's daily Top 50 in Vietnam</b> on March 7, 2025. Thailand was the only other country where it reached the top spot. It peaked higher in Vietnam than in South Korea.</p></div></div>
    <div class="sd">
      <div class="climb reveal" id="climb">
        <div>
          <div class="tag">Spotify Daily Top 50 / Vietnam</div>
          <div class="big"><span class="hash">#</span><span id="climbN">50</span></div>
          <div class="what">Sweet Dreams<br/>(feat. Miguel)</div>
          <div class="when">Peak on March 7, 2025. Number two on the weekly chart the following week.</div>
        </div>
        <div class="mono dim">All-genre chart, not a genre sub-chart</div>
        <div class="ladder" id="ladder"></div>
      </div>
      <div class="sd-side">
        <div class="sd-stats">
          <div class="st reveal"><div class="n"><span class="hash">#</span>1</div><span class="l">iTunes Vietnam K-Pop</span></div>
          <div class="st reveal"><div class="n"><span class="hash">#</span>7</div><span class="l">Apple Music Vietnam K-Pop</span></div>
          <div class="st reveal"><div class="n"><span class="cnt" data-to="203.8" data-dec="1">203.8</span>M</div><span class="l">Global Spotify streams</span></div>
          <div class="st reveal"><div class="n">2026</div><span class="l">Back on iTunes Vietnam K-Pop this week, #14 on Nov 28</span></div>
        </div>
        <div class="race reveal" id="race">
          <h3>Peak position by country</h3>
          <p class="cap">Spotify daily Top 50, highest rank reached. Longer bar is a higher peak.</p>
          <div id="raceRows"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- 02 -->
  <section class="sec wrap" id="s2">
    <div class="sec-head reveal"><div class="num">02</div><div><h2>Catalog Chart History</h2><p class="lead">This isn't one feature. Miguel's own songs have landed on Vietnam's Apple Music and iTunes charts <b>every year since 2022</b>, across R&amp;B, dance, hip-hop and K-pop charts.</p></div></div>
    <div class="tl" id="tl">
      <div class="tl-track" id="tlTrack"><div class="tl-line"></div><div class="tl-fill" id="tlFill"></div></div>
    </div>
  </section>

  <!-- 03 -->
  <section class="sec wrap" id="s3">
    <div class="sec-head reveal"><div class="num">03</div><div><h2>The K-Pop Connection</h2><p class="lead">Miguel reaches Vietnamese listeners through two of the biggest fandoms in K-pop. <b>BLACKPINK</b> covered "Sure Thing" and <b>BTS's j-hope</b> made him the voice of "Sweet Dreams."</p></div></div>
    <div class="kp">
      <div class="kcard reveal">
        <div class="k">BLACKPINK / 2017</div>
        <div class="n"><span class="cnt" data-to="125.6" data-dec="1">125.6</span>M</div>
        <h3>"Sure Thing" cover</h3>
        <p>BLACKPINK's cover of Miguel's "Sure Thing," on BLACKPINK's own channel. A Vietnamese fan-subtitled version alone has 209,577 views.</p>
        <div class="vid" data-id="_7TMluHVx4Y"><img loading="lazy" src="https://i.ytimg.com/vi/_7TMluHVx4Y/hqdefault.jpg" alt="BLACKPINK Sure Thing cover" /><div class="pl"><span></span></div></div>
      </div>
      <div class="kcard reveal">
        <div class="k">j-hope / 2025</div>
        <div class="n"><span class="cnt" data-to="56.7" data-dec="1">56.7</span>M</div>
        <h3>"Sweet Dreams" official MV</h3>
        <p>Views on HYBE LABELS, with 152,000+ comments. The song has 86.7M YouTube views across official uploads and 470,000+ TikTok creations.</p>
        <div class="vid" data-id="kW1e8NtdW90"><img loading="lazy" src="https://i.ytimg.com/vi/kW1e8NtdW90/hqdefault.jpg" alt="Sweet Dreams official MV" /><div class="pl"><span></span></div></div>
      </div>
      <div class="kcard reveal">
        <div class="k">Live together / 2025</div>
        <div class="n"><span class="cnt" data-to="3.2" data-dec="1">3.2</span>M</div>
        <h3>Tonight Show performance</h3>
        <p>j-hope and Miguel performing "Sweet Dreams" on The Tonight Show.</p>
        <div class="vid" data-id="j1DTIaDJy4I"><img loading="lazy" src="https://i.ytimg.com/vi/j1DTIaDJy4I/hqdefault.jpg" alt="Tonight Show performance" /><div class="pl"><span></span></div></div>
      </div>
    </div>
    <div class="callout reveal"><p>When Miguel's music reaches a K-pop audience, <b>Vietnam answers</b>: a number one for "Sweet Dreams" and nearly a decade of Vietnamese-subtitled uploads of BLACKPINK's "Sure Thing."</p></div>
  </section>

  <!-- 04 -->
  <section class="sec wrap" id="s4">
    <div class="sec-head reveal"><div class="num">04</div><div><h2>Vietnamese Fan Content</h2><p class="lead">"Vietsub" videos are fan-made uploads that subtitle a song in Vietnamese. Fans have been making them for Miguel since 2017, and the most recent one went up <b>within weeks of "damned"</b> in July 2026.</p></div></div>
    <div class="vs-top">
      <div class="st reveal"><div class="n"><span class="cnt" data-to="22">22</span></div><span class="l">Fan-made Vietsub uploads found</span></div>
      <div class="st reveal"><div class="n"><span class="cnt" data-to="356">356</span>K</div><span class="l">Combined views</span></div>
      <div class="st reveal"><div class="n">9 YRS</div><span class="l">Uploads in nine of the last ten years</span></div>
    </div>
    <div class="years reveal" id="years"></div>
    <div class="vs-grid" id="vsGrid"></div>
  </section>

  <!-- 06 -->
  <section class="sec wrap" id="s5">
    <div class="sec-head reveal"><div class="num">05</div><div><h2>Southeast Asia Reach</h2><p class="lead">Vietnam sits inside one of Miguel's strongest regions in the world. <b>9.4 million people</b> stream him on Spotify every month across the Philippines, Malaysia, Indonesia, Singapore and Thailand, and the Philippines is his number two market in the world.</p></div></div>
    <div class="sea">
      <div class="radar reveal" id="radar">
        <svg viewBox="0 0 600 612" id="radarSvg"></svg>
        <div class="lg">Top Spotify cities, monthly listeners. Positions approximate.</div>
      </div>
      <div class="lst" id="mkList"></div>
    </div>
  </section>

  <!-- 07 -->
  <section class="sec wrap" id="s6">
    <div class="sec-head reveal"><div class="num">06</div><div><h2>Sources and Method</h2><p class="lead">Every figure on this page comes from live platform data pulled on November 30, 2026.</p></div></div>
    <div class="method">
      <div class="mbox reveal"><h3>Charts and streaming</h3><ul><li>Chart positions from Spotify, Apple Music, iTunes and Shazam country charts, via Chartmetric.</li><li>Spotify monthly listeners by country and city as of November 28, 2026.</li><li>Apple Music and iTunes positions are genre charts where marked. The Spotify Top 50 is the all-genre chart.</li></ul></div>
      <div class="mbox reveal"><h3>Fan activity</h3><ul><li>Vietsub uploads found by YouTube search for Vietnamese-subtitled versions of Miguel songs and features.</li><li>View counts as of November 30, 2026. Official artist and label uploads are excluded from the Vietsub count.</li></ul></div>
      <div class="mbox reveal"><h3>Platform coverage</h3><p>Vietnam listens heavily on YouTube and on local services such as Zing MP3 and NhacCuaTui, which third-party tools don't index. <b>Spotify and Apple figures here understate the market.</b> Country-level views and listeners from Miguel's own YouTube Studio, Spotify for Artists and Apple Music for Artists dashboards complete the picture.</p></div>
      <div class="mbox reveal"><h3>Global context</h3><p><b>36.5M</b> monthly Spotify listeners, <b>2.64B</b> YouTube channel views, <b>2.42M</b> YouTube subscribers and <b>4.8M</b> Instagram followers.</p></div>
    </div>
  </section>

  <footer class="wrap">
    <div class="ft">
      <div><img class="cc-logo" src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control Digital" /><p class="fn">Prepared by Crowd Control Digital for Red Light Management. Figures current as of November 30, 2026 and will drift.</p></div>
      <a class="mail" href="mailto:hello@crowdcontroldigital.com">hello@crowdcontroldigital.com</a>
    </div>
  </footer>
</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script>
var RACE=[["Vietnam",1,1],["Thailand",1,0],["Kazakhstan",2,0],["South Korea",8,0],["Taiwan",20,0],["Singapore",22,0],["Global",24,0],["Malaysia",31,0],["Hong Kong",37,0]];
var TL=[
 {y:"2022",m:"May",s:"Don't Forget My Love",d:"with Diplo. 541 days on the Apple Music Vietnam Dance chart.",pk:11,pl:"Apple Music VN Dance"},
 {y:"2023",m:"Feb",s:"Sure Thing (Sped Up)",d:"The TikTok-era revival. 83 days on Apple Music Vietnam R&B, also #72 on iTunes Vietnam R&B.",pk:75,pl:"Apple Music VN R&B"},
 {y:"2023",m:"May",s:"Give It To Me",d:"Charted on Apple Music Vietnam R&B.",pk:56,pl:"Apple Music VN R&B"},
 {y:"2023",m:"Aug",s:"Number 9 (feat. Lil Yachty)",d:"Six days on Apple Music Vietnam R&B. \\"JEANS\\" with Jessie Reyez charted the same month.",pk:153,pl:"Apple Music VN R&B"},
 {y:"2024",m:"Nov",s:"Adorn (Remix)",d:"An amapiano remix of his signature song charted in Vietnam.",pk:88,pl:"Apple Music VN Amapiano"},
 {y:"2025",m:"Mar",s:"Sweet Dreams (feat. Miguel)",d:"Number one on Spotify's all-genre daily Top 50 in Vietnam. 106 days on Apple Music Vietnam K-Pop.",pk:1,pl:"Spotify Top 50 VN",top:1},
 {y:"2025",m:"Oct",s:"Weekend (feat. Miguel)",d:"Mac Miller's \\"Weekend\\" featuring Miguel returned to iTunes Vietnam.",pk:60,pl:"iTunes VN Hip-Hop"},
 {y:"2026",m:"Jul",s:"Sure Thing (Sped Up)",d:"Back again three years later, reaching the top 10 of iTunes Vietnam R&B.",pk:10,pl:"iTunes VN R&B"},
 {y:"2026",m:"Aug",s:"Don't Forget My Love (John Summit Remix)",d:"Top 25 on iTunes Vietnam Dance.",pk:25,pl:"iTunes VN Dance"},
 {y:"2026",m:"Nov",s:"Sweet Dreams (feat. Miguel)",d:"Re-entered iTunes Vietnam K-Pop this week, twenty months after release.",pk:14,pl:"iTunes VN K-Pop"}
];
var VS=[{"t": "[VIETSUB] SURE THING (Miguel) BLACKPINK COVER", "c": "Bandina Official", "y": 2017, "v": 209577, "id": "RIPcE-DFhVI"}, {"t": "[Lyrics + Vietsub] Sure Thing (sped up)", "c": "Thynnaxi", "y": 2023, "v": 64278, "id": "o_KnaiXdI5k"}, {"t": "[Vietsub + Lyrics] Sure Thing", "c": "Tasty Baby.", "y": 2023, "v": 25581, "id": "soIQ6NXTkOA"}, {"t": "[Vietsub+Kara] BLACKPINK 'SURE THING (Miguel)' COVER", "c": "PinkPunkVN Subteam", "y": 2019, "v": 22642, "id": "m20DEWFBEOY"}, {"t": "[VIETSUB+LYRICS] Kygo, Miguel: Remind Me to Forget", "c": "By.Quieen", "y": 2019, "v": 11413, "id": "qvvOM08PKDk"}, {"t": "Vietsub: Sure Thing, BLACKPINK", "c": "Double V", "y": 2018, "v": 6079, "id": "N6Z7IBUIz4I"}, {"t": "Sure Thing (Speed Up Remix) [Vietsub]", "c": "H*N MUSIC", "y": 2023, "v": 4146, "id": "9sgHtMzvsL8"}, {"t": "[Vietsub] Sure Thing (Miguel), Âu Dương Na Na cover", "c": "Nabi's Planet", "y": 2019, "v": 3561, "id": "8hkKgfkYRjE"}, {"t": "Vietsub: j-hope, Sweet Dreams (feat. Miguel) Lyric Video", "c": "kpopuni", "y": 2025, "v": 3066, "id": "LnflJDalD1k"}, {"t": "Remind Me to Forget, Kygo ft. Miguel (vietsub)", "c": "Just a random guy", "y": 2018, "v": 1314, "id": "oDWgQkWGRzA"}, {"t": "Sweet Dreams (Lyrics + Vietsub), j-hope ft. Miguel", "c": "Les extraits", "y": 2025, "v": 1028, "id": "LdS1soaId3U"}, {"t": "vietsub: j-hope (feat. Miguel), Sweet Dreams", "c": "bnartx", "y": 2025, "v": 670, "id": "zs79lUOomE8"}, {"t": "[Lyrics + Vietsub] damned, Miguel", "c": "not ur mr.perfect", "y": 2026, "v": 639, "id": "UFlUBsxatV0"}, {"t": "[Lyrics + Vietsub] Remind Me To Forget, Kygo ft. Miguel", "c": "Siroro", "y": 2019, "v": 583, "id": "-lphGAtW2TM"}, {"t": "Caramelo Duro, Miguel [Vietsub]", "c": "Namaiハッピー", "y": 2021, "v": 298, "id": "eYaOMlhijlM"}, {"t": "Beautiful (Lyrics + Vietsub), Mariah Carey ft. Miguel", "c": "Les extraits", "y": 2023, "v": 251, "id": "4yJFXPGbHsw"}, {"t": "Sky Walker ft. Travis Scott (Lyrics + Vietsub)", "c": "Cloudy Melody", "y": 2024, "v": 138, "id": "iidcWzE_XFY"}, {"t": "j-hope ft. Miguel, Sweet Dreams (vietsub)", "c": "mèo nhỏ và quýt vàng", "y": 2025, "v": 126, "id": "Qd78kVD4tgQ"}, {"t": "[Lyrics, Vietsub] Sweet Dreams, j-hope and Miguel", "c": "Oli", "y": 2025, "v": 97, "id": "YgtXxwsEURw"}, {"t": "Remind Me To Forget, Kygo feat. Miguel (Lyrics + Vietsub)", "c": "Quang Lân Đỗ", "y": 2020, "v": 79, "id": "JRfSesc_eHc"}, {"t": "[VIETSUB] BLACKPINK, 'SURE THING (Miguel)' COVER", "c": "Peachminusone Team", "y": 2017, "v": 55, "id": "dqahisdi4bQ"}, {"t": "Sweet Dream by j-hope feat. Miguel (vietsub and engsub)", "c": "chayxixavia", "y": 2025, "v": 50, "id": "pygx74P5OH4"}];
var CM={quotes:[],byVideo:[],ringPct:0};
var MK=[["Philippines",6924333,"#2 market worldwide"],["Malaysia",1067213,"Top 10 market worldwide"],["Indonesia",917691,"Spotify monthly listeners"],["Singapore",225718,"Spotify monthly listeners"],["Thailand",224396,"Spotify monthly listeners"]];
var CITIES=[["Quezon City",426897,121.04,14.68,"t"],["Jakarta",228898,106.85,-6.21,"t"],["Bangkok",215931,100.50,13.76,"t"],["Singapore",213040,103.82,1.35,"r"],["Kuala Lumpur",198227,101.69,3.14,"l"],["Taipei",193856,121.56,25.03,"t"]];

(function(){
  var PASS="CAOS", body=document.body, gate=document.getElementById('gate');
  var form=document.getElementById('gateForm'), input=document.getElementById('gateInput'), err=document.getElementById('gateErr');
  function fmt(n){return n.toLocaleString('en-US');}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  /* build DOM */
  var rr=document.getElementById('raceRows');
  RACE.forEach(function(r){rr.insertAdjacentHTML('beforeend','<div class="rrow'+(r[2]?' vn':'')+'"><span class="c">'+r[0]+'</span><div class="t"><div class="f" data-w="'+((51-r[1])/50*100).toFixed(1)+'"></div></div><span class="v">#'+r[1]+'</span></div>');});
  var lad=document.getElementById('ladder'); for(var i=0;i<50;i++){lad.insertAdjacentHTML('beforeend','<i></i>');} lad.insertAdjacentHTML('beforeend','<span class="dot" id="ladDot" style="bottom:0"></span>');
  var tt=document.getElementById('tlTrack');
  TL.forEach(function(e){tt.insertAdjacentHTML('beforeend','<div class="ev'+(e.top?' top':'')+'"><div class="yr">'+e.y+'<small>'+e.m.toUpperCase()+'</small></div><div class="card"><div><div class="song">'+esc(e.s)+'</div><div class="meta">'+esc(e.d)+'</div></div><div class="pk"><div class="n"><span class="hash">#</span>'+e.pk+'</div><span class="l">'+esc(e.pl)+'</span></div></div></div>');});
  var yc={}; VS.forEach(function(v){yc[v.y]=(yc[v.y]||0)+1;}); var ymax=0; for(var y=2017;y<=2026;y++){ymax=Math.max(ymax,yc[y]||0);}
  var yh=document.getElementById('years'); for(var y=2017;y<=2026;y++){var c=yc[y]||0;yh.insertAdjacentHTML('beforeend','<div class="y'+(y>=2025?' hot':'')+'"><div class="b" data-h="'+(c/ymax*100).toFixed(0)+'" title="'+c+' uploads"></div><div class="lb">'+y+'</div></div>');}
  var vg=document.getElementById('vsGrid');
  VS.forEach(function(v){vg.insertAdjacentHTML('beforeend','<a class="vs" href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener"><div class="tt">'+esc(v.t)+'</div><div class="ch">'+esc(v.c)+'</div><div class="row"><span class="vw">'+fmt(v.v)+' views</span><span class="yr">'+v.y+'</span></div></a>');});
  var mq=document.getElementById('marq');
  if(CM.quotes&&CM.quotes.length){
    var half=Math.ceil(CM.quotes.length/2), rows=[CM.quotes.slice(0,half),CM.quotes.slice(half)];
    rows.forEach(function(r,ix){var h='';r.concat(r).forEach(function(q){h+='<div class="q"><div class="tx">'+esc(q.t)+'</div><span class="on">'+esc(q.on)+'</span></div>';});mq.insertAdjacentHTML('beforeend','<div class="marq-row'+(ix?' r2':'')+'">'+h+'</div>');});
  }
  var cb=document.getElementById('cmBreak');
  (CM.byVideo||[]).forEach(function(b){cb.insertAdjacentHTML('beforeend','<div class="cbr"><span class="c">'+esc(b.t)+'</span><div class="t"><div class="f" data-w="'+b.w+'"></div></div><span class="v">'+b.n+'</span></div>');});
  var ml=document.getElementById('mkList'), tot=MK.reduce(function(a,m){return a+m[1];},0), mmax=MK[0][1];
  ml.insertAdjacentHTML('beforeend','<div class="mk tot reveal"><div class="top"><span class="nm">Southeast Asia</span><span class="vl"><span class="cnt" data-to="'+(tot/1e6).toFixed(2)+'" data-dec="2">'+(tot/1e6).toFixed(2)+'</span>M</span></div><div class="sub">Monthly Spotify listeners, five markets</div></div>');
  MK.forEach(function(m){ml.insertAdjacentHTML('beforeend','<div class="mk reveal"><div class="top"><span class="nm">'+m[0]+'</span><span class="vl">'+(m[1]>=1e6?(m[1]/1e6).toFixed(2)+'M':Math.round(m[1]/1e3)+'K')+'</span></div><div class="sub">'+m[2]+'</div><div class="t"><div class="f" data-w="'+(m[1]/mmax*100).toFixed(1)+'"></div></div></div>');});
  // radar map: lon 95..125, lat -9..27
  var sv=document.getElementById('radarSvg'), W=600,H=612, X=function(lon){return 40+(lon-95)/(125-95)*(W-80);}, Y=function(lat){return 30+(27-lat)/(27+9)*(H-60);};
  var g='';
  for(var lo=95;lo<=125;lo+=5){g+='<line x1="'+X(lo)+'" y1="20" x2="'+X(lo)+'" y2="'+(H-20)+'" stroke="#1c1c1c" stroke-width="1"/>';}
  for(var la=-5;la<=25;la+=5){g+='<line x1="20" y1="'+Y(la)+'" x2="'+(W-20)+'" y2="'+Y(la)+'" stroke="#1c1c1c" stroke-width="1"/>';}
  [1,2,3,4].forEach(function(k){g+='<circle cx="'+X(106.3)+'" cy="'+Y(13.5)+'" r="'+(k*68)+'" fill="none" stroke="#202020" stroke-dasharray="2 6"/>';});
  g+='<g id="sweep"><path d="M'+X(106.3)+' '+Y(13.5)+' L'+(X(106.3)+300)+' '+Y(13.5)+' A300 300 0 0 0 '+(X(106.3)+300*Math.cos(-0.5))+' '+(Y(13.5)+300*Math.sin(-0.5))+' Z" fill="url(#sw)" opacity=".5"/></g>';
  g='<defs><linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FD3737" stop-opacity="0"/><stop offset="1" stop-color="#FD3737" stop-opacity=".35"/></linearGradient></defs>'+g;
  // Vietnam markers
  [["HANOI",105.85,21.03],["HO CHI MINH CITY",106.70,10.78]].forEach(function(c){var x=X(c[1]),y=Y(c[2]);g+='<g class="vnm"><circle cx="'+x+'" cy="'+y+'" r="7" fill="none" stroke="#FAFAFA" stroke-width="1.5"/><circle cx="'+x+'" cy="'+y+'" r="2.5" fill="#FAFAFA"/><text x="'+(x+14)+'" y="'+(y+4)+'" fill="#FAFAFA" font-family="Geist Mono,monospace" font-size="11" letter-spacing="2">'+c[0]+'</text></g>';});
  var cmax=CITIES[0][1];
  CITIES.forEach(function(c){var x=X(c[2]),y=Y(c[3]),r=8+Math.sqrt(c[1]/cmax)*22;var lx=x,ly=y-r-8,vx=x,vy=y+r+16,an='middle';if(c[4]==='l'){lx=x-r-10;ly=y-2;vx=x-r-10;vy=y+14;an='end';}if(c[4]==='r'){lx=x+r+10;ly=y-2;vx=x+r+10;vy=y+14;an='start';}
    g+='<g class="city"><circle class="pulse" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="#FD3737" stroke-width="1.2" style="animation-delay:'+(Math.random()*2).toFixed(2)+'s"/><circle class="cdot" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="rgba(253,55,55,.22)" stroke="#FD3737" stroke-width="1"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="#FD3737"/><text x="'+lx+'" y="'+ly+'" text-anchor="'+an+'" fill="rgba(255,255,255,.75)" font-family="Geist Mono,monospace" font-size="10.5" letter-spacing="1.5">'+c[0].toUpperCase()+'</text><text x="'+vx+'" y="'+vy+'" text-anchor="'+an+'" fill="#FAFAFA" font-family="Work Sans,sans-serif" font-weight="600" font-size="13">'+Math.round(c[1]/1000)+'K</text></g>';});
  sv.innerHTML=g;

  /* video embeds */
  document.querySelectorAll('.vid').forEach(function(b){b.addEventListener('click',function(){if(b.querySelector('iframe'))return;b.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.getAttribute('data-id')+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';});});

  /* animations */
  var hasG=typeof gsap!=='undefined';
  function countUp(el){var to=parseFloat(el.getAttribute('data-to')),from=parseFloat(el.getAttribute('data-from')||0),dec=parseInt(el.getAttribute('data-dec')||0,10);if(!hasG){el.textContent=dec?to.toFixed(dec):fmt(to);return;}var o={v:from};gsap.to(o,{v:to,duration:from>to?1.6:1.8,ease:'power3.out',onUpdate:function(){el.textContent=dec?o.v.toFixed(dec):fmt(Math.round(o.v));}});}
  function intro(){
    if(!hasG){document.querySelectorAll('.reveal').forEach(function(e){e.style.opacity=1;e.style.transform='none';});return;}
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo('#coverBg',{scale:1.18,opacity:0},{scale:1.04,opacity:1,duration:2.6,ease:'power2.out'});
    gsap.to('#coverBg',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.cover',start:'top top',end:'bottom top',scrub:true}});
    gsap.from('.cw',{yPercent:110,duration:1.2,ease:'power4.out',delay:.25});
    gsap.from('.cw2',{yPercent:120,duration:1,ease:'power4.out',delay:.6});
    gsap.from('.cs',{opacity:0,y:20,duration:.9,stagger:.12,delay:.9,ease:'power2.out'});
    gsap.from('.kpi',{opacity:0,y:30,duration:.9,stagger:.1,delay:1.1,ease:'power3.out',onStart:function(){document.querySelectorAll('.kpi .cnt').forEach(countUp);}});
    gsap.utils.toArray('.reveal').forEach(function(el){gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'},onComplete:function(){},onStart:function(){el.querySelectorAll('.cnt').forEach(countUp);}});});
    // climb
    ScrollTrigger.create({trigger:'#climb',start:'top 70%',once:true,onEnter:function(){var o={v:50};gsap.to(o,{v:1,duration:2.4,ease:'expo.inOut',onUpdate:function(){document.getElementById('climbN').textContent=Math.round(o.v);document.getElementById('ladDot').style.bottom=((50-o.v)/49*100)+'%';}});}});
    ScrollTrigger.create({trigger:'#race',start:'top 80%',once:true,onEnter:function(){gsap.utils.toArray('#raceRows .f').forEach(function(f,i){gsap.to(f,{width:f.getAttribute('data-w')+'%',duration:1.3,delay:i*.08,ease:'power3.out'});});}});
    // timeline
    gsap.to('#tlFill',{height:'calc(100% - 12px)',ease:'none',scrollTrigger:{trigger:'#tlTrack',start:'top 65%',end:'bottom 65%',scrub:true}});
    gsap.utils.toArray('.ev').forEach(function(ev){ScrollTrigger.create({trigger:ev,start:'top 66%',onEnter:function(){ev.classList.add('lit');},onLeaveBack:function(){ev.classList.remove('lit');}});gsap.from(ev.querySelector('.card'),{x:40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:ev,start:'top 85%'}});});
    ScrollTrigger.create({trigger:'#years',start:'top 85%',once:true,onEnter:function(){gsap.utils.toArray('#years .b').forEach(function(b,i){gsap.to(b,{height:b.getAttribute('data-h')+'%',duration:1,delay:i*.06,ease:'power3.out'});});}});
    gsap.from('.vs',{opacity:0,y:24,duration:.6,stagger:.04,ease:'power2.out',scrollTrigger:{trigger:'#vsGrid',start:'top 85%'}});
    ScrollTrigger.create({trigger:'.ring',start:'top 80%',once:true,onEnter:function(){var arc=document.getElementById('ringArc');gsap.to(arc,{strokeDashoffset:578*(1-Math.min(1,CM.ringPct/100)),duration:2,ease:'power3.out'});gsap.utils.toArray('#cmBreak .f').forEach(function(f,i){gsap.to(f,{width:f.getAttribute('data-w')+'%',duration:1.2,delay:.3+i*.1,ease:'power3.out'});});}});
    ScrollTrigger.create({trigger:'#mkList',start:'top 80%',once:true,onEnter:function(){gsap.utils.toArray('#mkList .f').forEach(function(f,i){gsap.to(f,{width:f.getAttribute('data-w')+'%',duration:1.3,delay:i*.1,ease:'power3.out'});});}});
    gsap.from('#radarSvg .city',{opacity:0,scale:0,transformOrigin:'center',transformBox:'fill-box',duration:.8,stagger:.15,ease:'back.out(2)',scrollTrigger:{trigger:'#radar',start:'top 75%'}});
    gsap.to('#sweep',{rotation:360,svgOrigin:X(106.3)+' '+Y(13.5),duration:9,repeat:-1,ease:'none'});
    // progress + nav
    ScrollTrigger.create({start:0,end:'max',onUpdate:function(s){document.getElementById('prog').style.width=(s.progress*100)+'%';}});
    document.querySelectorAll('#nbJump a').forEach(function(a){var t=document.querySelector(a.getAttribute('href'));ScrollTrigger.create({trigger:t,start:'top 50%',end:'bottom 50%',onToggle:function(s){if(s.isActive){document.querySelectorAll('#nbJump a').forEach(function(x){x.classList.remove('on');});a.classList.add('on');}}});});
  }
  function unlock(){gate.classList.add('open');body.classList.remove('locked');body.classList.add('unlocked');try{sessionStorage.setItem('mvn','1');}catch(e){}setTimeout(function(){gate.style.display='none';intro();if(hasG)ScrollTrigger.refresh();},450);}
  form.addEventListener('submit',function(e){e.preventDefault();if((input.value||'').trim().toUpperCase()===PASS){unlock();}else{err.classList.add('show');input.value='';setTimeout(function(){err.classList.remove('show');},1800);}});
  try{if(sessionStorage.getItem('mvn')==='1'){unlock();}}catch(e){}
})();
</script>
</body>
</html>
`;

export function GET() {
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
