/**
 * GEA Live: pre-call audit (Crowd Control Digital). No pricing.
 * Facts checked December 1, 2026 from the official tour sites, gealive.com, press, the Meta Ad Library and Tokscript.
 * Example creative was generated with AI (Higgsfield: GPT Image 2.6 stills, Seedance 2.5 video) and is directional only.
 */

import { KORRA_NA, KORRA_ROUTE, KORRA_UK, KORRA_EU } from "@/lib/korra-tour/route";

export const IMG = "/images/gea-live";
/** AI example creative, processed (webp, H.264) and hosted on the Higgsfield CDN, as on other CCD pages. */
const CDN = "https://d2ol7oe51mr4n9.cloudfront.net/user_38XpmZPtLEvhHvtskUSttPA3nUB";
export const MEDIA = {
  hero: `${CDN}/5b1cb133-d0ca-432a-a517-269d2aac2e59.webp`,
  korraHall: `${CDN}/3a09ef11-e2d3-4119-a3a8-e400d9d56816.webp`,
  mhaBand: `${CDN}/f2f13e1f-141c-4fa6-9f70-6a92141d139c.webp`,
  marquee: `${CDN}/4a897b9b-3563-4417-a193-0cdf6ada6b51.webp`,
  gift: `${CDN}/b3ca006b-97ab-4a79-a0c9-7d2a8c64b4a8.webp`,
  korraHallVideo: `${CDN}/0fcf78e6-d821-4666-ac21-4d8fcbfe038d.mp4`,
  mhaBandVideo: `${CDN}/ecb100d2-2888-4bc1-80fd-e0eb807b74c6.mp4`,
};
/* Full-width photo breaks between sections. All AI examples made for this audit. */
export const BREAKS = {
  fans: {
    img: `${CDN}/203fa2e1-ebae-47ba-b67f-c27999f02546.webp`,
    line: "They come dressed for it.",
    sub: "Korra and MHA nights are events, not just concerts. Fans plan outfits, bring friends and film everything. The ads should feel like that night, not like a poster.",
    alt: "A group of fans in element-inspired outfits taking a selfie in an ornate theater lobby",
  },
  lights: {
    img: `${CDN}/09243d85-a314-4a54-8451-8e37749ad177.webp`,
    line: "They already bought a ticket once.",
    sub: "26 Korra cities hosted MHA in Concert this fall. Those buyers are the fastest way to fill the room.",
    alt: "A packed theater audience holding up phone lights as an orchestra plays under a giant screen",
  },
  ovation: {
    img: `${CDN}/38e14397-4604-42d4-971c-d0e4d76d706e.webp`,
    line: "Every city should end like this.",
    sub: "Then the footage from that night sells the next city.",
    alt: "An audience on its feet cheering at the end of an orchestra concert",
  },
};

export const PASSWORD = "ENCORE";

export const NAV = [
  { id: "summary", label: "Summary" },
  { id: "route", label: "Korra Route" },
  { id: "overlap", label: "Overlap" },
  { id: "paid", label: "Paid Today" },
  { id: "owned", label: "Owned" },
  { id: "mha", label: "MHA" },
  { id: "plan", label: "Plan" },
  { id: "creative", label: "Creative" },
  { id: "next", label: "Next" },
] as const;

const naMha = KORRA_NA.filter((d) => d.mha || d.mhaMetro);
export const COUNTS = {
  total: KORRA_ROUTE.length,
  na: KORRA_NA.length,
  uk: KORRA_UK.length,
  eu: KORRA_EU.length,
  overlap: naMha.length,
  sameVenue: KORRA_NA.filter((d) => d.mha).length,
};

export const HERO = {
  kicker: "Prepared for the GEA Live team",
  title: "GEA Live",
  line: "Pre-call audit",
  sub: "The Legend of Korra in Concert and My Hero Academia in Concert, North America, 2026 to 2027.",
  body: `We looked at the Korra route city by city, the My Hero Academia run that came before it, every Korra and MHA ad we could find in the Meta Ad Library, and the channels a fan can follow today. The short version: ${COUNTS.na} North American Korra nights start in six weeks, ${COUNTS.overlap} of them are in markets your MHA tour just played, and we found no ads aimed at those buyers.`,
  stats: [
    { value: COUNTS.na, suffix: "", decimals: 0, label: "North American Korra dates, January 10 to March 7, 2027" },
    { value: COUNTS.overlap, suffix: "", decimals: 0, label: `of them in markets MHA in Concert played this fall, ${COUNTS.sameVenue} in the same building` },
    { value: 0, suffix: "", decimals: 0, label: "Korra or MHA ads we found running from a GEA Live page" },
  ],
  date: "Audit date: December 1, 2026",
};

