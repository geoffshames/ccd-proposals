/**
 * Senbla x Crowd Control Digital: pre-call digital audit (December 1, 2026).
 * Research files: /mnt/project-files/senbla-audit/research (company-and-socials.md, meta-ad-library.md)
 * and /mnt/project-files/korra-tour/route-research.md. The Korra route itself lives in
 * src/lib/korra-tour/route.ts, shared with the GEA Live audit.
 * All imagery is AI-generated for this audit (Higgsfield: GPT Image 2.6 stills, Seedance 2.5 video).
 */

export const PASSWORD = "SONIC";
export const PULLED =
  "Figures pulled December 1, 2026. Tour dates from the official tour sites and venue pages; Meta Ad Library read by page and by keyword on the same day (it shows ads that reached US or UK users, not spend). Follower counts are public profile numbers. Venue capacities are approximate public figures, not show manifests. Fan comments are short excerpts or close paraphrases from the sources listed. Every image and video on this page was generated with AI for this audit and is directional only; no show key art or footage is used.";

const CDN = "https://d2ol7oe51mr4n9.cloudfront.net/user_38XpmZPtLEvhHvtskUSttPA3nUB";
export const A = {
  hero: `${CDN}/6c24b3fe-cb58-46ad-8116-1cfe612c569c.webp`,
  next: `${CDN}/572f0c27-0327-49a7-a530-95c5a236afd3.webp`,
  korraOrch: `${CDN}/572f0c27-0327-49a7-a530-95c5a236afd3.webp`,
  korraLobby: `${CDN}/874e38b5-3043-42f3-a6cc-188263f708b2.webp`,
  sonicHall: `${CDN}/e7b9fb57-6cc1-488a-9e6b-55a2f6bde125.webp`,
  sonicFamily: `${CDN}/922d0557-6cd4-44f0-be27-b6aa6313b8f6.webp`,
  korraAd: `${CDN}/893349d5-f16e-4f1b-9e08-831717fc01d8.mp4`,
  korraAdPoster: `${CDN}/8614485a-d745-4dc0-849b-d96f05d68416.webp`,
  sonicAd: `${CDN}/786ec421-d3ef-4121-8c65-d3e1617f264c.mp4`,
  sonicAdPoster: `${CDN}/53cef44a-1966-4b3d-b57e-1ff06cae3f95.webp`,
  marquee: `${CDN}/bf35341e-9e7d-4191-9648-4feb83626ee7.webp`,
  convoy: `${CDN}/23f650cd-1d14-4232-938f-2f29ac6e2205.webp`,
  phones: `${CDN}/b63d00e6-162d-42ae-bd48-5ea2d60c4b37.webp`,
  scan: `${CDN}/7643a58e-9342-4999-85ce-71a75254c81e.webp`,
  fans: `${CDN}/37155cc8-93cb-4f75-9c55-cfaeebcedc79.webp`,
  conductor: `${CDN}/c3b0244d-0f7f-4531-baf0-d280d3110648.webp`,
  strings: `${CDN}/a927dadf-8b55-4333-b5c3-e831a34da933.mp4`,
  stringsPoster: `${CDN}/2140e7e3-109d-4623-a97d-a0bb1ff0b52a.webp`,
  rings: `${CDN}/d2431ec7-0b61-46db-b534-6e7f081228d0.mp4`,
  ringsPoster: `${CDN}/3f5dcc5d-bd08-431f-83c0-ea7b87f0449e.webp`,
  aerial: `${CDN}/1be61026-580c-4833-9d64-8a045a46f9c6.mp4`,
  aerialPoster: `${CDN}/6e377912-e898-47d0-af44-2f975af43483.webp`,
};

export const NAV = [
  { id: "summary", label: "Summary" },
  { id: "korra", label: "Korra" },
  { id: "sonic", label: "Sonic" },
  { id: "ads", label: "Paid" },
  { id: "social", label: "Social" },
  { id: "web", label: "Tickets" },
  { id: "fans", label: "Fans" },
  { id: "plan", label: "Approach" },
  { id: "creative", label: "Creative" },
];

