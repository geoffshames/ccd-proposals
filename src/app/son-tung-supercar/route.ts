export const dynamic = "force-static";

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Son Tung M-TP SUPERCAR Dark Ads vs UGC Test | Crowd Control Digital</title>
<meta name="description" content="Paid test plan for SUPERCAR in the US, Australia and Canada, prepared for ISO Entertainment." />
<meta name="robots" content="noindex, nofollow" />
<meta property="og:title" content="Son Tung M-TP SUPERCAR Dark Ads vs UGC Test" />
<meta property="og:description" content="Prepared by Crowd Control Digital." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://proposal.crowdcontroldigital.com/son-tung-supercar" />
<meta property="og:image" content="https://proposal.crowdcontroldigital.com/images/son-tung-supercar/og.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  @font-face{ font-family:N27; src:url('/brand/N27-Bold.otf') format('opentype'); font-weight:700;font-style:normal;font-display:swap; }
  :root{
    --bg:#0A0A0A; --card:#1A1A1A; --card-2:#141414; --elevated:#111111;
    --accent:#FD3737; --accent-dim:rgba(253,55,55,.10);
    --ink:#FAFAFA; --secondary:#777; --muted:rgba(255,255,255,.55);
    --line:#1e1e1e; --line-2:#2a2a2a; --line-hover:#333;
    --success:#FAFAFA; --warning:#FD3737; --gold:#FAFAFA;
    --fh:'N27','Work Sans',sans-serif; --fs:'Work Sans',system-ui,-apple-system,sans-serif;
    --fm:'Geist Mono',ui-monospace,SFMono-Regular,Menlo,monospace; --max:1200px;
  }
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--fs);font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
  body.locked{overflow:hidden;height:100vh}
  a{color:inherit;text-decoration:none}
  h1,h2,h3,h4{font-family:var(--fh);font-weight:700;text-transform:uppercase;letter-spacing:-.01em;margin:0;line-height:1.03}
  ::selection{background:rgba(253,55,55,.25);color:#fff}
  *{scrollbar-width:thin;scrollbar-color:#1a1a1a transparent}
  .tex,.noise,.glow{position:fixed;inset:0;pointer-events:none;z-index:0}
  .tex{background-image:linear-gradient(rgba(51,51,51,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(51,51,51,.08) 1px,transparent 1px);background-size:80px 80px}
  .glow{background:radial-gradient(120% 75% at 50% -8%, rgba(253,55,55,.10), transparent 58%)}
  .mono{font-family:var(--fm);text-transform:uppercase;letter-spacing:.22em;font-size:11px;color:var(--muted)}
  .mono.dim{color:rgba(255,255,255,.42);font-size:10px}
  .accent{color:var(--accent)}
  .bar{height:2px;width:64px;background:var(--accent)}
  .wrap{max-width:var(--max);margin:0 auto;padding:0 28px}

  /* gate */
  .gate{position:fixed;inset:0;z-index:90;display:flex;flex-direction:column;justify-content:space-between;padding:40px clamp(24px,6vw,90px);background:var(--bg);transition:opacity .6s ease, visibility .6s ease}
  .gate.open{opacity:0;visibility:hidden}
  .gate-row{display:flex;justify-content:space-between;gap:12px}
  .gate-center{flex:1;display:flex;flex-direction:column;justify-content:center;max-width:820px}
  .gate-title{font-family:var(--fh);font-size:clamp(3.4rem,13vw,10rem);line-height:.9;letter-spacing:-.02em;color:var(--ink)}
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

  .shell{position:relative;z-index:1;opacity:0;transition:opacity .8s ease}
  body.unlocked .shell{opacity:1}

  /* cover */
  .cover{position:relative;min-height:88vh;display:flex;flex-direction:column;justify-content:space-between;padding:80px clamp(24px,5vw,96px) 56px;max-width:1340px;margin:0 auto;overflow:hidden}
  .cover-hero{position:absolute;inset:0;z-index:0;pointer-events:none}
  .cover-hero::before{content:"";position:absolute;inset:0;filter:grayscale(.4) contrast(1.05) brightness(.92);opacity:.30;-webkit-mask-image:linear-gradient(90deg,transparent 0%,transparent 34%,rgba(0,0,0,.55) 64%,#000 100%);mask-image:linear-gradient(90deg,transparent 0%,transparent 34%,rgba(0,0,0,.55) 64%,#000 100%)}
  .cover-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,var(--bg) 0%,transparent 20%,transparent 60%,var(--bg) 100%),radial-gradient(120% 85% at 82% 42%,rgba(253,55,55,.12),transparent 60%)}
  .cover-top,.cover-mid,.cover-foot{position:relative;z-index:1}
  @media(max-width:700px){.cover-hero::before{opacity:.18}}
  .cover-top{display:flex;justify-content:space-between;gap:18px}
  .cover-mid{flex:1;display:flex;flex-direction:column;justify-content:center;padding:44px 0}
  .cover-title{font-family:var(--fh);font-size:clamp(3.2rem,12vw,10.5rem);line-height:.9;letter-spacing:-.02em}
  .cover-title .sm{display:block;font-size:clamp(1.1rem,3vw,2.1rem);color:var(--accent);letter-spacing:.02em;margin-top:10px}
  .cover-subwrap{margin-top:28px;max-width:820px}
  .cover-subwrap .bar{margin-bottom:22px}
  .cover-sub{font-family:var(--fh);text-transform:none;font-weight:700;font-size:clamp(1.35rem,2.6vw,2.05rem);line-height:1.14;letter-spacing:-.01em;margin:0}
  .cover-foot{display:grid;grid-template-columns:1fr 1fr;gap:24px;max-width:820px;margin-top:34px}
  .cover-foot .cv{font-size:15px;color:var(--ink);margin-top:7px}

  /* nav */
  .navbar{position:sticky;top:0;z-index:40;background:rgba(10,10,10,.85);backdrop-filter:blur(14px);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
  .navbar-in{max-width:var(--max);margin:0 auto;padding:12px 28px;display:flex;align-items:center;gap:18px;flex-wrap:wrap}
  .nb-brand{font-family:var(--fh);text-transform:uppercase;letter-spacing:.02em;font-size:15px}
  .nb-filters{display:flex;gap:8px;flex-wrap:wrap;margin-left:auto}
  .chip{background:transparent;border:1px solid var(--line-2);color:var(--muted);font-family:var(--fm);font-size:11px;text-transform:uppercase;letter-spacing:.12em;padding:8px 13px;cursor:pointer;transition:all .2s}
  .chip:hover{border-color:var(--line-hover);color:var(--ink)}
  .chip.active{background:var(--accent);border-color:var(--accent);color:#fff}

  /* context */
  .ctx{padding:56px 0 8px}
  .ctx h2{font-size:clamp(1.5rem,3vw,2.1rem);margin-bottom:14px}
  .ctx .lead{color:var(--ink);font-size:18px;max-width:820px;margin:0 0 26px}
  .ctx .lead b{color:var(--accent)}
  .ctx-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
  .ctx-card{background:var(--card-2);border:1px solid var(--line-2);padding:20px 20px 22px}
  .ctx-card .k{font-family:var(--fm);text-transform:uppercase;letter-spacing:.14em;font-size:10px;color:var(--accent)}
  .ctx-card p{margin:8px 0 0;color:var(--muted);font-size:14.5px;line-height:1.55}
  .ctx-card p b{color:var(--ink)}
  .rule-line{margin:34px 0 0;border-top:1px solid var(--line-2);padding-top:16px;color:var(--muted);font-size:14px}
  .rule-line b{color:var(--ink)}

  /* section head */
  .sec{padding:52px 0 8px}
  .sec-head{display:flex;flex-direction:column;gap:8px;margin-bottom:26px}
  .sec-head .row{display:flex;align-items:center;gap:16px}
  .sec-head .num{font-family:var(--fm);font-size:13px;color:var(--accent);letter-spacing:.14em}
  .sec-head .ln{flex:1;height:1px;background:var(--line-2)}
  .sec-head h2{font-size:clamp(1.7rem,3.4vw,2.4rem)}
  .sec-head .desc{color:var(--muted);font-size:15.5px;max-width:820px;margin:4px 0 0}

  /* cards */
  .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
  @media(max-width:900px){.grid{grid-template-columns:1fr}.ctx-grid{grid-template-columns:1fr}}
  .card{background:var(--card);border:1px solid var(--line-2);padding:22px 22px 24px;display:flex;flex-direction:column;transition:border-color .3s,transform .3s,box-shadow .3s}
  .card:hover{border-color:rgba(253,55,55,.5);transform:translateY(-2px);box-shadow:0 10px 30px rgba(253,55,55,.07),0 2px 8px rgba(0,0,0,.4)}
  .card.hide{display:none}
  .card-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
  .play-num{font-family:var(--fm);font-size:12px;color:var(--secondary);letter-spacing:.14em}
  .lane-pill{font-family:var(--fm);font-size:9.5px;text-transform:uppercase;letter-spacing:.13em;padding:5px 9px;border:1px solid}
  .lane-catalog{color:var(--accent);border-color:rgba(253,55,55,.4);background:var(--accent-dim)}
  .lane-format{color:var(--gold);border-color:rgba(233,196,106,.35);background:rgba(233,196,106,.08)}
  .play-title{font-size:1.28rem;margin-bottom:8px;text-transform:none;letter-spacing:-.01em}
  .play-sub{font-size:13.5px;color:var(--muted);margin:0 0 16px}
  .play-sub b{color:var(--ink)}

  /* embed */
  .embed{position:relative;background:#000;border:1px solid var(--line-2);border-radius:2px;min-height:170px;display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:16px}
  .embed.loaded{display:block;min-height:0;border:0;background:transparent;overflow:visible}
  .embed-btn{background:rgba(253,55,55,.12);border:1px solid rgba(253,55,55,.5);color:#fff;font-family:var(--fm);font-size:12px;text-transform:uppercase;letter-spacing:.12em;padding:12px 18px;cursor:pointer;transition:background .2s;display:inline-flex;align-items:center;gap:9px}
  .embed-btn:hover{background:rgba(253,55,55,.24)}
  .embed-meta{position:absolute;bottom:8px;left:10px;font-family:var(--fm);font-size:9.5px;letter-spacing:.1em;color:var(--muted);text-transform:uppercase}
  .embed iframe{display:block;width:100%;max-width:325px;height:750px;margin:0 auto;border:0;background:#000;border-radius:2px}
  @media(max-width:360px){.embed iframe{height:720px}}

  /* teardown */
  .tear{display:flex;flex-direction:column;gap:12px;margin-bottom:16px}
  .tblock .tl{font-family:var(--fm);font-size:10px;text-transform:uppercase;letter-spacing:.14em;color:var(--secondary);display:block;margin-bottom:3px}
  .tblock p{margin:0;font-size:14.5px;color:var(--ink);line-height:1.52}
  .tblock.why p{color:var(--muted)}

  .mig{margin-top:auto;background:var(--card-2);border-left:2px solid var(--accent);padding:14px 16px}
  .mig .ml{font-family:var(--fm);font-size:10px;text-transform:uppercase;letter-spacing:.14em;color:var(--accent);display:block;margin-bottom:5px}
  .mig p{margin:0;font-size:14.5px;color:var(--ink);line-height:1.54}
  .card-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px}
  .also{font-size:12.5px;color:var(--secondary)}
  .also a{color:var(--muted);border-bottom:1px solid var(--line-hover)}
  .src{font-family:var(--fm);font-size:10.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted)}
  .src:hover{color:var(--accent)}

  /* slate */
  .slate{background:var(--card-2);border:1px solid var(--line-2);padding:30px clamp(20px,4vw,40px);margin-top:8px}
  .slate h3{font-size:1.5rem;text-transform:none;letter-spacing:-.01em;margin-bottom:6px}
  .slate .sd{color:var(--muted);font-size:15px;margin:0 0 22px;max-width:760px}
  .slate-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
  @media(max-width:900px){.slate-grid{grid-template-columns:1fr}}
  .sl{background:var(--card);border:1px solid var(--line-2);padding:18px}
  .sl .k{font-family:var(--fm);font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--accent)}
  .sl ul{margin:10px 0 0;padding-left:16px}
  .sl li{color:var(--muted);font-size:14px;line-height:1.5;margin-bottom:7px}
  .sl li b{color:var(--ink)}
  .slate .need{margin-top:20px;border-top:1px solid var(--line-2);padding-top:16px;color:var(--ink);font-size:15px}
  .slate .need b{color:var(--accent)}

  /* nav jump links */
  .nb-jump{display:flex;gap:16px;margin-left:18px}
  .nb-jump a{font-family:var(--fm);font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--muted)}
  .nb-jump a:hover{color:var(--accent)}
  @media(max-width:620px){.nb-jump{display:none}}

  /* engagement + data feature */
  .eng-intro{color:var(--ink);font-size:18px;max-width:880px;margin:0 0 24px;line-height:1.55}
  .eng-intro b{color:var(--accent)}
  .statstrip{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0 0 32px}
  @media(max-width:760px){.statstrip{grid-template-columns:repeat(2,1fr)}}
  .stat{background:var(--card-2);border:1px solid var(--line-2);padding:18px 18px}
  .stat .n{font-family:var(--fh);font-size:1.95rem;color:var(--ink);line-height:1}
  .stat .l{font-family:var(--fm);font-size:9.5px;text-transform:uppercase;letter-spacing:.13em;color:var(--secondary);margin-top:8px;display:block}
  .board{margin:0 0 36px}
  .board h3{font-size:1.2rem;text-transform:none;letter-spacing:-.01em;margin-bottom:4px}
  .board .cap{color:var(--muted);font-size:14px;margin:0 0 18px}
  .brow{display:grid;grid-template-columns:220px 1fr 58px;align-items:center;gap:14px;padding:10px 0;border-bottom:1px solid var(--line)}
  .brow .bl{font-size:14px;color:var(--ink)}
  .brow .bl .bn{font-family:var(--fm);font-size:9px;color:var(--secondary);letter-spacing:.06em;margin-left:6px}
  .brow .bt{position:relative;height:22px;background:rgba(255,255,255,.04);border:1px solid var(--line-2)}
  .brow .bf{position:absolute;top:0;bottom:0;left:0;background:linear-gradient(90deg,rgba(253,55,55,.9),rgba(253,55,55,.4))}
  .brow .bv{font-family:var(--fm);font-size:12.5px;color:var(--ink);text-align:right}
  @media(max-width:600px){.brow{grid-template-columns:120px 1fr 46px;gap:8px}.brow .bl .bn{display:none}}
  .tbl-controls{display:flex;gap:8px;margin:0 0 12px;align-items:center}
  .tablewrap{border:1px solid var(--line-2);overflow-x:auto;background:var(--card-2)}
  table.data{width:100%;border-collapse:collapse;font-size:13.5px;min-width:760px}
  table.data th{font-family:var(--fm);font-size:9.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--secondary);text-align:right;padding:12px 12px;border-bottom:1px solid var(--line-2);cursor:pointer;white-space:nowrap;user-select:none;position:sticky;top:0;background:var(--card-2);z-index:2}
  table.data th.l{text-align:left}
  table.data th:hover{color:var(--ink)}
  table.data th.sorted{color:var(--accent)}
  table.data td{padding:11px 12px;border-bottom:1px solid var(--line);text-align:right;white-space:nowrap;color:var(--muted)}
  table.data td.l{text-align:left;color:var(--ink)}
  table.data tr:hover td{background:rgba(255,255,255,.02)}
  table.data td.hi{color:var(--success);font-weight:600}
  table.data td.lo{color:var(--accent);font-weight:600}
  .tbl-note{color:var(--secondary);font-size:12px;margin:12px 0 0;line-height:1.5}
  .principles{margin:36px 0 0;display:grid;gap:12px}
  .pr{background:var(--card);border:1px solid var(--line-2);border-left:2px solid var(--accent);padding:16px 18px}
  .pr .pn{font-family:var(--fm);font-size:10px;letter-spacing:.13em;color:var(--accent);text-transform:uppercase}
  .pr h4{text-transform:none;font-size:1.06rem;letter-spacing:-.01em;margin:5px 0 5px}
  .pr p{margin:0;color:var(--muted);font-size:14.5px;line-height:1.52}
  .pr p b{color:var(--ink)}
  /* methodology */
  .method{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
  @media(max-width:900px){.method{grid-template-columns:1fr 1fr}}
  @media(max-width:600px){.method{grid-template-columns:1fr}}
  .mcard{background:var(--card-2);border:1px solid var(--line-2);padding:20px}
  .mcard .s{font-family:var(--fm);font-size:10px;letter-spacing:.13em;color:var(--accent);text-transform:uppercase}
  .mcard h4{text-transform:none;font-size:1.06rem;letter-spacing:-.01em;margin:7px 0 7px}
  .mcard p{margin:0;color:var(--muted);font-size:14px;line-height:1.55}
  .mcard p b{color:var(--ink)}

  /* react-ready live section */
  .react-momentum{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0 0 28px}
  @media(max-width:760px){.react-momentum{grid-template-columns:repeat(2,1fr)}}
  .rm{background:var(--card-2);border:1px solid var(--line-2);border-left:2px solid var(--accent);padding:15px 16px}
  .rm .rn{font-family:var(--fh);font-size:1.6rem;color:var(--ink);line-height:1}
  .rm .rl{font-family:var(--fm);font-size:9px;text-transform:uppercase;letter-spacing:.12em;color:var(--secondary);margin-top:7px;display:block;line-height:1.4}
  .react-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
  @media(max-width:960px){.react-grid{grid-template-columns:repeat(2,1fr)}}
  @media(max-width:640px){.react-grid{grid-template-columns:1fr}}
  .rplat{font-family:var(--fm);font-size:9px;text-transform:uppercase;letter-spacing:.12em;padding:3px 8px;border:1px solid var(--line-hover);color:var(--muted)}
  .rmeta{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:14px 0 2px}
  .rmeta .rh{font-size:14.5px;color:var(--ink);font-weight:600}
  .rmeta .rv{font-family:var(--fm);font-size:11px;color:var(--accent);white-space:nowrap}
  .rdate{font-family:var(--fm);font-size:10px;color:var(--secondary);letter-spacing:.06em;text-transform:uppercase;margin-bottom:11px}
  .rwhy{margin:0;font-size:14px;color:var(--muted);line-height:1.5}
  .rwhy b{color:var(--ink)}

  footer{margin-top:56px;border-top:1px solid var(--line);padding:26px 0 60px}
  footer .fn{color:var(--secondary);font-size:12.5px;line-height:1.6;max-width:900px}
  footer .fn b{color:var(--muted)}
  .toppad{padding-top:18px}

  .sec.wrap,.ctx.wrap,footer.wrap{padding-left:28px;padding-right:28px}
  @media(max-width:600px){.sec.wrap,.ctx.wrap,footer.wrap{padding-left:16px;padding-right:16px}}
  .cc-logo{height:22px;width:auto;display:block}
  .gate .cc-logo{height:26px}
  .pri-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
  @media(max-width:960px){.pri-grid{grid-template-columns:1fr}}
  .card.pri .mig{margin-top:14px}
  .effort{font-family:var(--fm);font-size:9.5px;text-transform:uppercase;letter-spacing:.12em;color:var(--ink);border:1px solid var(--line-hover);padding:5px 9px}
  .tier{align-self:flex-start;font-family:var(--fm);font-size:9.5px;text-transform:uppercase;letter-spacing:.12em;color:var(--accent);border:1px solid rgba(253,55,55,.4);background:var(--accent-dim);padding:4px 8px;margin-bottom:10px}
  .idea-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
  @media(max-width:900px){.idea-grid{grid-template-columns:1fr}}
  .card.idea .tear{margin-bottom:0}
  .rdate br{display:block;content:"";margin-top:2px}
  .finding{background:var(--card-2);border:1px solid var(--line-2);border-left:2px solid var(--accent);padding:18px 20px;margin:0 0 28px;max-width:900px}
  .finding p{margin:0;color:var(--ink);font-size:16px;line-height:1.55}
  .finding p b{color:var(--accent)}

  /* black friday additions */
  
  .stat .n.r{color:var(--accent)}
  .ev-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
  @media(max-width:900px){.ev-grid{grid-template-columns:1fr}}
  .ev{background:var(--card);border:1px solid var(--line-2);padding:22px}
  .ev .evn{font-family:var(--fh);font-size:2.3rem;line-height:1;color:var(--ink)}
  .ev .evl{font-family:var(--fm);font-size:9.5px;text-transform:uppercase;letter-spacing:.13em;color:var(--secondary);display:block;margin:8px 0 14px}
  .ev h4{text-transform:none;font-size:1.08rem;letter-spacing:-.01em;margin:0 0 6px}
  .ev p{margin:0;color:var(--muted);font-size:14.5px;line-height:1.55}
  .ev p b{color:var(--ink)}
  .ev .so{margin-top:14px;border-left:2px solid var(--accent);background:var(--card-2);padding:10px 14px;font-size:14px;color:var(--ink)}
  .ev .so .ml{font-family:var(--fm);font-size:9.5px;text-transform:uppercase;letter-spacing:.14em;color:var(--accent);display:block;margin-bottom:3px}

  .prod{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:16px}
  @media(max-width:900px){.prod{grid-template-columns:1fr}}
  .pc{background:var(--card);border:1px solid var(--line-2);padding:22px;display:flex;flex-direction:column}
  .pc.hero{border-color:rgba(253,55,55,.5)}
  .pc h3{text-transform:none;font-size:1.3rem;letter-spacing:-.01em;margin:10px 0 8px}
  .pc p{margin:0 0 12px;color:var(--muted);font-size:14.5px;line-height:1.55}
  .pc ul{margin:0 0 12px;padding-left:16px}
  .pc li{color:var(--ink);font-size:14px;margin-bottom:5px}
  .pc .foot{margin-top:auto;border-top:1px solid var(--line-2);padding-top:12px;font-family:var(--fm);font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--secondary)}
  .pc .foot b{color:var(--ink);font-weight:500}

  .opts{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:8px}
  @media(max-width:900px){.opts{grid-template-columns:1fr}}
  .opt{background:var(--card-2);border:1px solid var(--line-2);padding:22px;cursor:pointer;text-align:left;color:var(--ink);font:inherit;transition:border-color .25s,background .25s;display:flex;flex-direction:column}
  .opt:hover{border-color:var(--line-hover)}
  .opt.sel{border-color:var(--accent);background:rgba(253,55,55,.05)}
  .opt .ol{display:flex;justify-content:space-between;align-items:center;gap:8px}
  .opt .rec{font-family:var(--fm);font-size:9px;text-transform:uppercase;letter-spacing:.12em;color:#fff;background:var(--accent);padding:4px 8px}
  .opt h4{text-transform:none;font-size:1.15rem;letter-spacing:-.01em;margin:10px 0 8px}
  .opt p{margin:0 0 10px;color:var(--muted);font-size:14px;line-height:1.5}
  .opt ul{margin:0;padding-left:16px}
  .opt li{color:var(--ink);font-size:13.5px;margin-bottom:5px}
  .opt .pick{margin-top:auto;padding-top:14px;font-family:var(--fm);font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--secondary)}
  .opt.sel .pick{color:var(--accent)}

  .ladder{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1px solid var(--line-2);margin-top:22px}
  @media(max-width:760px){.ladder{grid-template-columns:1fr}}
  .rung{padding:18px 20px;border-right:1px solid var(--line-2);background:var(--card-2)}
  .rung:last-child{border-right:0}
  @media(max-width:760px){.rung{border-right:0;border-bottom:1px solid var(--line-2)}}
  .rung .t{font-family:var(--fh);font-size:1.6rem;line-height:1}
  .rung .g{color:var(--muted);font-size:14px;margin-top:8px}
  .rung .g b{color:var(--ink)}
  .note{color:var(--secondary);font-size:13px;margin:12px 0 0;line-height:1.55;max-width:900px}

  .flow{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
  @media(max-width:900px){.flow{grid-template-columns:1fr}}
  .fl{background:var(--card);border:1px solid var(--line-2);padding:18px 20px}
  .fl .fh{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
  .fl h4{text-transform:none;font-size:1.04rem;letter-spacing:-.01em;margin:0}
  .fl .tg{font-family:var(--fm);font-size:9px;text-transform:uppercase;letter-spacing:.12em;color:var(--accent);border:1px solid rgba(253,55,55,.4);padding:3px 7px;white-space:nowrap}
  .fl .tg.w{color:var(--muted);border-color:var(--line-hover)}
  .fl p{margin:8px 0 0;color:var(--muted);font-size:14px;line-height:1.5}
  .fl p b{color:var(--ink)}
  .sub-h{font-family:var(--fh);text-transform:uppercase;font-size:1.15rem;margin:34px 0 14px;letter-spacing:.01em}

  table.cal{width:100%;border-collapse:collapse;font-size:14px;min-width:720px}
  table.cal th{font-family:var(--fm);font-size:9.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--secondary);text-align:left;padding:12px;border-bottom:1px solid var(--line-2);background:var(--card-2)}
  table.cal td{padding:12px;border-bottom:1px solid var(--line);vertical-align:top;color:var(--muted)}
  table.cal td.d{color:var(--ink);white-space:nowrap;font-family:var(--fm);font-size:12px;letter-spacing:.06em}
  table.cal td b{color:var(--ink)}
  table.cal tr.key td{background:rgba(253,55,55,.05)}
  table.cal tr.key td.d{color:var(--accent)}
  .ch{display:inline-block;font-family:var(--fm);font-size:9px;text-transform:uppercase;letter-spacing:.1em;padding:3px 7px;border:1px solid var(--line-hover);color:var(--muted);margin:0 4px 4px 0;white-space:nowrap}
  .ch.r{color:var(--accent);border-color:rgba(253,55,55,.45)}

  .calc{background:var(--card-2);border:1px solid var(--line-2);padding:26px clamp(18px,3vw,32px);margin-top:26px}
  .calc h3{text-transform:none;font-size:1.3rem;letter-spacing:-.01em;margin:0 0 6px}
  .calc .cd{color:var(--muted);font-size:14.5px;margin:0 0 20px;max-width:760px}
  .calc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
  @media(max-width:860px){.calc-grid{grid-template-columns:1fr}}
  .ctrl label{display:flex;justify-content:space-between;font-family:var(--fm);font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--secondary);margin-bottom:10px}
  .ctrl label b{color:var(--ink);font-weight:500;font-size:13px;letter-spacing:.04em}
  .ctrl input[type=range]{width:100%;accent-color:#FD3737}
  .calc-out{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:24px}
  @media(max-width:760px){.calc-out{grid-template-columns:repeat(2,1fr)}}
  .co{background:var(--card);border:1px solid var(--line-2);padding:16px}
  .co .n{font-family:var(--fh);font-size:1.7rem;line-height:1}
  .co .l{font-family:var(--fm);font-size:9px;text-transform:uppercase;letter-spacing:.12em;color:var(--secondary);display:block;margin-top:8px}
  .co.neg .n{color:var(--accent)}
  .verdict{margin-top:16px;border-left:2px solid var(--accent);padding:10px 14px;background:var(--card);font-size:14.5px;color:var(--ink)}

  .gates{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:22px}
  @media(max-width:900px){.gates{grid-template-columns:1fr}}
  .gt{background:var(--card);border:1px solid var(--line-2);padding:18px 20px}
  .gt .k{font-family:var(--fm);font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--accent)}
  .gt h4{text-transform:none;font-size:1.05rem;letter-spacing:-.01em;margin:7px 0 6px}
  .gt p{margin:0;color:var(--muted);font-size:14px;line-height:1.5}
  .gt p b{color:var(--ink)}

  .needs td.o{white-space:nowrap;color:var(--ink)}
  .chk{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-family:var(--fm);font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--secondary)}
  .chk input{accent-color:#FD3737;width:15px;height:15px}
  tr.done td{opacity:.45}

  .cta{margin:64px 0 0;border-top:1px solid var(--line-2);padding:48px 0 0;display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}
  .cta h2{font-size:clamp(2.2rem,6vw,4.4rem);line-height:.92}
  .cta a.btn{display:inline-block;background:var(--accent);color:#fff;font-family:var(--fm);font-size:12px;text-transform:uppercase;letter-spacing:.14em;padding:16px 26px}
  .cta a.btn:hover{background:#ff4f4f}
  .cta .mail{font-family:var(--fm);font-size:12px;letter-spacing:.08em;color:var(--muted);margin-top:12px;display:block}

  .curve{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;align-items:end;height:260px;border-bottom:1px solid var(--line-2);padding:0 4px}
  .cb{display:flex;flex-direction:column;justify-content:flex-end;height:100%}
  .cb .amt{font-family:var(--fh);font-size:1.35rem;margin-bottom:8px}
  .cb .col{background:linear-gradient(180deg,rgba(253,55,55,.95),rgba(253,55,55,.35));min-height:6px}
  .cb.pk .col{background:var(--accent)}
  .curve-l{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;padding:12px 4px 0}
  .curve-l div{font-family:var(--fm);font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--secondary);line-height:1.5}
  .curve-l div b{display:block;color:var(--ink);font-weight:500}
  @media(max-width:600px){.cb .amt{font-size:1rem}.curve{gap:6px}.curve-l{gap:6px}.curve-l div{font-size:8.5px}}
  table.cal td.n{text-align:right;font-family:var(--fm);font-size:12.5px;color:var(--ink);white-space:nowrap}
  table.cal th.n{text-align:right}
  table.cal tr.tot td{border-top:1px solid var(--line-2);color:var(--ink);font-weight:600}
  table.cal td .why{display:block;color:var(--muted);font-size:13.5px;margin-top:4px;line-height:1.5;font-weight:400}
  .lgr td.c{color:var(--ink);font-weight:600;min-width:170px}
  .gate-title{font-size:clamp(3rem,10vw,8rem)}
  .ev-grid.three{grid-template-columns:repeat(3,1fr)}
  @media(max-width:900px){.ev-grid.three{grid-template-columns:1fr}}
  .rule-line a{border-bottom:1px solid rgba(253,55,55,.5);margin-left:6px}
</style>
</head>
<body class="locked">
<div class="tex"></div><div class="glow"></div>
<div class="gate" id="gate">
  <div class="gate-row"><img class="cc-logo" src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control Digital" /><span class="mono">Private</span></div>
  <div class="gate-center">
    <div class="gate-title">SON TUNG <span style="white-space:nowrap">M-TP</span></div>
    <div class="bar"></div>
    <p class="gate-sub">SUPERCAR dark ads vs UGC test, prepared for ISO Entertainment by Crowd Control Digital. Enter the password to continue.</p>
    <form class="gate-form" id="gateForm" autocomplete="off">
      <input id="gateInput" type="password" placeholder="Password" aria-label="Password" />
      <button type="submit">Enter</button>
    </form>
    <div class="gate-err mono" id="gateErr">Incorrect password</div>
  </div>
  <div class="gate-foot">
    <div><div class="mono dim">Partnership</div><div class="fv">ISO Entertainment x Crowd Control Digital</div></div>
    <div class="r"><div class="mono dim">Prepared By</div><div class="fv">Crowd Control Digital</div></div>
  </div>
</div>
<div class="shell">
  <section class="cover" id="top">
    <div class="cover-top"><img class="cc-logo" src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control Digital" /><span class="mono">December 2026</span></div>
    <div class="cover-mid">
      <h1 class="cover-title">SON TUNG <span style="white-space:nowrap">M-TP</span><span class="sm">SUPERCAR DARK ADS VS UGC TEST</span></h1>
      <div class="cover-subwrap">
        <div class="bar"></div>
        <p class="cover-sub">One week to learn which works better in the US, Australia and Canada: ads from music pages, or real creators posting the song. Week two puts the money behind the winner.</p>
      </div>
    </div>
    <div class="cover-foot">
      <div><div class="mono dim">Release</div><div class="cv">Thursday, December 3</div></div>
      <div><div class="mono dim">Test</div><div class="cv">December 7 to December 20</div></div>
    </div>
  </section>
  <div class="navbar">
    <div class="navbar-in">
      <a class="nb-brand" href="#top">Son Tung M-TP / SUPERCAR</a>
      <div class="nb-jump"><a href="#test">Test</a><a href="#pages">Pages</a><a href="#workflow">Workflow</a><a href="#schedule">Schedule</a><a href="#budget">Budget</a><a href="#scale">Scaling</a><a href="#asia">Asia</a><a href="#needs">Needs</a></div>
    </div>
  </div>

  <section class="ctx wrap">
    <h2>The plan at a glance</h2>
    <p class="lead">SUPERCAR already has the demand: <b>1M YouTube views in 47 minutes</b>, more than 4M inside the first day, and a spot on YouTube's US trending list on release day. The job for paid is to turn that attention into <b>new listeners in the US, Australia and Canada</b>, and to find out which kind of ad does it cheaper before the real money goes in.</p>
    <div class="react-momentum" style="margin-top:8px">
      <div class="rm"><div class="rn">$5,000</div><span class="rl">Paid media across Meta and TikTok</span></div>
      <div class="rm"><div class="rn">4 CELLS</div><span class="rl">Dark and UGC on each platform, $500 each in week one</span></div>
      <div class="rm"><div class="rn">#16</div><span class="rl">Peak on YouTube trending in the US, release day</span></div>
      <div class="rm"><div class="rn">14 DAYS</div><span class="rl">One week to test, one week behind the winner</span></div>
    </div>
    <p class="rule-line"><b>The rule for the test:</b> same markets, same audiences, same budget, same week. The only thing that changes is who the ad comes from. <a class="accent" href="https://www.youtube.com/watch?v=KIvToUOc2Tc" target="_blank" rel="noopener">Watch the video</a></p>
  </section>

  <section class="sec wrap" id="test">
    <div class="sec-head">
      <div class="row"><span class="num">01</span><span class="ln"></span></div>
      <h2>The Test</h2>
      <p class="desc">Two ways to put SUPERCAR in front of people who have never heard of Sơn Tùng M-TP. Neither runs from the artist account.</p>
    </div>
    <div class="grid">
      <div class="pc hero">
        <span class="mono accent">Arm A</span>
        <h3>Dark ads from music pages</h3>
        <p>Ad-only posts that run from three genre pages Crowd Control builds and runs. They show in feeds as sponsored posts from the page and never appear on the page's grid, so we can test many cuts without cluttering anything.</p>
        <ul>
          <li>Made by Crowd Control: 9 cuts from the official video, 3 per page</li>
          <li>Posted as ads from the genre pages on Instagram, Facebook and TikTok</li>
          <li>Every cut tests a different hook in the first two seconds</li>
        </ul>
        <div class="foot">Fast to launch, full control of the message</div>
      </div>
      <div class="pc">
        <span class="mono accent">Arm B</span>
        <h3>UGC ads from real creators</h3>
        <p>Creators post their own edits of SUPERCAR to their own accounts with the official sound. The posts that do best on their own get paid support from the creator's account, so the ad still looks and reads like the creator's post.</p>
        <ul>
          <li>Made and posted by Peyton's clipping team, starting before paid goes live</li>
          <li>Top posts run as Spark Ads on TikTok and Partnership Ads on Instagram</li>
          <li>Every post uses the official sound, so it counts toward the song</li>
        </ul>
        <div class="foot">Reads as fans, builds sound uses</div>
      </div>
    </div>

    <h3 class="sub-h">Week one cells</h3>
    <div class="tablewrap">
      <table class="cal">
        <thead><tr><th>Cell</th><th>Platform</th><th>What runs</th><th class="n">Week one</th></tr></thead>
        <tbody>
          <tr><td><b>Meta Dark</b></td><td>Instagram and Facebook</td><td>CCD cuts from the three genre pages</td><td class="n">$500</td></tr>
          <tr><td><b>Meta UGC</b></td><td>Instagram</td><td>Top creator posts as Partnership Ads</td><td class="n">$500</td></tr>
          <tr><td><b>TikTok Dark</b></td><td>TikTok</td><td>CCD cuts from the three genre pages</td><td class="n">$500</td></tr>
          <tr><td><b>TikTok UGC</b></td><td>TikTok</td><td>Top creator posts as Spark Ads</td><td class="n">$500</td></tr>
          <tr class="tot"><td>Total</td><td></td><td>US, Australia, Canada in every cell</td><td class="n">$2,000</td></tr>
        </tbody>
      </table>
    </div>

    <h3 class="sub-h">How we call the winner</h3>
    <div class="gates">
      <div class="gt"><span class="k">Meta</span><h4>Cost per smart link visit</h4><p>Every Meta ad sends people to a SUPERCAR smart link with a pixel on it. We also track how many of those visits click through to Spotify, Apple Music or YouTube.</p></div>
      <div class="gt"><span class="k">TikTok</span><h4>Cost per 6-second view</h4><p>TikTok is judged on people who actually watch, plus profile visits, saves and new videos made with the SUPERCAR sound.</p></div>
      <div class="gt"><span class="k">The real answer</span><h4>Listeners in all three markets</h4><p>Spotify for Artists listener counts for the US, Australia and Canada, read before the test and every few days through it.</p></div>
    </div>
  </section>

  <section class="sec wrap" id="pages">
    <div class="sec-head">
      <div class="row"><span class="num">02</span><span class="ln"></span></div>
      <h2>Genre Pages</h2>
      <p class="desc">Three pages, each built around an audience that is bigger than Sơn Tùng's current fan base in these markets. Each page is set up on Instagram, Facebook and TikTok and gets organic posts before ads run, so it reads as a real page when someone taps through.</p>
    </div>
    <div class="ev-grid three">
      <div class="ev"><span class="evl">Page 01</span><h4>Car culture</h4><p>The song is called SUPERCAR and the video turns a xích lô and a motorcycle into luxury machines. Car fans are a huge audience that music ads rarely reach.</p><div class="so"><span class="ml">Cuts</span>The vehicles, speed and the drop</div></div>
      <div class="ev"><span class="evl">Page 02</span><h4>Asian pop and global music</h4><p>For people already following music from Asia and around the world. Sơn Tùng's scale in Vietnam is the story here.</p><div class="so"><span class="ml">Cuts</span>Performance, styling, the Korea shoot</div></div>
      <div class="ev"><span class="evl">Page 03</span><h4>Hip-hop and rap</h4><p>SUPERCAR is an Afro-drill record with a Nigerian producer, Marvey Muzique, and it is mostly in English. It plays as a rap record before it plays as pop.</p><div class="so"><span class="ml">Cuts</span>Beat switch, hook, bars</div></div>
    </div>
    <p class="note">Page names and handles are set with your approval before anything posts. The pages stay with the campaign and can carry future ISO releases.</p>
  </section>

  <section class="sec wrap" id="workflow">
    <div class="sec-head">
      <div class="row"><span class="num">03</span><span class="ln"></span></div>
      <h2>Who Does What</h2>
      <p class="desc">Who creates, who posts, and what each team needs.</p>
    </div>
    <div class="flow">
      <div class="fl"><div class="fh"><h4>Crowd Control</h4><span class="tg">Paid and pages</span></div><p>Builds and runs the three genre pages. Cuts the 9 dark ad versions from the official video. Builds the smart link and pixels. Sets up, runs and adjusts every campaign daily. Pulls Spark and Partnership codes from the best creator posts. Live report page from day one and a written read at the end of each week.</p></div>
      <div class="fl"><div class="fh"><h4>Peyton's clipping team</h4><span class="tg">UGC</span></div><p>Briefed on the song and the three audiences. Creators post edits to their own TikTok and Instagram accounts with the official sound, starting before paid goes live. Share Spark codes and accept Partnership Ad requests for the posts we pick.</p></div>
      <div class="fl"><div class="fh"><h4>ISO Entertainment</h4><span class="tg w">Assets and approvals</span></div><p>Video and audio files, the official sound links, label sign-off for the video being used on third-party pages, Spotify for Artists access and one approver for ad copy. Full list in What We Need.</p></div>
      <div class="fl"><div class="fh"><h4>Every day</h4><span class="tg w">Rhythm</span></div><p>Spend moves to the best cuts inside each cell. New creator posts are checked daily and the strongest are added to the UGC cells. Nothing is paused in the first 72 hours, while the platforms are still learning.</p></div>
    </div>
  </section>

  <section class="sec wrap" id="schedule">
    <div class="sec-head">
      <div class="row"><span class="num">04</span><span class="ln"></span></div>
      <h2>Schedule</h2>
      <p class="desc">Creators start this weekend. Paid starts Monday once pages, access and assets are in place.</p>
    </div>
    <div class="tablewrap">
      <table class="cal">
        <thead><tr><th>Date</th><th>What happens</th><th>Owner</th></tr></thead>
        <tbody>
          <tr><td class="d">Fri Dec 4</td><td><b>Plan approved</b>, invoice paid, access and asset requests out</td><td><span class="ch">ISO</span><span class="ch r">CCD</span></td></tr>
          <tr><td class="d">Sat Dec 5 to Sun Dec 6</td><td><b>Creators start posting.</b> Genre pages go live with organic posts. Dark ad cuts and smart link built</td><td><span class="ch">Peyton</span><span class="ch r">CCD</span></td></tr>
          <tr class="key"><td class="d">Mon Dec 7</td><td><b>Week one live.</b> Four cells at $500 each across the US, Australia and Canada</td><td><span class="ch r">CCD</span></td></tr>
          <tr><td class="d">Thu Dec 10</td><td><b>72-hour check.</b> Best creator posts added to the UGC cells, weak cuts start to come out</td><td><span class="ch r">CCD</span></td></tr>
          <tr class="key"><td class="d">Mon Dec 14</td><td><b>Week one read</b> sent with the winner and the week two split. Week two goes live the same day</td><td><span class="ch r">CCD</span></td></tr>
          <tr><td class="d">Dec 14 to Dec 20</td><td><b>Week two.</b> $3,000 behind what won, new creator posts added as they land</td><td><span class="ch r">CCD</span><span class="ch">Peyton</span></td></tr>
          <tr class="key"><td class="d">Mon Dec 21</td><td><b>Final read</b> and a scaling plan for after Christmas</td><td><span class="ch r">CCD</span></td></tr>
        </tbody>
      </table>
    </div>

    <h3 class="sub-h">The week one read</h3>
    <div class="gates">
      <div class="gt"><span class="k">Clear winner</span><h4>One arm wins on both platforms</h4><p>It is <b>20% or more cheaper</b> on both Meta and TikTok. Week two goes 70% to that arm and 30% to the best cuts from the other.</p></div>
      <div class="gt"><span class="k">Split</span><h4>Each platform has its own winner</h4><p>Each platform puts week two behind the arm that won there. Common outcome: UGC wins on TikTok, dark ads hold up on Meta.</p></div>
      <div class="gt"><span class="k">Too close</span><h4>Under 20% apart</h4><p>Keep both arms, cut the bottom half of the ads, and put week two behind the best 3 to 5 ads on each platform.</p></div>
    </div>
  </section>

  <section class="sec wrap" id="budget">
    <div class="sec-head">
      <div class="row"><span class="num">05</span><span class="ln"></span></div>
      <h2>Budget</h2>
      <p class="desc">$2,500 on Meta and $2,500 on TikTok across two weeks.</p>
    </div>
    <div class="tablewrap">
      <table class="cal">
        <thead><tr><th>Line</th><th>Detail</th><th class="n">Amount</th></tr></thead>
        <tbody>
          <tr><td><b>Week one test</b><span class="why">December 7 to 13</span></td><td>Four cells at $500 each</td><td class="n">$2,000</td></tr>
          <tr><td><b>Week two</b><span class="why">December 14 to 20</span></td><td>Moved to the winners per the week one read</td><td class="n">$3,000</td></tr>
          <tr><td><b>Paid media</b></td><td>$2,500 Meta, $2,500 TikTok</td><td class="n">$5,000</td></tr>
          <tr><td><b>Crowd Control fee</b></td><td>15% of media. Covers the genre pages, dark ad cuts, smart link, campaign management and reporting</td><td class="n">$750</td></tr>
          <tr class="tot"><td>Total</td><td>Invoiced up front, before spend starts</td><td class="n">$5,750</td></tr>
        </tbody>
      </table>
    </div>
    <p class="note">Creator and clipping fees sit outside the media budget.</p>
  </section>

  <section class="sec wrap" id="scale">
    <div class="sec-head">
      <div class="row"><span class="num">06</span><span class="ln"></span></div>
      <h2>Scaling</h2>
      <p class="desc">If we like what we see, the next steps are already set. Each step only happens if the one before it hits its numbers.</p>
    </div>
    <div class="curve" style="grid-template-columns:repeat(3,1fr)">
      <div class="cb"><div class="amt">$5,000</div><div class="col" style="height:25%"></div></div>
      <div class="cb"><div class="amt">$10,000</div><div class="col" style="height:50%"></div></div>
      <div class="cb pk"><div class="amt accent">$20,000</div><div class="col" style="height:100%"></div></div>
    </div>
    <div class="curve-l" style="grid-template-columns:repeat(3,1fr)">
      <div><b>Dec 7 to 20</b>This test</div>
      <div><b>Dec 26 to Jan 10</b>Scale the winner</div>
      <div><b>January</b>Sustain and expand</div>
    </div>
    <div class="ladder">
      <div class="rung"><div class="t">Step 1</div><div class="g"><b>This test.</b> Find the winning arm, the winning page and the best 3 to 5 ads in each market.</div></div>
      <div class="rung"><div class="t">Step 2</div><div class="g"><b>$10,000 after Christmas.</b> Ad prices usually fall once holiday retail spend leaves the platforms, so the same money buys more. All of it behind what won.</div></div>
      <div class="rung"><div class="t">Step 3</div><div class="g"><b>$20,000 through January.</b> Ongoing creator posting, retargeting everyone who watched or clicked, and the Japan, Taiwan and South Korea test below.</div></div>
    </div>
  </section>

  <section class="sec wrap" id="asia">
    <div class="sec-head">
      <div class="row"><span class="num">07</span><span class="ln"></span></div>
      <h2>Japan, Taiwan and South Korea</h2>
      <p class="desc">The language barrier is smaller than it looks for this song.</p>
    </div>
    <div class="gates">
      <div class="gt"><span class="k">The song</span><h4>It is mostly in English</h4><p>SUPERCAR is Sơn Tùng's second song performed mostly in English. The ads stay in English too. Translated ad copy tends to read as a label talking, and fans notice.</p></div>
      <div class="gt"><span class="k">The creators</span><h4>Local creators do the translating</h4><p>Creators in each market post their own edits with captions in their own language and their own take on the song. The local voice comes from them, and we put paid behind the posts that work.</p></div>
      <div class="gt"><span class="k">The hook</span><h4>Korea is already in the video</h4><p>The video was shot in South Korea with a Korean crew. That is a ready-made story for Korean audiences and for K-pop fans in Japan and Taiwan.</p></div>
    </div>
    <p class="note">Recommended as a separate test once the US, Australia and Canada winner is known: about $1,500 per market, reusing the winning cuts.</p>
  </section>

  <section class="sec wrap" id="needs">
    <div class="sec-head">
      <div class="row"><span class="num">08</span><span class="ln"></span></div>
      <h2>What We Need</h2>
      <p class="desc">To start creators this weekend and paid on Monday, December 7.</p>
    </div>
    <div class="tablewrap">
      <table class="cal needs">
        <thead><tr><th>Item</th><th>From</th><th>Done</th></tr></thead>
        <tbody>
          <tr><td><b>Approval of this plan</b> and payment of the $5,750 invoice</td><td class="o">ISO</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
          <tr><td><b>Label sign-off</b> for the video to run as ads on third-party pages and creator accounts, with those accounts cleared in Rights Manager and Content ID so ads are not muted or blocked</td><td class="o">ISO</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
          <tr><td><b>Video and audio files:</b> the full-quality music video, the clean audio master and any vertical or behind-the-scenes footage</td><td class="o">ISO</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
          <tr><td><b>Official sound links</b> for SUPERCAR on TikTok and Instagram, so every creator post counts toward the song</td><td class="o">ISO</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
          <tr><td><b>Streaming links</b> for Spotify, Apple Music, YouTube and Amazon Music for the smart link</td><td class="o">ISO</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
          <tr><td><b>Spotify for Artists access</b>, or listener screenshots for the US, Australia and Canada twice a week</td><td class="o">ISO</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
          <tr><td><b>Ad accounts:</b> run from Crowd Control's Meta and TikTok accounts with the pages, or give us access to ISO's</td><td class="o">ISO</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
          <tr><td><b>One approver</b> for ad copy and page names, with same-day turnaround, plus anything about the artist that is off limits</td><td class="o">ISO</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
          <tr><td><b>Any other paid activity</b> on SUPERCAR in these three markets, so the test and reporting stay clean</td><td class="o">ISO</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
          <tr><td><b>Creator brief confirmed</b> and posting from Saturday, December 5</td><td class="o">Peyton</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
          <tr><td><b>Spark codes and Partnership Ad approvals</b> for the posts we pick</td><td class="o">Peyton</td><td><label class="chk"><input type="checkbox" />Done</label></td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="sec wrap" id="about">
    <div class="sec-head">
      <div class="row"><span class="num">09</span><span class="ln"></span></div>
      <h2>About Crowd Control</h2>
      <p class="desc">A full-service agency for music, live events and entertainment.</p>
    </div>
    <div class="slate">
      <div class="slate-grid">
        <div class="sl"><span class="k">Services</span><ul><li>Brand strategy</li><li>Paid media</li><li>Social media</li><li>Creative and content production</li><li>AI content</li><li>Influencer and creator campaigns</li><li>Fan pages and clipping</li><li>Web design and development</li><li>Email and SMS</li><li>Tour and event marketing</li><li>Analytics and reporting</li></ul></div>
        <div class="sl"><span class="k">Artists</span><ul><li><b>Marshmello</b></li><li><b>Illenium</b></li><li><b>Excision</b></li><li>Travis Scott</li><li>Imagine Dragons</li><li>Snoop Dogg</li><li>Kygo</li><li>Chainsmokers</li><li>AESPA</li></ul></div>
        <div class="sl"><span class="k">Labels, events and brands</span><ul><li>Sony Music</li><li>Universal Music Group</li><li>Warner Music Group</li><li>Live Nation</li><li>Insomniac Events</li><li>AEG Presents</li><li>Apple</li><li>Amazon</li><li>Beats By Dre</li></ul></div>
      </div>
    </div>
  </section>

  <section class="wrap">
    <div class="cta">
      <h2>Talk To Us</h2>
      <div><a class="btn" href="mailto:hello@crowdcontroldigital.com?subject=SUPERCAR%20Dark%20vs%20UGC%20Test">Email Crowd Control</a><span class="mail">hello@crowdcontroldigital.com</span></div>
    </div>
  </section>
  <footer class="wrap"><p class="fn">Prepared for ISO Entertainment by Crowd Control Digital, December 2026. View figures from release-day reporting and YouTube trending data.</p></footer>
</div>
<script>
(function(){
  var PASS="SUPERCAR";
  var body=document.body, gate=document.getElementById('gate');
  var form=document.getElementById('gateForm'), input=document.getElementById('gateInput'), err=document.getElementById('gateErr');
  function unlock(){gate.classList.add('open');body.classList.remove('locked');body.classList.add('unlocked');setTimeout(function(){gate.style.display='none';},650);try{sessionStorage.setItem('ccd-supercar','1');}catch(e){}}
  try{if(sessionStorage.getItem('ccd-supercar')==='1'){unlock();}}catch(e){}
  form.addEventListener('submit',function(e){e.preventDefault();if((input.value||'').trim().toUpperCase()===PASS){unlock();}else{err.classList.add('show');input.value='';setTimeout(function(){err.classList.remove('show');},1800);}});
  document.querySelectorAll('.needs input[type=checkbox]').forEach(function(c,i){
    var k='ccd-supercar-need-'+i;
    try{if(localStorage.getItem(k)==='1'){c.checked=true;c.closest('tr').classList.add('done');}}catch(e){}
    c.addEventListener('change',function(){c.closest('tr').classList.toggle('done',c.checked);try{localStorage.setItem(k,c.checked?'1':'0');}catch(e){}});
  });
})();
</script>
</body>
</html>
`;

export function GET() {
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
