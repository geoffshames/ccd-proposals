import type { Ch, KpiId, PresetId, Status } from "./data";

const MUSIC = ["aespa", "RIIZE", "88rising", "Joji", "Marshmello", "ILLENIUM", "Kygo", "The Chainsmokers", "Excision", "Travis Scott", "Imagine Dragons", "Snoop Dogg", "Kakao Entertainment", "FIFTY FIFTY"];
const LIVE = ["Live Nation", "AEG", "Insomniac Events", "Brooklyn Mirage", "Avant Gardner", "Vibra Urbana"];
const BRANDS = ["Apple", "Beats By Dre", "Amazon", "Warner Bros", "NBA", "Golden State Warriors", "Porsche", "Monster Energy", "Foot Locker", "Edition Hotels"];

type Pair = [string, string];
export type Copy = {
  locale: "en" | "ko"; altHref: string; altLabel: string; talk: string; menu: string; cue: string; closeLabel: string;
  scenes: Record<SceneId, string>;
  hero: { ey: string; h: Pair; sub: string; facts: Pair[]; go: string };
  reply: { h: string; lead: string; cols: Pair; rows: Pair[] };
  cities: { h: string; lead: string; pick: string; list: { id: "kr" | "jp"; name: string; tag: string; labels: [string, string, string, string]; share: string; role: string; where: string; show: string; why: string }[] };
  six: { h: string; lead: string; pick: string; fmtK: string; mkK: string; m: { name: string; plays: string; fmt: string; mk: string }[] };
  cues: { h: string; lead: string; you: string; we: string; spend: string; note: string; debut: string; prev: string; next: string; week: string; w: { d: string; you: string; we: string; note?: string }[] };
  loadin: { h: string; lead: string; adsK: string; adsNote: string; ads: { id: string; cap: string; tr: string; mk: string; src: string }[]; needK: string; need: Pair[]; doK: string; does: Pair[]; one: string };
  desk: { h: string; lead: string; presets: Record<PresetId, Pair>; rec: string; custom: string; ch: Record<Ch, Pair>; split: string; kr: string; jp: string; kpi: Record<KpiId, string>; target: string; by: string; month: string; st: Record<Status, string>; bill: [string, string, string, string]; approve: string; honest: string; rulesK: string; rules: Pair[]; how: string };
  next: { h: string; lead: string; q: Pair[]; date: string };
  us: { h: string; ta: string; ccd: string; servicesK: string; services: Pair[]; musicK: string; liveK: string; brandsK: string; music: string[]; live: string[]; brands: string[] };
  close: { h: string; body: string; cta: string };
  foot: { k: string; note: string; sources: string[]; prepared: string };
  mail: { subject: string; hi: string; body: string; end: string };
};
export type SceneId = "hero" | "reply" | "cities" | "six" | "cues" | "loadin" | "desk" | "next" | "us" | "close";