export const HERO = {
  kicker: "Digital audit / US touring / December 2026",
  title: "Senbla",
  line: "Two US tours, one window, every city on its own.",
  sub: "Korra and Sonic play more than 60 North American dates between January and March 2027. Here's how a fan in each city meets them today, and how we'd sell them one market at a time.",
  stats: [
    { value: 42, label: "Korra US dates, Jan 10 to Mar 7" },
    { value: 24, label: "dated Sonic spring shows, 9 cities to come" },
    { value: 0, label: "US show ads from Senbla's own page" },
    { value: 0, label: "social accounts of their own, either show" },
  ] as { value: number; label: string; suffix?: string }[],
  date: "Prepared for Senbla, December 1, 2026",
};

export const MARQUEE = [
  "The Legend of Korra in Concert",
  "42 US cities",
  "Sonic Live in Concert",
  "35th anniversary",
  "Korra 15th anniversary",
  "Senbla 15 years",
  "One market at a time",
];

export const SUMMARY = {
  intro: "The shows are in demand. The US marketing hasn't kept up with the routes.",
  items: [
    { n: "01", big: "66", head: "Two tours, same weeks", body: "Dated North American shows. Five cities get both within weeks.", to: "korra", img: "convoy" },
    { n: "02", big: "5", head: "Five sellers, five offers", body: "Franchise, venues, a promoter and a reseller, each on its own.", to: "ads", img: "marquee" },
    { n: "03", big: "23 / 0", head: "City ads at home, not here", body: "23 date-and-venue ads in the UK. None for a US show.", to: "ads", img: "phones" },
    { n: "04", big: "0", head: "No audience of its own", body: "The 2.4M fans sit on SEGA's and Paramount's accounts.", to: "social", img: "fans" },
    { n: "05", big: "1 / 9", head: "The ticket path breaks", body: "One of nine checks passed. No page per city.", to: "web", img: "scan" },
    { n: "06", big: "3", head: "Expectations to set", body: "Band vs orchestra, black screens, merch lines.", to: "fans", img: "conductor" },
  ] as { n: string; big: string; head: string; body: string; to: string; img: keyof typeof A }[],
};

/** Korra: Senbla-side annotations keyed by city. The route itself is the shared file. */
export const KORRA = {
  intro: "Paramount, GEA Live and Senbla's 15th-anniversary tour: the full score live against all four seasons. Every date below is from the official tour site.",
  daysToOpen: 40,
  seats: 104590,
  adsSeen: {
    Chicago: "Avatar Legends page, Nov 18 to 20",
    Indianapolis: "Avatar Legends page, Nov 16 to 17",
    "Kansas City": "Avatar Legends page, Jul 15",
    Milwaukee: "Avatar Legends page, Jul 15",
    "San Jose": "Broadway San Jose, Nov 27",
    Austin: "Texas Performing Arts, $45 bundle, Nov 25",
  } as Record<string, string>,
  sonicOverlap: ["Indianapolis", "Detroit", "Kansas City", "Philadelphia", "Red Bank"],
  routeNote:
    "Louisville (Feb 26) is listed as coming soon. Copenhagen and Stockholm are no longer on the official site. MHA = My Hero Academia in Concert, GEA Live's fall 2026 tour.",
  see: [
    { big: "23 → 42", b: "US dates since July. The newest cities have had the least time to sell." },
    { big: "13 in 15", b: "West Coast shows in 15 days of January, all inside 45 days now." },
    { big: "~105K", b: "US seats to fill, by approximate venue capacity." },
  ],
};

export const SONIC = {
  title: "Sonic Live",
  intro: "Senbla's own US tour with SEGA of America for Sonic's 35th: a live band with vocalists against HD game footage. The spring leg opens February 18 in Indianapolis.",
  stats: [
    { v: 33, label: "US dates in fall 2026" },
    { v: 24, label: "dated spring 2027 shows, incl. Toronto and Montreal" },
    { v: 9, label: "more cities listed without dates" },
    { v: 1.3, decimals: 1, suffix: "M", label: "on SEGA's @sonicthehedgehog, not Senbla's to run" },
  ] as { v: number; label: string; decimals?: number; suffix?: string }[],
  worked: [
    "35th-anniversary hook with SEGA on the bill",
    "London demand: a second Apollo date and a Birmingham matinee",
    "Real crowd footage on Senbla's TikTok",
  ],
  leaks: [
    { k: "Brand mix-up", b: "Sold on Ticketmaster under the old Sonic Symphony page." },
    { k: "Format", b: "A band, not a symphony. Some press still says orchestral." },
    { k: "Price signals", b: "$35 seats in Florida, two-for-$50 in upstate New York." },
    { k: "No US home", b: "senbla.com lists UK dates only." },
    { k: "Small reach", b: "Sonic TikToks drew 335 and 873 plays." },
  ],
  next: "Five cities get both tours within weeks. One team buying both can share audiences, creators and what works instead of starting cold twice.",
};

