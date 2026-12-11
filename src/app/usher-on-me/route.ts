export const dynamic = "force-static";

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Usher On Me Paid Media Plan | Crowd Control Digital</title>
<meta name="description" content="YouTube, Meta and TikTok plan for Usher's On Me, prepared for gamma." />
<meta name="robots" content="noindex, nofollow" />
<meta property="og:title" content="Usher On Me Paid Media Plan" />
<meta property="og:description" content="Prepared for gamma. by Crowd Control Digital." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://proposal.crowdcontroldigital.com/usher-on-me" />
<meta property="og:image" content="https://proposal.crowdcontroldigital.com/images/usher-on-me/og.jpg" />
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

  .cover-art{position:absolute;inset:0;z-index:0;pointer-events:none;display:flex;align-items:center;justify-content:flex-end;overflow:hidden}
  .cover-art span{font-family:var(--fh);font-size:clamp(9rem,30vw,26rem);line-height:.8;letter-spacing:-.04em;color:transparent;-webkit-text-stroke:1px rgba(253,55,55,.28);transform:translateX(8%) rotate(-4deg);white-space:nowrap;text-shadow:0 0 120px rgba(253,55,55,.18)}
  .cover-top,.cover-mid,.cover-foot{position:relative;z-index:1}
  .cover-foot.three{grid-template-columns:repeat(3,1fr);max-width:940px}
  @media(max-width:700px){.cover-foot.three{grid-template-columns:1fr 1fr}}
  .headline-fc{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:4px 0 0}
  @media(max-width:860px){.headline-fc{grid-template-columns:1fr}}
  .headline-fc>div{background:var(--card);border:1px solid var(--line-2);padding:18px 18px}
  .headline-fc .hf{font-family:var(--fh);font-size:clamp(1.6rem,3vw,2.2rem);margin-top:8px;line-height:1}
  .two-board .board{background:var(--card-2);border:1px solid var(--line-2);padding:22px;margin:0 0 22px}
  .calc-grid.one{grid-template-columns:1fr}
  .splitbar{display:flex;height:54px;margin:0 0 18px;border:1px solid var(--line-2)}
  .splitbar>div{display:flex;align-items:center;padding:0 14px;font-family:var(--fm);font-size:11px;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;overflow:hidden}
  .splitbar .s1{background:var(--accent);color:#fff}
  .splitbar .s2{background:#2a2a2a;color:var(--ink)}
  .splitbar .s3{background:#181818;color:var(--ink);border-left:1px solid var(--line-2)}
  .svc{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  @media(max-width:860px){.svc{grid-template-columns:1fr}}
  .svc>div{background:var(--card-2);border:1px solid var(--line-2);padding:16px 18px;color:var(--muted);font-size:14px}
  .svc b{display:block;font-family:var(--fh);text-transform:uppercase;color:var(--ink);font-size:15px;margin-bottom:4px;letter-spacing:.01em}
  .names{font-family:var(--fh);text-transform:uppercase;font-size:clamp(1.2rem,2.6vw,1.9rem);line-height:1.35;color:var(--ink)}
  .names.sm{font-size:clamp(1rem,2vw,1.35rem);color:var(--muted)}
  .names{display:flex;flex-wrap:wrap;gap:10px}.names span{border:1px solid var(--line-2);background:var(--card-2);padding:8px 14px;line-height:1.1}.names.sm span{padding:7px 12px}
  .shell{opacity:1}
  table.cal td .why{white-space:normal}
</style>
</head>
<body>
<div class="tex"></div><div class="glow"></div>
<div class="shell">
  <section class="cover" id="top">
    <div class="cover-art" aria-hidden="true"><span>ON ME</span></div>
    <div class="cover-top"><img class="cc-logo" src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control Digital" /><span class="mono">December 2026</span></div>
    <div class="cover-mid">
      <h1 class="cover-title">USHER<span class="sm">ON ME PAID MEDIA PLAN</span></h1>
      <div class="cover-subwrap">
        <div class="bar"></div>
        <p class="cover-sub">$3,000 across YouTube, Meta and TikTok to move the 47.6 million people who stream Usher every month from the catalog to the new single, starting in the cities where they already listen.</p>
      </div>
    </div>
    <div class="cover-foot three">
      <div><div class="mono dim">Single out</div><div class="cv">Friday, December 11</div></div>
      <div><div class="mono dim">Flight</div><div class="cv">December 12 to January 4</div></div>
      <div><div class="mono dim">Prepared for</div><div class="cv">gamma.</div></div>
    </div>
  </section>

  <div class="navbar"><div class="navbar-in">
    <a class="nb-brand" href="#top">Usher / On Me</a>
    <div class="nb-jump"><a href="#why">Opportunity</a><a href="#where">Audience</a><a href="#youtube">YouTube</a><a href="#social">Meta + TikTok</a><a href="#pacing">Pacing</a><a href="#forecast">Forecast</a><a href="#budget">Budget</a><a href="#needs">Needs</a></div>
  </div></div>

  <section class="ctx wrap">
    <h2>The plan at a glance</h2>
    <p class="lead">"On Me" is Usher's first solo single in more than two years, and it lands the day before the R&amp;B Tour closes in Tampa. The audience is enormous and already listening: <b>47.6M Spotify listeners a month and about 2.5M YouTube channel views a day</b>, almost all of it on the catalog. Paid media makes sure that audience hears the new record first.</p>
    <div class="react-momentum" style="margin-top:8px">
      <div class="rm"><div class="rn">$2,000</div><span class="rl">YouTube, official video views</span></div>
      <div class="rm"><div class="rn">$1,000</div><span class="rl">Meta and TikTok, streams and saves</span></div>
      <div class="rm"><div class="rn">4 REGIONS</div><span class="rl">Core English, Southeast Asia, Latin America, Africa</span></div>
      <div class="rm"><div class="rn">24 DAYS</div><span class="rl">Release week through the first week of January</span></div>
    </div>
    <div class="headline-fc">
      <div><span class="mono dim">Projected paid video views</span><div class="hf">270K to 540K</div></div>
      <div><span class="mono dim">Projected visits to Spotify and Apple Music</span><div class="hf">2,200 to 5,500</div></div>
      <div><span class="mono dim">Projected impressions on Meta and TikTok</span><div class="hf">162K to 375K</div></div>
    </div>
    <p class="rule-line"><b>How it is judged:</b> YouTube on cost per view and view rate on the official video. Meta and TikTok on cost per visit to Spotify or Apple Music from the On Me smart link, then on saves and listener growth in Spotify for Artists.</p>
  </section>

  <section class="sec wrap" id="why">
    <div class="sec-head"><div class="row"><span class="num">01</span><span class="ln"></span></div>
      <h2>The Opportunity</h2>
      <p class="desc">Usher's audience is one of the biggest in R&amp;B. The catalog is what it plays.</p></div>
    <div class="statstrip">
      <div class="stat"><div class="n">47.6M</div><span class="l">Spotify monthly listeners</span></div>
      <div class="stat"><div class="n">15.8M</div><span class="l">Spotify followers, +947K since June</span></div>
      <div class="stat"><div class="n">9.13M</div><span class="l">YouTube subscribers, 9.44B views</span></div>
      <div class="stat"><div class="n">2.5M</div><span class="l">YouTube channel views per day since June</span></div>
      <div class="stat"><div class="n">17.8B</div><span class="l">Lifetime Spotify streams</span></div>
      <div class="stat"><div class="n">954K</div><span class="l">Daily Spotify streams on "Yeah!" alone</span></div>
      <div class="stat"><div class="n">14.0M</div><span class="l">Instagram followers</span></div>
      <div class="stat"><div class="n">7.06M</div><span class="l">TikTok followers, 46.1M likes</span></div>
    </div>
    <div class="ev-grid three">
      <div class="ev"><div class="evn">2.5M</div><span class="evl">Daily channel views</span><h4>The catalog runs every day</h4><p>The channel added <b>474M views between June 1 and December 11</b>. "Yeah!", "DJ Got Us Fallin' In Love" and "My Boo" carry more than 2M Spotify streams a day between them.</p></div>
      <div class="ev"><div class="evn">6K to 218K</div><span class="evl">Views on recent uploads</span><h4>New uploads reach a sliver of it</h4><p>Eight recent uploads on @Usher, the R&amp;B Tour announcement included, drew between 6K and 218K views against <b>9.13M subscribers</b>. Organic alone puts a new video in front of under 3% of the people already subscribed.</p></div>
      <div class="ev"><div class="evn">$101.9M</div><span class="evl">R&amp;B Tour, first 13 stadiums</span><h4>The tour just warmed everyone up</h4><p>The R&amp;B Tour with Chris Brown sold 566,043 tickets across its first 13 stadium shows and closes December 12. <b>The flight starts the same day</b>, while the tour audience is still posting about it.</p></div>
    </div>
    <div class="finding"><p>The job is not to find Usher an audience. It is to <b>route the people already streaming "Yeah!" and "U Got It Bad" to "On Me"</b>, market by market, at the lowest cost per view and per stream.</p></div>
  </section>

  <section class="sec wrap" id="where">
    <div class="sec-head"><div class="row"><span class="num">02</span><span class="ln"></span></div>
      <h2>Where The Listeners Are</h2>
      <p class="desc">Spotify monthly listeners by country and city as of December 11, 2026, for the markets in this plan. This is what the regional budgets are built on.</p></div>
    <div class="grid two-board">
      <div class="board"><h3>Listeners by country</h3><p class="cap">Plan markets only. Germany (3.9M), Poland (1.9M), the Netherlands (1.1M) and France (1.0M) sit outside this flight.</p><div class="brow"><div class="bl">United States</div><div class="bt"><div class="bf" style="width:100.0%"></div></div><div class="bv">14M</div></div>
<div class="brow"><div class="bl">Philippines</div><div class="bt"><div class="bf" style="width:68.4%"></div></div><div class="bv">9.6M</div></div>
<div class="brow"><div class="bl">United Kingdom</div><div class="bt"><div class="bf" style="width:21.8%"></div></div><div class="bv">3.1M</div></div>
<div class="brow"><div class="bl">Australia</div><div class="bt"><div class="bf" style="width:21.2%"></div></div><div class="bv">3M</div></div>
<div class="brow"><div class="bl">Brazil</div><div class="bt"><div class="bf" style="width:18.4%"></div></div><div class="bv">2.6M</div></div>
<div class="brow"><div class="bl">Malaysia</div><div class="bt"><div class="bf" style="width:8.9%"></div></div><div class="bv">1.2M</div></div>
<div class="brow"><div class="bl">Canada</div><div class="bt"><div class="bf" style="width:8.2%"></div></div><div class="bv">1.1M</div></div>
<div class="brow"><div class="bl">Indonesia</div><div class="bt"><div class="bf" style="width:7.9%"></div></div><div class="bv">1.1M</div></div>
<div class="brow"><div class="bl">South Africa</div><div class="bt"><div class="bf" style="width:7.1%"></div></div><div class="bv">997K</div></div>
<div class="brow"><div class="bl">Mexico</div><div class="bt"><div class="bf" style="width:6.1%"></div></div><div class="bv">858K</div></div>
<div class="brow"><div class="bl">New Zealand</div><div class="bt"><div class="bf" style="width:3.0%"></div></div><div class="bv">426K</div></div>
<div class="brow"><div class="bl">Ireland</div><div class="bt"><div class="bf" style="width:2.6%"></div></div><div class="bv">362K</div></div>
<div class="brow"><div class="bl">Chile</div><div class="bt"><div class="bf" style="width:2.4%"></div></div><div class="bv">334K</div></div>
<div class="brow"><div class="bl">Thailand</div><div class="bt"><div class="bf" style="width:1.8%"></div></div><div class="bv">249K</div></div>
<div class="brow"><div class="bl">Singapore</div><div class="bt"><div class="bf" style="width:1.4%"></div></div><div class="bv">200K</div></div></div>
      <div class="board"><h3>Top cities</h3><p class="cap">London, Melbourne and Quezon City all out-listen every US city.</p><div class="brow"><div class="bl">London<span class="bn">UK</span></div><div class="bt"><div class="bf" style="width:100.0%"></div></div><div class="bv">565K</div></div>
<div class="brow"><div class="bl">Melbourne<span class="bn">AU</span></div><div class="bt"><div class="bf" style="width:84.8%"></div></div><div class="bv">479K</div></div>
<div class="brow"><div class="bl">Quezon City<span class="bn">PH</span></div><div class="bt"><div class="bf" style="width:82.1%"></div></div><div class="bv">464K</div></div>
<div class="brow"><div class="bl">Los Angeles<span class="bn">US</span></div><div class="bt"><div class="bf" style="width:73.2%"></div></div><div class="bv">414K</div></div>
<div class="brow"><div class="bl">Chicago<span class="bn">US</span></div><div class="bt"><div class="bf" style="width:68.5%"></div></div><div class="bv">387K</div></div>
<div class="brow"><div class="bl">New York<span class="bn">US</span></div><div class="bt"><div class="bf" style="width:63.9%"></div></div><div class="bv">361K</div></div>
<div class="brow"><div class="bl">Dallas<span class="bn">US</span></div><div class="bt"><div class="bf" style="width:57.5%"></div></div><div class="bv">325K</div></div>
<div class="brow"><div class="bl">Brisbane<span class="bn">AU</span></div><div class="bt"><div class="bf" style="width:55.1%"></div></div><div class="bv">312K</div></div>
<div class="brow"><div class="bl">Brooklyn<span class="bn">US</span></div><div class="bt"><div class="bf" style="width:51.1%"></div></div><div class="bv">289K</div></div>
<div class="brow"><div class="bl">Atlanta<span class="bn">US</span></div><div class="bt"><div class="bf" style="width:49.1%"></div></div><div class="bv">278K</div></div>
<div class="brow"><div class="bl">Houston<span class="bn">US</span></div><div class="bt"><div class="bf" style="width:47.5%"></div></div><div class="bv">269K</div></div>
<div class="brow"><div class="bl">Denver<span class="bn">US</span></div><div class="bt"><div class="bf" style="width:46.2%"></div></div><div class="bv">261K</div></div></div>
    </div>
    <div class="finding"><p><b>The Philippines is Usher's second-largest Spotify market at 9.6M listeners</b>, about two thirds the size of the US, and a YouTube view there costs roughly a fifth of a US view. Southeast Asia gets the second-largest share of the YouTube budget for that reason.</p></div>
    <h3 class="sub-h">Who follows him, platform by platform</h3>
    <div class="ev-grid three">
      <div class="ev"><span class="evl">YouTube</span><h4>Adults 25 to 34</h4><p><b>64% of the audience is 25 to 34</b>, 56% women. Subscribers are 46% US, 12.9% Brazil, 5.2% Philippines and 4.4% UK.</p><div class="so"><span class="ml">Targeting</span>18 to 44, weighted to 25 to 34</div></div>
      <div class="ev"><span class="evl">TikTok</span><h4>Younger and mostly women</h4><p><b>69% women, 81% aged 18 to 34.</b> Followers are 66% US, 8.3% South Africa, 4.7% Brazil and 3.1% Nigeria.</p><div class="so"><span class="ml">Targeting</span>18 to 34, Africa included in Growth</div></div>
      <div class="ev"><span class="evl">Instagram</span><h4>The US core plus Lagos</h4><p><b>62% women, 47% aged 25 to 34.</b> Followers are 64% US, 8.1% Brazil, 4.7% UK and 4.2% Nigeria, with Lagos his fifth-largest follower city.</p><div class="so"><span class="ml">Targeting</span>18 to 44, Lagos and Johannesburg in Growth</div></div>
    </div>
  </section>

  <section class="sec wrap" id="youtube">
    <div class="sec-head"><div class="row"><span class="num">03</span><span class="ln"></span></div>
      <h2>YouTube: $2,000</h2>
      <p class="desc">Skippable in-stream ads that play the official video itself, so every paid view lands on the official upload. One campaign per region, each with its own cost-per-view ceiling.</p></div>
    <div class="tablewrap"><table class="cal">
      <thead><tr><th>Region</th><th>Markets</th><th class="n">Budget</th><th class="n">Target CPV</th><th class="n">Paid views</th></tr></thead>
      <tbody><tr><td><b>Core English</b><span class="why">22.0M Spotify listeners across these six markets, and the chart and press markets that matter most to the release.</span></td><td>US, UK, Canada, Australia, New Zealand, Ireland</td><td class="n">$900</td><td class="n">$0.010 to $0.020</td><td class="n">45K to 90K</td></tr>
<tr><td><b>Southeast Asia</b><span class="why">12.4M listeners. The Philippines alone is Usher's second-largest Spotify market at 9.6M.</span></td><td>Philippines, Malaysia, Indonesia, Singapore, Thailand</td><td class="n">$500</td><td class="n">$0.002 to $0.004</td><td class="n">125K to 250K</td></tr>
<tr><td><b>Latin America</b><span class="why">3.8M listeners, and Brazil holds 12.9% of his YouTube subscribers.</span></td><td>Brazil, Mexico, Chile, Colombia</td><td class="n">$300</td><td class="n">$0.003 to $0.006</td><td class="n">50K to 100K</td></tr>
<tr><td><b>Africa</b><span class="why">1.0M Spotify listeners in South Africa, plus his TikTok and Instagram following in South Africa and Nigeria.</span></td><td>South Africa, Nigeria, Kenya, Ghana</td><td class="n">$300</td><td class="n">$0.003 to $0.006</td><td class="n">50K to 100K</td></tr>
      <tr class="tot"><td>Total</td><td>Blended $0.0037 to $0.0074 per view</td><td class="n">$2,000</td><td class="n"></td><td class="n">270K to 540K</td></tr>
      </tbody></table></div>
    <h3 class="sub-h">Who sees it</h3>
    <div class="gates">
      <div class="gt"><span class="k">Lane 01</span><h4>Usher's own viewers</h4><p>People who have watched the channel in the last year. With <b>2.5M channel views a day</b>, this is the deepest and cheapest pool in the plan. Needs the official channel linked to our ad account.</p></div>
      <div class="gt"><span class="k">Lane 02</span><h4>The R&amp;B Tour crowd</h4><p>People searching for Usher, Chris Brown, the R&amp;B Tour, Confessions and his biggest songs, plus viewers of Chris Brown, Summer Walker, Bryson Tiller, SZA and Brent Faiyaz.</p></div>
      <div class="gt"><span class="k">Lane 03</span><h4>R&amp;B and slow jam fans</h4><p>R&amp;B and soul audiences on YouTube in each region, with the strongest lane getting more budget after the first 72 hours.</p></div>
    </div>
    <div class="principles">
      <div class="pr"><span class="pn">Setup</span><h4>Built for cheap, real views</h4><p><b>YouTube placements only, video partner sites off</b>, ages 18 to 44, Target CPV bidding per region. On Gamma flights this setup has run between <b>$0.003 and $0.01 per view</b>.</p></div>
    </div>
  </section>

  <section class="sec wrap" id="social">
    <div class="sec-head"><div class="row"><span class="num">04</span><span class="ln"></span></div>
      <h2>Meta + TikTok: $1,000</h2>
      <p class="desc">Short vertical cuts that send people to <b>gamma-usher.lnk.to/OnMe</b> and on to Spotify and Apple Music. Two buckets per platform, Core and Growth, so each ad set has enough spend to learn.</p></div>
    <div class="grid">
      <div class="pc hero"><span class="mono accent">Meta: $500</span><h3>Reels and Stories to the smart link</h3><p>9:16 cuts from the video and the ON ME 001 visual, run as partnership ads from Usher's Instagram where approved, optimized for landing page views on the smart link with the Meta pixel on it.</p>
        <ul><li>Core: US, UK, Canada, Australia, $300</li><li>Growth: Philippines, Brazil, South Africa, Nigeria, Mexico, Malaysia, $200</li><li>Retarget everyone who watched 50% of a YouTube or Meta ad</li></ul>
        <div class="foot">Judged on cost per visit to Spotify or Apple Music</div></div>
      <div class="pc hero"><span class="mono accent">TikTok: $500</span><h3>Spark Ads on Usher's own posts</h3><p>His On Me TikToks run as Spark Ads from his account (7.06M followers), so the likes, follows and comments land on his posts. The best fan and creator videos using the sound join as they appear.</p>
        <ul><li>Core: US, UK, Canada, Australia, $300</li><li>Growth: Philippines, South Africa, Brazil, Nigeria, Malaysia, Indonesia, $200</li><li>Traffic to the smart link, with sound uses tracked daily</li></ul>
        <div class="foot">Judged on cost per click and new videos made with the sound</div></div>
    </div>
    <h3 class="sub-h">Cells</h3>
    <div class="tablewrap"><table class="cal">
      <thead><tr><th>Cell</th><th>Markets</th><th class="n">Budget</th><th class="n">Cost per click</th><th class="n">Smart link visits</th></tr></thead>
      <tbody><tr><td><b>Meta Core</b></td><td>US, UK, Canada, Australia</td><td class="n">$300</td><td class="n">$0.35 to $0.70</td><td class="n">450 to 850</td></tr>
<tr><td><b>Meta Growth</b></td><td>Philippines, Brazil, South Africa, Nigeria, Mexico, Malaysia</td><td class="n">$200</td><td class="n">$0.06 to $0.15</td><td class="n">1,350 to 3,350</td></tr>
<tr><td><b>TikTok Core</b></td><td>US, UK, Canada, Australia</td><td class="n">$300</td><td class="n">$0.10 to $0.25</td><td class="n">1,200 to 3,000</td></tr>
<tr><td><b>TikTok Growth</b></td><td>Philippines, South Africa, Brazil, Nigeria, Malaysia, Indonesia</td><td class="n">$200</td><td class="n">$0.03 to $0.08</td><td class="n">2,500 to 6,650</td></tr>
      <tr class="tot"><td>Total</td><td>About half of smart link visitors click through to a streaming service</td><td class="n">$1,000</td><td class="n"></td><td class="n">5,500 to 13,900</td></tr>
      </tbody></table></div>
  </section>

  <section class="sec wrap" id="pacing">
    <div class="sec-head"><div class="row"><span class="num">05</span><span class="ln"></span></div>
      <h2>Pacing</h2>
      <p class="desc">Heavy in release week, lighter over Christmas when retail spend drives US and UK ad prices up, and heavy again after the 26th when those prices fall.</p></div>
    <div class="curve" style="grid-template-columns:repeat(3,1fr)">
      <div class="cb pk"><div class="amt accent">$1,350</div><div class="col" style="height:100%"></div></div>
      <div class="cb"><div class="amt">$450</div><div class="col" style="height:33%"></div></div>
      <div class="cb"><div class="amt">$1,200</div><div class="col" style="height:89%"></div></div>
    </div>
    <div class="curve-l" style="grid-template-columns:repeat(3,1fr)">
      <div><b>Dec 12 to 18</b>Release week, 45%</div><div><b>Dec 19 to 25</b>Holiday week, 15%</div><div><b>Dec 26 to Jan 4</b>Post-holiday, 40%</div>
    </div>
    <div class="ladder">
      <div class="rung"><div class="t">Release week</div><div class="g"><b>Every campaign live by December 12.</b> First read at 72 hours: weak cuts and lanes come out, budget moves to the cheapest views and visits in each region.</div></div>
      <div class="rung"><div class="t">Holiday week</div><div class="g"><b>Core English held to a floor</b> while Q4 retail prices peak. Southeast Asia, Latin America and Africa keep running, where holiday prices barely move.</div></div>
      <div class="rung"><div class="t">Post-holiday</div><div class="g"><b>Core English back to full spend</b> as ad prices drop after Christmas, plus retargeting of everyone who watched or clicked in December.</div></div>
    </div>
  </section>

  <section class="sec wrap" id="forecast">
    <div class="sec-head"><div class="row"><span class="num">06</span><span class="ln"></span></div>
      <h2>Forecast</h2>
      <p class="desc">Ranges built from 2026 platform benchmarks for each market and from Crowd Control's own Gamma flights this fall. Directional, not guaranteed.</p></div>
    <div class="statstrip">
      <div class="stat"><div class="n">270K to 540K</div><span class="l">Paid YouTube views</span></div>
      <div class="stat"><div class="n">2,200 to 5,500</div><span class="l">Visits to Spotify and Apple Music</span></div>
      <div class="stat"><div class="n">6K to 28K</div><span class="l">Streams from those visitors in 30 days</span></div>
      <div class="stat"><div class="n">350 to 1,350</div><span class="l">Saves and library adds</span></div>
    </div>
    <div class="calc">
      <h3>What more budget buys</h3>
      <p class="cd">The same split and market mix at a higher budget. Ranges scale in a straight line, which holds up to roughly $25,000 on this audience before prices start to climb.</p>
      <div class="calc-grid one">
        <div class="ctrl"><label>Total paid media <b id="cBud">$3,000</b></label><input id="cRange" type="range" min="3000" max="25000" step="500" value="3000" /></div>
      </div>
      <div class="calc-out">
        <div class="co"><div class="n" id="oYt"></div><span class="l">Paid YouTube views</span></div>
        <div class="co"><div class="n" id="oDsp"></div><span class="l">Streaming service visits</span></div>
        <div class="co"><div class="n" id="oStr"></div><span class="l">Streams in 30 days</span></div>
        <div class="co"><div class="n" id="oFee"></div><span class="l">Total with 15% fee</span></div>
      </div>
    </div>
    <h3 class="sub-h">What the ranges are built on</h3>
    <div class="tablewrap"><table class="cal">
      <thead><tr><th>Input</th><th>Range used</th><th>Basis</th></tr></thead>
      <tbody>
      <tr><td><b>YouTube CPV, Core English</b></td><td>$0.010 to $0.020</td><td>US Gamma flight restructured to a $0.01 target in November. 2026 cross-industry skippable in-stream average $0.024</td></tr>
      <tr><td><b>YouTube CPV, Southeast Asia</b></td><td>$0.002 to $0.004</td><td>Philippines views run around a fifth of the US cost</td></tr>
      <tr><td><b>YouTube CPV, Latin America and Africa</b></td><td>$0.003 to $0.006</td><td>Mawelele "Ngiyaz'fela" for Gamma: $0.0030 per view and a 52.5% view rate in South Africa</td></tr>
      <tr><td><b>Meta CPM</b></td><td>$12 to $20 Core, $2 to $4 Growth</td><td>2026 country benchmarks: US $16 to $23, UK about $10 to $12, Brazil about $4, Philippines $1.40 to $3.50, Nigeria about $1.50</td></tr>
      <tr><td><b>TikTok cost per click</b></td><td>$0.10 to $0.25 Core, $0.03 to $0.08 Growth</td><td>Hurricane Wisdom "BRABUS MUSIC" for Gamma: 1,924 link taps at about $0.11 each. TikTok CPMs run 20% to 40% under Meta in most markets</td></tr>
      <tr><td><b>Click through to a streaming service</b></td><td>50% Meta, 35% TikTok</td><td>Share of smart link visitors who pick Spotify, Apple Music or another service</td></tr>
      <tr><td><b>Streams per visitor in 30 days</b></td><td>3 to 5</td><td>A first listen plus repeats from listeners who save the song</td></tr>
      </tbody></table></div>
  </section>

  <section class="sec wrap" id="proof">
    <div class="sec-head"><div class="row"><span class="num">07</span><span class="ln"></span></div>
      <h2>Already Working For Gamma</h2>
      <p class="desc">Crowd Control has run YouTube, Meta and TikTok on Gamma releases since October.</p></div>
    <div class="ev-grid three">
      <div class="ev"><div class="evn">$0.003</div><span class="evl">Cost per view</span><h4>Mawelele, "Ngiyaz'fela"</h4><p><b>146,047 paid views in the first 32 hours</b> with a 52.5% view rate, on the official video across its South Africa and international campaigns.</p></div>
      <div class="ev"><div class="evn">2nd flight</div><span class="evl">Repeat booking</span><h4>Usimamane and Jacquees, "My Baby"</h4><p>Gamma's Africa team came straight back with a second YouTube flight across the US and South Africa, run on the artist's Vevo channel.</p></div>
      <div class="ev"><div class="evn">$0.11</div><span class="evl">Per TikTok link tap</span><h4>Hurricane Wisdom, "BRABUS MUSIC"</h4><p><b>1,924 link taps</b> from the first $209 on TikTok, alongside YouTube views on the official video.</p></div>
    </div>
  </section>

  <section class="sec wrap" id="budget">
    <div class="sec-head"><div class="row"><span class="num">08</span><span class="ln"></span></div>
      <h2>Budget</h2>
      <p class="desc">All of the $3,000 goes to media. The fee sits on top.</p></div>
    <div class="splitbar"><div style="flex:2000" class="s1"><span>YouTube $2,000</span></div><div style="flex:500" class="s2"><span>Meta $500</span></div><div style="flex:500" class="s3"><span>TikTok $500</span></div></div>
    <div class="tablewrap"><table class="cal">
      <thead><tr><th>Line</th><th>Detail</th><th class="n">Amount</th></tr></thead>
      <tbody>
      <tr><td><b>YouTube</b><span class="why">December 12 to January 4</span></td><td>Four regional in-stream campaigns on the official video</td><td class="n">$2,000</td></tr>
      <tr><td><b>Meta and TikTok</b><span class="why">December 12 to January 4</span></td><td>Four cells, Core and Growth on each platform, to the On Me smart link</td><td class="n">$1,000</td></tr>
      <tr><td><b>Crowd Control fee</b></td><td>15% of media. Covers setup, cutdowns, daily optimization and the live report page</td><td class="n">$450</td></tr>
      <tr class="tot"><td>Total</td><td>Invoiced before spend starts</td><td class="n">$3,450</td></tr>
      </tbody></table></div>
  </section>

  <section class="sec wrap" id="reporting">
    <div class="sec-head"><div class="row"><span class="num">09</span><span class="ln"></span></div>
      <h2>Reporting</h2>
      <p class="desc">One live page for the Gamma team, refreshed daily.</p></div>
    <div class="gates">
      <div class="gt"><span class="k">Daily</span><h4>Live report page</h4><p>Spend, views, view rate, cost per view and smart link visits by region and platform, on report.crowdcontroldigital.com.</p></div>
      <div class="gt"><span class="k">72 hours</span><h4>First read</h4><p>Which regions, lanes and cuts are cheapest, and where budget moves next.</p></div>
      <div class="gt"><span class="k">January 5</span><h4>Wrap and next step</h4><p>Results against this forecast, Spotify listener change by market, and a recommendation on where to scale.</p></div>
    </div>
  </section>

  <section class="sec wrap" id="needs">
    <div class="sec-head"><div class="row"><span class="num">10</span><span class="ln"></span></div>
      <h2>What We Need</h2>
      <p class="desc">Everything needed to have all campaigns live on December 12.</p></div>
    <div class="tablewrap"><table class="cal needs">
      <thead><tr><th>Item</th><th>Why</th><th>Done</th></tr></thead>
      <tbody>
      <tr><td class="o"><b>Approval of this plan</b></td><td>Invoice goes out and setup starts the same day</td><td><label class="chk"><input type="checkbox" /></label></td></tr>
      <tr><td class="o"><b>Official video link and channel access</b></td><td>Link Usher's YouTube or Vevo channel to our Google Ads account, as Vydia did for Usimamane. Unlocks Lane 01, his own viewers</td><td><label class="chk"><input type="checkbox" /></label></td></tr>
      <tr><td class="o"><b>TikTok Spark Ad codes</b></td><td>For Usher's On Me posts, including the ON ME 001 visual</td><td><label class="chk"><input type="checkbox" /></label></td></tr>
      <tr><td class="o"><b>Instagram partnership ad approval</b></td><td>So Meta ads can run from Usher's account</td><td><label class="chk"><input type="checkbox" /></label></td></tr>
      <tr><td class="o"><b>Pixels on the smart link</b></td><td>Meta and TikTok pixels on gamma-usher.lnk.to/OnMe, or editor access so we can add them</td><td><label class="chk"><input type="checkbox" /></label></td></tr>
      <tr><td class="o"><b>Video and audio files</b></td><td>Master video file for 9:16 cutdowns, and any further visuals in the series</td><td><label class="chk"><input type="checkbox" /></label></td></tr>
      <tr><td class="o"><b>Spotify for Artists read access</b></td><td>Listener and save tracking by market for the report page</td><td><label class="chk"><input type="checkbox" /></label></td></tr>
      </tbody></table></div>
  </section>

  <section class="sec wrap" id="about">
    <div class="sec-head"><div class="row"><span class="num">11</span><span class="ln"></span></div>
      <h2>Crowd Control</h2>
      <p class="desc">A culture-first marketing agency for artists, labels, tours and the brands around them.</p></div>
    <div class="svc">
      <div><b>Paid media</b>YouTube, Meta, TikTok, Google and programmatic</div>
      <div><b>Social media</b>Strategy, content and community management</div>
      <div><b>Creators and clipping</b>Creator campaigns and clipping networks</div>
      <div><b>Creative</b>Cutdowns, motion, design and AI production</div>
      <div><b>Release marketing</b>Rollouts, playlisting and fan activations</div>
      <div><b>Tour and events</b>Ticket pacing and market-by-market media</div>
      <div><b>Email and SMS</b>Laylo fan lists and messaging</div>
      <div><b>Brand and web</b>Brand strategy and web design</div>
      <div><b>Data and reporting</b>Live report pages and research</div>
    </div>
    <div class="mono dim" style="margin:30px 0 14px">Artists</div>
    <div class="names"><span>Travis Scott</span><span>Snoop Dogg</span><span>Marshmello</span><span>Illenium</span><span>Kygo</span><span>Imagine Dragons</span><span>The Chainsmokers</span><span>Excision</span><span>Peso Pluma</span><span>KSI</span><span>Joji</span><span>88rising</span></div>
    <div class="mono dim" style="margin:26px 0 14px">Labels, promoters and brands</div>
    <div class="names sm"><span>Live Nation</span><span>AEG</span><span>Insomniac Events</span><span>Warner Bros</span><span>NBA</span><span>Apple</span><span>Amazon</span><span>Beats By Dre</span><span>Monster Energy</span><span>Foot Locker</span><span>Porsche</span><span>Golden State Warriors</span></div>
    <div class="cta">
      <div><span class="mono">Next step</span><h2 style="margin-top:12px">Talk To Us</h2></div>
      <div style="text-align:right"><a class="btn" href="mailto:hello@crowdcontroldigital.com?subject=Usher%20On%20Me%20plan%20approved">Approve the plan</a><span class="mail">hello@crowdcontroldigital.com</span></div>
    </div>
  </section>

  <footer class="wrap"><p class="fn"><b>Sources.</b> Chartmetric API (artist 757): Spotify listeners by country and city, follower and listener history, YouTube channel views and subscribers, and YouTube, TikTok and Instagram audience breakdowns, pulled December 11, 2026. kworb.net Spotify catalog streams, updated December 10, 2026. @Usher YouTube uploads via Apify, December 11, 2026. R&amp;B Tour figures from Live Nation via Pollstar. Cost benchmarks from 2026 published country data for YouTube, Meta and TikTok and from Crowd Control's Google Ads, Meta and TikTok accounts on Gamma campaigns, October and November 2026. Forecasts are directional estimates, not guarantees.</p></footer>
</div>

<script>
(function(){
  var M={"yt": [[900, 0.01, 0.02], [500, 0.002, 0.004], [300, 0.003, 0.006], [300, 0.003, 0.006]], "soc": [[300, 0.35, 0.7, 0.5, 12, 20], [200, 0.06, 0.15, 0.5, 2, 4], [300, 0.1, 0.25, 0.35, 6, 10], [200, 0.03, 0.08, 0.35, 1, 3]]};
  function fmt(n){if(n>=1e6)return (n/1e6).toFixed(1).replace(/\\.0$/,'')+'M';if(n>=1e3)return Math.round(n/1e3).toLocaleString('en-US')+'K';return Math.round(n).toLocaleString('en-US');}
  function calc(total){
    var s=total/3000, ylo=0,yhi=0,dlo=0,dhi=0;
    M.yt.forEach(function(r){ylo+=r[0]*s/r[2];yhi+=r[0]*s/r[1];});
    M.soc.forEach(function(r){dlo+=r[0]*s/r[2]*r[3];dhi+=r[0]*s/r[1]*r[3];});
    document.getElementById('cBud').textContent='$'+total.toLocaleString('en-US');
    document.getElementById('oYt').textContent=fmt(ylo)+' to '+fmt(yhi);
    document.getElementById('oDsp').textContent=fmt(dlo)+' to '+fmt(dhi);
    document.getElementById('oStr').textContent=fmt(dlo*3)+' to '+fmt(dhi*5);
    document.getElementById('oFee').textContent='$'+Math.round(total*1.15).toLocaleString('en-US');
  }
  var rg=document.getElementById('cRange');
  rg.addEventListener('input',function(){calc(+rg.value);});
  calc(3000);
  document.querySelectorAll('.needs input[type=checkbox]').forEach(function(c,i){
    var key='ccd-usher-need-'+i;
    try{if(localStorage.getItem(key)==='1'){c.checked=true;c.closest('tr').classList.add('done');}}catch(e){}
    c.addEventListener('change',function(){c.closest('tr').classList.toggle('done',c.checked);try{localStorage.setItem(key,c.checked?'1':'0');}catch(e){}});
  });
})();
</script>
</body>
</html>
`;

export function GET() {
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
