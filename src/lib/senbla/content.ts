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
  sub: "The Legend of Korra in Concert and Sonic Live in Concert play more than 60 North American dates between January and March 2027.",
  body: "We read the routes, the ads, the channels and the ticket path for both, the way a fan in Omaha or Indianapolis would meet them. This is what we found, and how we'd market the tours one city at a time.",
  stats: [
    { value: 42, label: "US dates for Korra, Jan 10 to Mar 7" },
    { value: 24, label: "dated Sonic shows in spring 2027, plus 9 cities to come" },
    { value: 0, label: "US show ads from Senbla's own Meta page" },
    { value: 0, label: "social accounts of their own for either show" },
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
  intro:
    "Senbla's shows are in demand, and the routes keep growing. The marketing hasn't kept up with the routes in the US: each night is sold by whoever hosts it, and nothing ties the tour together for fans.",
  items: [
    {
      n: "01",
      head: "Two tours in the same weeks",
      body: "Korra plays 42 US cities from January 10 to March 7. Sonic's spring leg starts February 18 and returns to Indianapolis, Detroit, Kansas City, Philadelphia and Red Bank within weeks of Korra.",
      to: "korra",
    },
    {
      n: "02",
      head: "Each night sold by its host",
      body: "US ads come from the franchise page, venues and a reseller, each with its own offer: a $45 family bundle in Austin, a two-for-$50 code in upstate New York, fan copy in San Jose.",
      to: "ads",
    },
    {
      n: "03",
      head: "City ads at home, not here",
      body: "Senbla runs 23 live UK ads, one per date and venue. Its page has run none for a US show. City-specific Korra ads cover 6 of 42 US markets.",
      to: "ads",
    },
    {
      n: "04",
      head: "No audience of its own",
      body: "Neither show has accounts. The big audiences, 2.4M across SEGA's and Paramount's Instagram, belong to the IP owners. Senbla's own channels are small and built for the UK.",
      to: "social",
    },
    {
      n: "05",
      head: "The ticket path breaks",
      body: "The Sonic site lists 6 of its dates, with template filler and no signup. The Avatar site's dates are empty. The Korra site has a placeholder trailer. None has a page per city.",
      to: "web",
    },
    {
      n: "06",
      head: "Expectations to set",
      body: "Sonic is a live band, not an orchestra, and Ticketmaster sells it under the old Sonic Symphony page. Avatar reviews love the show and flag the same few things: orchestra size, black screens, merch lines.",
      to: "fans",
    },
  ],
};

/** Korra: Senbla-side annotations keyed by city. The route itself is the shared file. */
export const KORRA = {
  intro:
    "The Legend of Korra in Concert is Paramount, GEA Live and Senbla's 15th-anniversary tour: Jeremy Zuckerman's score played live against all four seasons on a cinema screen. It opens in Omaha on January 10, plays 42 US cities in eight weeks, then the UK and Europe. Every date below is from the official tour site.",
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
  routeNote:
    "Louisville (Feb 26) is listed as coming soon with no tickets on sale. Copenhagen and Stockholm, announced in May, are no longer on the official site. MHA = My Hero Academia in Concert, GEA Live's fall 2026 tour, at the same venue or in the same metro.",
  see: [
    "The route nearly doubled after the July announcement, from 23 US dates to 42. The added cities have had the least time to sell.",
    "January is back to back: 13 West Coast shows in 15 days, from Salt Lake City on the 12th to San Diego on the 26th. Those cities are inside 45 days now.",
    "About 105,000 seats to fill across the US run, by approximate venue capacity.",
    "City-specific ads have run for 6 of the 42 US markets, from three different advertisers with three different messages.",
    "Avatar in Concert played 58 US shows in 55 cities in fall 2025. Those buyers are Korra's first audience, but they sit in venue and ticketing data, not in a list Senbla owns.",
  ],
  play: [
    { k: "City launch: page, local creators, geo ads to franchise fans", when: "35 days out" },
    { k: "Retarget viewers and visitors with footage from earlier cities", when: "21 days out" },
    { k: "Group, friend and family offers; venue partner boost", when: "10 days out" },
    { k: "Last call in the venue's name, tight radius around it", when: "3 days out" },
    { k: "Capture the crowd; recap ads feed the next city on the route", when: "Show night" },
  ],
  playNote: "Every market runs the same clock, counted back from its own date, so 42 launches stay manageable and comparable week to week.",
};