export const MARQUEE = [
  `${COUNTS.total} Korra dates on three continents`,
  "From Omaha to Berlin",
  "Thirty-six MHA nights this fall",
  `${COUNTS.overlap} markets already warm`,
  "Since 2003, 40+ countries",
  "Water. Earth. Fire. Air.",
];

export const SUMMARY = {
  intro:
    "Six things stood out. None of them needs a bigger budget to fix. They need one team running every city as its own campaign, on one calendar, with one audience that follows GEA from show to show.",
  items: [
    { n: "01", to: "route", head: "The route grew past the press release", body: `July's announcement listed 23 dates. The official site now shows ${COUNTS.na} in North America plus ${COUNTS.uk} in the UK and ${COUNTS.eu} in Europe, and two of the July dates moved. Every new city needs its own on-sale and push.` },
    { n: "02", to: "overlap", head: `${COUNTS.overlap} markets already know you`, body: `MHA in Concert played ${COUNTS.sameVenue} of the same buildings this fall and ${COUNTS.overlap - COUNTS.sameVenue} more of the same metros, 100 to 145 days before Korra arrives. Those buyers are the cheapest Korra tickets on the route.` },
    { n: "03", to: "paid", head: "Paid ran twice, then went quiet", body: "The Korra ads we found started in two bursts: the July 17 on-sale and mid-November gift pushes. Nothing new started in August, September or October, the months that could have warmed fans up for January." },
    { n: "04", to: "paid", head: "Discounting has started", body: "Six weeks out, venues are already selling on price: Broadway San Jose is running 25% off four-packs, and Texas Performing Arts has Korra in a $45 holiday bundle. Price promos this early can be a sign pace is behind in those rooms." },
    { n: "05", to: "owned", head: "No home for the fan between shows", body: "The Korra site's follow links go to Paramount's Avatar Legends accounts. GEA's own TikTok handle has no videos. There is no GEA channel that carries a fan from MHA in October to Korra in January." },
    { n: "06", to: "plan", head: "One system, every city", body: "We'd run each Korra market as its own campaign on a shared calendar (announce, on-sale, momentum, final week, show night), seeded with MHA buyers and Avatar fans, and report pace by city every week." },
  ],
};

/* ---------- route ---------- */

export const ROUTE = {
  intro: `Presented by Paramount, GEA Live and Senbla, with RoadCo Entertainment on the US tour. The official site lists ${COUNTS.total} dates. ${COUNTS.na} are in North America across ${new Set(KORRA_NA.map((d) => d.st)).size} states, most of them one night only. Filter by region. Red marks a city MHA in Concert played this fall.`,
  changes: [
    { k: "Added since July", v: `${COUNTS.na - 23}`, n: "North American dates not in the July 16 announcement, including Chicago, Atlanta, Philadelphia, Minneapolis and San Diego" },
    { k: "Moved", v: "2", n: "Akron (January 18 to February 18) and New Orleans (March 9 to February 28)" },
    { k: "Not on sale yet", v: "1", n: "Louisville, February 26, still shows Coming Soon" },
    { k: "Next", v: "Asia + Australia", n: "The official site is collecting sign-ups for Asia and Australia on-sale dates" },
  ],
  pace:
    "Every North American Korra date is a single night in a theater or concert hall, booked almost back to back. That shape rewards a city-by-city plan: each market gets about three weeks of focused spend before its date, then the budget rolls to the next city on the route.",
};

/* ---------- overlap ---------- */

export const OVERLAP = {
  intro:
    "My Hero Academia in Concert toured 36 US cities from September 12 to October 25, 2026. Korra follows through the same rooms three to five months later. The people who bought MHA tickets in those cities are the warmest Korra audience GEA has: anime fans who already pay for a live score with the show on a big screen.",
  how: [
    { h: "Ticket-buyer lists", b: "Venue and ticketing exports from the MHA dates become custom audiences and email sends for the matching Korra city." },
    { h: "Lookalikes by market", b: "Seeded from MHA buyers in each city, so Korra spend in Omaha finds people like Omaha's MHA crowd." },
    { h: "Show-night content", b: "Crowd video from MHA in Concert, cut for each Korra market: same building, new show." },
    { h: "Cross-sell at the door", b: "QR codes on MHA merch and programs for the remaining dates, pointing to the Korra date in that city." },
  ],
};

/* ---------- paid today ---------- */

