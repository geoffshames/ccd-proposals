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
  .pc.feat{border-color:rgba(253,55,55,.5)}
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
  .rv{opacity:0;transform:translateY(26px);transition:opacity .8s ease,transform .8s ease}
  .rv.in{opacity:1;transform:none}
  .nowplay{display:grid;grid-template-columns:1fr 1.4fr;gap:18px;margin:22px 0 0;align-items:stretch}
  @media(max-width:860px){.nowplay{grid-template-columns:1fr}}
  .np-l{background:var(--card);border:1px solid var(--line-2);border-left:2px solid var(--accent);padding:22px;display:flex;flex-direction:column;justify-content:center}
  .np-l h3{font-size:2rem;margin:8px 0 10px}
  .np-l p{color:var(--muted);font-size:15px;margin:0}
  .embed.yt{aspect-ratio:16/9;min-height:0;margin:0;background:radial-gradient(80% 90% at 50% 50%,rgba(253,55,55,.18),#000 70%)}
  .embed.yt iframe{width:100%;height:100%;max-width:none;position:absolute;inset:0}
  .cap2{color:var(--muted);font-size:14px;margin:-6px 0 16px}
  .viz{position:relative;background:var(--card-2);border:1px solid var(--line-2);padding:16px 12px 6px}
  .viz svg{width:100%;height:auto;display:block}
  @media(max-width:700px){.viz{overflow-x:auto}.viz svg{min-width:720px}}
  .viz .gl{stroke:#232323;stroke-width:1}
  .viz .ax{fill:rgba(255,255,255,.42);font-family:'Geist Mono',monospace;font-size:11px}
  .viz .axl{fill:rgba(255,255,255,.5);font-family:'Geist Mono',monospace;font-size:10px;letter-spacing:.14em}
  .bub circle{stroke-width:1.5;transition:opacity .25s,stroke-width .2s;cursor:pointer}
  .bub text{fill:#fff;font-family:'Geist Mono',monospace;font-size:11px;pointer-events:none}
  .bub.r-core circle{fill:rgba(253,55,55,.85);stroke:#FD3737}
  .bub.r-sea circle{fill:rgba(255,255,255,.85);stroke:#fff}
  .bub.r-sea text{fill:#0a0a0a}
  .bub.r-latam circle{fill:rgba(253,55,55,.25);stroke:#FD3737}
  .bub.r-africa circle{fill:rgba(255,255,255,.12);stroke:rgba(255,255,255,.7)}
  .bub:hover circle{stroke-width:3}
  .bsvg.dim .bub{opacity:.18}.bsvg.dim .bub.on{opacity:1}
  .legend{display:flex;gap:18px;flex-wrap:wrap;margin:12px 0 0;font-family:'Geist Mono',monospace;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
  .lg{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:7px;vertical-align:-1px}
  .lg.core{background:#FD3737}.lg.sea{background:#fff}.lg.latam{background:rgba(253,55,55,.3);border:1px solid #FD3737}.lg.africa{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.7)}
  .tip{position:absolute;pointer-events:none;background:#0a0a0a;border:1px solid var(--accent);padding:10px 12px;font-size:13px;color:var(--ink);opacity:0;transition:opacity .15s;z-index:5;min-width:170px}
  .tip b{display:block;font-family:var(--fh);text-transform:uppercase;font-size:15px;margin-bottom:3px}
  .tip span{display:block;color:var(--muted);font-size:12.5px}
  .day rect{fill:rgba(253,55,55,.45);transition:fill .2s;cursor:pointer}
  .day.pk rect{fill:rgba(253,55,55,.9)}
  .day:hover rect{fill:#fff}
  .dsvg rect{transform-origin:bottom;transform-box:fill-box;transform:scaleY(0);transition:transform .9s cubic-bezier(.2,.8,.2,1)}
  .viz.in .dsvg rect{transform:scaleY(1)}
  .explorer{background:var(--card-2);border:1px solid var(--line-2);padding:22px clamp(16px,3vw,28px)}
  .exp-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px}
  .exp-body{display:grid;grid-template-columns:1fr 1.3fr;gap:22px}
  @media(max-width:860px){.exp-body{grid-template-columns:1fr}}
  .exp-l h3{text-transform:none;font-size:1.25rem;letter-spacing:-.01em;margin:8px 0 8px;line-height:1.25}
  .ecity{color:var(--muted);font-size:14px;margin:0 0 18px}
  .esr{display:grid;grid-template-columns:150px 1fr 48px;gap:10px;align-items:center;margin-bottom:10px;font-size:13px;color:var(--muted)}
  .esr b{color:var(--ink);font-family:'Geist Mono',monospace;font-weight:500;text-align:right}
  .et{height:12px;background:rgba(255,255,255,.05);border:1px solid var(--line-2)}
  .ef{height:100%;background:var(--accent);transition:width .6s cubic-bezier(.2,.8,.2,1)}
  .ef.w{background:#fff}
  .exp-r{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
  @media(max-width:600px){.exp-r{grid-template-columns:repeat(2,1fr)}.esr{grid-template-columns:110px 1fr 44px}}
  .exp-r .co .n{font-size:1.35rem}
  .brow.hl .bf{background:#fff}
  .brow.hl .bl{color:var(--accent)}
  .splitbar>div{transition:filter .2s}.splitbar>div:hover{filter:brightness(1.25)}

  table.cal td .why{white-space:normal}

  .grain{position:fixed;inset:-50%;width:200%;height:200%;pointer-events:none;z-index:60;opacity:.07;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");animation:grain 7s steps(10) infinite}
  @keyframes grain{0%,100%{transform:translate(0,0)}20%{transform:translate(-3%,2%)}40%{transform:translate(2%,-3%)}60%{transform:translate(-2%,3%)}80%{transform:translate(3%,1%)}}
  .hero{position:relative;min-height:100vh;min-height:100svh;overflow:hidden;background:radial-gradient(70% 80% at 72% 48%,rgba(253,55,55,.16),transparent 62%),#060606;border-bottom:1px solid var(--line)}
  #globe{position:absolute;top:50%;right:-3vw;width:min(900px,64vw);height:min(900px,64vw);transform:translateY(-50%);cursor:grab;z-index:1;touch-action:pan-y}
  #globe:active{cursor:grabbing}
  .hero-shade{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(90deg,#060606 0%,rgba(6,6,6,.92) 30%,rgba(6,6,6,.35) 55%,transparent 75%),linear-gradient(180deg,transparent 70%,#060606 100%)}
  .hero-in{position:relative;z-index:3;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:space-between;padding:36px clamp(22px,5vw,88px) 34px;max-width:1500px;margin:0 auto;pointer-events:none}
  .hero-in a,.hero-in img{pointer-events:auto}
  .hero-top{display:flex;justify-content:space-between;align-items:center;gap:16px}
  .hero-mid{max-width:700px;padding:6vh 0}
  .hero-ey{display:block;margin-bottom:18px}
  .hero-title{font-size:clamp(5rem,15vw,13.5rem);line-height:.8;letter-spacing:-.045em;background:linear-gradient(180deg,#fff 55%,#9a9a9a);-webkit-background-clip:text;background-clip:text;color:transparent;animation:rise 1.2s cubic-bezier(.2,.8,.2,1) both}
  .hero-on{display:flex;gap:.22em;font-family:var(--fh);font-size:clamp(2.6rem,7vw,6rem);line-height:.9;letter-spacing:-.03em;margin-top:.12em;animation:rise 1.2s .15s cubic-bezier(.2,.8,.2,1) both}
  .hero-on .o1{color:var(--accent);text-shadow:0 0 60px rgba(253,55,55,.45)}
  .hero-on .o2{color:transparent;-webkit-text-stroke:1.5px var(--accent)}
  .hero-sub{font-family:var(--fh);text-transform:none;font-size:clamp(1.15rem,2vw,1.6rem);line-height:1.2;max-width:560px;margin:30px 0 0;color:#e8e8e8;animation:rise 1.2s .3s cubic-bezier(.2,.8,.2,1) both}
  .hero-stats{display:flex;gap:clamp(22px,4vw,54px);margin-top:36px;animation:rise 1.2s .45s cubic-bezier(.2,.8,.2,1) both}
  .hero-stats b{display:block;font-family:var(--fh);font-size:clamp(1.8rem,3.4vw,2.8rem);line-height:1}
  .hero-stats span{display:block;font-family:var(--fm);font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-top:8px}
  .hero-stats div{border-left:2px solid var(--accent);padding-left:14px}
  .hero-foot{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:clamp(24px,5vw,72px)}
  .hero-foot b{display:block;font-weight:500;font-size:14.5px;margin-top:6px}
  @keyframes rise{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
  @media(max-width:860px){#globe{right:-30vw;top:34%;width:120vw;height:120vw;opacity:.75}.hero-shade{background:linear-gradient(180deg,rgba(6,6,6,.2) 0%,rgba(6,6,6,.75) 45%,#060606 80%)}.hero-mid{padding-top:30vh}.hero-foot{grid-template-columns:1fr 1fr}.hero-foot .hint{display:none}.hero-top .mono{display:none}}
  .navbar .prog{position:absolute;left:0;bottom:-1px;height:2px;background:var(--accent);width:0;box-shadow:0 0 12px rgba(253,55,55,.8)}
  .navbar{position:sticky}
  .ibreak{position:relative;height:clamp(340px,62vh,640px);overflow:hidden;margin:72px 0 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
  .ibreak img{position:absolute;left:0;top:-12%;width:100%;height:124%;object-fit:cover;will-change:transform}
  .ibreak::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,6,6,.88) 0%,rgba(6,6,6,.45) 45%,rgba(6,6,6,.1) 100%),linear-gradient(180deg,#0a0a0a 0%,transparent 18%,transparent 80%,#0a0a0a 100%)}
  .ibreak .ib-in{position:absolute;z-index:2;left:clamp(22px,6vw,110px);bottom:clamp(28px,8vh,80px);max-width:760px}
  .ibreak .ib-n{font-family:var(--fh);text-transform:uppercase;font-size:clamp(3rem,9vw,7.5rem);line-height:.85;letter-spacing:-.04em}
  .ibreak .ib-n em{font-style:normal;color:var(--accent)}
  .ibreak p{font-family:var(--fh);text-transform:none;font-size:clamp(1.1rem,2vw,1.6rem);line-height:1.2;margin:16px 0 0;color:#eee;max-width:560px}
  .ibreak .mono{display:block;margin-bottom:14px}
  .sec-head{position:relative}
  .sec-head .bignum{position:absolute;right:0;top:30px;font-family:var(--fh);font-size:clamp(4.5rem,10vw,8.5rem);line-height:.8;overflow:visible;z-index:0;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.07);pointer-events:none;letter-spacing:-.04em}
  .stat,.ev,.gt,.pc,.co,.rm,.headline-fc>div,.sl,.fl,.mcard{background:linear-gradient(180deg,#171717 0%,#0d0d0d 100%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 20px 40px -24px rgba(0,0,0,.9);transition:border-color .35s,transform .35s,box-shadow .35s}
  .stat:hover,.ev:hover,.gt:hover,.co:hover,.rm:hover,.headline-fc>div:hover{border-color:rgba(253,55,55,.45);transform:translateY(-3px);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 24px 50px -20px rgba(253,55,55,.25)}
  .headline-fc .hf{background:linear-gradient(90deg,#fff,#ff8a8a);-webkit-background-clip:text;background-clip:text;color:transparent}
  .viz,.explorer,.tablewrap,.calc,.board{box-shadow:inset 0 1px 0 rgba(255,255,255,.05),0 30px 60px -30px rgba(0,0,0,.9)}
  .cta-wrap{position:relative;margin-top:64px;overflow:hidden;border-top:1px solid var(--line)}
  .cta-wrap img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55}
  .cta-wrap::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0a0a0a 10%,rgba(10,10,10,.6) 60%,rgba(10,10,10,.3)),linear-gradient(180deg,#0a0a0a,transparent 30%)}
  .cta-wrap .cta{position:relative;z-index:2;margin:0;border:0;padding:90px clamp(16px,4vw,28px) 90px;max-width:var(--max);margin:0 auto}
  /* services, from the agency page */
  .wa-hero{padding:10px 0 46px;border-bottom:1px solid var(--line-2)}
  .wa-mark{display:block;width:min(1000px,100%);height:auto;margin:22px 0 28px}
  .wa-line{max-width:62ch;font-family:var(--fh);text-transform:none;font-size:clamp(1.25rem,2vw,1.8rem);line-height:1.22;letter-spacing:-.01em;margin:0}
  .wa-block{padding:56px 0 0}
  .wa-k{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding-bottom:14px;border-bottom:2px solid var(--ink)}
  .wa-k span{font-family:var(--fh);text-transform:uppercase;font-size:1.3rem;letter-spacing:-.01em}
  .wa-k em{font-style:normal;font-family:var(--fm);font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
  .wa-services{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--line-2);border-bottom:1px solid var(--line-2)}
  .wa-services li{background:#070707;padding:22px 20px 20px;display:flex;flex-direction:column;min-height:220px;transition:background .4s;--si:1}
  .wa-services li:hover{background:linear-gradient(180deg,rgba(253,55,55,.12),#070707);--si:.45}
  .wa-services .n{font-family:var(--fm);font-size:10.5px;color:var(--accent)}
  .wa-services b{margin-top:10px;font-family:var(--fh);text-transform:uppercase;font-size:1.2rem;letter-spacing:-.015em;line-height:1.05}
  .wa-services p{margin:10px 0 0;font-size:13.5px;line-height:1.5;color:var(--muted);flex:1}
  .wa-services .here{margin-top:14px;align-self:flex-start;padding:5px 9px;border:1px solid rgba(253,55,55,.45);font-family:var(--fm);font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:#fafafa}
  .wa-services li:last-child{grid-column:span 2}
  .wa-top{display:flex;justify-content:space-between;align-items:flex-start}
  .wa-names{display:flex;flex-wrap:wrap;gap:4px 28px;margin-top:20px;font-family:var(--fh);text-transform:uppercase;font-size:clamp(1.4rem,2.6vw,2.4rem);letter-spacing:-.02em;line-height:1.15}
  .wa-names.sm{font-size:clamp(1.05rem,1.6vw,1.4rem);color:var(--muted)}
  @media(max-width:1100px){.wa-services{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media(max-width:600px){.wa-services{grid-template-columns:1fr}.wa-services li:last-child{grid-column:auto}.wa-services li{min-height:0}.wa-k{flex-direction:column;gap:6px}}
  .bb-si{display:block;width:clamp(54px,4.4vw,76px);height:clamp(54px,4.4vw,76px)}
  .bb-si svg{width:100%;height:100%;overflow:visible;fill:none;stroke:var(--accent);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
  .bb-si .si-fill{fill:var(--accent);stroke:none}.bb-si .si-fill-soft{fill:rgba(253,55,55,.22);stroke:none}.bb-si .si-dim{stroke:rgba(255,255,255,.28)}
  .bb-si *{animation-duration:calc(var(--d,3s) * var(--si));animation-iteration-count:infinite}
  .si-spin{transform-origin:32px 32px;animation-name:siSpin;--d:4s;animation-timing-function:linear}
  .si-sweep{fill:rgba(253,55,55,.2);stroke:none}
  .si-blink{animation-name:siBlink;--d:2s}
  .si-wave{transform-origin:50% 50%;transform-box:fill-box;animation-name:siWave;--d:1.2s;animation-timing-function:ease-in-out}
  .si-draw{stroke-dasharray:90;stroke-dashoffset:90;animation-name:siDraw;--d:3.2s}
  .si-pen{animation-name:siPen;--d:3.2s}
  .si-scroll{animation-name:siScroll;--d:4s;animation-timing-function:linear}
  .si-clip{animation-name:siClip;--d:2.4s;opacity:0}
  .si-pop{transform-origin:46px 26px;animation-name:siPop;--d:2.8s}
  .si-shine{fill:rgba(255,255,255,.55);stroke:none;animation-name:siShine;--d:2.6s}
  .si-beam{fill:rgba(253,55,55,.18);stroke:none}
  .si-beam-l{transform-origin:14px 8px;animation-name:siBeamL;--d:3s;animation-timing-function:ease-in-out}
  .si-beam-r{transform-origin:50px 8px;animation-name:siBeamR;--d:3s;animation-timing-function:ease-in-out}
  .si-cube{transform-origin:32px 32px;animation-name:siCube;--d:6s;animation-timing-function:linear}
  .si-node{fill:#050505;animation-name:siNode;--d:1.8s}
  @keyframes siSpin{to{transform:rotate(360deg)}}
  @keyframes siBlink{0%,100%{opacity:.25}50%{opacity:1}}
  @keyframes siWave{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
  @keyframes siDraw{0%{stroke-dashoffset:90}60%,100%{stroke-dashoffset:0}}
  @keyframes siPen{0%{transform:translate(-46px,32px)}60%,100%{transform:translate(0,0)}}
  @keyframes siScroll{to{transform:translateY(-42px)}}
  @keyframes siClip{0%{opacity:0;transform:translateY(6px)}25%,70%{opacity:1;transform:none}100%{opacity:0}}
  @keyframes siPop{0%,15%{transform:translateY(14px) scale(.4);opacity:0}40%,85%{transform:none;opacity:1}100%{opacity:0}}
  @keyframes siShine{0%{transform:translateX(0) skewX(-20deg)}60%,100%{transform:translateX(80px) skewX(-20deg)}}
  @keyframes siBeamL{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(18deg)}}
  @keyframes siBeamR{0%,100%{transform:rotate(14deg)}50%{transform:rotate(-18deg)}}
  @keyframes siCube{0%,50%,100%{transform:scaleX(1)}25%,75%{transform:scaleX(.55)}}
  @keyframes siNode{0%,70%,100%{fill:#050505}20%{fill:var(--accent)}}
  @media(prefers-reduced-motion:reduce){.bb-si *{animation:none!important}.si-draw{stroke-dashoffset:0}.si-clip,.si-pop{opacity:1}.grain{animation:none}}

  /* ===== spacing system ===== */
  :root{--s1:8px;--s2:16px;--s3:24px;--s4:32px;--s5:48px;--s6:72px;--s7:104px}
  .sec,.sec.wrap{padding-top:var(--s7);padding-bottom:0}
  .ctx,.ctx.wrap{padding-top:var(--s6);padding-bottom:0}
  .ibreak{margin-top:var(--s7)}
  .ibreak + .sec{padding-top:var(--s7)}
  .sec-head{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:clamp(20px,3vw,48px);row-gap:10px;align-items:start;margin-bottom:var(--s5)}
  .sec-head>*{grid-column:1}
  .sec-head .row{margin:0}
  .sec-head h2{margin:0}
  .sec-head .desc{margin:0}
  .sec-head .bignum{grid-column:2;grid-row:1 / span 3;position:static;align-self:center;top:auto;right:auto;font-size:clamp(4.5rem,9vw,8rem);line-height:.78;padding:6px 0 4px}
  @media(max-width:640px){.sec-head{grid-template-columns:1fr}.sec-head .bignum{display:none}}
  .sub-h{margin:var(--s6) 0 var(--s3)!important}
  .sec-head + .sub-h{margin-top:0!important}
  .cap2{margin:calc(var(--s2) * -1) 0 var(--s3)!important}
  .statstrip,.react-momentum{gap:var(--s2);margin:0 0 var(--s5)}
  .ev-grid,.ev-grid.three,.gates,.grid,.flow,.exp-r,.calc-out,.headline-fc,.svc{gap:var(--s2)}
  .gates{margin-top:0}
  .stat,.rm,.co{padding:var(--s3)}
  .ev,.gt,.pc,.fl,.headline-fc>div{padding:var(--s4) var(--s4) var(--s4)!important}
  .ev .evl{margin:10px 0 var(--s2)}
  .ev h4,.gt h4{margin:0 0 10px}
  .ev .so,.mig{margin-top:var(--s3)}
  .finding{margin:var(--s5) 0 0;padding:var(--s3) var(--s4)}
  .principles{margin:var(--s5) 0 0}
  .pr{padding:var(--s3) var(--s4)}
  .note,.tbl-note,.rule-line{margin-top:var(--s3)}
  .ctx h2{margin-bottom:var(--s3)}
  .ctx .lead{margin-bottom:var(--s4)}
  .headline-fc{margin:0 0 var(--s4)}
  .nowplay{margin:var(--s4) 0 0;gap:var(--s2)}
  .np-l{padding:var(--s4)}
  .two-board{gap:var(--s2)}
  .two-board .board{padding:var(--s4);margin:0}
  .board h3{margin-bottom:6px}
  .board .cap{margin-bottom:var(--s3)}
  .viz{padding:var(--s3) var(--s3) var(--s2)}
  .legend{margin-top:var(--s2)}
  .explorer{padding:var(--s4)}
  .exp-tabs{margin-bottom:var(--s4)}
  .calc{padding:var(--s4);margin-top:var(--s5)}
  .calc .cd{margin-bottom:var(--s3)}
  .calc-out{margin-top:var(--s3)}
  .curve{margin-top:var(--s5)!important}
  .curve-l{padding-top:var(--s2)}
  .ladder{margin-top:var(--s4)}
  .rung{padding:var(--s3) var(--s4)}
  .splitbar{margin-bottom:var(--s3)}
  .tablewrap{margin:0}
  table.cal th,table.cal td{padding:14px 16px}
  .wa-hero{padding:0 0 var(--s5)}
  .wa-mark{margin:var(--s4) 0 var(--s4)}
  .wa-block{padding-top:var(--s6)}
  .wa-names{margin-top:var(--s3)}
  .wa-k + .wa-names{margin-top:var(--s3)}
  .wa-names + .wa-k{margin-top:var(--s5)!important}
  .wa-services li{padding:var(--s3)}
  .cta-wrap{margin-top:var(--s7)}
  .cta-wrap .cta{padding:var(--s7) 28px}
  footer,footer.wrap{margin-top:0;padding-top:var(--s4);padding-bottom:var(--s6)}
  .ibreak .ib-in{bottom:clamp(32px,8vh,72px)}
  @media(max-width:640px){
    :root{--s4:24px;--s5:36px;--s6:52px;--s7:72px}
    .ev,.gt,.pc,.fl,.headline-fc>div{padding:var(--s3)!important}
    .two-board .board,.explorer,.calc,.np-l{padding:var(--s3)}
    .cta-wrap .cta{padding:var(--s6) 16px}
    table.cal th,table.cal td{padding:12px}
  }

  .sec-head .row{grid-column:1 / -1;grid-row:1}
  .sec-head h2{grid-row:2}
  .sec-head .desc{grid-row:3}
  .sec-head .bignum{grid-row:2 / span 2;align-self:center;padding:14px 0 0}
  .headline-fc .mono{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .exp-r .co .n{font-size:clamp(1.05rem,1.5vw,1.3rem);white-space:nowrap}
  .np-l{justify-content:flex-end}

  .sec-head .sh-t{grid-column:1;grid-row:2;display:flex;flex-direction:column;gap:10px}
  .sec-head .bignum{grid-row:2;grid-column:2;align-self:center;padding:0}
  @media(max-width:640px){
    .statstrip{grid-template-columns:repeat(2,minmax(0,1fr))}
    .stat .n{font-size:1.45rem}
    .stat .l,.co .l,.rm .rl{letter-spacing:.07em}
    .statstrip.fc{grid-template-columns:1fr}
    .statstrip.fc .stat .n{font-size:1.9rem}
    .calc-out .co .n{font-size:1.25rem}
    .ibreak{height:clamp(380px,70vh,560px)}
    .ibreak .ib-n{font-size:clamp(2.6rem,12vw,4rem)}
    .ibreak .ib-n em{display:block}
    .ibreak .ib-in{left:16px;right:16px}
    .tablewrap{overflow:visible;border:0;background:transparent}
    table.cal{min-width:0;display:block}
    table.cal thead{display:none}
    table.cal tbody{display:flex;flex-direction:column;gap:10px}
    table.cal tr{display:block;background:linear-gradient(180deg,#171717,#0d0d0d);border:1px solid var(--line-2);padding:14px 16px}
    table.cal td{display:block;border:0;padding:3px 0!important;text-align:left!important;white-space:normal}
    table.cal td.n{text-align:left!important;font-size:13px;color:var(--ink)}
    table.cal td.n:empty{display:none}
    table.cal tr.tot{border-color:rgba(253,55,55,.45)}
    table.cal td:first-child{font-size:15px;margin-bottom:4px}
  }

  @media(max-width:640px){
    table.cal td[data-l]:not(:first-child)::before{content:attr(data-l);display:inline-block;min-width:118px;font-family:var(--fm);font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--secondary);margin-right:10px}
    table.cal td .chk{vertical-align:middle}
  }

  @media(max-width:640px){
    table.cal td[data-l]:not(:first-child):not(.n)::before{display:block;min-width:0;margin:6px 0 2px}
    table.cal.needs td::before{display:none!important}
    table.cal.needs td{color:var(--muted)}
  }
</style>
</head>
<body>
<div class="tex"></div><div class="glow"></div><div class="grain"></div>
<div class="shell">
  
  <section class="hero" id="top">
    <canvas id="globe" aria-label="Globe showing where Usher's Spotify listeners are"></canvas>
    <div class="hero-shade"></div>
    <div class="hero-in">
      <div class="hero-top"><img class="cc-logo" src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control Digital" /><span class="mono">Paid media plan for gamma.</span></div>
      <div class="hero-mid">
        <span class="mono accent hero-ey">December 2026</span>
        <h1 class="hero-title">USHER</h1>
        <div class="hero-on"><span class="o1">ON</span><span class="o2">ME</span></div>
        <p class="hero-sub">$3,000 across YouTube, Meta and TikTok to move the people who already stream Usher every month from the catalog to the new single, city by city.</p>
        <div class="hero-stats">
          <div><b data-count="47.6" data-dec="1" data-suf="M">47.6M</b><span>Monthly listeners</span></div>
          <div><b data-count="15">15</b><span>Markets</span></div>
          <div><b data-count="3000" data-pre="$">$3,000</b><span>Paid media</span></div>
        </div>
      </div>
      <div class="hero-foot">
        <div><span class="mono dim">Single out</span><b>Friday, December 11</b></div>
        <div><span class="mono dim">Flight</span><b>December 12 to January 4</b></div>
        <div class="hint"><span class="mono dim">Drag the globe</span><b>Every red point is a top Spotify city</b></div>
      </div>
    </div>
  </section>


  <div class="navbar"><div class="prog"></div><div class="navbar-in">
    <a class="nb-brand" href="#top">Usher / On Me</a>
    <div class="nb-jump"><a href="#why">Opportunity</a><a href="#where">Audience</a><a href="#youtube">YouTube</a><a href="#social">Meta + TikTok</a><a href="#pacing">Pacing</a><a href="#forecast">Forecast</a><a href="#budget">Budget</a><a href="#needs">Needs</a></div>
  </div></div>

  <section class="ctx wrap">
    <div class="sh-t"><h2>The plan at a glance</h2>
    <p class="lead">"On Me" is Usher's first solo single in more than two years, and it lands the day before the R&amp;B Tour closes in Tampa. The audience is enormous and already listening: <b>47.6M Spotify listeners a month and about 2.5M YouTube channel views a day</b>, almost all of it on the catalog. Paid media makes sure that audience hears the new record first.</p>
    <div class="react-momentum" style="margin-top:8px">
      <div class="rm"><div class="rn" data-count="2000" data-pre="$">$2,000</div><span class="rl">YouTube, official video views</span></div>
      <div class="rm"><div class="rn" data-count="1000" data-pre="$">$1,000</div><span class="rl">Meta and TikTok, streams and saves</span></div>
      <div class="rm"><div class="rn">4 REGIONS</div><span class="rl">Core English, Southeast Asia, Latin America, Africa</span></div>
      <div class="rm"><div class="rn"><span data-count="24">24</span> DAYS</div><span class="rl">Release week through the first week of January</span></div>
    </div>
    <div class="headline-fc">
      <div><span class="mono dim">Paid video views</span><div class="hf">270K to 540K</div></div>
      <div><span class="mono dim">Streaming service visits</span><div class="hf">2,200 to 5,500</div></div>
      <div><span class="mono dim">Meta and TikTok impressions</span><div class="hf">162K to 375K</div></div>
    </div>
    <div class="nowplay"><div class="np-l"><span class="mono accent">Now out</span><h3>ON ME 001</h3><p>The first visual in the On Me series, posted on Usher's channel at midnight. Every visual in the series becomes a cutdown in this plan the day it lands.</p></div>
      <div class="embed yt" id="emb"><button class="embed-btn" id="embBtn" type="button">&#9654; Play ON ME 001</button><span class="embed-meta">youtube.com/@Usher</span></div></div>
    <p class="rule-line"><b>How it is judged:</b> YouTube on cost per view and view rate on the official video. Meta and TikTok on cost per visit to Spotify or Apple Music from the On Me smart link, then on saves and listener growth in Spotify for Artists.</p>
  </section>

  <section class="sec wrap rv" id="why">
    <div class="sec-head"><span class="bignum" aria-hidden="true">01</span><div class="row"><span class="num">01</span><span class="ln"></span></div>
      <h2>The Opportunity</h2>
      <p class="desc">Usher's audience is one of the biggest in R&amp;B. The catalog is what it plays.</p></div></div>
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
  <div class="ibreak"><img src="/images/usher-on-me/crowd.jpg" alt="" loading="lazy" data-par /><div class="ib-in rv"><span class="mono accent">The R&amp;B Tour</span><div class="ib-n">566,043 <em>tickets</em></div><p>Thirteen sold-out stadiums with Chris Brown, closing in Tampa on December 12. On Me picks up the next morning.</p></div></div>


  <section class="sec wrap rv" id="where">
    <div class="sec-head"><span class="bignum" aria-hidden="true">02</span><div class="row"><span class="num">02</span><span class="ln"></span></div>
      <div class="sh-t"><h2>Where The Listeners Are</h2>
      <p class="desc">Spotify monthly listeners by country and city as of December 11, 2026, for the markets in this plan. This is what the regional budgets are built on.</p></div></div>
    <div class="grid two-board">
      <div class="board"><h3>Listeners by country</h3><p class="cap">Plan markets only. Germany (3.9M), Poland (1.9M), the Netherlands (1.1M) and France (1.0M) sit outside this flight.</p><div class="brow" data-reg="core"><div class="bl">United States</div><div class="bt"><div class="bf" style="width:100.0%"></div></div><div class="bv">14M</div></div>
<div class="brow" data-reg="sea"><div class="bl">Philippines</div><div class="bt"><div class="bf" style="width:68.4%"></div></div><div class="bv">9.6M</div></div>
<div class="brow" data-reg="core"><div class="bl">United Kingdom</div><div class="bt"><div class="bf" style="width:21.8%"></div></div><div class="bv">3.1M</div></div>
<div class="brow" data-reg="core"><div class="bl">Australia</div><div class="bt"><div class="bf" style="width:21.2%"></div></div><div class="bv">3M</div></div>
<div class="brow" data-reg="latam"><div class="bl">Brazil</div><div class="bt"><div class="bf" style="width:18.4%"></div></div><div class="bv">2.6M</div></div>
<div class="brow" data-reg="sea"><div class="bl">Malaysia</div><div class="bt"><div class="bf" style="width:8.9%"></div></div><div class="bv">1.2M</div></div>
<div class="brow" data-reg="core"><div class="bl">Canada</div><div class="bt"><div class="bf" style="width:8.2%"></div></div><div class="bv">1.1M</div></div>
<div class="brow" data-reg="sea"><div class="bl">Indonesia</div><div class="bt"><div class="bf" style="width:7.9%"></div></div><div class="bv">1.1M</div></div>
<div class="brow" data-reg="africa"><div class="bl">South Africa</div><div class="bt"><div class="bf" style="width:7.1%"></div></div><div class="bv">997K</div></div>
<div class="brow" data-reg="latam"><div class="bl">Mexico</div><div class="bt"><div class="bf" style="width:6.1%"></div></div><div class="bv">858K</div></div>
<div class="brow" data-reg="core"><div class="bl">New Zealand</div><div class="bt"><div class="bf" style="width:3.0%"></div></div><div class="bv">426K</div></div>
<div class="brow" data-reg="core"><div class="bl">Ireland</div><div class="bt"><div class="bf" style="width:2.6%"></div></div><div class="bv">362K</div></div>
<div class="brow" data-reg="latam"><div class="bl">Chile</div><div class="bt"><div class="bf" style="width:2.4%"></div></div><div class="bv">334K</div></div>
<div class="brow" data-reg="sea"><div class="bl">Thailand</div><div class="bt"><div class="bf" style="width:1.8%"></div></div><div class="bv">249K</div></div>
<div class="brow" data-reg="sea"><div class="bl">Singapore</div><div class="bt"><div class="bf" style="width:1.4%"></div></div><div class="bv">200K</div></div></div>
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
    <h3 class="sub-h">Where a dollar goes furthest</h3>
    <p class="cap2">Each bubble is a plan market, sized by Spotify listeners. Higher means more YouTube views for every $100. Hover or tap a bubble.</p>
    <div class="viz"><svg viewBox="0 0 1000 460" class="bsvg" role="img" aria-label="Spotify listeners against estimated YouTube views per 100 dollars by country"><line x1="122.9" y1="30" x2="122.9" y2="400" class="gl"/><text x="122.9" y="422" class="ax" text-anchor="middle">0.2M</text><line x1="291.5" y1="30" x2="291.5" y2="400" class="gl"/><text x="291.5" y="422" class="ax" text-anchor="middle">0.5M</text><line x1="419.0" y1="30" x2="419.0" y2="400" class="gl"/><text x="419.0" y="422" class="ax" text-anchor="middle">1M</text><line x1="546.5" y1="30" x2="546.5" y2="400" class="gl"/><text x="546.5" y="422" class="ax" text-anchor="middle">2M</text><line x1="715.0" y1="30" x2="715.0" y2="400" class="gl"/><text x="715.0" y="422" class="ax" text-anchor="middle">5M</text><line x1="842.5" y1="30" x2="842.5" y2="400" class="gl"/><text x="842.5" y="422" class="ax" text-anchor="middle">10M</text><line x1="70" y1="369.5" x2="970" y2="369.5" class="gl"/><text x="60" y="373.5" class="ax" text-anchor="end">5K</text><line x1="70" y1="274.8" x2="970" y2="274.8" class="gl"/><text x="60" y="278.8" class="ax" text-anchor="end">10K</text><line x1="70" y1="180.1" x2="970" y2="180.1" class="gl"/><text x="60" y="184.1" class="ax" text-anchor="end">20K</text><line x1="70" y1="54.9" x2="970" y2="54.9" class="gl"/><text x="60" y="58.9" class="ax" text-anchor="end">50K</text>
<text x="535.0" y="448" class="axl" text-anchor="middle">SPOTIFY MONTHLY LISTENERS</text>
<text transform="translate(18 215.0) rotate(-90)" class="axl" text-anchor="middle">YOUTUBE VIEWS PER $100</text>
<g class="bub r-core" data-reg="core" data-tip="United States|14.0M listeners|about 5,600 views per $100"><circle cx="905.0" cy="355.1" r="40.0"/><text x="905.0" y="359.1" text-anchor="middle">US</text></g><g class="bub r-sea" data-reg="sea" data-tip="Philippines|9.6M listeners|about 50,000 views per $100"><circle cx="835.0" cy="54.9" r="34.1"/><text x="835.0" y="58.9" text-anchor="middle">PH</text></g><g class="bub r-core" data-reg="core" data-tip="United Kingdom|3.1M listeners|about 7,100 views per $100"><circle cx="625.1" cy="320.8" r="21.9"/><text x="625.1" y="324.8" text-anchor="middle">GB</text></g><g class="bub r-core" data-reg="core" data-tip="Australia|3.0M listeners|about 6,200 views per $100"><circle cx="619.4" cy="339.0" r="21.6"/><text x="619.4" y="343.0" text-anchor="middle">AU</text></g><g class="bub r-latam" data-reg="latam" data-tip="Brazil|2.6M listeners|about 25,000 views per $100"><circle cx="593.8" cy="149.6" r="20.6"/><text x="593.8" y="153.6" text-anchor="middle">BR</text></g><g class="bub r-sea" data-reg="sea" data-tip="Malaysia|1.2M listeners|about 33,300 views per $100"><circle cx="459.1" cy="110.3" r="16.1"/><text x="459.1" y="114.3" text-anchor="middle">MY</text></g><g class="bub r-core" data-reg="core" data-tip="Canada|1.1M listeners|about 7,700 views per $100"><circle cx="444.0" cy="310.7" r="15.7"/><text x="444.0" y="314.7" text-anchor="middle">CA</text></g><g class="bub r-sea" data-reg="sea" data-tip="Indonesia|1.1M listeners|about 40,000 views per $100"><circle cx="438.9" cy="85.4" r="15.6"/><text x="438.9" y="89.4" text-anchor="middle">ID</text></g><g class="bub r-africa" data-reg="africa" data-tip="South Africa|1.0M listeners|about 33,300 views per $100"><circle cx="418.3" cy="110.3" r="15.1"/><text x="418.3" y="114.3" text-anchor="middle">ZA</text></g><g class="bub r-latam" data-reg="latam" data-tip="Mexico|0.9M listeners|about 25,000 views per $100"><circle cx="390.7" cy="149.6" r="14.4"/><text x="390.7" y="153.6" text-anchor="middle">MX</text></g><g class="bub r-core" data-reg="core" data-tip="New Zealand|0.4M listeners|about 8,300 views per $100"><circle cx="261.9" cy="299.7" r="11.9"/><text x="261.9" y="303.7" text-anchor="middle">NZ</text></g><g class="bub r-core" data-reg="core" data-tip="Ireland|0.4M listeners|about 8,300 views per $100"><circle cx="232.2" cy="299.7" r="11.5"/><text x="232.2" y="303.7" text-anchor="middle">IE</text></g><g class="bub r-latam" data-reg="latam" data-tip="Chile|0.3M listeners|about 20,000 views per $100"><circle cx="217.0" cy="180.1" r="11.2"/><text x="217.0" y="184.1" text-anchor="middle">CL</text></g><g class="bub r-sea" data-reg="sea" data-tip="Thailand|0.2M listeners|about 33,300 views per $100"><circle cx="163.0" cy="110.3" r="10.5"/><text x="163.0" y="114.3" text-anchor="middle">TH</text></g><g class="bub r-sea" data-reg="sea" data-tip="Singapore|0.2M listeners|about 11,100 views per $100"><circle cx="123.0" cy="260.4" r="10.1"/><text x="123.0" y="264.4" text-anchor="middle">SG</text></g></svg><div class="tip" id="tip"></div></div>
<div class="legend"><span><i class="lg core"></i>Core English</span><span><i class="lg sea"></i>Southeast Asia</span><span><i class="lg latam"></i>Latin America</span><span><i class="lg africa"></i>Africa</span></div>
    <h3 class="sub-h">Who follows him, platform by platform</h3>
    <div class="ev-grid three">
      <div class="ev"><span class="evl">YouTube</span><h4>Adults 25 to 34</h4><p><b>64% of the audience is 25 to 34</b>, 56% women. Subscribers are 46% US, 12.9% Brazil, 5.2% Philippines and 4.4% UK.</p><div class="so"><span class="ml">Targeting</span>18 to 44, weighted to 25 to 34</div></div>
      <div class="ev"><span class="evl">TikTok</span><h4>Younger and mostly women</h4><p><b>69% women, 81% aged 18 to 34.</b> Followers are 66% US, 8.3% South Africa, 4.7% Brazil and 3.1% Nigeria.</p><div class="so"><span class="ml">Targeting</span>18 to 34, Africa included in Growth</div></div>
      <div class="ev"><span class="evl">Instagram</span><h4>The US core plus Lagos</h4><p><b>62% women, 47% aged 25 to 34.</b> Followers are 64% US, 8.1% Brazil, 4.7% UK and 4.2% Nigeria, with Lagos his fifth-largest follower city.</p><div class="so"><span class="ml">Targeting</span>18 to 44, Lagos and Johannesburg in Growth</div></div>
    </div>
  </section>
  <div class="ibreak"><img src="/images/usher-on-me/city.jpg" alt="" loading="lazy" data-par /><div class="ib-in rv"><span class="mono accent">Where the plan runs</span><div class="ib-n">15 <em>markets</em></div><p>From Quezon City to Atlanta, the plan follows the people already pressing play.</p></div></div>


  <section class="sec wrap rv" id="youtube">
    <div class="sec-head"><span class="bignum" aria-hidden="true">03</span><div class="row"><span class="num">03</span><span class="ln"></span></div>
      <div class="sh-t"><h2>YouTube: $2,000</h2>
      <p class="desc">Skippable in-stream ads that play the official video itself, so every paid view lands on the official upload. One campaign per region, each with its own cost-per-view ceiling.</p></div></div>
    <div class="tablewrap"><table class="cal">
      <thead><tr><th>Region</th><th>Markets</th><th class="n">Budget</th><th class="n">Target CPV</th><th class="n">Paid views</th></tr></thead>
      <tbody><tr><td><b>Core English</b><span class="why">22.0M Spotify listeners across these six markets, and the chart and press markets that matter most to the release.</span></td><td>US, UK, Canada, Australia, New Zealand, Ireland</td><td class="n">$900</td><td class="n">$0.010 to $0.020</td><td class="n">45K to 90K</td></tr>
<tr><td><b>Southeast Asia</b><span class="why">12.4M listeners. The Philippines alone is Usher's second-largest Spotify market at 9.6M.</span></td><td>Philippines, Malaysia, Indonesia, Singapore, Thailand</td><td class="n">$500</td><td class="n">$0.002 to $0.004</td><td class="n">125K to 250K</td></tr>
<tr><td><b>Latin America</b><span class="why">3.8M listeners, and Brazil holds 12.9% of his YouTube subscribers.</span></td><td>Brazil, Mexico, Chile, Colombia</td><td class="n">$300</td><td class="n">$0.003 to $0.006</td><td class="n">50K to 100K</td></tr>
<tr><td><b>Africa</b><span class="why">1.0M Spotify listeners in South Africa, plus his TikTok and Instagram following in South Africa and Nigeria.</span></td><td>South Africa, Nigeria, Kenya, Ghana</td><td class="n">$300</td><td class="n">$0.003 to $0.006</td><td class="n">50K to 100K</td></tr>
      <tr class="tot"><td>Total</td><td>Blended $0.0037 to $0.0074 per view</td><td class="n">$2,000</td><td class="n"></td><td class="n">270K to 540K</td></tr>
      </tbody></table></div>
    <h3 class="sub-h">Explore the regions</h3>
    <div class="explorer"><div class="exp-tabs" id="expTabs"><button class="chip active" data-r="core">Core English</button><button class="chip" data-r="sea">Southeast Asia</button><button class="chip" data-r="latam">Latin America</button><button class="chip" data-r="africa">Africa</button></div>
<div class="exp-body"><div class="exp-l"><span class="mono accent" id="eName"></span><h3 id="eMk"></h3><p class="ecity" id="eCity"></p>
<div class="eshare"><div class="esr"><span>Share of plan listeners</span><div class="et"><div class="ef" id="eLisBar"></div></div><b id="eLis"></b></div><div class="esr"><span>Share of total budget</span><div class="et"><div class="ef w" id="eBudBar"></div></div><b id="eBud"></b></div></div></div>
<div class="exp-r"><div class="co"><div class="n" id="eL"></div><span class="l">Spotify listeners</span></div><div class="co"><div class="n" id="eY"></div><span class="l">YouTube budget</span></div><div class="co"><div class="n" id="eC"></div><span class="l">Target CPV</span></div><div class="co"><div class="n" id="eV"></div><span class="l">Paid views</span></div><div class="co"><div class="n" id="eS"></div><span class="l">Meta and TikTok budget</span></div><div class="co"><div class="n" id="eP"></div><span class="l">Views per $100</span></div></div></div></div>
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

  <section class="sec wrap rv" id="social">
    <div class="sec-head"><span class="bignum" aria-hidden="true">04</span><div class="row"><span class="num">04</span><span class="ln"></span></div>
      <div class="sh-t"><h2>Meta + TikTok: $1,000</h2>
      <p class="desc">Short vertical cuts that send people to <b>gamma-usher.lnk.to/OnMe</b> and on to Spotify and Apple Music. Two buckets per platform, Core and Growth, so each ad set has enough spend to learn.</p></div></div>
    <div class="grid">
      <div class="pc feat"><span class="mono accent">Meta: $500</span><h3>Reels and Stories to the smart link</h3><p>9:16 cuts from the video and the ON ME 001 visual, run as partnership ads from Usher's Instagram where approved, optimized for landing page views on the smart link with the Meta pixel on it.</p>
        <ul><li>Core: US, UK, Canada, Australia, $300</li><li>Growth: Philippines, Brazil, South Africa, Nigeria, Mexico, Malaysia, $200</li><li>Retarget everyone who watched 50% of a Meta ad or visited the smart link</li></ul>
        <div class="foot">Judged on cost per visit to Spotify or Apple Music</div></div>
      <div class="pc feat"><span class="mono accent">TikTok: $500</span><h3>Spark Ads on Usher's own posts</h3><p>His On Me TikToks run as Spark Ads from his account (7.06M followers), so the likes, follows and comments land on his posts. The best fan and creator videos using the sound join as they appear.</p>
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

  <section class="sec wrap rv" id="pacing">
    <div class="sec-head"><span class="bignum" aria-hidden="true">05</span><div class="row"><span class="num">05</span><span class="ln"></span></div>
      <div class="sh-t"><h2>Pacing</h2>
      <p class="desc">Heavy in release week, lighter over Christmas when retail spend drives US and UK ad prices up, and heavy again after the 26th when those prices fall.</p></div></div>
    <h3 class="sub-h" style="margin-top:0">Spend by day</h3>
    <p class="cap2">Hover or tap any day for spend and running total.</p>
    <div class="viz"><svg viewBox="0 0 1000 262" class="dsvg" role="img" aria-label="Daily spend from December 12 to January 4"><g class="day pk" data-tip="Dec 12|Release week|$193 that day|$193 spent to date"><rect x="3.0" y="30.0" width="35.7" height="200.0"/><text x='20.8' y='252' text-anchor='middle' class='ax'>DEC 12</text></g><g class="day pk" data-tip="Dec 13|Release week|$193 that day|$386 spent to date"><rect x="44.7" y="30.0" width="35.7" height="200.0"/></g><g class="day pk" data-tip="Dec 14|Release week|$193 that day|$579 spent to date"><rect x="86.3" y="30.0" width="35.7" height="200.0"/></g><g class="day pk" data-tip="Dec 15|Release week|$193 that day|$771 spent to date"><rect x="128.0" y="30.0" width="35.7" height="200.0"/><text x='145.8' y='252' text-anchor='middle' class='ax'>DEC 15</text></g><g class="day pk" data-tip="Dec 16|Release week|$193 that day|$964 spent to date"><rect x="169.7" y="30.0" width="35.7" height="200.0"/></g><g class="day pk" data-tip="Dec 17|Release week|$193 that day|$1,157 spent to date"><rect x="211.3" y="30.0" width="35.7" height="200.0"/></g><g class="day pk" data-tip="Dec 18|Release week|$193 that day|$1,350 spent to date"><rect x="253.0" y="30.0" width="35.7" height="200.0"/><text x='270.8' y='252' text-anchor='middle' class='ax'>DEC 18</text></g><g class="day" data-tip="Dec 19|Holiday week|$64 that day|$1,414 spent to date"><rect x="294.7" y="163.3" width="35.7" height="66.7"/></g><g class="day" data-tip="Dec 20|Holiday week|$64 that day|$1,479 spent to date"><rect x="336.3" y="163.3" width="35.7" height="66.7"/></g><g class="day" data-tip="Dec 21|Holiday week|$64 that day|$1,543 spent to date"><rect x="378.0" y="163.3" width="35.7" height="66.7"/><text x='395.8' y='252' text-anchor='middle' class='ax'>DEC 21</text></g><g class="day" data-tip="Dec 22|Holiday week|$64 that day|$1,607 spent to date"><rect x="419.7" y="163.3" width="35.7" height="66.7"/></g><g class="day" data-tip="Dec 23|Holiday week|$64 that day|$1,671 spent to date"><rect x="461.3" y="163.3" width="35.7" height="66.7"/></g><g class="day" data-tip="Dec 24|Holiday week|$64 that day|$1,736 spent to date"><rect x="503.0" y="163.3" width="35.7" height="66.7"/><text x='520.8' y='252' text-anchor='middle' class='ax'>DEC 24</text></g><g class="day" data-tip="Dec 25|Holiday week|$64 that day|$1,800 spent to date"><rect x="544.7" y="163.3" width="35.7" height="66.7"/></g><g class="day" data-tip="Dec 26|Post-holiday|$120 that day|$1,920 spent to date"><rect x="586.3" y="105.6" width="35.7" height="124.4"/></g><g class="day" data-tip="Dec 27|Post-holiday|$120 that day|$2,040 spent to date"><rect x="628.0" y="105.6" width="35.7" height="124.4"/><text x='645.8' y='252' text-anchor='middle' class='ax'>DEC 27</text></g><g class="day" data-tip="Dec 28|Post-holiday|$120 that day|$2,160 spent to date"><rect x="669.7" y="105.6" width="35.7" height="124.4"/></g><g class="day" data-tip="Dec 29|Post-holiday|$120 that day|$2,280 spent to date"><rect x="711.3" y="105.6" width="35.7" height="124.4"/></g><g class="day" data-tip="Dec 30|Post-holiday|$120 that day|$2,400 spent to date"><rect x="753.0" y="105.6" width="35.7" height="124.4"/><text x='770.8' y='252' text-anchor='middle' class='ax'>DEC 30</text></g><g class="day" data-tip="Dec 31|Post-holiday|$120 that day|$2,520 spent to date"><rect x="794.7" y="105.6" width="35.7" height="124.4"/></g><g class="day" data-tip="Jan 1|Post-holiday|$120 that day|$2,640 spent to date"><rect x="836.3" y="105.6" width="35.7" height="124.4"/></g><g class="day" data-tip="Jan 2|Post-holiday|$120 that day|$2,760 spent to date"><rect x="878.0" y="105.6" width="35.7" height="124.4"/><text x='895.8' y='252' text-anchor='middle' class='ax'>JAN 2</text></g><g class="day" data-tip="Jan 3|Post-holiday|$120 that day|$2,880 spent to date"><rect x="919.7" y="105.6" width="35.7" height="124.4"/></g><g class="day" data-tip="Jan 4|Post-holiday|$120 that day|$3,000 spent to date"><rect x="961.3" y="105.6" width="35.7" height="124.4"/></g><line x1="0" y1="230" x2="1000" y2="230" class="gl"/></svg><div class="tip" id="tip2"></div></div>
    <div class="curve" style="grid-template-columns:repeat(3,1fr);margin-top:34px">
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
      <div class="rung"><div class="t">Post-holiday</div><div class="g"><b>Core English back to full spend</b> as ad prices drop after Christmas, plus retargeting, on each platform, of everyone who watched or clicked in December.</div></div>
    </div>
  </section>

  <section class="sec wrap rv" id="forecast">
    <div class="sec-head"><span class="bignum" aria-hidden="true">06</span><div class="row"><span class="num">06</span><span class="ln"></span></div>
      <div class="sh-t"><h2>Forecast</h2>
      <p class="desc">Ranges built from 2026 platform benchmarks for each market and from Crowd Control's own Gamma flights this fall. Directional, not guaranteed.</p></div></div>
    <div class="statstrip fc">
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

  <section class="sec wrap rv" id="proof">
    <div class="sec-head"><span class="bignum" aria-hidden="true">07</span><div class="row"><span class="num">07</span><span class="ln"></span></div>
      <div class="sh-t"><h2>Already Working For Gamma</h2>
      <p class="desc">Crowd Control has run YouTube, Meta and TikTok on Gamma releases since October.</p></div></div>
    <div class="ev-grid three">
      <div class="ev"><div class="evn">$0.003</div><span class="evl">Cost per view</span><h4>Mawelele, "Ngiyaz'fela"</h4><p><b>146,047 paid views in the first 32 hours</b> with a 52.5% view rate, on the official video across its South Africa and international campaigns.</p></div>
      <div class="ev"><div class="evn">2nd flight</div><span class="evl">Repeat booking</span><h4>Usimamane and Jacquees, "My Baby"</h4><p>Gamma's Africa team came straight back with a second YouTube flight across the US and South Africa, run on the artist's Vevo channel.</p></div>
      <div class="ev"><div class="evn">$0.11</div><span class="evl">Per TikTok link tap</span><h4>Hurricane Wisdom, "BRABUS MUSIC"</h4><p><b>1,924 link taps</b> from the first $209 on TikTok, alongside YouTube views on the official video.</p></div>
    </div>
  </section>

  
  <div class="ibreak"><img src="/images/usher-on-me/mic.jpg" alt="" loading="lazy" data-par /><div class="ib-in rv"><span class="mono accent">The record</span><div class="ib-n">On <em>Me</em></div><p>His first solo single in more than two years, produced by Usher himself.</p></div></div>
  <section class="sec wrap rv" id="budget">
    <div class="sec-head"><span class="bignum" aria-hidden="true">08</span><div class="row"><span class="num">08</span><span class="ln"></span></div>
      <div class="sh-t"><h2>Budget</h2>
      <p class="desc">All of the $3,000 goes to media. The fee sits on top.</p></div></div>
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

  <section class="sec wrap rv" id="reporting">
    <div class="sec-head"><span class="bignum" aria-hidden="true">09</span><div class="row"><span class="num">09</span><span class="ln"></span></div>
      <div class="sh-t"><h2>Reporting</h2>
      <p class="desc">One live page for the Gamma team, refreshed daily.</p></div></div>
    <div class="gates">
      <div class="gt"><span class="k">Daily</span><h4>Live report page</h4><p>Spend, views, view rate, cost per view and smart link visits by region and platform, on report.crowdcontroldigital.com.</p></div>
      <div class="gt"><span class="k">72 hours</span><h4>First read</h4><p>Which regions, lanes and cuts are cheapest, and where budget moves next.</p></div>
      <div class="gt"><span class="k">January 5</span><h4>Wrap and next step</h4><p>Results against this forecast, Spotify listener change by market, and a recommendation on where to scale.</p></div>
    </div>
  </section>

  <section class="sec wrap rv" id="needs">
    <div class="sec-head"><span class="bignum" aria-hidden="true">10</span><div class="row"><span class="num">10</span><span class="ln"></span></div>
      <div class="sh-t"><h2>What We Need</h2>
      <p class="desc">Everything needed to have all campaigns live on December 12.</p></div></div>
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

  
  <section class="sec wrap rv" id="about">
    <div class="wa-hero">
      <div class="sec-head" style="margin:0"><div class="row"><span class="num">11</span><span class="ln"></span></div></div>
      <img class="wa-mark" src="/images/usher-on-me/cc-wordmark.svg" alt="Crowd Control" width="2198" height="307" />
      <p class="wa-line">A culture-first marketing agency for brands, artists and platforms since 2015. Strategy, creative and paid media under one roof, measured in attention, sales, streams and fans.</p>
    </div>
    <div class="wa-block">
      <div class="wa-k"><span>What we do</span><em>11 services, each a phone call away</em></div>
      <ol class="wa-services"><li class="rv"><div class="wa-top"><span class="n">01</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26"/><circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="6"/><g class="si-spin"><path d="M32 32 L32 6"/><path d="M32 32 L32 6 A26 26 0 0 1 50.4 13.6 Z" class="si-sweep"/></g><circle cx="44" cy="22" r="2.6" class="si-fill si-blink"/></svg></span></div><b>Strategy &amp; Consulting</b><p>Release, launch and growth strategy built on real data, from a single drop to a twelve-month plan.</p><span class="here">This plan: 01</span></li><li class="rv"><div class="wa-top"><span class="n">02</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><line x1="10" y1="20" x2="10" y2="44" class="si-wave" style="animation-delay:0.00s"/><line x1="18" y1="20" x2="18" y2="44" class="si-wave" style="animation-delay:0.12s"/><line x1="26" y1="20" x2="26" y2="44" class="si-wave" style="animation-delay:0.24s"/><line x1="34" y1="20" x2="34" y2="44" class="si-wave" style="animation-delay:0.36s"/><line x1="42" y1="20" x2="42" y2="44" class="si-wave" style="animation-delay:0.48s"/><line x1="50" y1="20" x2="50" y2="44" class="si-wave" style="animation-delay:0.60s"/></svg></span></div><b>Social Listening</b><p>Daily sentiment and share-of-voice dashboards across every platform.</p><span class="here">Audience: 02</span></li><li class="rv"><div class="wa-top"><span class="n">03</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M8 48 C 18 20, 30 52, 40 30 S 54 18, 56 16" class="si-draw"/><path d="M50 10 L58 18 L30 46 L22 46 L22 38 Z" class="si-pen"/></svg></span></div><b>Creative Services</b><p>Campaign creative, content and edits made for the feed they will run in.</p><span class="here">Cutdowns: 04</span></li><li class="rv"><div class="wa-top"><span class="n">04</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><rect x="18" y="6" width="28" height="52" rx="5"/><clipPath id="si-feed"><rect x="21" y="12" width="22" height="40"/></clipPath><g clip-path="url(#si-feed)"><g class="si-scroll"><g><rect x="23" y="13" width="18" height="8" class="si-fill-soft"/><line x1="23" y1="24" x2="35" y2="24"/></g><g><rect x="23" y="27" width="18" height="8" class="si-fill-soft"/><line x1="23" y1="38" x2="35" y2="38"/></g><g><rect x="23" y="41" width="18" height="8" class="si-fill-soft"/><line x1="23" y1="52" x2="35" y2="52"/></g><g><rect x="23" y="55" width="18" height="8" class="si-fill-soft"/><line x1="23" y1="66" x2="35" y2="66"/></g><g><rect x="23" y="69" width="18" height="8" class="si-fill-soft"/><line x1="23" y1="80" x2="35" y2="80"/></g><g><rect x="23" y="83" width="18" height="8" class="si-fill-soft"/><line x1="23" y1="94" x2="35" y2="94"/></g></g></g></svg></span></div><b>Social Media Management</b><p>Channels run day to day: the calendar, the posts, the replies and the read on what is working.</p><span class="here">Available</span></li><li class="rv"><div class="wa-top"><span class="n">05</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><g class="si-clip" style="animation-delay:0.00s"><rect x="10" y="14" width="26" height="20" rx="2"/><path d="M20 20 L28 24 L20 28 Z" class="si-fill"/></g><g class="si-clip" style="animation-delay:0.35s"><rect x="19" y="21" width="26" height="20" rx="2"/><path d="M29 27 L37 31 L29 35 Z" class="si-fill"/></g><g class="si-clip" style="animation-delay:0.70s"><rect x="28" y="28" width="26" height="20" rx="2"/><path d="M38 34 L46 38 L38 42 Z" class="si-fill"/></g></svg></span></div><b>Creator Marketing &amp; Clipping</b><p>Creators, clippers and UGC that reach people who would never follow your account.</p><span class="here">Spark Ads: 04</span></li><li class="rv"><div class="wa-top"><span class="n">06</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M8 54 H58 M8 54 V10" class="si-dim"/><path d="M10 48 L22 40 L32 44 L44 26 L56 14" class="si-draw"/><circle cx="56" cy="14" r="3" class="si-fill si-blink"/></svg></span></div><b>Paid Media</b><p>Paid social, search and video bought against outcomes: streams, tickets and sales.</p><span class="here">YouTube: 03</span></li><li class="rv"><div class="wa-top"><span class="n">07</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><rect x="8" y="26" width="40" height="28" rx="2"/><path d="M8 28 L28 42 L48 28"/><g class="si-pop"><rect x="34" y="8" width="24" height="16" rx="4"/><path d="M40 24 L38 30 L46 24"/><circle cx="41" cy="16" r="1.6" class="si-fill"/><circle cx="46" cy="16" r="1.6" class="si-fill"/><circle cx="51" cy="16" r="1.6" class="si-fill"/></g></svg></span></div><b>Email &amp; SMS</b><p>Programs that turn followers into a list you own, and the list into tickets and streams.</p><span class="here">Available</span></li><li class="rv"><div class="wa-top"><span class="n">08</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><rect x="6" y="10" width="52" height="28"/><path d="M24 38 V56 M40 38 V56 M18 56 H46"/><clipPath id="si-board"><rect x="7" y="11" width="50" height="26"/></clipPath><g clip-path="url(#si-board)"><rect x="-10" y="6" width="10" height="40" class="si-shine" transform="skewX(-20)"/></g><circle cx="32" cy="24" r="7" class="si-fill-soft"/></svg></span></div><b>Billboards &amp; OOH</b><p>Out-of-home placements, from a single board to a city takeover.</p><span class="here">Available</span></li><li class="rv"><div class="wa-top"><span class="n">09</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M6 56 H58"/><g class="si-beam-l"><path d="M14 8 L4 52 H24 Z" class="si-beam"/></g><g class="si-beam-r"><path d="M50 8 L40 52 H60 Z" class="si-beam"/></g><circle cx="14" cy="8" r="3" class="si-fill"/><circle cx="50" cy="8" r="3" class="si-fill"/></svg></span></div><b>Event Production</b><p>Launch events, activations and fan experiences.</p><span class="here">Available</span></li><li class="rv"><div class="wa-top"><span class="n">10</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><g class="si-cube"><path d="M32 8 L54 20 L54 44 L32 56 L10 44 L10 20 Z"/><path d="M32 8 L32 32 M10 20 L32 32 L54 20 M32 32 L32 56" class="si-dim"/></g></svg></span></div><b>World Building &amp; Tech</b><p>Custom sites, games and member systems, built and run in house.</p><span class="here">Reporting: 09</span></li><li class="rv"><div class="wa-top"><span class="n">11</span><span class="bb-si" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="12" cy="16" r="3.4" class="si-node" style="animation-delay:0.00s"/><circle cx="12" cy="48" r="3.4" class="si-node" style="animation-delay:0.18s"/><circle cx="32" cy="10" r="3.4" class="si-node" style="animation-delay:0.36s"/><circle cx="32" cy="32" r="3.4" class="si-node" style="animation-delay:0.54s"/><circle cx="32" cy="54" r="3.4" class="si-node" style="animation-delay:0.72s"/><circle cx="52" cy="22" r="3.4" class="si-node" style="animation-delay:0.90s"/><circle cx="52" cy="42" r="3.4" class="si-node" style="animation-delay:1.08s"/><path d="M12 16 L32 10 M12 16 L32 32 M12 48 L32 32 M12 48 L32 54 M32 10 L52 22 M32 32 L52 22 M32 32 L52 42 M32 54 L52 42" class="si-dim"/></svg></span></div><b>AI-Enablement</b><p>Custom AI agents and tools for marketing teams, and getting named when people ask AI.</p><span class="here">Available</span></li></ol>
    </div>
    <div class="wa-block" style="padding-bottom:10px">
      <div class="wa-k"><span>Artists</span></div>
      <div class="wa-names"><span>Travis Scott</span><span>Snoop Dogg</span><span>Marshmello</span><span>Illenium</span><span>Kygo</span><span>Imagine Dragons</span><span>The Chainsmokers</span><span>Excision</span><span>Peso Pluma</span><span>KSI</span><span>Joji</span><span>88rising</span></div>
      <div class="wa-k" style="margin-top:34px"><span>Select clients</span></div>
      <div class="wa-names sm"><span>Warner Bros</span><span>Amazon</span><span>Apple</span><span>Beats By Dre</span><span>NBA</span><span>Golden State Warriors</span><span>Porsche</span><span>Monster Energy</span><span>Foot Locker</span><span>Polymarket</span></div>
      <div class="wa-k" style="margin-top:34px"><span>Live and events</span></div>
      <div class="wa-names sm"><span>Live Nation</span><span>AEG</span><span>Insomniac Events</span><span>Brooklyn Mirage</span><span>Avant Gardner</span><span>Vibra Urbana</span></div>
    </div>
  </section>
  <div class="cta-wrap"><img src="/images/usher-on-me/silk.jpg" alt="" loading="lazy" />
    <div class="cta">
      <div><span class="mono">Next step</span><h2 style="margin-top:12px">Talk To Us</h2></div>
      <div style="text-align:right"><a class="btn" href="mailto:hello@crowdcontroldigital.com?subject=Usher%20On%20Me%20plan%20approved">Approve the plan</a><span class="mail">hello@crowdcontroldigital.com</span></div>
    </div>
  </div>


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
  (function(){
    var cv=document.getElementById('globe'); if(!cv) return;
    var ctx=cv.getContext('2d'), LAND=[[-50.8,-72.8],[-48.4,-70.9],[-48.4,-67.3],[-46.0,-72.7],[-46.0,-69.2],[-46.0,169.6],[-43.6,-70.0],[-43.6,-66.7],[-43.6,170.0],[-41.2,-70.7],[-41.2,-67.5],[-41.2,147.9],[-41.2,173.6],[-38.8,-71.4],[-38.8,-68.3],[-38.8,-65.2],[-38.8,-62.1],[-38.8,176.9],[-36.4,-72.0],[-36.4,-69.0],[-36.4,-66.0],[-36.4,-63.0],[-36.4,-60.0],[-36.4,-57.0],[-36.4,141.0],[-36.4,144.0],[-36.4,147.0],[-36.4,150.0],[-34.0,-69.7],[-34.0,-66.8],[-34.0,-63.9],[-34.0,-61.0],[-34.0,-58.1],[-34.0,-55.2],[-34.0,20.3],[-34.0,23.2],[-34.0,116.1],[-34.0,119.0],[-34.0,136.5],[-34.0,139.4],[-34.0,142.3],[-34.0,145.2],[-34.0,148.1],[-34.0,151.0],[-31.6,-69.4],[-31.6,-66.6],[-31.6,-63.8],[-31.6,-60.9],[-31.6,-58.1],[-31.6,-55.3],[-31.6,-52.4],[-31.6,18.4],[-31.6,21.3],[-31.6,24.1],[-31.6,26.9],[-31.6,117.6],[-31.6,120.5],[-31.6,123.3],[-31.6,126.1],[-31.6,129.0],[-31.6,131.8],[-31.6,134.6],[-31.6,137.5],[-31.6,140.3],[-31.6,143.1],[-31.6,146.0],[-31.6,148.8],[-31.6,151.7],[-29.2,-69.2],[-29.2,-66.5],[-29.2,-63.7],[-29.2,-60.9],[-29.2,-58.2],[-29.2,-55.4],[-29.2,-52.6],[-29.2,-49.8],[-29.2,19.4],[-29.2,22.2],[-29.2,24.9],[-29.2,27.7],[-29.2,30.5],[-29.2,116.3],[-29.2,119.1],[-29.2,121.8],[-29.2,124.6],[-29.2,127.4],[-29.2,130.2],[-29.2,132.9],[-29.2,135.7],[-29.2,138.5],[-29.2,141.2],[-29.2,144.0],[-29.2,146.8],[-29.2,149.5],[-29.2,152.3],[-26.8,-69.0],[-26.8,-66.3],[-26.8,-63.6],[-26.8,-60.9],[-26.8,-58.2],[-26.8,-55.5],[-26.8,-52.8],[-26.8,-50.1],[-26.8,17.6],[-26.8,20.3],[-26.8,23.0],[-26.8,25.7],[-26.8,28.4],[-26.8,31.1],[-26.8,115.0],[-26.8,117.7],[-26.8,120.5],[-26.8,123.2],[-26.8,125.9],[-26.8,128.6],[-26.8,131.3],[-26.8,134.0],[-26.8,136.7],[-26.8,139.4],[-26.8,142.1],[-26.8,144.8],[-26.8,147.5],[-26.8,150.2],[-26.8,152.9],[-24.4,-68.8],[-24.4,-66.2],[-24.4,-63.5],[-24.4,-60.9],[-24.4,-58.2],[-24.4,-55.6],[-24.4,-52.9],[-24.4,-50.3],[-24.4,-47.6],[-24.4,15.9],[-24.4,18.5],[-24.4,21.2],[-24.4,23.8],[-24.4,26.5],[-24.4,29.1],[-24.4,31.8],[-24.4,34.4],[-24.4,45.0],[-24.4,113.8],[-24.4,116.5],[-24.4,119.1],[-24.4,121.8],[-24.4,124.4],[-24.4,127.1],[-24.4,129.7],[-24.4,132.4],[-24.4,135.0],[-24.4,137.6],[-24.4,140.3],[-24.4,142.9],[-24.4,145.6],[-24.4,148.2],[-24.4,150.9],[-22.0,-68.6],[-22.0,-66.0],[-22.0,-63.5],[-22.0,-60.9],[-22.0,-58.3],[-22.0,-55.7],[-22.0,-53.1],[-22.0,-50.5],[-22.0,-47.9],[-22.0,-45.3],[-22.0,-42.7],[-22.0,14.2],[-22.0,16.8],[-22.0,19.4],[-22.0,22.0],[-22.0,24.6],[-22.0,27.2],[-22.0,29.8],[-22.0,32.4],[-22.0,35.0],[-22.0,45.3],[-22.0,47.9],[-22.0,115.3],[-22.0,117.8],[-22.0,120.4],[-22.0,123.0],[-22.0,125.6],[-22.0,128.2],[-22.0,130.8],[-22.0,133.4],[-22.0,136.0],[-22.0,138.6],[-22.0,141.2],[-22.0,143.7],[-22.0,146.3],[-22.0,148.9],[-19.6,-70.2],[-19.6,-67.7],[-19.6,-65.1],[-19.6,-62.6],[-19.6,-60.0],[-19.6,-57.4],[-19.6,-54.9],[-19.6,-52.3],[-19.6,-49.8],[-19.6,-47.2],[-19.6,-44.7],[-19.6,-42.1],[-19.6,14.0],[-19.6,16.6],[-19.6,19.1],[-19.6,21.7],[-19.6,24.3],[-19.6,26.8],[-19.6,29.4],[-19.6,31.9],[-19.6,34.5],[-19.6,44.7],[-19.6,47.2],[-19.6,121.3],[-19.6,123.8],[-19.6,126.4],[-19.6,128.9],[-19.6,131.5],[-19.6,134.0],[-19.6,136.6],[-19.6,139.1],[-19.6,141.7],[-19.6,144.3],[-19.6,146.8],[-17.2,-71.7],[-17.2,-69.2],[-17.2,-66.7],[-17.2,-64.2],[-17.2,-61.7],[-17.2,-59.2],[-17.2,-56.6],[-17.2,-54.1],[-17.2,-51.6],[-17.2,-49.1],[-17.2,-46.6],[-17.2,-44.1],[-17.2,-41.5],[-17.2,13.8],[-17.2,16.4],[-17.2,18.9],[-17.2,21.4],[-17.2,23.9],[-17.2,26.4],[-17.2,29.0],[-17.2,31.5],[-17.2,34.0],[-17.2,36.5],[-17.2,46.6],[-17.2,49.1],[-17.2,124.6],[-17.2,127.1],[-17.2,129.7],[-17.2,132.2],[-17.2,134.7],[-17.2,137.2],[-17.2,142.2],[-17.2,144.8],[-14.8,-75.7],[-14.8,-73.2],[-14.8,-70.8],[-14.8,-68.3],[-14.8,-65.8],[-14.8,-63.3],[-14.8,-60.8],[-14.8,-58.3],[-14.8,-55.9],[-14.8,-53.4],[-14.8,-50.9],[-14.8,-48.4],[-14.8,-45.9],[-14.8,-43.4],[-14.8,-41.0],[-14.8,13.7],[-14.8,16.1],[-14.8,18.6],[-14.8,21.1],[-14.8,23.6],[-14.8,26.1],[-14.8,28.6],[-14.8,31.0],[-14.8,33.5],[-14.8,36.0],[-14.8,38.5],[-14.8,48.4],[-14.8,125.4],[-14.8,127.9],[-14.8,130.3],[-14.8,132.8],[-14.8,135.3],[-14.8,142.8],[-12.4,-76.4],[-12.4,-74.0],[-12.4,-71.5],[-12.4,-69.0],[-12.4,-66.6],[-12.4,-64.1],[-12.4,-61.6],[-12.4,-59.2],[-12.4,-56.7],[-12.4,-54.2],[-12.4,-51.8],[-12.4,-49.3],[-12.4,-46.8],[-12.4,-44.4],[-12.4,-41.9],[-12.4,-39.5],[-12.4,14.8],[-12.4,17.3],[-12.4,19.7],[-12.4,22.2],[-12.4,24.7],[-12.4,27.1],[-12.4,29.6],[-12.4,32.1],[-12.4,34.5],[-12.4,37.0],[-12.4,39.5],[-12.4,49.3],[-12.4,133.2],[-12.4,135.6],[-12.4,143.0],[-10.0,-77.1],[-10.0,-74.7],[-10.0,-72.2],[-10.0,-69.8],[-10.0,-67.3],[-10.0,-64.9],[-10.0,-62.4],[-10.0,-60.0],[-10.0,-57.6],[-10.0,-55.1],[-10.0,-52.7],[-10.0,-50.2],[-10.0,-47.8],[-10.0,-45.3],[-10.0,-42.9],[-10.0,-40.4],[-10.0,-38.0],[-10.0,13.5],[-10.0,15.9],[-10.0,18.4],[-10.0,20.8],[-10.0,23.3],[-10.0,25.7],[-10.0,28.2],[-10.0,30.6],[-10.0,33.1],[-10.0,35.5],[-10.0,38.0],[-10.0,123.7],[-10.0,148.2],[-7.6,-77.8],[-7.6,-75.4],[-7.6,-73.0],[-7.6,-70.5],[-7.6,-68.1],[-7.6,-65.7],[-7.6,-63.2],[-7.6,-60.8],[-7.6,-58.4],[-7.6,-55.9],[-7.6,-53.5],[-7.6,-51.1],[-7.6,-48.6],[-7.6,-46.2],[-7.6,-43.8],[-7.6,-41.4],[-7.6,-38.9],[-7.6,-36.5],[-7.6,14.6],[-7.6,17.0],[-7.6,19.5],[-7.6,21.9],[-7.6,24.3],[-7.6,26.8],[-7.6,29.2],[-7.6,31.6],[-7.6,34.1],[-7.6,36.5],[-7.6,38.9],[-7.6,109.5],[-7.6,111.9],[-7.6,126.5],[-7.6,131.4],[-7.6,138.6],[-7.6,141.1],[-7.6,143.5],[-7.6,145.9],[-5.2,-80.9],[-5.2,-78.5],[-5.2,-76.1],[-5.2,-73.7],[-5.2,-71.3],[-5.2,-68.9],[-5.2,-66.4],[-5.2,-64.0],[-5.2,-61.6],[-5.2,-59.2],[-5.2,-56.8],[-5.2,-54.4],[-5.2,-51.9],[-5.2,-49.5],[-5.2,-47.1],[-5.2,-44.7],[-5.2,-42.3],[-5.2,-39.9],[-5.2,-37.4],[-5.2,13.3],[-5.2,15.7],[-5.2,18.1],[-5.2,20.5],[-5.2,23.0],[-5.2,25.4],[-5.2,27.8],[-5.2,30.2],[-5.2,32.6],[-5.2,35.0],[-5.2,37.4],[-5.2,39.9],[-5.2,105.1],[-5.2,119.6],[-5.2,122.0],[-5.2,138.9],[-5.2,141.3],[-5.2,143.8],[-2.8,-78.5],[-2.8,-76.1],[-2.8,-73.7],[-2.8,-71.3],[-2.8,-68.9],[-2.8,-66.4],[-2.8,-64.0],[-2.8,-61.6],[-2.8,-59.2],[-2.8,-56.8],[-2.8,-54.4],[-2.8,-51.9],[-2.8,-49.5],[-2.8,-47.1],[-2.8,-44.7],[-2.8,-42.3],[-2.8,10.9],[-2.8,13.3],[-2.8,15.7],[-2.8,18.1],[-2.8,20.5],[-2.8,23.0],[-2.8,25.4],[-2.8,27.8],[-2.8,30.2],[-2.8,32.6],[-2.8,35.0],[-2.8,37.4],[-2.8,39.9],[-2.8,102.7],[-2.8,105.1],[-2.8,112.3],[-2.8,114.8],[-2.8,119.6],[-2.8,122.0],[-2.8,134.1],[-2.8,136.5],[-2.8,138.9],[-2.8,141.3],[-2.8,151.0],[-0.4,-78.5],[-0.4,-76.1],[-0.4,-73.7],[-0.4,-71.3],[-0.4,-68.9],[-0.4,-66.4],[-0.4,-64.0],[-0.4,-61.6],[-0.4,-59.2],[-0.4,-56.8],[-0.4,-54.4],[-0.4,-51.9],[-0.4,-49.5],[-0.4,10.9],[-0.4,13.3],[-0.4,15.7],[-0.4,18.1],[-0.4,20.5],[-0.4,23.0],[-0.4,25.4],[-0.4,27.8],[-0.4,30.2],[-0.4,32.6],[-0.4,35.0],[-0.4,37.4],[-0.4,39.9],[-0.4,42.3],[-0.4,100.3],[-0.4,102.7],[-0.4,109.9],[-0.4,112.3],[-0.4,114.8],[-0.4,117.2],[-0.4,122.0],[2.0,-78.5],[2.0,-76.1],[2.0,-73.7],[2.0,-71.3],[2.0,-68.9],[2.0,-66.4],[2.0,-64.0],[2.0,-61.6],[2.0,-59.2],[2.0,-56.8],[2.0,-54.4],[2.0,-51.9],[2.0,10.9],[2.0,13.3],[2.0,15.7],[2.0,18.1],[2.0,20.5],[2.0,23.0],[2.0,25.4],[2.0,27.8],[2.0,30.2],[2.0,32.6],[2.0,35.0],[2.0,37.4],[2.0,39.9],[2.0,42.3],[2.0,44.7],[2.0,100.3],[2.0,102.7],[2.0,112.3],[2.0,114.8],[2.0,117.2],[4.4,-76.1],[4.4,-73.7],[4.4,-71.3],[4.4,-68.9],[4.4,-66.4],[4.4,-64.0],[4.4,-61.6],[4.4,-59.2],[4.4,-56.8],[4.4,-54.4],[4.4,-51.9],[4.4,6.0],[4.4,10.9],[4.4,13.3],[4.4,15.7],[4.4,18.1],[4.4,20.5],[4.4,23.0],[4.4,25.4],[4.4,27.8],[4.4,30.2],[4.4,32.6],[4.4,35.0],[4.4,37.4],[4.4,39.9],[4.4,42.3],[4.4,44.7],[4.4,47.1],[4.4,97.9],[4.4,102.7],[4.4,114.8],[4.4,117.2],[4.4,126.8],[6.8,-75.4],[6.8,-73.0],[6.8,-70.5],[6.8,-68.1],[6.8,-65.7],[6.8,-63.2],[6.8,-60.8],[6.8,-58.4],[6.8,-9.7],[6.8,-7.3],[6.8,-4.9],[6.8,-2.4],[6.8,0.0],[6.8,2.4],[6.8,4.9],[6.8,7.3],[6.8,9.7],[6.8,12.2],[6.8,14.6],[6.8,17.0],[6.8,19.5],[6.8,21.9],[6.8,24.3],[6.8,26.8],[6.8,29.2],[6.8,31.6],[6.8,34.1],[6.8,36.5],[6.8,38.9],[6.8,41.4],[6.8,43.8],[6.8,46.2],[6.8,48.6],[6.8,80.3],[6.8,116.8],[6.8,124.1],[9.2,-82.7],[9.2,-75.4],[9.2,-73.0],[9.2,-70.5],[9.2,-68.1],[9.2,-65.7],[9.2,-63.2],[9.2,-60.8],[9.2,-12.2],[9.2,-9.7],[9.2,-7.3],[9.2,-4.9],[9.2,-2.4],[9.2,0.0],[9.2,2.4],[9.2,4.9],[9.2,7.3],[9.2,9.7],[9.2,12.2],[9.2,14.6],[9.2,17.0],[9.2,19.5],[9.2,21.9],[9.2,24.3],[9.2,26.8],[9.2,29.2],[9.2,31.6],[9.2,34.1],[9.2,36.5],[9.2,38.9],[9.2,41.4],[9.2,43.8],[9.2,46.2],[9.2,48.6],[9.2,77.8],[9.2,80.3],[9.2,99.7],[11.6,-86.3],[11.6,-83.8],[11.6,-14.8],[11.6,-12.3],[11.6,-9.9],[11.6,-7.4],[11.6,-4.9],[11.6,-2.5],[11.6,0.0],[11.6,2.5],[11.6,4.9],[11.6,7.4],[11.6,9.9],[11.6,12.3],[11.6,14.8],[11.6,17.3],[11.6,19.7],[11.6,22.2],[11.6,24.7],[11.6,27.1],[11.6,29.6],[11.6,32.1],[11.6,34.5],[11.6,37.0],[11.6,39.5],[11.6,41.9],[11.6,76.4],[11.6,78.9],[11.6,103.6],[11.6,106.0],[11.6,108.5],[14.0,-90.6],[14.0,-88.1],[14.0,-85.7],[14.0,-16.1],[14.0,-13.7],[14.0,-11.2],[14.0,-8.7],[14.0,-6.2],[14.0,-3.7],[14.0,-1.2],[14.0,1.2],[14.0,3.7],[14.0,6.2],[14.0,8.7],[14.0,11.2],[14.0,13.7],[14.0,16.1],[14.0,18.6],[14.0,21.1],[14.0,23.6],[14.0,26.1],[14.0,28.6],[14.0,31.0],[14.0,33.5],[14.0,36.0],[14.0,38.5],[14.0,41.0],[14.0,43.4],[14.0,45.9],[14.0,75.7],[14.0,78.2],[14.0,98.1],[14.0,100.6],[14.0,103.0],[14.0,105.5],[14.0,108.0],[14.0,122.9],[16.4,-96.9],[16.4,-94.4],[16.4,-91.9],[16.4,-89.4],[16.4,-16.4],[16.4,-13.8],[16.4,-11.3],[16.4,-8.8],[16.4,-6.3],[16.4,-3.8],[16.4,-1.3],[16.4,1.3],[16.4,3.8],[16.4,6.3],[16.4,8.8],[16.4,11.3],[16.4,13.8],[16.4,16.4],[16.4,18.9],[16.4,21.4],[16.4,23.9],[16.4,26.4],[16.4,29.0],[16.4,31.5],[16.4,34.0],[16.4,36.5],[16.4,39.0],[16.4,44.1],[16.4,46.6],[16.4,49.1],[16.4,51.6],[16.4,74.3],[16.4,76.8],[16.4,79.3],[16.4,81.8],[16.4,94.4],[16.4,99.4],[16.4,102.0],[16.4,104.5],[16.4,107.0],[16.4,122.1],[18.8,-103.4],[18.8,-100.9],[18.8,-98.3],[18.8,-90.6],[18.8,-88.1],[18.8,-70.2],[18.8,-14.0],[18.8,-11.5],[18.8,-8.9],[18.8,-6.4],[18.8,-3.8],[18.8,-1.3],[18.8,1.3],[18.8,3.8],[18.8,6.4],[18.8,8.9],[18.8,11.5],[18.8,14.0],[18.8,16.6],[18.8,19.1],[18.8,21.7],[18.8,24.3],[18.8,26.8],[18.8,29.4],[18.8,31.9],[18.8,34.5],[18.8,37.0],[18.8,42.1],[18.8,44.7],[18.8,47.2],[18.8,49.8],[18.8,52.3],[18.8,54.9],[18.8,75.3],[18.8,77.9],[18.8,80.4],[18.8,83.0],[18.8,95.7],[18.8,98.3],[18.8,100.9],[18.8,103.4],[21.2,-104.9],[21.2,-102.3],[21.2,-99.7],[21.2,-89.4],[21.2,-76.4],[21.2,-16.8],[21.2,-14.2],[21.2,-11.7],[21.2,-9.1],[21.2,-6.5],[21.2,-3.9],[21.2,-1.3],[21.2,1.3],[21.2,3.9],[21.2,6.5],[21.2,9.1],[21.2,11.7],[21.2,14.2],[21.2,16.8],[21.2,19.4],[21.2,22.0],[21.2,24.6],[21.2,27.2],[21.2,29.8],[21.2,32.4],[21.2,35.0],[21.2,40.1],[21.2,42.7],[21.2,45.3],[21.2,47.9],[21.2,50.5],[21.2,53.1],[21.2,55.7],[21.2,58.3],[21.2,71.2],[21.2,73.8],[21.2,76.4],[21.2,79.0],[21.2,81.6],[21.2,84.2],[21.2,86.8],[21.2,94.5],[21.2,97.1],[21.2,99.7],[21.2,102.3],[21.2,104.9],[21.2,107.5],[21.2,110.1],[23.6,-106.4],[23.6,-103.8],[23.6,-101.2],[23.6,-98.5],[23.6,-14.5],[23.6,-11.8],[23.6,-9.2],[23.6,-6.6],[23.6,-3.9],[23.6,-1.3],[23.6,1.3],[23.6,3.9],[23.6,6.6],[23.6,9.2],[23.6,11.8],[23.6,14.5],[23.6,17.1],[23.6,19.7],[23.6,22.3],[23.6,25.0],[23.6,27.6],[23.6,30.2],[23.6,32.8],[23.6,35.5],[23.6,40.7],[23.6,43.4],[23.6,46.0],[23.6,48.6],[23.6,51.2],[23.6,53.9],[23.6,56.5],[23.6,69.6],[23.6,72.3],[23.6,74.9],[23.6,77.5],[23.6,80.1],[23.6,82.8],[23.6,85.4],[23.6,88.0],[23.6,90.7],[23.6,93.3],[23.6,95.9],[23.6,98.5],[23.6,101.2],[23.6,103.8],[23.6,106.4],[23.6,109.1],[23.6,111.7],[23.6,114.3],[23.6,116.9],[26.0,-107.5],[26.0,-104.8],[26.0,-102.1],[26.0,-99.4],[26.0,-80.6],[26.0,-13.4],[26.0,-10.7],[26.0,-8.1],[26.0,-5.4],[26.0,-2.7],[26.0,0.0],[26.0,2.7],[26.0,5.4],[26.0,8.1],[26.0,10.7],[26.0,13.4],[26.0,16.1],[26.0,18.8],[26.0,21.5],[26.0,24.2],[26.0,26.9],[26.0,29.6],[26.0,32.2],[26.0,37.6],[26.0,40.3],[26.0,43.0],[26.0,45.7],[26.0,48.4],[26.0,51.0],[26.0,56.4],[26.0,59.1],[26.0,61.8],[26.0,64.5],[26.0,67.2],[26.0,69.9],[26.0,72.5],[26.0,75.2],[26.0,77.9],[26.0,80.6],[26.0,83.3],[26.0,86.0],[26.0,88.7],[26.0,91.3],[26.0,94.0],[26.0,96.7],[26.0,99.4],[26.0,102.1],[26.0,104.8],[26.0,107.5],[26.0,110.1],[26.0,112.8],[26.0,115.5],[26.0,118.2],[28.4,-114.0],[28.4,-111.3],[28.4,-108.5],[28.4,-105.8],[28.4,-103.1],[28.4,-100.3],[28.4,-97.6],[28.4,-81.1],[28.4,-9.6],[28.4,-6.9],[28.4,-4.1],[28.4,-1.4],[28.4,1.4],[28.4,4.1],[28.4,6.9],[28.4,9.6],[28.4,12.4],[28.4,15.1],[28.4,17.9],[28.4,20.6],[28.4,23.4],[28.4,26.1],[28.4,28.9],[28.4,31.6],[28.4,34.4],[28.4,37.1],[28.4,39.8],[28.4,42.6],[28.4,45.3],[28.4,48.1],[28.4,53.6],[28.4,56.3],[28.4,59.1],[28.4,61.8],[28.4,64.6],[28.4,67.3],[28.4,70.1],[28.4,72.8],[28.4,75.6],[28.4,78.3],[28.4,81.1],[28.4,83.8],[28.4,86.6],[28.4,89.3],[28.4,92.1],[28.4,94.8],[28.4,97.6],[28.4,100.3],[28.4,103.1],[28.4,105.8],[28.4,108.5],[28.4,111.3],[28.4,114.0],[28.4,116.8],[28.4,119.5],[30.8,-115.3],[30.8,-112.5],[30.8,-109.7],[30.8,-106.9],[30.8,-104.1],[30.8,-101.2],[30.8,-98.4],[30.8,-95.6],[30.8,-92.8],[30.8,-90.0],[30.8,-87.2],[30.8,-84.4],[30.8,-81.6],[30.8,-8.4],[30.8,-5.6],[30.8,-2.8],[30.8,0.0],[30.8,2.8],[30.8,5.6],[30.8,8.4],[30.8,11.2],[30.8,14.1],[30.8,16.9],[30.8,22.5],[30.8,25.3],[30.8,28.1],[30.8,30.9],[30.8,33.8],[30.8,36.6],[30.8,39.4],[30.8,42.2],[30.8,45.0],[30.8,47.8],[30.8,50.6],[30.8,53.4],[30.8,56.2],[30.8,59.1],[30.8,61.9],[30.8,64.7],[30.8,67.5],[30.8,70.3],[30.8,73.1],[30.8,75.9],[30.8,78.8],[30.8,81.6],[30.8,84.4],[30.8,87.2],[30.8,90.0],[30.8,92.8],[30.8,95.6],[30.8,98.4],[30.8,101.2],[30.8,104.1],[30.8,106.9],[30.8,109.7],[30.8,112.5],[30.8,115.3],[30.8,118.1],[30.8,120.9],[33.2,-116.6],[33.2,-113.8],[33.2,-110.9],[33.2,-108.0],[33.2,-105.1],[33.2,-102.2],[33.2,-99.4],[33.2,-96.5],[33.2,-93.6],[33.2,-90.7],[33.2,-87.8],[33.2,-85.0],[33.2,-82.1],[33.2,-7.2],[33.2,-4.3],[33.2,-1.4],[33.2,1.4],[33.2,4.3],[33.2,7.2],[33.2,10.1],[33.2,36.0],[33.2,38.9],[33.2,41.8],[33.2,44.6],[33.2,47.5],[33.2,50.4],[33.2,53.3],[33.2,56.2],[33.2,59.0],[33.2,61.9],[33.2,64.8],[33.2,67.7],[33.2,70.6],[33.2,73.4],[33.2,76.3],[33.2,79.2],[33.2,82.1],[33.2,85.0],[33.2,87.8],[33.2,90.7],[33.2,93.6],[33.2,96.5],[33.2,99.4],[33.2,102.2],[33.2,105.1],[33.2,108.0],[33.2,110.9],[33.2,113.8],[33.2,116.6],[33.2,119.5],[33.2,131.0],[35.6,-120.5],[35.6,-117.5],[35.6,-114.5],[35.6,-111.6],[35.6,-108.6],[35.6,-105.6],[35.6,-102.6],[35.6,-99.7],[35.6,-96.7],[35.6,-93.7],[35.6,-90.7],[35.6,-87.8],[35.6,-84.8],[35.6,-81.8],[35.6,-78.8],[35.6,1.5],[35.6,4.5],[35.6,7.4],[35.6,10.4],[35.6,37.2],[35.6,40.2],[35.6,43.1],[35.6,46.1],[35.6,49.1],[35.6,52.1],[35.6,55.0],[35.6,58.0],[35.6,61.0],[35.6,64.0],[35.6,66.9],[35.6,69.9],[35.6,72.9],[35.6,75.9],[35.6,78.8],[35.6,81.8],[35.6,84.8],[35.6,87.8],[35.6,90.7],[35.6,93.7],[35.6,96.7],[35.6,99.7],[35.6,102.6],[35.6,105.6],[35.6,108.6],[35.6,111.6],[35.6,114.5],[35.6,117.5],[35.6,129.4],[35.6,138.3],[38.0,-122.0],[38.0,-119.0],[38.0,-115.9],[38.0,-112.9],[38.0,-109.8],[38.0,-106.8],[38.0,-103.7],[38.0,-100.7],[38.0,-97.6],[38.0,-94.6],[38.0,-91.5],[38.0,-88.5],[38.0,-85.4],[38.0,-82.4],[38.0,-79.3],[38.0,-6.1],[38.0,-3.1],[38.0,15.3],[38.0,21.4],[38.0,27.5],[38.0,30.5],[38.0,33.6],[38.0,36.6],[38.0,39.7],[38.0,42.7],[38.0,45.8],[38.0,48.8],[38.0,51.9],[38.0,54.9],[38.0,58.0],[38.0,61.0],[38.0,64.1],[38.0,67.1],[38.0,70.2],[38.0,73.2],[38.0,76.3],[38.0,79.3],[38.0,82.4],[38.0,85.4],[38.0,88.5],[38.0,91.5],[38.0,94.6],[38.0,97.6],[38.0,100.7],[38.0,103.7],[38.0,106.8],[38.0,109.8],[38.0,112.9],[38.0,115.9],[38.0,119.0],[38.0,128.1],[38.0,140.3],[40.4,-123.2],[40.4,-120.0],[40.4,-116.8],[40.4,-113.7],[40.4,-110.5],[40.4,-107.4],[40.4,-104.2],[40.4,-101.1],[40.4,-97.9],[40.4,-94.7],[40.4,-91.6],[40.4,-88.4],[40.4,-85.3],[40.4,-82.1],[40.4,-78.9],[40.4,-75.8],[40.4,-6.3],[40.4,-3.2],[40.4,0.0],[40.4,9.5],[40.4,15.8],[40.4,22.1],[40.4,31.6],[40.4,34.7],[40.4,37.9],[40.4,41.1],[40.4,44.2],[40.4,47.4],[40.4,50.5],[40.4,53.7],[40.4,56.8],[40.4,60.0],[40.4,63.2],[40.4,66.3],[40.4,69.5],[40.4,72.6],[40.4,75.8],[40.4,78.9],[40.4,82.1],[40.4,85.3],[40.4,88.4],[40.4,91.6],[40.4,94.7],[40.4,97.9],[40.4,101.1],[40.4,104.2],[40.4,107.4],[40.4,110.5],[40.4,113.7],[40.4,116.8],[40.4,120.0],[40.4,123.2],[40.4,126.3],[42.8,-124.4],[42.8,-121.1],[42.8,-117.8],[42.8,-114.5],[42.8,-111.3],[42.8,-108.0],[42.8,-104.7],[42.8,-101.5],[42.8,-98.2],[42.8,-94.9],[42.8,-91.6],[42.8,-88.4],[42.8,-85.1],[42.8,-81.8],[42.8,-78.5],[42.8,-75.3],[42.8,-72.0],[42.8,-6.5],[42.8,-3.3],[42.8,0.0],[42.8,13.1],[42.8,19.6],[42.8,22.9],[42.8,26.2],[42.8,42.5],[42.8,45.8],[42.8,49.1],[42.8,52.4],[42.8,55.6],[42.8,58.9],[42.8,62.2],[42.8,65.5],[42.8,68.7],[42.8,72.0],[42.8,75.3],[42.8,78.5],[42.8,81.8],[42.8,85.1],[42.8,88.4],[42.8,91.6],[42.8,94.9],[42.8,98.2],[42.8,101.5],[42.8,104.7],[42.8,108.0],[42.8,111.3],[42.8,114.5],[42.8,117.8],[42.8,121.1],[42.8,124.4],[42.8,127.6],[42.8,130.9],[42.8,140.7],[45.2,-121.7],[45.2,-118.3],[45.2,-114.9],[45.2,-111.4],[45.2,-108.0],[45.2,-104.6],[45.2,-101.1],[45.2,-97.7],[45.2,-94.3],[45.2,-90.9],[45.2,-87.4],[45.2,-84.0],[45.2,-80.6],[45.2,-77.1],[45.2,-73.7],[45.2,-70.3],[45.2,-66.9],[45.2,-63.4],[45.2,1.7],[45.2,5.1],[45.2,8.6],[45.2,12.0],[45.2,15.4],[45.2,18.9],[45.2,22.3],[45.2,25.7],[45.2,29.1],[45.2,36.0],[45.2,39.4],[45.2,42.9],[45.2,46.3],[45.2,49.7],[45.2,53.1],[45.2,56.6],[45.2,60.0],[45.2,63.4],[45.2,66.9],[45.2,70.3],[45.2,73.7],[45.2,77.1],[45.2,80.6],[45.2,84.0],[45.2,87.4],[45.2,90.9],[45.2,94.3],[45.2,97.7],[45.2,101.1],[45.2,104.6],[45.2,108.0],[45.2,111.4],[45.2,114.9],[45.2,118.3],[45.2,121.7],[45.2,125.1],[45.2,128.6],[45.2,132.0],[45.2,135.4],[45.2,142.3],[47.6,-119.4],[47.6,-115.8],[47.6,-112.3],[47.6,-108.7],[47.6,-105.1],[47.6,-101.6],[47.6,-98.0],[47.6,-94.5],[47.6,-90.9],[47.6,-87.3],[47.6,-83.8],[47.6,-80.2],[47.6,-76.6],[47.6,-73.1],[47.6,-69.5],[47.6,-65.9],[47.6,-58.8],[47.6,-1.8],[47.6,1.8],[47.6,5.3],[47.6,8.9],[47.6,12.5],[47.6,16.0],[47.6,19.6],[47.6,23.2],[47.6,26.7],[47.6,30.3],[47.6,33.9],[47.6,37.4],[47.6,41.0],[47.6,44.6],[47.6,48.1],[47.6,51.7],[47.6,55.2],[47.6,58.8],[47.6,62.4],[47.6,65.9],[47.6,69.5],[47.6,73.1],[47.6,76.6],[47.6,80.2],[47.6,83.8],[47.6,87.3],[47.6,90.9],[47.6,94.5],[47.6,98.0],[47.6,101.6],[47.6,105.1],[47.6,108.7],[47.6,112.3],[47.6,115.8],[47.6,119.4],[47.6,123.0],[47.6,126.5],[47.6,130.1],[47.6,133.7],[47.6,137.2],[50.0,-123.8],[50.0,-120.0],[50.0,-116.2],[50.0,-112.5],[50.0,-108.8],[50.0,-105.0],[50.0,-101.2],[50.0,-97.5],[50.0,-93.8],[50.0,-90.0],[50.0,-86.2],[50.0,-82.5],[50.0,-78.8],[50.0,-75.0],[50.0,-71.2],[50.0,-67.5],[50.0,-56.2],[50.0,3.8],[50.0,7.5],[50.0,11.2],[50.0,15.0],[50.0,18.8],[50.0,22.5],[50.0,26.2],[50.0,30.0],[50.0,33.8],[50.0,37.5],[50.0,41.2],[50.0,45.0],[50.0,48.8],[50.0,52.5],[50.0,56.2],[50.0,60.0],[50.0,63.8],[50.0,67.5],[50.0,71.2],[50.0,75.0],[50.0,78.8],[50.0,82.5],[50.0,86.2],[50.0,90.0],[50.0,93.8],[50.0,97.5],[50.0,101.2],[50.0,105.0],[50.0,108.8],[50.0,112.5],[50.0,116.2],[50.0,120.0],[50.0,123.8],[50.0,127.5],[50.0,131.2],[50.0,135.0],[50.0,138.8],[50.0,142.5],[52.4,-124.6],[52.4,-120.7],[52.4,-116.7],[52.4,-112.7],[52.4,-108.8],[52.4,-104.8],[52.4,-100.9],[52.4,-96.9],[52.4,-93.0],[52.4,-89.0],[52.4,-85.1],[52.4,-77.1],[52.4,-73.2],[52.4,-69.2],[52.4,-65.3],[52.4,-61.3],[52.4,-57.4],[52.4,-9.9],[52.4,-2.0],[52.4,5.9],[52.4,9.9],[52.4,13.8],[52.4,17.8],[52.4,21.8],[52.4,25.7],[52.4,29.7],[52.4,33.6],[52.4,37.6],[52.4,41.5],[52.4,45.5],[52.4,49.5],[52.4,53.4],[52.4,57.4],[52.4,61.3],[52.4,65.3],[52.4,69.2],[52.4,73.2],[52.4,77.1],[52.4,81.1],[52.4,85.1],[52.4,89.0],[52.4,93.0],[52.4,96.9],[52.4,100.9],[52.4,104.8],[52.4,108.8],[52.4,112.7],[52.4,116.7],[52.4,120.7],[52.4,124.6],[52.4,128.6],[52.4,132.5],[52.4,136.5],[52.4,140.4],[54.8,-129.8],[54.8,-125.6],[54.8,-121.4],[54.8,-117.2],[54.8,-113.0],[54.8,-108.8],[54.8,-104.7],[54.8,-100.5],[54.8,-96.3],[54.8,-92.1],[54.8,-87.9],[54.8,-83.7],[54.8,-75.3],[54.8,-71.2],[54.8,-67.0],[54.8,-62.8],[54.8,-8.4],[54.8,20.9],[54.8,25.1],[54.8,29.3],[54.8,33.5],[54.8,37.7],[54.8,41.9],[54.8,46.0],[54.8,50.2],[54.8,54.4],[54.8,58.6],[54.8,62.8],[54.8,67.0],[54.8,71.2],[54.8,75.3],[54.8,79.5],[54.8,83.7],[54.8,87.9],[54.8,92.1],[54.8,96.3],[54.8,100.5],[54.8,104.7],[54.8,108.8],[54.8,113.0],[54.8,117.2],[54.8,121.4],[54.8,125.6],[54.8,129.8],[54.8,134.0],[54.8,159.1],[57.2,-157.8],[57.2,-153.3],[57.2,-131.1],[57.2,-126.7],[57.2,-122.2],[57.2,-117.8],[57.2,-113.3],[57.2,-108.9],[57.2,-104.4],[57.2,-100.0],[57.2,-95.6],[57.2,-91.1],[57.2,-73.3],[57.2,-68.9],[57.2,-64.4],[57.2,-2.2],[57.2,15.6],[57.2,24.4],[57.2,28.9],[57.2,33.3],[57.2,37.8],[57.2,42.2],[57.2,46.7],[57.2,51.1],[57.2,55.6],[57.2,60.0],[57.2,64.4],[57.2,68.9],[57.2,73.3],[57.2,77.8],[57.2,82.2],[57.2,86.7],[57.2,91.1],[57.2,95.6],[57.2,100.0],[57.2,104.4],[57.2,108.9],[57.2,113.3],[57.2,117.8],[57.2,122.2],[57.2,126.7],[57.2,131.1],[57.2,135.6],[57.2,157.8],[57.2,162.2],[59.6,-160.8],[59.6,-156.0],[59.6,-136.8],[59.6,-132.0],[59.6,-127.2],[59.6,-122.4],[59.6,-117.6],[59.6,-112.8],[59.6,-108.0],[59.6,-103.2],[59.6,-98.4],[59.6,-74.4],[59.6,-69.6],[59.6,-64.8],[59.6,7.2],[59.6,12.0],[59.6,16.8],[59.6,31.2],[59.6,36.0],[59.6,40.8],[59.6,45.6],[59.6,50.4],[59.6,55.2],[59.6,60.0],[59.6,64.8],[59.6,69.6],[59.6,74.4],[59.6,79.2],[59.6,84.0],[59.6,88.8],[59.6,93.6],[59.6,98.4],[59.6,103.2],[59.6,108.0],[59.6,112.8],[59.6,117.6],[59.6,122.4],[59.6,127.2],[59.6,132.0],[59.6,136.8],[59.6,141.6],[59.6,146.4],[59.6,151.2],[62.0,-164.6],[62.0,-159.4],[62.0,-154.3],[62.0,-149.1],[62.0,-144.0],[62.0,-138.9],[62.0,-133.7],[62.0,-128.6],[62.0,-123.4],[62.0,-118.3],[62.0,-113.1],[62.0,-108.0],[62.0,-102.9],[62.0,-97.7],[62.0,-77.1],[62.0,-46.3],[62.0,5.1],[62.0,10.3],[62.0,15.4],[62.0,25.7],[62.0,30.9],[62.0,36.0],[62.0,41.1],[62.0,46.3],[62.0,51.4],[62.0,56.6],[62.0,61.7],[62.0,66.9],[62.0,72.0],[62.0,77.1],[62.0,82.3],[62.0,87.4],[62.0,92.6],[62.0,97.7],[62.0,102.9],[62.0,108.0],[62.0,113.1],[62.0,118.3],[62.0,123.4],[62.0,128.6],[62.0,133.7],[62.0,138.9],[62.0,144.0],[62.0,149.1],[62.0,154.3],[62.0,159.4],[62.0,164.6],[62.0,169.7],[62.0,174.9],[64.4,-157.5],[64.4,-151.9],[64.4,-146.2],[64.4,-140.6],[64.4,-135.0],[64.4,-129.4],[64.4,-123.8],[64.4,-118.1],[64.4,-112.5],[64.4,-106.9],[64.4,-101.2],[64.4,-95.6],[64.4,-90.0],[64.4,-84.4],[64.4,-73.1],[64.4,-67.5],[64.4,-50.6],[64.4,-45.0],[64.4,-16.9],[64.4,11.2],[64.4,16.9],[64.4,28.1],[64.4,33.8],[64.4,39.4],[64.4,45.0],[64.4,50.6],[64.4,56.2],[64.4,61.9],[64.4,67.5],[64.4,73.1],[64.4,78.8],[64.4,84.4],[64.4,90.0],[64.4,95.6],[64.4,101.2],[64.4,106.9],[64.4,112.5],[64.4,118.1],[64.4,123.8],[64.4,129.4],[64.4,135.0],[64.4,140.6],[64.4,146.2],[64.4,151.9],[64.4,157.5],[64.4,163.1],[64.4,168.8],[64.4,174.4],[66.8,-180.0],[66.8,-173.9],[66.8,-161.7],[66.8,-155.6],[66.8,-149.5],[66.8,-143.4],[66.8,-137.3],[66.8,-131.2],[66.8,-125.1],[66.8,-119.0],[66.8,-112.9],[66.8,-106.8],[66.8,-100.7],[66.8,-94.6],[66.8,-88.5],[66.8,-82.4],[66.8,-70.2],[66.8,-64.1],[66.8,-51.9],[66.8,-45.8],[66.8,-39.7],[66.8,15.3],[66.8,21.4],[66.8,27.5],[66.8,39.7],[66.8,45.8],[66.8,51.9],[66.8,58.0],[66.8,64.1],[66.8,70.2],[66.8,76.3],[66.8,82.4],[66.8,88.5],[66.8,94.6],[66.8,100.7],[66.8,106.8],[66.8,112.9],[66.8,119.0],[66.8,125.1],[66.8,131.2],[66.8,137.3],[66.8,143.4],[66.8,149.5],[66.8,155.6],[66.8,161.7],[66.8,167.8],[66.8,173.9],[69.2,-159.6],[69.2,-152.8],[69.2,-146.0],[69.2,-139.2],[69.2,-132.5],[69.2,-125.7],[69.2,-118.9],[69.2,-112.1],[69.2,-105.3],[69.2,-98.5],[69.2,-91.7],[69.2,-84.9],[69.2,-71.3],[69.2,-50.9],[69.2,-44.2],[69.2,-37.4],[69.2,-30.6],[69.2,17.0],[69.2,23.8],[69.2,30.6],[69.2,64.5],[69.2,71.3],[69.2,78.1],[69.2,84.9],[69.2,91.7],[69.2,98.5],[69.2,105.3],[69.2,112.1],[69.2,118.9],[69.2,125.7],[69.2,132.5],[69.2,139.2],[69.2,146.0],[69.2,152.8],[69.2,159.6],[69.2,166.4],[69.2,173.2],[71.6,-111.1],[71.6,-95.7],[71.6,-88.1],[71.6,-80.4],[71.6,-72.8],[71.6,-49.8],[71.6,-42.1],[71.6,-34.5],[71.6,-26.8],[71.6,80.4],[71.6,88.1],[71.6,95.7],[71.6,103.4],[71.6,111.1],[71.6,118.7],[71.6,126.4],[71.6,141.7],[71.6,149.4],[74.0,-118.5],[74.0,-48.3],[74.0,-39.5],[74.0,-30.7],[74.0,-22.0],[74.0,57.1],[74.0,92.2],[74.0,101.0],[74.0,136.1],[76.4,-97.7],[76.4,-66.9],[76.4,-56.6],[76.4,-46.3],[76.4,-36.0],[76.4,-25.7],[76.4,66.9],[76.4,108.0]], C=[["London", 51.5, -0.13, 565421], ["Melbourne", -37.8, 144.96, 479441], ["Quezon City", 14.68, 121.04, 464193], ["Los Angeles", 34.05, -118.24, 413971], ["Chicago", 41.88, -87.63, 387090], ["New York", 40.71, -74.0, 361183], ["Dallas", 32.78, -96.8, 324904], ["Brisbane", -27.47, 153.03, 311636], ["Atlanta", 33.75, -84.39, 277586], ["Houston", 29.76, -95.37, 268781], ["Denver", 39.74, -104.99, 261085], ["Philadelphia", 39.95, -75.17, 253007], ["Phoenix", 33.45, -112.07, 242476], ["Montreal", 45.5, -73.57, 236803], ["Charlotte", 35.23, -80.84, 232284], ["San Antonio", 29.42, -98.49, 221472], ["Jakarta", -6.2, 106.85, 218000], ["Sacramento", 38.58, -121.49, 208601], ["Minneapolis", 44.98, -93.27, 205485], ["Johannesburg", -26.2, 28.05, 202875], ["Portland", 45.52, -122.68, 196769], ["Mexico City", 19.43, -99.13, 192777], ["Perth", -31.95, 115.86, 190708], ["Bangkok", 13.76, 100.5, 187627], ["Las Vegas", 36.17, -115.14, 185267], ["Auckland", -36.85, 174.76, 183532], ["Rio de Janeiro", -22.91, -43.17, 182452], ["Kuala Lumpur", 3.14, 101.69, 181180], ["Dublin", 53.35, -6.26, 179934], ["Detroit", 42.33, -83.05, 174607], ["Miami", 25.76, -80.19, 173309], ["Sao Paulo", -23.55, -46.63, 684604], ["Sydney", -33.87, 151.21, 620014], ["Lagos", 6.52, 3.38, 300000], ["Toronto", 43.65, -79.38, 200000], ["Manila", 14.6, 120.98, 300000], ["Cebu", 10.32, 123.89, 150000], ["Singapore", 1.35, 103.82, 150000], ["Nairobi", -1.29, 36.82, 90000], ["Cape Town", -33.92, 18.42, 120000], ["Santiago", -33.45, -70.67, 110000], ["Bogota", 4.71, -74.07, 100000]];
    var rot=20, tilt=-14, vel=0.08, drag=false, lx=0, ly=0, t0=performance.now(), maxL=700000;
    function size(){var r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);}
    size(); window.addEventListener('resize',size);
    var rad=Math.PI/180;
    function proj(lat,lon,R,cx,cy){var la=lat*rad,lo=(lon+rot)*rad,tl=tilt*rad;
      var x=Math.cos(la)*Math.sin(lo), y=Math.sin(la), z=Math.cos(la)*Math.cos(lo);
      var y2=y*Math.cos(tl)-z*Math.sin(tl), z2=y*Math.sin(tl)+z*Math.cos(tl);
      return [cx+x*R, cy-y2*R, z2];}
    function frame(now){
      var w=cv.clientWidth,h=cv.clientHeight,R=Math.min(w,h)*0.42,cx=w/2,cy=h/2,t=(now-t0)/1000;
      if(!drag){rot+=vel; vel+= (0.08-vel)*0.02;}
      ctx.clearRect(0,0,w,h);
      var g=ctx.createRadialGradient(cx-R*.3,cy-R*.35,R*.1,cx,cy,R*1.05);g.addColorStop(0,'rgba(34,12,12,.9)');g.addColorStop(.7,'rgba(10,6,6,.92)');g.addColorStop(1,'rgba(60,12,12,.9)');
      ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fillStyle=g;ctx.fill();
      ctx.lineWidth=1;ctx.strokeStyle='rgba(253,55,55,.35)';ctx.stroke();
      var halo=ctx.createRadialGradient(cx,cy,R*.95,cx,cy,R*1.25);halo.addColorStop(0,'rgba(253,55,55,.18)');halo.addColorStop(1,'rgba(253,55,55,0)');ctx.beginPath();ctx.arc(cx,cy,R*1.25,0,7);ctx.fillStyle=halo;ctx.fill();
      for(var i=0;i<LAND.length;i++){var p=proj(LAND[i][0],LAND[i][1],R,cx,cy); if(p[2]<0) continue;
        ctx.fillStyle='rgba(255,255,255,'+(0.1+p[2]*0.65).toFixed(3)+')'; ctx.fillRect(p[0]-1.1,p[1]-1.1,2.2,2.2);}
      var lab=[];
      for(var j=0;j<C.length;j++){var c=C[j],p2=proj(c[1],c[2],R,cx,cy); if(p2[2]<0.05) continue;
        var s=2+Math.sqrt(c[3]/maxL)*5.5, ph=((t*0.6+j*0.37)%1);
        ctx.beginPath();ctx.arc(p2[0],p2[1],s+ph*s*3.2,0,7);ctx.strokeStyle='rgba(253,55,55,'+((1-ph)*0.55*p2[2]).toFixed(3)+')';ctx.lineWidth=1.2;ctx.stroke();
        ctx.beginPath();ctx.arc(p2[0],p2[1],s,0,7);ctx.fillStyle='rgba(253,55,55,'+(0.55+p2[2]*0.45).toFixed(3)+')';ctx.shadowColor='rgba(253,55,55,.9)';ctx.shadowBlur=12;ctx.fill();ctx.shadowBlur=0;
        if(c[3]>=360000 && p2[2]>0.35) lab.push([p2[0],p2[1],c[0],c[3],p2[2]]);}
      ctx.font='600 10px "Geist Mono", monospace';
      lab.forEach(function(l){ctx.fillStyle='rgba(255,255,255,'+(l[4]*0.95).toFixed(2)+')';ctx.fillText(l[2].toUpperCase(),l[0]+10,l[1]-6);ctx.fillStyle='rgba(253,55,55,'+(l[4]).toFixed(2)+')';ctx.fillText((l[3]/1000).toFixed(0)+'K',l[0]+10,l[1]+7);});
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    function down(e){drag=true;var p=e.touches?e.touches[0]:e;lx=p.clientX;ly=p.clientY;}
    function move(e){if(!drag)return;var p=e.touches?e.touches[0]:e,dx=p.clientX-lx,dy=p.clientY-ly;lx=p.clientX;ly=p.clientY;rot+=dx*0.35;vel=dx*0.35;tilt=Math.max(-40,Math.min(40,tilt+dy*0.2));}
    function up(){drag=false;}
    cv.addEventListener('mousedown',down);window.addEventListener('mousemove',move);window.addEventListener('mouseup',up);
    cv.addEventListener('touchstart',down,{passive:true});cv.addEventListener('touchmove',move,{passive:true});cv.addEventListener('touchend',up);
  })();
  // nav progress and parallax
  (function(){var pr=document.querySelector('.navbar .prog'),ims=[].slice.call(document.querySelectorAll('[data-par]'));
    function on(){var h=document.documentElement,sc=h.scrollTop||document.body.scrollTop,mx=h.scrollHeight-h.clientHeight;if(pr)pr.style.width=(sc/mx*100)+'%';
      ims.forEach(function(im){var r=im.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;im.style.transform='translate3d(0,'+(p*-60).toFixed(1)+'px,0) scale(1.04)';});}
    window.addEventListener('scroll',on,{passive:true});on();})();

  document.querySelectorAll('table.cal').forEach(function(t){var hs=[].map.call(t.querySelectorAll('thead th'),function(h){return h.textContent.trim();});
    t.querySelectorAll('tbody tr').forEach(function(r){[].forEach.call(r.children,function(td,i){if(hs[i]&&td.textContent.trim())td.setAttribute('data-l',hs[i]);});});});

  // reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll('.rv,.viz').forEach(function(el){io.observe(el);});
  // count up
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,t=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'',dec=+(el.dataset.dec||0),st=null;
    function f(ts){if(!st)st=ts;var p=Math.min(1,(ts-st)/1200),v=Math.round(t*(1-Math.pow(1-p,3)));el.textContent=pre+(dec?(t*(1-Math.pow(1-p,3))).toFixed(dec):v.toLocaleString('en-US'))+suf;if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);});},{threshold:.4});
  document.querySelectorAll('[data-count]').forEach(function(el){co.observe(el);});
  // tooltips
  function tips(sel,tipId){var tip=document.getElementById(tipId);document.querySelectorAll(sel).forEach(function(g){
    function show(ev){var p=g.dataset.tip.split('|');tip.innerHTML='<b>'+p[0]+'</b>'+p.slice(1).map(function(x){return '<span>'+x+'</span>';}).join('');
      var box=tip.parentNode.getBoundingClientRect(),pt=ev.touches?ev.touches[0]:ev,x=pt.clientX-box.left+14,y=pt.clientY-box.top-10;
      if(x>box.width-190)x=x-210;tip.style.left=x+'px';tip.style.top=y+'px';tip.style.opacity=1;}
    g.addEventListener('mousemove',show);g.addEventListener('touchstart',show,{passive:true});g.addEventListener('mouseleave',function(){tip.style.opacity=0;});});}
  tips('.bub','tip');tips('.day','tip2');
  // explorer
  var R={"core": {"n": "Core English", "m": "US, UK, Canada, Australia, New Zealand, Ireland", "lis": 22.0, "yt": 900, "soc": 600, "cpv": "$0.010 to $0.020", "v": "45K to 90K", "c": "London 565K, Melbourne 479K, Los Angeles 414K, Chicago 387K, New York 361K"}, "sea": {"n": "Southeast Asia", "m": "Philippines, Malaysia, Indonesia, Singapore, Thailand", "lis": 12.4, "yt": 500, "soc": 200, "cpv": "$0.002 to $0.004", "v": "125K to 250K", "c": "Quezon City 464K, Jakarta 218K, Bangkok 188K, Kuala Lumpur 181K"}, "latam": {"n": "Latin America", "m": "Brazil, Mexico, Chile, Colombia", "lis": 3.8, "yt": 300, "soc": 100, "cpv": "$0.003 to $0.006", "v": "50K to 100K", "c": "Mexico City 193K, Rio de Janeiro 182K"}, "africa": {"n": "Africa", "m": "South Africa, Nigeria, Kenya, Ghana", "lis": 1.0, "yt": 300, "soc": 100, "cpv": "$0.003 to $0.006", "v": "50K to 100K", "c": "Johannesburg 203K on Spotify, Lagos his fifth-largest Instagram city"}},TOT=39.2;
  function pick(k){var d=R[k];document.querySelectorAll('#expTabs .chip').forEach(function(c){c.classList.toggle('active',c.dataset.r===k);});
    document.getElementById('eName').textContent=d.n;document.getElementById('eMk').textContent=d.m;document.getElementById('eCity').textContent='Top cities: '+d.c;
    var ls=Math.round(d.lis/TOT*100),bs=Math.round((d.yt+d.soc)/3000*100);
    document.getElementById('eLis').textContent=ls+'%';document.getElementById('eBud').textContent=bs+'%';
    document.getElementById('eLisBar').style.width=ls+'%';document.getElementById('eBudBar').style.width=bs+'%';
    document.getElementById('eL').textContent=d.lis+'M';document.getElementById('eY').textContent='$'+d.yt;document.getElementById('eC').textContent=d.cpv.replace(/ to /,' / ');
    document.getElementById('eV').textContent=d.v;document.getElementById('eS').textContent='$'+d.soc;
    var mid=d.cpv.match(/[\\d.]+/g);document.getElementById('eP').textContent=Math.round(100/((+mid[0]+ +mid[1])/2)/100)/10+'K';
    var sv=document.querySelector('.bsvg');sv.classList.add('dim');document.querySelectorAll('.bub').forEach(function(b){b.classList.toggle('on',b.dataset.reg===k);});
    document.querySelectorAll('.brow[data-reg]').forEach(function(b){b.classList.toggle('hl',b.dataset.reg===k);});}
  document.querySelectorAll('#expTabs .chip').forEach(function(c){c.addEventListener('click',function(){pick(c.dataset.r);});});
  pick('core');document.querySelector('.bsvg').classList.remove('dim');document.querySelectorAll('.brow.hl').forEach(function(b){b.classList.remove('hl');});
  document.querySelectorAll('.bub').forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.reg);document.getElementById('expTabs').scrollIntoView({behavior:'smooth',block:'center'});});});
  // embed
  var eb=document.getElementById('embBtn');eb.addEventListener('click',function(){var e=document.getElementById('emb');e.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/v-8mHBSyCP4?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="ON ME 001"></iframe>';});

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