export const SONIC = {
  title: "Sonic Live",
  intro:
    "Sonic Live in Concert is Senbla's own US tour, co-presented with SEGA of America for Sonic's 35th anniversary: a live band with vocalists and electronics playing Jun Senoue and Tomoya Ohtani's music against HD game footage. The fall leg played 33 US dates. The spring leg starts February 18 in Indianapolis.",
  stats: [
    { v: 33, label: "US dates in fall 2026, Spokane Sep 20 to Orlando Nov 1" },
    { v: 24, label: "dated North American shows in spring 2027, including Toronto and Montreal" },
    { v: 9, label: "more cities listed for 2027 without dates yet" },
    { v: 1.3, decimals: 1, suffix: "M", label: "Instagram followers on SEGA's @sonicthehedgehog, an audience Senbla doesn't run" },
  ] as { v: number; label: string; decimals?: number; suffix?: string }[],
  worked: [
    "A 35th-anniversary hook with SEGA of America on the bill.",
    "Demand in London: a second Eventim Apollo date (Dec 18) and an added Birmingham matinee.",
    "A broad footprint: 33 US cities in six weeks, with Canada added for spring after fans asked for it.",
    "Real crowd footage on Senbla's TikTok, \"truly Super crowds\", the strongest kind of proof for the next city.",
  ],
  leaks: [
    { k: "Brand mix-up", b: "Ticketmaster US sells it under the same artist page as Sonic Symphony, SEGA's earlier tour that ended in January 2025." },
    { k: "Format", b: "It's a band, not a symphony. Some press still calls it an orchestral experience, and Sonic Symphony fans already complained theirs was only partly orchestral." },
    { k: "Price signals", b: "$35 all-in seats at a Florida venue in October; a two-for-$50 promo code running in upstate New York now." },
    { k: "No US home", b: "senbla.com's Sonic page lists UK dates only. The show site lists six dates without years." },
    { k: "Small owned reach", b: "Sonic videos on Senbla's TikTok drew 335 and 873 plays." },
  ],
  next: "Sonic's spring leg and Korra overlap in Indianapolis, Detroit, Kansas City, Philadelphia and Red Bank within weeks of each other. One team buying both tours in the same markets can share audiences, creators and what's working, instead of starting cold twice.",
};

export const ADS = {
  intro:
    "We read the Meta Ad Library for Senbla's page, the Avatar franchise page and every advertiser we could find running Korra or Sonic ads to US users.",
  duel: [
    { v: 23, label: "live ads on Senbla Live Events in the UK, one per date and venue, like \"Sun 6th Dec 2026 | London Eventim Apollo\"" },
    { v: 0, label: "ads from Senbla's page for any US show. The 3 that ever reached US users were for UK dates." },
    { v: 25, label: "US ads ever run by the Avatar franchise page for its concerts; city-specific Korra ads cover Chicago, Indianapolis, Kansas City and Milwaukee" },
    { v: 5, label: "different advertisers selling Korra or Sonic to US users right now, each with its own offer and voice" },
  ],
  us: [
    {
      who: "Avatar Legends (Paramount)",
      head: "Chicago: get your Legend of Korra in Concert tickets today!",
      note: "City-specific, from the franchise page. One of four Korra markets with an ad of its own.",
      when: "Nov 18, 2026",
      href: "https://www.facebook.com/ads/library/?id=2574668109628094",
    },
    {
      who: "Avatar Legends (Paramount)",
      head: "The Legend of Korra in Concert, Indianapolis 2/6",
      note: "Same page, a different template, eleven weeks out.",
      when: "Nov 16, 2026",
      href: "https://www.facebook.com/ads/library/?id=1666568411514033",
    },
    {
      who: "Broadway San Jose",
      head: "Calling all benders!",
      note: "The venue writing its own fan-voiced copy for one night. Three more variations run beside it.",
      when: "Nov 27, 2026",
      href: "https://www.facebook.com/ads/library/?id=1165914285889560",
    },
    {
      who: "Texas Performing Arts",
      head: "Shop $45 tix to select family shows! Bluey's Big Play, Cirque, The Legend of Korra in Concert",
      note: "Korra sold as a family bundle beside Bluey, for a fan base that grew up with the show in 2012.",
      when: "Nov 25, 2026",
      href: "https://www.facebook.com/ads/library/?id=2148437162443051",
    },
    {
      who: "Live Nation Upstate NY",
      head: "2 for $50. Use code: SONIC",
      note: "A two-for-$50 promo code from the local promoter.",
      when: "Nov 30, 2026",
      href: "https://www.facebook.com/ads/library/?id=1471251404431578",
    },
    {
      who: "BoletosExpress.com (reseller)",
      head: "Sonic Live in Concert, United Palace NYC, Mar 6",
      note: "A ticket reseller is advertising the New York date. No ad from the tour itself is running there.",
      when: "Nov 29, 2026",
      href: "https://www.facebook.com/ads/library/?id=1145017611840139",
    },
  ],
  take: "At home, Senbla runs a date-and-venue ad for every show. In the US, each night is sold by whoever hosts it, with its own offer, voice and audience, and nobody is stitching the tour together. That's the gap we'd fill.",
};