export const ADS = {
  intro: "Senbla's page, the Avatar franchise page and every advertiser running Korra or Sonic to US users, read December 1.",
  bars: [
    { k: "UK shows", v: 23, b: "live ads from Senbla, one per date and venue" },
    { k: "US shows", v: 0, b: "ads from Senbla's page for any US date" },
  ],
  duel: [
    { v: 25, label: "US concert ads ever run by the Avatar franchise page" },
    { v: 6, label: "of 42 Korra US markets with a city ad" },
    { v: 5, label: "advertisers selling the shows to US fans right now" },
  ],
  us: [
    { who: "Avatar Legends (Paramount)", head: "Chicago: get your Legend of Korra in Concert tickets today!", note: "City-specific, from the franchise page.", when: "Nov 18, 2026", href: "https://www.facebook.com/ads/library/?id=2574668109628094" },
    { who: "Avatar Legends (Paramount)", head: "The Legend of Korra in Concert, Indianapolis 2/6", note: "Same page, a different template.", when: "Nov 16, 2026", href: "https://www.facebook.com/ads/library/?id=1666568411514033" },
    { who: "Broadway San Jose", head: "Calling all benders!", note: "The venue writing its own fan copy.", when: "Nov 27, 2026", href: "https://www.facebook.com/ads/library/?id=1165914285889560" },
    { who: "Texas Performing Arts", head: "Shop $45 tix to select family shows! Bluey's Big Play, Cirque, The Legend of Korra in Concert", note: "Korra sold beside Bluey.", when: "Nov 25, 2026", href: "https://www.facebook.com/ads/library/?id=2148437162443051" },
    { who: "Live Nation Upstate NY", head: "2 for $50. Use code: SONIC", note: "A promo code from the local promoter.", when: "Nov 30, 2026", href: "https://www.facebook.com/ads/library/?id=1471251404431578" },
    { who: "BoletosExpress.com (reseller)", head: "Sonic Live in Concert, United Palace NYC, Mar 6", note: "A reseller, not the tour.", when: "Nov 29, 2026", href: "https://www.facebook.com/ads/library/?id=1145017611840139" },
  ],
  take: "At home, every show gets its own ad. In the US, each night is sold by whoever hosts it. Nobody is stitching the tour together.",
};

export const SOCIAL = {
  intro: "Neither tour has a channel of its own. The audiences sit on accounts Senbla doesn't run.",
  bars: [
    { k: "SEGA", h: "@sonicthehedgehog, Instagram", v: 1300000, label: "1.30M" },
    { k: "Paramount", h: "@avatarlegends, Instagram", v: 1070000, label: "1.07M" },
    { k: "Paramount", h: "@avatarlegends, TikTok", v: 419200, label: "419.2K" },
    { k: "Senbla", h: "@senblaconcerts, Instagram", v: 8518, label: "8,518", self: true },
    { k: "Senbla", h: "@senblaconcerts, TikTok", v: 2649, label: "2,649", self: true },
    { k: "Sonic Live / Korra in Concert", h: "Show accounts", v: 0, label: "None", self: true },
  ] as { k: string; h: string; v: number; label: string; self?: boolean }[],
  obs: [
    { h: "Borrowed reach", b: "Tour posts compete with games, series and merch on the IP owners' feeds." },
    { h: "A UK voice", b: "Senbla's bio: \"concert promoters in the UK.\" Nothing speaks to Tucson or Akron." },
    { h: "No list", b: "Only the Korra site collects emails. US buyers belong to venues and ticketers." },
  ],
};