export const PAID = {
  intro:
    "We pulled every Korra and MHA in Concert ad the Meta Ad Library returned for the US on December 1. Here is who is paying to sell your shows, and when.",
  stats: [
    { v: 35, s: "", l: "Korra ads in the scan" },
    { v: 11, s: "", l: "different advertisers" },
    { v: 19, s: "", l: "from Paramount's Avatar pages" },
    { v: 0, s: "", l: "from GEA Live" },
  ],
  who: [
    { k: "Paramount: Avatar: The Last Airbender page", v: 10, n: "July on-sale ads for San Francisco, Detroit, Brooklyn, Kansas City and Milwaukee (code KORRA15)" },
    { k: "Paramount: Avatar Legends page", v: 9, n: "November gift pushes for Indianapolis and Chicago" },
    { k: "Omaha Performing Arts", v: 6, n: "Opening night, January 10" },
    { k: "Broadway San Jose", v: 3, n: "25% off four-packs, January 23" },
    { k: "Other venues and resellers", v: 7, n: "Hult Center, Segerstrom, AT&T PAC Dallas, Auditorium Chicago, Kauffman Center, ATG San Francisco, TicketSmarter" },
  ],
  timeline: [
    { m: "Jul", n: 15 },
    { m: "Aug", n: 0 },
    { m: "Sep", n: 0 },
    { m: "Oct", n: 0 },
    { m: "Nov", n: 20 },
  ],
  timelineNote: "Korra ads by start month in the scan. The longest-running ad is Milwaukee's July pre-sale image, still live after 139 days.",
  reads: [
    { h: "Paid follows the on-sale, not the show", b: "Fifteen ads started in July around the on-sale, and all but one had stopped by August 10. The next wave started November 8. For a January show, the fall was the time to build demand." },
    { h: "Most markets are dark", b: "The scan surfaced Korra ads for 12 of the 42 North American cities. The scan returns the 40 longest-running ads, so it undercounts, but nothing in it reaches the other 30 cities." },
    { h: "Creative is one size", b: "26 of the 35 are dynamic creative built from the tour key art, and most lead with the same anniversary line. Only 13 include any video." },
    { h: "MHA had the same pattern", b: "We found eight MHA in Concert ads in the US, all from venues (Columbus, San Francisco, San Jose), plus Willow Arts now selling the 2027 Toronto and Vancouver dates. None ran from a GEA or tour page." },
  ],
  examples: [
    { who: "Avatar: The Last Airbender (Paramount)", when: "July 15 to today, 139 days", fmt: "Image", copy: "Pre-sale going on now for The Legend of Korra In Concert, February 21st at Milwaukee's Riverside Theater (code: KORRA15)!", href: "https://www.facebook.com/ads/library/?id=4677628869176020" },
    { who: "Broadway San Jose", when: "Since November 27", fmt: "Video", copy: "Don't miss your chance to experience The Legend of Korra Live in Concert in San Jose on January 23. Save 25% on a 4-pack of tickets now!", href: "https://www.facebook.com/ads/library/?id=1615215143744696" },
    { who: "Omaha Performing Arts", when: "Since November 20", fmt: "Dynamic", copy: "Calling all benders! The Legend of Korra hits Omaha Jan. 10 with a live orchestra playing the iconic score!", href: "https://www.facebook.com/ads/library/?id=4478189085766262" },
    { who: "Avatar Legends (Paramount)", when: "Since November 16", fmt: "Video", copy: "Give the Avatar: The Last Airbender fan in your life the gift of a LIVE concert experience when The Legend of Korra In Concert comes to the Murat Theatre on Saturday, February 6th!", href: "https://www.facebook.com/ads/library/?id=2709446809510494" },
  ],
};

/* ---------- owned ---------- */

export const OWNED = {
  intro:
    "Paid works best when there is somewhere for a fan to land and stay. Right now the fan's relationship sits with Paramount, the venues and the ticketing companies, not with GEA.",
  rows: [
    { k: "Korra tour site", v: "Strong", n: "Clean date list with venue links, and a sign-up form that asks for city and age range and includes a GEA Live newsletter opt-in. That form is the best first-party asset on the tour." },
    { k: "Korra social", v: "Borrowed", n: "The site's follow links point to Paramount's Avatar Legends accounts (1.07M Instagram followers). Great reach, but GEA can't target, retarget or own that audience." },
    { k: "GEA Live social", v: "Empty", n: "@gealive on TikTok has 5 followers and no videos. We found no GEA Live Instagram account. gealive.com lists no social links at all." },
    { k: "MHA in Concert", v: "Separate", n: "Its own site and brand. The GEA page for MHA lists no dates and no social links; it sends people to the tour site." },
    { k: "Ticketing", v: "Fragmented", n: "Ticketmaster, AXS, ATG and venue box offices. Without one pixel and one conversion setup across them, nobody can see cost per ticket by city." },
  ],
  catalog: [
    "Avatar: The Last Airbender in Concert",
    "The Legend of Korra in Concert",
    "My Hero Academia in Concert",
    "Jujutsu Kaisen in Concert",
    "Demon Slayer in Concert",
    "The Witcher in Concert",
    "Twilight in Concert",
    "Outlander in Concert",
    "Dirty Dancing in Concert",
    "Romeo + Juliet Film in Concert",
    "Love Actually in Concert",
  ],
  catalogNote:
    "GEA's current slate, from gealive.com. Every one of these shows sells to a fan base that overlaps the next. A GEA-owned audience turns each tour's buyers into the next tour's opening week.",
};