export const SOCIAL = {
  intro:
    "Neither tour has a channel of its own. The audiences that matter sit on accounts Senbla doesn't run, and Senbla's own accounts are built for its UK slate.",
  rows: [
    { account: "Senbla", channel: "Instagram @senblaconcerts", followers: "8,518", note: "About 6 posts a week, mostly UK \"just announced\" tiles. 3 to 126 likes. None of the last 12 is about Sonic, Korra or Avatar in the US.", self: true },
    { account: "Senbla", channel: "TikTok @senblaconcerts", followers: "2,649", note: "2 to 3 videos a week. Sonic videos drew 335 and 873 plays; the Korra UK announcement 1,367.", self: true },
    { account: "Sonic Live in Concert", channel: "Any", followers: "None", note: "No accounts. The show site's social icons link to its template developer." },
    { account: "SEGA", channel: "Instagram @sonicthehedgehog", followers: "1.30M", note: "The IP owner's account. Not Senbla's to program." },
    { account: "Korra and Avatar in Concert", channel: "Any", followers: "None", note: "The Korra site links to Paramount's Avatar Legends accounts instead." },
    { account: "Paramount", channel: "Instagram @avatarlegends", followers: "1.07M", note: "Bio currently promotes the new series Avatar: Seven Havens on Paramount+." },
    { account: "Paramount", channel: "TikTok @avatarlegends", followers: "419.2K", note: "13.3M likes. Franchise-first, with tour posts competing against series and merch." },
  ] as { account: string; channel: string; followers: string; note: string; self?: boolean }[],
  obs: [
    { h: "Borrowed reach", b: "The two biggest audiences, about 2.4M on Instagram, belong to SEGA and Paramount. Every tour post there competes with games, series and products for a slot." },
    { h: "A UK voice", b: "Senbla's TikTok bio reads \"National & International concert promoters in the UK.\" Nothing on its channels speaks to a fan in Tucson or Akron." },
    { h: "No list", b: "Only the Korra site collects emails. The Sonic and Avatar sites have no signup, so every 2025 and 2026 US buyer belongs to a venue or a ticketer." },
  ],
};

export const WEB = {
  intro: "We clicked through every page a US fan would hit on the way to a ticket.",
  checks: [
    { k: "senbla.com, Sonic page", b: "UK dates only. None of the North American shows appear.", ok: false },
    { k: "sonicliveinconcert.com, dates", b: "Six dates listed, without years. The See More button goes nowhere. Most of the 2027 US leg is missing.", ok: false },
    { k: "sonicliveinconcert.com, template leftovers", b: "Placeholder text, £0.00 merch whose Buy buttons go to google.com, social icons linking to the theme developer, slider images named dummy.png.", ok: false },
    { k: "Email and SMS capture", b: "No signup on senbla.com, the Sonic site or the Avatar site.", ok: false },
    { k: "avatarinconcert.com", b: "The dates section is empty, so every Buy Tickets button goes nowhere. The VIP copy still references 2024.", ok: false },
    { k: "legendofkorrainconcert.com, signup", b: "An email signup that asks country, city and age range. The right instinct.", ok: true },
    { k: "legendofkorrainconcert.com, page", b: "A placeholder trailer file, a NO SHOWS FOUND message, and six dates visible behind See More.", ok: false },
    { k: "Ticket links", b: "Ticketmaster, AXS, ATG, venue sites and redirect links (one through Google, one through an Outlook safe link). No page per city, so an ad can't land a fan on \"Korra in Seattle.\"", ok: false },
    { k: "Ticketmaster US", b: "Sonic Live in Concert shares an artist page with Sonic Symphony.", ok: false },
  ],
};