export const WEB = {
  intro: "Every page a US fan hits on the way to a ticket.",
  checks: [
    { k: "senbla.com, Sonic page", b: "UK dates only.", ok: false },
    { k: "sonicliveinconcert.com, dates", b: "Six dates, no years. Most of the US leg missing.", ok: false },
    { k: "sonicliveinconcert.com, template", b: "Placeholder text, £0.00 merch, theme-developer socials.", ok: false },
    { k: "Email and SMS capture", b: "None on senbla.com, Sonic or Avatar sites.", ok: false },
    { k: "avatarinconcert.com", b: "Empty dates, so Buy Tickets goes nowhere.", ok: false },
    { k: "legendofkorrainconcert.com, signup", b: "Asks country, city and age. The right instinct.", ok: true },
    { k: "legendofkorrainconcert.com, page", b: "Placeholder trailer and NO SHOWS FOUND.", ok: false },
    { k: "Ticket links", b: "Five ticketers and redirect links. No page per city.", ok: false },
    { k: "Ticketmaster US", b: "Sonic shares a page with Sonic Symphony.", ok: false },
  ],
};

export const FANS = {
  intro: "Avatar in Concert, the same producers' format, reviews well. The complaints are specific and fixable in the ads.",
  quotes: [
    { q: "\"Flawless production\"", src: "Radio Times, Avatar in Concert, 4/5", tone: "pos", href: "https://en.wikipedia.org/wiki/Avatar:_The_Last_Airbender_in_Concert" },
    { q: "Sold out fast at ASU Gammage", src: "Boss Rush, Avatar in Concert, Tempe", tone: "pos", href: "https://bossrush.net/2024/09/29/review-impressions-of-avatar-the-last-airbender-in-concert/" },
    { q: "The orchestra felt \"quite small\"", src: "Boss Rush, 3.5/5", tone: "neg", href: "https://bossrush.net/2024/09/29/review-impressions-of-avatar-the-last-airbender-in-concert/" },
    { q: "Tracks over black screens, merch lines too long", src: "Boss Rush, 3.5/5", tone: "neg", href: "https://bossrush.net/2024/09/29/review-impressions-of-avatar-the-last-airbender-in-concert/" },
    { q: "The \"symphony\" was only about a third orchestral", src: "Sonic Retro forum, on Sonic Symphony", tone: "neg", href: "https://forums.sonicretro.org/posts/1081243" },
    { q: "Fans asked for Canada. Spring adds Toronto and Montreal", src: "Sonic Retro forum; tour listings", tone: "q", href: "https://forums.sonicretro.org/posts/1081243" },
  ] as { q: string; src: string; tone: "pos" | "neg" | "q"; href: string }[],
  take: "Say it plainly: a live band for Sonic, a full orchestra for Korra, and crowd footage from the city before.",
};

export const BANDS = {
  marquee: { img: A.marquee, kicker: "Every night, a different host", line: "Each city is sold by whoever owns the room.", alt: "A historic theater marquee reading In Concert Tonight above a line of fans on a wet street at night" },
  convoy: { img: A.convoy, kicker: "Two tours, one window", line: "66 dates. Five shared cities. One team.", alt: "Two black trucks and a tour bus on a desert highway at dusk heading toward a city" },
  aerial: { video: A.aerial, poster: A.aerialPoster, kicker: "City to city", line: "The crowd in one city sells the next.", alt: "" },
  conductor: { img: A.conductor, kicker: "Crowd Control", line: "Built for tours, run one market at a time.", alt: "A conductor silhouetted against a glowing cinema screen" },
};