/* ---------- MHA ---------- */

export const MHA = {
  intro:
    "My Hero Academia in Concert is GEA's own production with Toho and RoadCo Entertainment: a live band and string section playing Yuki Hayashi's score in sync with scenes from all eight seasons. It premiered in Yokohama on May 30, 2026.",
  stats: [
    { v: 36, l: "US dates, September 12 to October 25, 2026" },
    { v: 10, l: "European cities, from London's Eventim Apollo in September" },
    { v: 2, l: "Canadian dates on sale for March 2027 (Toronto, Vancouver)" },
  ],
  next: [
    { h: "The 2027 run needs a different story", b: "Year one sold on the 10th anniversary and the series finale. A return tour sells on the live show itself: crowd video, the band, the moments people filmed. That content exists now, from 36 US nights." },
    { h: "Canada is the bridge", b: "Toronto (March 13) and Vancouver (March 16) land a week after Korra's last US date. The same playbook, the same team, no gap in learning." },
    { h: "Build the GEA anime audience now", b: "Korra, MHA, Jujutsu Kaisen and Demon Slayer share a fan. Every MHA buyer captured this winter is a warm lead for whatever GEA announces next." },
  ],
};

/* ---------- plan ---------- */

export const PLAN = {
  intro:
    "This is how we run tours for promoters like Live Nation, AEG and Insomniac: every city is its own campaign with its own dates, budget line and report, all on one calendar. Below is how that would work for Korra.",
  phases: [
    { k: "Announce", when: "Already done for 41 dates", items: ["City key art and date cards", "Sign-up capture for the next leg", "Avatar and anime fan seeding"] },
    { k: "Momentum", when: "Now to 3 weeks out", items: ["MHA buyer retargeting by city", "Orchestra and crowd video", "Gift push through December 21"] },
    { k: "City push", when: "3 weeks to 4 days out", items: ["Market-specific ads and copy", "Creators and fan pages in that city", "Group and family offers"] },
    { k: "Final week", when: "4 days to show day", items: ["Last seats, day-of reminders", "Venue and parking details", "Lookalikes of that city's buyers"] },
    { k: "Show night", when: "Night of and after", items: ["Crowd capture for the next city", "Post-show sign-ups", "Hand the learnings to the next market"] },
  ],
  audiences: [
    { k: "MHA in Concert buyers", b: "Same city, same building, three to five months ago. First in line for every Korra market on the overlap list." },
    { k: "Avatar fans", b: "The Last Airbender and Korra viewers, Avatar Legends followers, fans of Avatar: The Last Airbender in Concert." },
    { k: "Anime concertgoers", b: "Crunchyroll and anime convention audiences, buyers of Demon Slayer and Jujutsu Kaisen in Concert." },
    { k: "Film-in-concert regulars", b: "Symphony and film-concert subscribers at each venue: the people who buy Harry Potter and Star Wars in Concert." },
    { k: "Gift buyers and families", b: "Parents of teen fans and partners of millennial fans, in December and around Valentine's Day for the February dates." },
  ],
  measure: [
    "Tickets sold per city against a pace curve for that room",
    "Cost per ticket by city, audience and creative",
    "MHA buyers reached and converted, by market",
    "Sign-ups for the next leg and the next GEA show",
    "Which creative to carry to the next city on the route",
  ],
};

/* ---------- creative ---------- */