export const en: Copy = {
  locale: "en", altHref: "/sowo-debut-ko", altLabel: "한국어", talk: "Talk To Us", menu: "Cue sheet", cue: "Cue", closeLabel: "Close",
  scenes: { hero: "House lights", reply: "Your note", cities: "Two cities", six: "The six", cues: "Eleven weeks", loadin: "Load-in", desk: "The desk", next: "Next act", us: "Who we are", close: "Curtain call" },
  hero: {
    ey: "SOWØ debut single plan", h: ["The single", "comes first"],
    sub: "A focused digital campaign for OD UNIVERSE, built for Korea and Japan. It opens January 4 and runs through the first month of the single.",
    facts: [["Runs", "Jan 4 to Mar 21, 2027"], ["Markets", "Korea and Japan"], ["Scope", "Digital marketing only"], ["Recommended", "$99,000 all in"]],
    go: "Raise the curtain",
  },
  reply: {
    h: "You asked for a smaller start",
    lead: "We rebuilt the plan around your note. The global campaign is out, and what's left is the part that has to happen before February 22.",
    cols: ["What you told us", "What changed"],
    rows: [
      ["Digital marketing should start in January.", "Ads begin Monday, January 4, the day the first member profile goes up. Seven weeks run before the single and four after it."],
      ["Korea and Japan come before a global launch.", "All spend goes to those two markets, 60% Korea and 40% Japan to begin with."],
      ["More of the budget should go to the debut EP.", "The recommended total drops from $297,000 to $99,000. EP money stays with you until the single has shown what works."],
      ["A full PR campaign is too much right now.", "PR, the publicist and outdoor ads are off the budget."],
      ["Materials may not be ready in time.", "The ads are cut from what you're already filming for SOWØ's own channels. There is no separate shoot."],
    ],
  },
  cities: {
    h: "Two home crowds", lead: "Same six members, two different first impressions. Pick a city.", pick: "Choose a market",
    list: [
      { id: "kr", name: "Seoul", tag: "Korea", labels: ["Share of spend", "The job", "Where it runs", "What they see first"], share: "60%", role: "Turn daily posts into people waiting for February 22, then into first-week streams.", where: "Instagram, TikTok and YouTube, with Spotify and YouTube Music as the landing point.", show: "The members playing. Drums, contrabass and clarinet in the first second, Korean captions.", why: "Spotify is now Korea's second-biggest music app at 7.27 million monthly users, up 71% in a year and ahead of Melon. Streaming ads finally have a home audience to land on." },
      { id: "jp", name: "Tokyo", tag: "Japan", labels: ["Share of spend", "The job", "Where it runs", "What they see first"], share: "40%", role: "Build a small, loyal Japanese following before the EP needs one.", where: "TikTok and Instagram first, YouTube for the documentary with Japanese subtitles.", show: "Shibata Yusei speaking Japanese to camera, then the five others through him.", why: "Japan bought $45.6 million of K-pop albums in the first half of 2026. Followers won there now are the likeliest EP buyers you'll have outside Korea." },
    ],
  },
  six: {
    h: "Six lights, six ways in", lead: "Every member gets his own ad, and the audience decides who leads. Choose a light.", pick: "Choose a member", fmtK: "His first ad", mkK: "Leads in",
    m: [
      { name: "Kim Min", plays: "Drums, MIDI, rap", fmt: "He builds a beat from nothing in fifteen seconds. Pads first, then the kit.", mk: "Korea" },
      { name: "An Nathan", plays: "Guitar, vocals, English", fmt: "One guitar take, one soft vocal line, no cut. The quietest thing in the feed.", mk: "Korea" },
      { name: "Yoon Jun Ho", plays: "Clarinet, keys, vocals", fmt: "The clarinet plays the melody, then he sings it. Built for the vocal covers in February.", mk: "Korea and Japan" },
      { name: "Park Si Min", plays: "Contrabass, rap", fmt: "Boom bap freestyle over his own bassline. The one we expect to stop thumbs fastest.", mk: "Korea and Japan" },
      { name: "Choi Hyun Jin", plays: "Acting, dance, toplines", fmt: "A short scene to camera that turns into a dance. Nine years of acting do the work.", mk: "Korea" },
      { name: "Shibata Yusei", plays: "Rap, Japanese", fmt: "He introduces the group in Japanese, with the humor he only shows once he knows you.", mk: "Japan" },
    ],
  },
  cues: {
    h: "Eleven weeks, one red light", lead: "Your content calendar stays as it is. Each week we put money behind what you're already releasing.",
    you: "You release", we: "We run", spend: "Spend this week", note: "Watch for", debut: "Debut week", prev: "Previous week", next: "Next week", week: "Week",
    w: [
      { d: "Jan 4–10", you: "Member profile images, one a day, then the group image", we: "Six small tests, one per member, in both markets. Tracking and ad accounts go live." },
      { d: "Jan 11–17", you: "Self-filmed unit reels, documentary teaser", we: "The first TikTok ads, using the reels as posted.", note: "JYP's new boy group debuts January 11. We keep spend light while ad prices are up." },
      { d: "Jan 18–24", you: "Concept films with first voices, concept images", we: "Voice clips cut for each market. Weak ads from the first two weeks are switched off." },
      { d: "Jan 25–31", you: "Documentary Ep.1, fan community opens, solo reels", we: "Community sign-up ads to everyone who has watched. YouTube ads for Ep.1." },
      { d: "Feb 1–7", you: "Group concept film with the release date, vocal covers", we: "The date goes out to every viewer so far. The first creators in Seoul and Tokyo post." },
      { d: "Feb 8–14", you: "Documentary Ep.2, single title poster", we: "Pre-save ads begin.", note: "Our one calendar request: open the pre-save link on February 11, not the 18th. Four days is too short to reach 3,000." },
      { d: "Feb 15–21", you: "Two MV teasers, spoiler image the day before", we: "Teasers go to warm audiences only, with one ask: pre-save." },
      { d: "Feb 22–28", you: "Single and MV at 6 PM on the 22nd, dance challenge, music shows, documentary Ep.3", we: "Our biggest week. Streaming ads, the MV and the dance challenge with creators." },
      { d: "Mar 1–7", you: "“Blind” cover", we: "Listeners who streamed once are brought back. The cover reaches new people." },
      { d: "Mar 8–14", you: "Daily posts and member-made short-form", we: "Only the best two or three ads stay on." },
      { d: "Mar 15–21", you: "Documentary Ep.4", we: "Ep.4 to the full fan list, then the final report and a plan for the EP." },
    ],
  },
  loadin: {
    h: "Nothing extra to film", lead: "You worried about getting materials to us in time. So the plan runs on footage you're already making. Send it as it is, and we cut, caption and size it for each market.",
    adsK: "Example ads", adsNote: "Examples only, generated with AI to show direction. The real ads use SOWØ's own footage.",
    ads: [
      { id: "bass", cap: "이 베이스, 멤버가 직접 쳤어요", tr: "“A member is really playing this bass.”", mk: "Korea", src: "From a practice room phone clip" },
      { id: "pads", cap: "15초 만에 비트 하나", tr: "“One beat in fifteen seconds.”", mk: "Korea", src: "From a member-made reel" },
      { id: "tokyo", cap: "はじめまして、SOWØです。", tr: "“Nice to meet you, we're SOWØ.”", mk: "Japan", src: "From Yusei's concept film" },
      { id: "mv", cap: "2月22日、幕が上がる。", tr: "“On February 22, the curtain rises.”", mk: "Japan", src: "From MV behind-the-scenes" },
    ],
    needK: "What we need from you",
    need: [["Ad access", "Advertiser access to SOWØ's Instagram, TikTok and YouTube. You keep the accounts and all the data."], ["Raw clips", "A shared folder. Phone footage is fine, and so are leftovers from shoots you've already done."], ["One contact", "One person who can approve ads within a working day."], ["Two links", "The pre-save link and the fan community link, once they exist."]],
    doK: "What we handle",
    does: [["Editing", "Cutting, captions and sizing for every ad, in Korean and Japanese."], ["Buying", "Setup, daily management and testing on every platform."], ["Creators", "Finding, briefing and paying creators in Seoul and Tokyo."], ["Reporting", "A live results page, and one thirty-minute call every week."]],
    one: "If something arrives late, the ad behind it moves. The campaign doesn't stop.",
  },
  desk: {
    h: "Take the desk", lead: "Move any fader and the forecast moves with it. Start from one of three looks, or set your own.",
    presets: { focus: ["Focused", "The core audience"], rec: ["Recommended", "Every February target in range"], full: ["Full", "More reach behind the single"] }, rec: "Our pick", custom: "Your mix",
    ch: { tt: ["TikTok", "Follower growth"], ig: ["Instagram", "Follower growth"], yt: ["YouTube", "Subscribers, documentary"], fan: ["Fan sign-ups", "Community and pre-saves"], st: ["Streaming", "Plays after Feb 22"], cr: ["Creators", "Seoul and Tokyo"] },
    split: "Market split", kr: "Korea", jp: "Japan",
    kpi: { ig: "Instagram followers", tt: "TikTok followers", yt: "YouTube subscribers", fc: "Community members", ps: "Pre-saves", st: "Single streams" },
    target: "Your target", by: "by Feb\u00a021", month: "first month",
    st: { on: "On target", reach: "Within reach", below: "Below target" },
    bill: ["Media and creators", "Management, 15% of spend", "Retainer, $10,000 × 3 months", "all in"],
    approve: "Approve this mix",
    honest: "Streams are the hardest target here. At the recommended level our forecast tops out just past 500,000 in the first month, with the middle of the range near 390,000. If 500,000 is a must, choose the full budget or push the streaming fader.",
    rulesK: "How the money is protected",
    rules: [["Tests stay small", "Weeks one and two use about 10% of the budget. Nothing scales until it has beaten the others."], ["Weak ads get cut", "Any ad costing 1.5 times its planned cost after three days is switched off."], ["Money follows results", "Every Monday, spend can shift between Korea and Japan by up to 15 points."], ["Unspent money is yours", "Whatever we don't use goes toward the EP."]],
    how: "Forecasts are Crowd Control planning estimates that combine expected organic growth with paid results. They are not guarantees, and we replace them with SOWØ's own numbers after week two.",
  },
  next: {
    h: "The EP plan writes itself from here", lead: "By March 22 you'll have real answers instead of forecasts. That's when we plan the EP and the global launch, and when PR is worth discussing again.",
    q: [["Which country costs less", "The true price of a fan in Korea and in Japan."], ["Who people came for", "The member and format that brought in the most followers."], ["Who to call first", "A community and pre-save list you own, ready for EP pre-orders."], ["Where to go next", "Which other countries showed up on their own, without ads."]],
    date: "EP and global plan delivered the week of March 22, about six weeks before the EP.",
  },
  us: {
    h: "Two teams, one desk",
    ta: "Global artist consultants. They guide how SOWØ enters each market: positioning, sequencing and the Korean and Japanese relationships behind it.",
    ccd: "The team running the campaign. A culture-first marketing agency for artists, brands and platforms since 2015, with strategy, creative and paid media in one place.",
    servicesK: "What Crowd Control does",
    services: [["Strategy & Consulting", "Release and growth plans built on real data"], ["Paid Media", "Social, search and video bought against results"], ["Creator Marketing & Clipping", "Creators and clippers who reach new people"], ["Creative Services", "Campaign creative made for the feed"], ["Social Media Management", "Channels run day to day"], ["Social Listening", "Daily read on what people are saying"], ["Email & SMS", "A fan list you own"], ["Billboards & OOH", "One board or a whole city"], ["Event Production", "Launches and fan experiences"], ["World Building & Tech", "Custom sites, games and member systems"], ["AI-Enablement", "AI tools for marketing teams"]],
    musicK: "Music", liveK: "Live", brandsK: "Brands", music: MUSIC, live: LIVE, brands: BRANDS,
  },
  close: { h: "Places, please", body: "To open on January 4, we'd need a yes and ad access by December 29. If you need longer, the test weeks move and February 22 stays put.", cta: "Talk To Us" },
  foot: {
    k: "Sources and method",
    note: "Budgets are in US dollars. Release dates come from OD UNIVERSE's November 2026 briefing and may change. Costs per result are Crowd Control planning estimates. Streaming assumes about four plays per listener won through ads, fifty per community member and ten from each active pre-saver in the first month. All imagery is original, generated with AI for this proposal, and illustrative only. SOWØ and OD UNIVERSE are marks of their owners.",
    sources: ["Herald Business, Nov 12, 2026: Korean music app monthly users, WiseApp (October 2026)", "Korea Herald, Nov 27, 2026: K-pop album exports to Japan, first half of 2026", "Korea Times, Dec 4, 2026: boy group debuts scheduled for early 2027", "Stackmatix, 2026: TikTok and Instagram ad prices by country", "OD UNIVERSE, Nov 13, 2026: SOWØ pre-debut briefing, targets and calendar"],
    prepared: "Prepared for OD UNIVERSE by Transparent Arts and Crowd Control Digital, December 2026",
  },
  mail: { subject: "SOWØ debut single plan: approved", hi: "Hey team,", body: "We'd like to go ahead with this mix for SOWØ's debut single:", end: "Please send the agreement and the setup list." },
};