export const FANS = {
  intro:
    "Reviews of Avatar in Concert, the same producers' format, are strong. The complaints are specific, and each one can be handled in the creative and the messaging.",
  quotes: [
    { q: "\"Flawless production\"", src: "Radio Times, Avatar in Concert, 4/5", tone: "pos", href: "https://en.wikipedia.org/wiki/Avatar:_The_Last_Airbender_in_Concert" },
    { q: "Sold out fast at ASU Gammage", src: "Boss Rush, Avatar in Concert, Tempe", tone: "pos", href: "https://bossrush.net/2024/09/29/review-impressions-of-avatar-the-last-airbender-in-concert/" },
    { q: "The orchestra felt \"quite small\"", src: "Boss Rush, 3.5/5", tone: "neg", href: "https://bossrush.net/2024/09/29/review-impressions-of-avatar-the-last-airbender-in-concert/" },
    { q: "Tracks over black screens, rushed cuts, merch lines too long to buy anything", src: "Boss Rush, 3.5/5", tone: "neg", href: "https://bossrush.net/2024/09/29/review-impressions-of-avatar-the-last-airbender-in-concert/" },
    { q: "The \"symphony\" was only about a third orchestral", src: "Sonic Retro forum, on Sonic Symphony", tone: "neg", href: "https://forums.sonicretro.org/posts/1081243" },
    { q: "Fans asked for Canada. Spring 2027 adds Toronto and Montreal", src: "Sonic Retro forum; tour listings", tone: "q", href: "https://forums.sonicretro.org/posts/1081243" },
  ] as { q: string; src: string; tone: "pos" | "neg" | "q"; href: string }[],
  take: "Say it plainly in the ads: a live band for Sonic, a live orchestra with the full series for Korra, and real crowd footage from the city before. It sells the format and heads off the reviews.",
};

export const PLAN = {
  intro:
    "One tour team, one plan per city. We run a national layer for each show and a launch for every market, counted back from its own date, the way we run tours for promoters and festivals.",
  layers: [
    { k: "Tour layer", items: ["One ad account and pixel per show", "A creative system for Korra and for Sonic", "Franchise and fan-community audiences nationwide"] },
    { k: "City layer", items: ["A landing page per city: date, venue, ticket link", "Geo ads around each venue", "Local creators and fan clubs"] },
    { k: "Venue partners", items: ["A shared calendar and creative kit", "Presenters' ads look and sound like the tour", "One offer strategy, not five"] },
    { k: "Owned audience", items: ["Email and SMS capture on every page", "Buyer lists that roll from Avatar to Korra to what's next", "Early access for past buyers"] },
    { k: "Reporting", items: ["Weekly by city in our Tour Control dashboard", "Spend, sales pace, cost per ticket", "Which cities need a push next"] },
  ],
  audiences: [
    { k: "Franchise fans", b: "Avatar and Korra viewers, Sonic players, followers of the IP accounts and their lookalikes." },
    { k: "Grew up with it", b: "Adults 25 to 40. Korra aired 2012 to 2014; Sonic turns 35. Friend-group and date-night offers." },
    { k: "Families", b: "Parents with kids 8 to 14, mostly for Sonic. Matinees and four-packs on weekend dates." },
    { k: "Concert and arts buyers", b: "Film-in-concert and symphony audiences around each venue, many of them subscribers." },
    { k: "Past buyers", b: "Avatar 2025, Sonic 2026 and MHA 2026 ticket holders, through venue and ticketing partners." },
    { k: "Fan communities", b: "Cosplay, conventions, Discord servers and fan accounts. Early codes and meetups." },
  ],
  phases: [
    { k: "City launch", when: "35 days out", items: ["City page and geo ads go live", "Local creators announce", "Fan communities get early codes"] },
    { k: "Build", when: "21 days out", items: ["Retarget video viewers and page visitors", "Crowd footage from earlier cities", "Franchise-moment edits"] },
    { k: "Push", when: "10 days out", items: ["Group, friend and family offers", "Venue partner boost", "Email and SMS to the list"] },
    { k: "Last call", when: "3 days out", items: ["Ads in the venue's name", "Tight radius around the venue", "Day-of reminders"] },
    { k: "Show night", when: "Day of", items: ["Capture crowd reactions", "Recap edits by morning", "Recaps feed the next city"] },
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
    "What a city-by-city launch could look like, made without any show key art. A real campaign would use approved Paramount and SEGA assets and real show footage, cut for each city.",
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
    "Crowd Control is a full-service agency for music, live events and entertainment. We market tours and festivals city by city, and we build the creative, pages and reporting that go with them.",
  points: [
    { h: "City-by-city tours", b: "We run a tour as a set of local launches: one plan, one look, weekly numbers for every market." },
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
  events: ["Live Nation", "AEG", "Insomniac Events", "Vibra Urbana", "Brooklyn Mirage", "Avant Gardner"],
  clients: [
    "Edition Hotels",
    "Foot Locker",
    "Golden State Warriors",
    "NBA",
    "Malbon Golf",
    "Monster Energy",
    "Porsche",
    "Polymarket",
    "Barker Wellness",
    "Warner Bros",
    "Weedmaps",
    "Amazon",
    "Apple",
    "Beats By Dre",
    "Aplós",
    "Prima",
  ],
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