export const CREATIVE = {
  intro:
    "Four ads we would put into market, made for this audit. Today's Korra ads lean on key art and the anniversary. These sell the thing a stream can't give you: the orchestra, the room, the crowd.",
  label: "AI-generated examples, made with Higgsfield for this audit. Directional only. Live ads would use real show footage and approved key art.",
  ads: [
    { k: "The room", fmt: "Reels / Stories, 9:16 video", video: MEDIA.korraHallVideo, poster: MEDIA.korraHall, top: "Live orchestra", big: "Hear Republic City live", small: ["Omaha", "Jan 10", "Orpheum Theater"], cta: "Get tickets", why: "Opens on the orchestra and the screen together, so the scroll stops on scale. One version per city, with that city's date and venue." },
    { k: "Plus Ultra, live", fmt: "Reels / TikTok, 9:16 video", video: MEDIA.mhaBandVideo, poster: MEDIA.mhaBand, top: "From the MHA crowd", big: "You were here in October", small: ["Korra comes next", "Same building"], cta: "See dates", why: "For MHA buyers only. Uses the energy of the show they just saw to sell the next one in the same room." },
  ],
  stills: [
    { img: MEDIA.marquee, k: "Feed, 4:5", line: "Your city. Your night.", why: "Line-outside-the-theater energy for the final two weeks in each market. Real photos from each venue's marquee would replace this." },
    { img: MEDIA.gift, k: "Gift push, 4:5", line: "Give the gift of the live score", why: "Runs through December 21, then again before Valentine's Day for the February cities." },
  ],
};

/* ---------- why / next ---------- */

export const WHY = {
  intro:
    "Crowd Control is a culture-first agency with more than 20 active clients. We run tours, festivals and venues city by city for promoters, and we build the reporting their partners see.",
  services: [
    "Paid media across Meta, Google, YouTube, TikTok and Spotify",
    "Release, tour and event marketing",
    "Content production, including AI video",
    "Social strategy and channel management",
    "Influencer and creator campaigns",
    "Brand strategy and creative direction",
    "Web design and development",
    "Email and SMS",
  ],
  points: [
    { h: "City-by-city tour marketing", b: "Every market on its own budget line and its own report, rolled up into one weekly view for the promoter." },
    { h: "Anime and Asian pop fluency", b: "Asia-to-US launches are almost a third of our work, from K-pop groups to Japanese live events, so we know where these fans gather." },
    { h: "Measurement partners can see", b: "Live report pages per tour and per city, refreshed daily, not a PDF a month later." },
    { h: "Creative from data", b: "Ad Library teardowns, video AI and social listening decide what we make before we make it." },
  ],
  events: ["Live Nation", "AEG", "Insomniac Events", "Vibra Urbana", "Brooklyn Mirage", "Avant Gardner"],
  artists: ["Travis Scott", "Imagine Dragons", "Marshmello", "Illenium", "Kygo", "The Chainsmokers", "Snoop Dogg", "Excision", "aespa", "88rising", "Joji", "RIIZE"],
  clients: ["Warner Bros", "NBA", "Golden State Warriors", "Apple", "Amazon", "Beats By Dre", "Porsche", "Monster Energy", "Foot Locker", "Edition Hotels", "Malbon Golf", "Polymarket"],
};

export const NEXT = {
  steps: [
    { h: "Walk-through call", b: "We take the team through this audit and hear how Korra and MHA are tracking by city." },
    { h: "Pick the first markets", b: "We start with the overlap cities nearest their dates, where MHA buyers make the fastest return." },
    { h: "Live in a week", b: "Pixel, audiences and the first city campaigns running, with a pace report every Monday." },
  ],
  need: [
    "Ticket counts by city for Korra and MHA",
    "MHA buyer data, or venue contacts who hold it",
    "Meta Business Manager and ad account access",
    "Approved key art, show footage and crowd video",
    "Who owns paid in each market: GEA, Paramount or the venue",
    "Plans for Asia, Australia and the 2027 MHA dates",
  ],
  email: "hello@crowdcontroldigital.com",
};

export const SOURCES = [
  "The Legend of Korra in Concert official site, legendofkorrainconcert.com, all ten date pages, read December 1, 2026",
  "gealive.com: About, Current Projects and My Hero Academia in Concert pages, read December 1, 2026",
  "Cartoon Brew, July 15, 2026, and Consequence, July 16, 2026: Korra tour announcement",
  "BroadwayWorld, April 22, 2026, and Final Weapon, April 21, 2026: MHA in Concert US dates; Anime News Network press release, February 24, 2026: MHA Europe dates",
  "Meta Ad Library via Ryze: US scans for \"Legend of Korra in Concert\" and \"My Hero Academia in Concert\", all statuses, 40 longest-running ads each, December 1, 2026; Meta Ad Library API keyword search, US, December 1, 2026",
  "Tokscript: Instagram and TikTok profile lookups for @avatarlegends, @gealive and @myheroacademiainconcert, December 1, 2026",
];