export const ko: Copy = {
  locale: "ko", altHref: "/sowo-debut", altLabel: "EN", talk: "문의하기", menu: "큐 시트", cue: "큐", closeLabel: "닫기",
  scenes: { hero: "객석 조명", reply: "보내주신 의견", cities: "두 도시", six: "여섯 멤버", cues: "11주", loadin: "무대 반입", desk: "조명 콘솔", next: "다음 막", us: "팀 소개", close: "커튼콜" },
  hero: {
    ey: "SOWØ 데뷔 싱글 플랜", h: ["싱글이", "먼저입니다"],
    sub: "OD UNIVERSE를 위해 한국과 일본에 집중한 디지털 캠페인입니다. 1월 4일에 시작해 싱글 발매 후 첫 한 달까지 이어집니다.",
    facts: [["기간", "2027년 1월 4일 ~ 3월 21일"], ["시장", "한국, 일본"], ["범위", "디지털 마케팅만"], ["추천 예산", "총 $99,000"]],
    go: "막 올리기",
  },
  reply: {
    h: "더 작은 시작을 원하셨습니다",
    lead: "보내주신 의견에 맞춰 플랜을 다시 짰습니다. 글로벌 캠페인은 빼고, 2월 22일 전에 꼭 해야 할 일만 남겼습니다.",
    cols: ["말씀해 주신 내용", "바뀐 점"],
    rows: [
      ["디지털 마케팅은 1월에 시작하고 싶습니다.", "첫 멤버 프로필이 공개되는 1월 4일 월요일에 광고를 시작합니다. 싱글 전 7주, 싱글 후 4주입니다."],
      ["글로벌보다 한국과 일본이 먼저입니다.", "모든 광고비를 두 시장에만 씁니다. 한국 60%, 일본 40%로 시작합니다."],
      ["데뷔 EP에 예산을 더 배분하고 싶습니다.", "추천 총액을 $297,000에서 $99,000로 낮췄습니다. EP 예산은 싱글의 성과가 확인될 때까지 그대로 두시면 됩니다."],
      ["지금은 전체 PR 캠페인이 부담스럽습니다.", "PR, 퍼블리시스트, 옥외광고를 예산에서 뺐습니다."],
      ["자료를 제때 준비하지 못할 수 있습니다.", "SOWØ 채널용으로 이미 촬영 중인 영상을 광고로 편집합니다. 별도 촬영은 없습니다."],
    ],
  },
  cities: {
    h: "두 곳의 홈 관객", lead: "멤버는 같지만 첫인상은 다르게 전합니다. 도시를 선택해 보세요.", pick: "시장 선택",
    list: [
      { id: "kr", name: "서울", tag: "한국", labels: ["광고비 비중", "역할", "집행 채널", "처음 보게 될 장면"], share: "60%", role: "매일 올리는 콘텐츠로 2월 22일을 기다리는 사람을 모으고, 발매 첫 주 스트리밍으로 연결합니다.", where: "Instagram, TikTok, YouTube에 집행하고 Spotify와 YouTube Music으로 연결합니다.", show: "직접 연주하는 멤버들. 첫 1초에 드럼, 콘트라베이스, 클라리넷이 나오고 한국어 자막이 붙습니다.", why: "Spotify는 월간 이용자 727만 명으로 국내 음악 앱 2위입니다. 1년 만에 71% 늘어 멜론을 앞섰습니다. 이제 국내에서도 스트리밍 광고가 통할 만큼 이용자가 많습니다." },
      { id: "jp", name: "도쿄", tag: "일본", labels: ["광고비 비중", "역할", "집행 채널", "처음 보게 될 장면"], share: "40%", role: "EP가 나오기 전에 작지만 단단한 일본 팬층을 만듭니다.", where: "TikTok과 Instagram을 먼저, 다큐멘터리는 일본어 자막과 함께 YouTube에서 집행합니다.", show: "카메라를 보며 일본어로 말하는 Shibata Yusei. 다른 다섯 멤버도 그를 통해 소개합니다.", why: "일본은 2026년 상반기에 K-pop 음반을 4,560만 달러어치 수입했습니다. 지금 일본에서 만난 팬이 한국 밖에서 EP를 살 가능성이 가장 높은 팬입니다." },
    ],
  },
  six: {
    h: "여섯 개의 조명, 여섯 개의 입구", lead: "멤버마다 광고를 하나씩 만들고, 누가 앞에 설지는 관객의 반응으로 정합니다. 조명을 선택해 보세요.", pick: "멤버 선택", fmtK: "첫 번째 광고", mkK: "주력 시장",
    m: [
      { name: "Kim Min", plays: "드럼, MIDI, 랩", fmt: "15초 안에 아무것도 없는 상태에서 비트를 완성합니다. 패드로 시작해 드럼으로 이어집니다.", mk: "한국" },
      { name: "An Nathan", plays: "기타, 보컬, 영어", fmt: "기타 한 대와 부드러운 보컬 한 소절을 편집 없이 담습니다. 피드에서 가장 조용한 영상입니다.", mk: "한국" },
      { name: "Yoon Jun Ho", plays: "클라리넷, 키보드, 보컬", fmt: "클라리넷으로 멜로디를 연주한 뒤 노래로 부릅니다. 2월 보컬 커버와 이어지는 형식입니다.", mk: "한국, 일본" },
      { name: "Park Si Min", plays: "콘트라베이스, 랩", fmt: "직접 연주한 베이스 위에 붐뱁 프리스타일을 얹습니다. 스크롤을 가장 빨리 멈추게 할 영상으로 봅니다.", mk: "한국, 일본" },
      { name: "Choi Hyun Jin", plays: "연기, 춤, 탑라인", fmt: "카메라를 향한 짧은 연기가 춤으로 바뀝니다. 9년의 연기 경력이 힘을 발휘합니다.", mk: "한국" },
      { name: "Shibata Yusei", plays: "랩, 일본어", fmt: "일본어로 그룹을 소개합니다. 친해져야 보이는 유머도 함께 담습니다.", mk: "일본" },
    ],
  },
  cues: {
    h: "11주, 단 하나의 붉은 조명", lead: "콘텐츠 일정은 그대로 둡니다. 매주 이미 공개하는 콘텐츠에 광고를 더합니다.",
    you: "공개 콘텐츠", we: "광고 집행", spend: "이번 주 광고비", note: "확인할 점", debut: "데뷔 주", prev: "이전 주", next: "다음 주", week: "주차",
    w: [
      { d: "1월 4–10일", you: "멤버 프로필 이미지 하루 한 명씩, 이후 단체 이미지", we: "멤버별 소규모 테스트 6개를 두 시장에서 집행합니다. 광고 계정과 성과 추적도 시작합니다." },
      { d: "1월 11–17일", you: "셀프 촬영 유닛 릴스, 다큐멘터리 티저", we: "올린 릴스를 그대로 활용해 첫 TikTok 광고를 집행합니다.", note: "JYP 신인 보이그룹이 1월 11일에 데뷔합니다. 광고 단가가 오르는 동안 집행을 줄입니다." },
      { d: "1월 18–24일", you: "첫 목소리가 담긴 콘셉트 필름, 콘셉트 이미지", we: "목소리 클립을 시장별로 편집합니다. 앞선 2주 동안 성과가 낮은 광고는 끕니다." },
      { d: "1월 25–31일", you: "다큐멘터리 1화, 팬 커뮤니티 오픈, 솔로 릴스", we: "영상을 본 사람에게 커뮤니티 가입 광고를 보여줍니다. 1화는 YouTube 광고로 알립니다." },
      { d: "2월 1–7일", you: "발매일을 공개하는 단체 콘셉트 필름, 보컬 커버", we: "지금까지의 시청자 모두에게 발매일을 알립니다. 서울과 도쿄의 첫 크리에이터가 게시합니다." },
      { d: "2월 8–14일", you: "다큐멘터리 2화, 싱글 타이틀 포스터", we: "프리세이브 광고를 시작합니다.", note: "일정에서 부탁드리는 단 한 가지입니다. 프리세이브 링크를 18일이 아닌 11일에 열어 주세요. 4일로는 3,000건을 채우기 어렵습니다." },
      { d: "2월 15–21일", you: "MV 티저 2편, 발매 전날 스포일러 이미지", we: "이미 관심을 보인 사람에게만 티저를 보여주고, 프리세이브 하나만 요청합니다." },
      { d: "2월 22–28일", you: "22일 오후 6시 싱글과 MV, 댄스 챌린지, 음악 방송, 다큐멘터리 3화", we: "집행 규모가 가장 큰 주입니다. 스트리밍 광고, MV, 크리에이터 댄스 챌린지를 함께 진행합니다." },
      { d: "3월 1–7일", you: "“Blind” 커버", we: "한 번 들은 사람을 다시 불러오고, 커버로 새로운 사람을 만납니다." },
      { d: "3월 8–14일", you: "매일 올리는 콘텐츠와 멤버 제작 숏폼", we: "성과가 가장 좋은 광고 두세 개만 남깁니다." },
      { d: "3월 15–21일", you: "다큐멘터리 4화", we: "모인 팬 전체에게 4화를 알리고, 최종 보고서와 EP 플랜을 준비합니다." },
    ],
  },
  loadin: {
    h: "추가 촬영은 없습니다", lead: "자료를 제때 주실 수 있을지 걱정하셨습니다. 그래서 이미 만들고 계신 영상으로 진행합니다. 있는 그대로 보내주시면 저희가 시장에 맞게 편집하고 자막과 사이즈를 맞춥니다.",
    adsK: "예시 광고", adsNote: "방향을 보여드리기 위해 AI로 만든 예시입니다. 실제 광고에는 SOWØ의 영상을 사용합니다.",
    ads: [
      { id: "bass", cap: "이 베이스, 멤버가 직접 쳤어요", tr: "연주 실력을 첫 문장으로", mk: "한국", src: "연습실 휴대폰 영상 활용" },
      { id: "pads", cap: "15초 만에 비트 하나", tr: "과정 자체가 콘텐츠", mk: "한국", src: "멤버 제작 릴스 활용" },
      { id: "tokyo", cap: "はじめまして、SOWØです。", tr: "“처음 뵙겠습니다, SOWØ입니다.”", mk: "일본", src: "Yusei 콘셉트 필름 활용" },
      { id: "mv", cap: "2月22日、幕が上がる。", tr: "“2월 22일, 막이 오른다.”", mk: "일본", src: "MV 비하인드 영상 활용" },
    ],
    needK: "부탁드리는 것",
    need: [["광고 권한", "SOWØ의 Instagram, TikTok, YouTube 광고주 권한. 계정과 데이터는 모두 귀사가 보유합니다."], ["원본 영상", "공유 폴더 하나면 됩니다. 휴대폰 영상도, 촬영하고 남은 컷도 좋습니다."], ["담당자 한 분", "영업일 하루 안에 광고를 승인해 주실 수 있는 분."], ["링크 두 개", "프리세이브 링크와 팬 커뮤니티 링크. 준비되는 대로 보내주세요."]],
    doK: "저희가 맡는 것",
    does: [["편집", "모든 광고의 컷 편집, 한국어와 일본어 자막, 사이즈 작업."], ["광고 집행", "모든 플랫폼의 세팅, 일일 관리, 테스트."], ["크리에이터", "서울과 도쿄 크리에이터의 섭외, 브리핑, 비용 지급."], ["보고", "실시간 성과 페이지와 매주 30분 회의."]],
    one: "자료가 늦어지면 해당 광고만 뒤로 옮깁니다. 캠페인은 멈추지 않습니다.",
  },
  desk: {
    h: "콘솔을 직접 잡아보세요", lead: "페이더를 움직이면 예상 성과도 함께 바뀝니다. 세 가지 구성 중 하나로 시작하거나 직접 설정해 보세요.",
    presets: { focus: ["집중형", "핵심 관객에 집중"], rec: ["추천", "2월 목표를 모두 범위 안에"], full: ["확장형", "싱글에 더 큰 도달"] }, rec: "추천", custom: "직접 설정",
    ch: { tt: ["TikTok", "팔로워 성장"], ig: ["Instagram", "팔로워 성장"], yt: ["YouTube", "구독자, 다큐멘터리"], fan: ["팬 모집", "커뮤니티, 프리세이브"], st: ["스트리밍", "2월 22일 이후 재생"], cr: ["크리에이터", "서울, 도쿄"] },
    split: "시장 비중", kr: "한국", jp: "일본",
    kpi: { ig: "Instagram 팔로워", tt: "TikTok 팔로워", yt: "YouTube 구독자", fc: "커뮤니티 회원", ps: "프리세이브", st: "싱글 스트리밍" },
    target: "목표", by: "2월 21일까지", month: "첫 한 달",
    st: { on: "목표 달성권", reach: "도달 가능", below: "목표 미달" },
    bill: ["광고비와 크리에이터 비용", "운영 수수료, 집행액의 15%", "리테이너, $10,000 × 3개월", "총액"],
    approve: "이 구성으로 승인",
    honest: "가장 어려운 목표는 스트리밍입니다. 추천 예산의 첫 달 예상치는 최대 50만 회를 조금 넘고, 중간값은 약 39만 회입니다. 50만 회가 꼭 필요하시다면 확장형을 선택하시거나 스트리밍 페이더를 올려 주세요.",
    rulesK: "예산을 지키는 방법",
    rules: [["테스트는 작게", "첫 2주에는 예산의 약 10%만 씁니다. 다른 광고보다 나은 결과가 확인된 뒤에 늘립니다."], ["약한 광고는 중단", "3일 후 비용이 계획의 1.5배를 넘는 광고는 끕니다."], ["예산은 성과를 따라", "매주 월요일, 한국과 일본의 비중을 최대 15%포인트까지 조정합니다."], ["남은 예산은 귀사의 것", "쓰지 않은 금액은 EP에 사용하실 수 있습니다."]],
    how: "예상치는 오가닉 성장과 광고 성과를 합친 Crowd Control의 기획용 추정치이며 보장이 아닙니다. 2주 차 이후에는 SOWØ의 실제 수치로 바꿉니다.",
  },
  next: {
    h: "EP 플랜은 여기서 시작됩니다", lead: "3월 22일이면 예상이 아닌 실제 답이 나옵니다. EP와 글로벌 론칭 계획은 그때 세우고, PR도 그때 다시 논의하면 됩니다.",
    q: [["비용이 낮은 시장", "한국과 일본에서 팬 한 명을 만나는 실제 비용."], ["팬을 데려온 멤버", "팔로워를 가장 많이 모은 멤버와 콘텐츠 형식."], ["먼저 연락할 팬", "EP 예약 판매에 바로 쓸 수 있는, 귀사가 보유한 커뮤니티와 프리세이브 명단."], ["다음에 갈 나라", "광고 없이도 반응이 나타난 다른 국가."]],
    date: "EP와 글로벌 플랜은 EP 발매 약 6주 전인 3월 22일 주에 전달해 드립니다.",
  },
  us: {
    h: "두 팀, 하나의 콘솔",
    ta: "글로벌 아티스트 컨설턴트입니다. SOWØ가 각 시장에 들어가는 방식, 즉 포지셔닝과 순서, 한국과 일본의 업계 관계를 이끕니다.",
    ccd: "캠페인을 직접 운영하는 팀입니다. 2015년부터 아티스트, 브랜드, 플랫폼과 일해 온 컬처 중심 마케팅 에이전시로, 전략과 크리에이티브, 광고 집행을 한곳에서 진행합니다.",
    servicesK: "Crowd Control의 서비스",
    services: [["Strategy & Consulting", "실제 데이터에 기반한 발매, 성장 전략"], ["Paid Media", "성과를 기준으로 집행하는 소셜, 검색, 영상 광고"], ["Creator Marketing & Clipping", "새로운 관객에게 닿는 크리에이터와 클리퍼"], ["Creative Services", "피드에 맞춰 만드는 캠페인 크리에이티브"], ["Social Media Management", "채널의 일상 운영"], ["Social Listening", "매일 확인하는 온라인 반응"], ["Email & SMS", "귀사가 직접 보유하는 팬 명단"], ["Billboards & OOH", "광고판 하나부터 도시 전체까지"], ["Event Production", "런칭 행사와 팬 경험"], ["World Building & Tech", "맞춤형 사이트, 게임, 멤버십 시스템"], ["AI-Enablement", "마케팅 팀을 위한 AI 도구"]],
    musicK: "음악", liveK: "공연", brandsK: "브랜드", music: MUSIC, live: LIVE, brands: BRANDS,
  },
  close: { h: "이제 막을 올릴 시간입니다", body: "1월 4일에 시작하려면 12월 29일까지 승인과 광고 권한이 필요합니다. 시간이 더 필요하시면 테스트 기간만 옮기고, 2월 22일은 그대로 지킵니다.", cta: "문의하기" },
  foot: {
    k: "출처 및 산정 방식",
    note: "예산은 미국 달러 기준입니다. 공개 일정은 OD UNIVERSE의 2026년 11월 브리핑을 따랐으며 변경될 수 있습니다. 성과당 비용은 Crowd Control의 기획용 추정치입니다. 첫 달 스트리밍은 광고로 만난 청취자 1인당 약 4회, 커뮤니티 회원 1인당 50회, 활동하는 프리세이브 이용자 1인당 10회로 계산했습니다. 모든 이미지는 이 제안서를 위해 AI로 제작한 오리지널이며 예시용입니다. SOWØ와 OD UNIVERSE는 각 소유자의 상표입니다.",
    sources: ["헤럴드경제, 2026년 11월 12일: 국내 음악 앱 월간 이용자, 와이즈앱 (2026년 10월)", "Korea Herald, 2026년 11월 27일: 2026년 상반기 K-pop 음반 일본 수출액", "Korea Times, 2026년 12월 4일: 2027년 초 데뷔 예정 보이그룹", "Stackmatix, 2026년: 국가별 TikTok, Instagram 광고 단가", "OD UNIVERSE, 2026년 11월 13일: SOWØ 프리 데뷔 브리핑, 목표와 일정"],
    prepared: "Transparent Arts와 Crowd Control Digital이 OD UNIVERSE를 위해 작성, 2026년 12월",
  },
  mail: { subject: "SOWØ 데뷔 싱글 플랜 승인", hi: "안녕하세요,", body: "SOWØ 데뷔 싱글을 아래 구성으로 진행하고 싶습니다.", end: "계약서와 세팅 목록을 보내주세요." },
};