export const PLAN = {
  intro:
    "One tour team, one plan per city: a national layer for each show and a launch for every market, counted back from its own date.",
  layers: [
    { k: "Tour layer", items: ["One ad account and pixel per show", "A creative system for Korra and for Sonic", "Franchise and fan-community audiences nationwide"] },
    { k: "City layer", items: ["A landing page per city: date, venue, ticket link", "Geo ads around each venue", "Local creators and fan clubs"] },
    { k: "Venue partners", items: ["A shared calendar and creative kit", "Presenters' ads look and sound like the tour", "One offer strategy, not five"] },
    { k: "Owned audience", items: ["Email and SMS capture on every page", "Buyer lists that roll from Avatar to Korra to what's next", "Early access for past buyers"] },
    { k: "Reporting", items: ["Weekly by city in our Tour Control dashboard", "Spend, sales pace, cost per ticket", "Which cities need a push next"] },
  ],
  audiences: [
    { k: "Franchise fans", b: "Avatar, Korra and Sonic fans and their lookalikes." },
    { k: "Grew up with it", b: "Adults 25 to 40. Friend-group and date-night offers." },
    { k: "Families", b: "Parents with kids 8 to 14. Matinees and four-packs." },
    { k: "Concert and arts buyers", b: "Film-in-concert and symphony buyers near each venue." },
    { k: "Past buyers", b: "Avatar, Sonic and MHA ticket holders via partners." },
    { k: "Fan communities", b: "Cosplay, cons, Discords. Early codes and meetups." },
  ],
  phases: [
    { k: "City launch", days: 35, when: "35 days out", items: ["City page and geo ads go live", "Local creators announce", "Fan communities get early codes"] },
    { k: "Build", days: 21, when: "21 days out", items: ["Retarget video viewers and page visitors", "Crowd footage from earlier cities", "Franchise-moment edits"] },
    { k: "Push", days: 10, when: "10 days out", items: ["Group, friend and family offers", "Venue partner boost", "Email and SMS to the list"] },
    { k: "Last call", days: 3, when: "3 days out", items: ["Ads in the venue's name", "Tight radius around the venue", "Day-of reminders"] },
    { k: "Show night", days: 0, when: "Day of", items: ["Capture crowd reactions", "Recap edits by morning", "Recaps feed the next city"] },
  ],
  measure: [
    "Tickets sold against target, per city",
    "Spend and cost per ticket, per city",
    "Sales pace against days to show",
    "Winning creative by audience",
    "Emails and SMS numbers captured",
    "Cities that need a push next week",
  ],
};

export const CREATIVE = {
  intro:
    "A city-by-city launch, made without show key art. A real campaign would use approved Paramount and SEGA assets, cut per city.",
  label: "Examples only. Generated with AI for this audit; directional, not final creative.",
  ads: [
    {
      k: "Return To Republic City",
      fmt: "Reels and TikTok, 9:16",
      top: "Los Angeles / The Wiltern",
      big: "Korra, live with a full orchestra",
      small: ["Thu, Jan 14", "The Wiltern, Los Angeles"],
      cta: "Get tickets",
      video: A.korraAd,
      poster: A.korraAdPoster,
      why: "Every city gets its own cut: venue and date in the first second, the orchestra payoff at the end.",
    },
    {
      k: "Gotta Go Live",
      fmt: "Reels and TikTok, 9:16",
      top: "Indianapolis / Feb 18",
      big: "Sonic's music, live and loud",
      small: ["Thu, Feb 18, 2027", "Live band, vocalists, game footage"],
      cta: "Get tickets",
      video: A.sonicAd,
      poster: A.sonicAdPoster,
      why: "Sells the format honestly, a live band rather than a symphony, with the speed and gold rings fans know.",
    },
  ],
  stills: [
    { img: A.korraOrch, alt: "Example ad: an orchestra plays beneath a screen of swirling elemental light in an art deco theater", line: "Seattle", sub: "Jan 20 / 5th Avenue Theatre", k: "City card, 4:5", why: "One template, 42 versions: the city big, the date and venue small, a live orchestra in the frame." },
    { img: A.korraLobby, alt: "Example ad: two friends in a theater lobby holding up concert tickets", line: "Your Korra crew, same row", sub: "Group tickets / Chicago, Feb 4", k: "Friend-group offer", why: "For fans who watched it together in 2012 and want to go together now." },
    { img: A.sonicHall, alt: "Example ad: a band and orchestra under blue light and golden ring-shaped light rigs, with a cheering crowd", line: "Sonic, live", sub: "Spring 2027 / US and Canada", k: "Launch, 4:5", why: "The ring lights are the hook: recognizable at a glance without a frame of game art." },
    { img: A.sonicFamily, alt: "Example ad: a father and daughter in matching blue hoodies, delighted, in concert seats", line: "Their first concert. Your favorite soundtrack.", sub: "Family four-packs", k: "Family offer", why: "Parents who grew up on Sonic, bringing their kids. A matinee and four-pack angle for weekend dates." },
  ],
};

export const WHY = {
  intro:
    "A full-service agency for music, live events and entertainment. We market tours city by city, with the creative, pages and reporting to match.",
  points: [
    { h: "City-by-city tours", b: "We run tours as local launches, Illenium's Ascend Tour among them: one plan, one look, weekly numbers per market." },
    { h: "Fan communities", b: "Anime, gaming and K-pop fan bases are core to our music work. We know where those fans gather and how they talk." },
    { h: "Creative at tour speed", b: "AI-assisted production means a cut for every city and every audience, not one ad for the whole tour." },
    { h: "Tour Control", b: "Our media flight dashboard shows spend, pace and cost per ticket for each city, every week." },
  ],
  services: [
    "Brand strategy",
    "Paid media",
    "Social media",
    "Creative and content production",
    "AI content",
    "Influencer and creator campaigns",
    "Fan pages and clipping",
    "Web design and development",
    "Email and SMS",
    "Tour and event marketing",
    "Analytics and reporting",
  ],
  events: ["Live Nation", "AEG Presents", "Eventim", "Insomniac Events", "Brooklyn Mirage", "Avant Gardner", "Vibra Urbana"],
  artists: ["Travis Scott", "Imagine Dragons", "Snoop Dogg", "Marshmello", "Kygo", "Chainsmokers", "Illenium", "Excision", "AESPA"],
  labels: ["Sony Music", "Universal Music Group", "Warner Music Group", "CAA", "United Talent Agency", "Wasserman"],
  clients: ["Capcom", "Warner Bros.", "Amazon", "Apple", "NFL", "NBA", "Formula 1", "Porsche", "Monster Energy", "Beats By Dre", "Foot Locker", "Golden State Warriors"],
};

export const NEXT = {
  email: "hello@crowdcontroldigital.com",
  line: "We'd like to walk your team through this and hear how US marketing is split today between Senbla, RoadCo, GEA Live and the venues.",
  steps: [
    { h: "Walk-through", b: "Thirty minutes on this audit with the people who own US marketing for Korra and Sonic." },
    { h: "Pick the markets", b: "Agree the January West Coast cities and the Sonic spring overlap markets to start with." },
    { h: "City plan", b: "A city-by-city plan for those markets: audiences, creative, offers and weekly targets." },
    { h: "Launch", b: "First city pages and ads live inside two weeks, reporting weekly from the first market." },
  ],
  need: [
    "Ticket links and on-sale status per city",
    "Approved Paramount and SEGA assets, and show footage",
    "Access or a seat in the existing ad accounts",
    "Venue and presenter contacts per market",
    "Any buyer or signup lists from Avatar, Sonic and the Korra site",
  ],
};

export const SOURCES = [
  "The Legend of Korra in Concert official site, legendofkorrainconcert.com, all ten tour pages, read December 1, 2026",
  "Cartoon Brew, \"The Legend of Korra Turns 15 With A New Global Concert Tour\", July 15, 2026; Consequence, July 16, 2026",
  "BroadwayWorld, Legend of Korra in Concert at the Orpheum, September 25, 2026 (producer credits)",
  "BroadwayWorld, \"Sonic Live in Concert to Launch Global Tour With US and UK Premieres\", May 27, 2026; NME tour list",
  "RateYourSeats Sonic Live in Concert and Legend of Korra listings, read December 1, 2026",
  "senbla.com home, about, Sonic and Korra pages; sonicliveinconcert.com; avatarinconcert.com; twilightinconcert.com, read December 1, 2026",
  "Business Wire, Avatar: The Last Airbender in Concert 20th anniversary tour, April 29, 2025 (200+ shows, 400,000 tickets)",
  "GEA Live, Avatar 20th Anniversary Tour US dates, fall 2025",
  "Meta Ad Library: Senbla Live Events (page 259672730711683), Avatar Legends (104956949616), Texas Performing Arts, Broadway San Jose, Live Nation Upstate NY, BoletosExpress.com, read December 1, 2026",
  "Instagram and TikTok public profiles: @senblaconcerts, @sonicthehedgehog, @avatarlegends, read December 1, 2026",
  "Ticketmaster US artist page 3010445 (Sonic Live in Concert and Sonic Symphony)",
  "The Mahaffey Theater, Sonic Live in Concert listing ($35 all-in seats)",
  "Wikipedia, Avatar: The Last Airbender in Concert (reviews); Boss Rush review, September 29, 2024; Sonic Retro forum",
  "Access All Areas, Senbla acquires GEA Live, April 2021; Sony mediaroom, RoadCo Entertainment, January 2024",
  "Venue capacities: venue sites and public references, approximate",
];
