/**
 * FKD UP! x AMC: a short launch pitch for AMC's new distribution arm (December 11, 2026).
 * Built from Geoff and Arthur Spivak's Dec 11, 2026 call, the FKD UP! rollout docs, the target market list,
 * Arthur's Dec 8 call with The Syndicate and the Dec 8 FKD UP / Yola call.
 * The market split and per-tier budget are Crowd Control's proposal, built from the figures Geoff gave on the Dec 11 call.
 * Every image on this page is AI-generated for this page and labeled; no film stills or key art are used.
 */

export const PASSWORD = "MOBB";
const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_38XpmZPtLEvhHvtskUSttPA3nUB";

export const A = {
  hero: `${CDN}/hf_20261211_192414_78c1d418-b8d7-42f4-bab9-214f4a0eb440.png`,
  backdrop: `${CDN}/hf_20261211_192413_f6d1d699-c7be-4a1b-bae9-968488b23d03.png`,
  kit: `${CDN}/hf_20261211_192413_e267ef72-ec88-4f0e-930c-382f7d5a253b.png`,
  street: `${CDN}/hf_20261211_192411_d468174e-f1da-4350-9b95-eef26dde068d.png`,
  quad: `${CDN}/hf_20261211_192414_25c19c47-a510-4e0c-8bd5-b28f4c632ac3.png`,
  booth: `${CDN}/hf_20261211_192413_f4f30331-1c99-4673-b1ee-d98e7a9f59ba.png`,
  stage: `${CDN}/hf_20261211_192412_c87d7628-f945-4569-b16e-550fd641e423.png`,
};

export const NAV = [
  { id: "film", label: "The Film" },
  { id: "studio", label: "Studio" },
  { id: "audience", label: "Audience" },
  { id: "improv", label: "Improv" },
  { id: "proof", label: "Proof" },
  { id: "playbook", label: "Playbook" },
  { id: "plan", label: "The Plan" },
  { id: "budget", label: "Budget" },
  { id: "ask", label: "The Ask" },
];

export const HERO = {
  kicker: "For AMC / Laff Mobb Studios",
  title: "FKD UP!",
  date: "Prepared for AMC / December 2026",
  line: "A finished hard-R comedy. The first film from a new comedy studio. A turnkey launch.",
  sub: "FKD UP! is film one of a Laff Mobb Studios slate, backed by every Improv club in the country. The film is done, the audience is already gathering online, and the launch is planned market by market.",
  stats: [
    { value: 0, prefix: "", suffix: "", text: "2–3M", label: "free monthly impressions on @FKDUPUniversity, and climbing" },
    { value: 50, prefix: "", suffix: "", label: "college markets on day one" },
    { value: 350, prefix: "$", suffix: "K", label: "launch budget, all in" },
  ],
};

export const MARQUEE = ["Laff Mobb Studios", "FKD UP!", "Film One of Many", "Every Improv Club", "Hard R", "College Markets", "Lobby Takeovers", "Campus Ambassadors", "Dope As Yola", "The Improv", "Opening Weekend", "@FKDUPUniversity", "Rinse and Repeat"];

export const FILM = {
  intro:
    "Studios stopped making R-rated comedies for young audiences years ago, and that audience never stopped wanting them. FKD UP! is built for exactly that crowd, and it's ready now.",
  cards: [
    { n: "01", img: "hero" as const, big: "Done", head: "A finished film", body: "Laff Mobb Presents FKD UP! is complete and ready to release. Low budget, high energy, and built to work in a focused rollout." },
    { n: "02", img: "quad" as const, big: "17 to 30", head: "A starving audience", body: "Diverse, college age and ready to party. The last hard-R comedies made for them were the Hangover and Project X era." },
    { n: "03", img: "stage" as const, big: "Film one", head: "A comedy studio", body: "Laff Mobb is building the Blumhouse of comedy: a steady line of low-budget comedies. This is the first of many." },
  ],
  facts: [
    { k: "The film", v: "Laff Mobb Presents FKD UP!, a 17+ R-rated comedy. Finished and ready to screen." },
    { k: "The face", v: "Dope As Yola, comedian and one of the biggest names in cannabis culture, is the Dean of FKD UP University." },
    { k: "The brand", v: "@FKDUPUniversity, live since July 2026: a college party meme brand doing 2–3M impressions a month for free, built before the movie is ever revealed." },
    { k: "On campus", v: "About 100 campus ambassadors recruited so far, with more joining through Greek life and student orgs." },
    { k: "The studio", v: "Laff Mobb Studios: a slate of low-budget, high-quality comedies. FKD UP! is the first." },
    { k: "Comedy partner", v: "A full partnership with The Improv: every club in the chain and all of its marketing, from email to screens to stages." },
    { k: "The window", v: "Spring break (March), July or back to school (September) 2027. AMC's calendar picks." },
  ],
};

export const BANDS = {
  laugh: { img: A.quad, kicker: "The opportunity", line: "This crowd comes back every week. Give them a reason.", alt: "Students at an outdoor movie party on a campus quad at night" },
  street: { img: A.street, kicker: "Marquee markets", line: "Four stunts. Fifty markets of content.", alt: "A giant red cup stunt on a city street at night with a crowd filming" },
};

export const STUDIO = {
  intro:
    "FKD UP! isn't a one-off. It's the first release from Laff Mobb Studios, a comedy studio built the way Blumhouse built horror: low budgets, high quality and a steady line of films under one brand. AMC isn't picking up one movie. It's getting in on film one of a slate.",
  pillars: [
    { h: "A steady slate", b: "Low-budget, high-quality comedies released back to back, each built to pay off in a focused rollout like this one." },
    { h: "Yola, again", b: "Dope As Yola returns as a recurring franchise. The next project already has a treatment." },
    { h: "Finished films, picked up", b: "There are young comedy filmmakers with finished films and nowhere to sell them. Laff Mobb picks them up on fair revenue share and releases them under its banner." },
    { h: "One marketing machine", b: "@FKDUPUniversity, the ambassadors and the Improv are built once and reused on every film after this, so each launch costs less." },
    { h: "More than film", b: "TV, touring, merch and podcasts around the same comedians and the same brand." },
    { h: "Built for theaters", b: "Every film is aimed at the young audience theaters most want back, with events in the room, not just ads." },
  ],
};

export const IMPROV = {
  intro:
    "Laff Mobb has a full partnership with The Improv, the best-known name in American stand-up. The owner is a longtime partner of Arthur's, and every club and every marketing channel in the chain is open to FKD UP!.",
  stats: [
    { v: 0, text: "~27", label: "Improv clubs, every one of them open to us" },
    { v: 0, text: "~4M", label: "people on the Improv email list" },
    { v: 0, text: "All", label: "screens, billboards, social and stages" },
  ],
  assets: [
    "Email and database pushes, geotargeted to each release market",
    "On-site TV screens and billboards in every club",
    "The Improv's social channels",
    "Comedians from Improv stages for the stunts and lobby takeovers",
    "Surprise FKD UP! tickets dropped at Improv shows",
    "Live Yola shows at Improv clubs ahead of release",
    "A link to the Improv on every FKD UP! asset, so the partnership feeds both ways",
  ],
  note: "Club count and list size as Laff Mobb gave them in June 2026.",
};

export const KINETIC = ["FKD UP University is now enrolling", "Hard R is back", "Class of 2027", "Bring your friends"];

export const PROOF = {
  intro:
    "Studios walked away from hard-R comedy. The audience never did. Here's the research, and what people are saying out loud right now.",
  shift: {
    title: "Comedy's share of the US box office",
    bars: [
      { k: "2008", v: 21 },
      { k: "2022", v: 10 },
    ],
    src: "Roy Price, citing The Numbers",
    line: "Half the comedies, same appetite. That gap is the opportunity.",
  },
  stats: [
    { text: "$55M", label: "Scary Movie's opening weekend in June 2026. A hard-R comedy, number one in the country.", src: "TheWrap, June 9, 2026" },
    { text: "72%", label: "of that opening crowd was 18 to 34, and 62% was under 30.", src: "TheWrap, June 9, 2026" },
    { text: "29%", label: "of US movie tickets were bought by Latino moviegoers, who are 19% of the population.", src: "MPA via Axios, 2020 data" },
    { text: "92%", label: "of moviegoers would rather go with other people. Gen Z goes with friends.", src: "Fandango moviegoing study, Spring 2026" },
    { text: "#2", label: "comedy's rank among the genres people want more of.", src: "StatSignificant, 68,000-person survey, Aug 2025" },
    { text: "102%", label: "average return on a comedy's budget.", src: "StatSignificant, Aug 2025" },
  ],
  listening: [
    { where: "r/movies, Dec 28, 2025", big: "6.5K", head: "Why did all the Judd Apatow style films burn out so fast?", body: "6.5K upvotes and 1.7K comments. The thread blames studio math, not the audience, and most of it wants them back." },
    { where: "Judd Apatow to Variety, Feb 2025", big: "$1B", head: "\"Make a billion dollars\"", body: "Apatow said a comedy as funny as The Hangover would make a billion dollars if it came out today." },
    { where: "Opening weekend, June 2026", big: "$105M", head: "Gen Z showed up", body: "Scary Movie opened to $55M domestic and $105M worldwide, with a crowd that skewed young." },
    { where: "@DopeAsYola on Instagram, Dec 2026", big: "91%", head: "Strangers are watching", body: "630K views in about two weeks, and 91% of them from people who don't follow him yet." },
    { where: "@FKDUPUniversity, Dec 2026", big: "$0", head: "No ad spend, 2–3M a month", body: "The college party meme brand pulls 2–3M impressions a month without paying for any of it." },
    { where: "FKD UP! campus network, 2026", big: "~100", head: "Ambassadors before the reveal", body: "About 100 campus ambassadors recruited through Greek life and student orgs, before anyone knows there's a movie." },
  ],
  themes: ["Nostalgia for Superbad and The Hangover", "Blame on studios, not audiences", "Movie nights with friends", "Horror proved low budgets win", "Wanted in theaters, not just streaming"],
  note: "Each figure names its source. Public conversation read December 11, 2026.",
};

export const PLAYBOOK = {
  intro:
    "A year of FKD UP! planning, boiled down. It starts online, moves onto campus, then fills the theater. Every step feeds the next one, and every step is filmed.",
  phases: [
    { n: "01", h: "Enroll", when: "Now", b: "@FKDUPUniversity grows the meme brand and the email and SMS list. Yola posts FKD UP Fridays." },
    { n: "02", h: "Rush week", when: "12 to 6 weeks out", b: "Campus ambassadors, Greek life social chairs and Yola comedy sets on campus. Every set is filmed and cut for social." },
    { n: "03", h: "The reveal", when: "4 weeks out", b: "FKD UP University tells its fans there's a movie. Leaked footage and cryptic teasers, then the trailer." },
    { n: "04", h: "Opening weekend", when: "Release", b: "Marquee stunts, lobby takeovers and campus kits in all fifty markets, pushed by AMC and every Improv club." },
    { n: "05", h: "Rinse and repeat", when: "Week two on", b: "Recut the best moments, push the markets that work, and carry the whole machine into film two." },
  ],
  channels: [
    { h: "Content engine", b: "Daily posts across TikTok, Instagram, YouTube Shorts and X: Yola clips, confessionals, campus chaos." },
    { h: "Campus ambassadors", b: "The D-Gens: student reps who post, poster and run the kits in their market." },
    { h: "Greek life", b: "Social chairs at chapters in every market, with merch kits and screening invites." },
    { h: "Confession booths", b: "\"What's the most FKD UP thing you've done?\" on camera at shows and campus events. Every clip is content, every visitor joins the list." },
    { h: "Geofencing", b: "Ads around campuses, Greek Row, college bars, Improv clubs and AMC theaters in each market." },
    { h: "Email and SMS", b: "The Dean's List newsletter, roast-me texts and early ticket alerts." },
    { h: "Creators and streamers", b: "Comedy and party creators, plus Kick and Twitch IRL streamers walking into FKD UP events live." },
    { h: "Brand partners", b: "Late-night food, drink and streetwear partners to help fund stunts and merch." },
    { h: "Contests", b: "Unhinged campus challenges every few months, with prizes and a mountain of UGC." },
  ],
  stickers: ["FKD UP!", "D-GEN", "DEAN'S LIST", "NOW ENROLLING", "RUSH WEEK", "HARD R", "CLASS OF 2027", "UP!"],
};

export const AUDIENCE = {
  intro:
    "The audience is already here, and we haven't spent a dollar to reach it. @FKDUPUniversity pulls 2–3M impressions a month for free and is growing fast. Dope As Yola's new comedy page is moving the same way.",
  brand: [
    { v: 0, text: "2–3M", label: "Monthly impressions on @FKDUPUniversity, all organic" },
    { v: 0, text: "$0", label: "Paid media behind it so far" },
    { v: 100, prefix: "~", label: "Campus ambassadors recruited" },
    { v: 0, text: "Jul 2026", label: "Live since, and growing fast" },
  ],
  brandNote: "@FKDUPUniversity figures as of December 2026. Dope As Yola's page below.",
  stats: [
    { v: 630, suffix: "K", label: "Views in about two weeks" },
    { v: 91, suffix: "%", label: "From people who don't follow him yet" },
    { v: 0, text: "18 to 24", label: "Biggest age group, inside 18 to 34" },
    { v: 0, text: "Top 5", label: "LA, San Antonio, Houston, Phoenix, Fresno" },
  ],
  note: "Instagram insights for Dope As Yola's new comedy page, read December 11, 2026.",
  points: [
    { h: "Young and diverse", b: "The core is 17 to 30, BIPOC and college age: the crowd theaters most want back on a weekly habit." },
    { h: "Latino 18 to 34", b: "A huge audience that rarely gets a comedy made for it. Yola's top cities show it already." },
    { h: "Built online first", b: "Culture first, movie second. When the reveal lands, the fans already feel like it's theirs." },
  ],
};

export const PLAN = {
  intro:
    "Three tiers, so every market gets something and the money goes where the content comes from. Light kits everywhere, real lobby takeovers in the cities that already watch Yola, and full stunts where people expect them.",
  tiers: [
    {
      key: "marquee",
      img: "street" as const,
      tag: "Tier 1",
      h: "Marquee Stunts",
      b: "Real stunts built for content: a campus takeover premiere, a street stunt that stops traffic, frats and sororities competing for the party of the year. Filmed properly, then cut into ads for every other market.",
      list: ["Stunt build and permits", "Content crew and edit", "Improv comedians and talent", "Local paid social"],
      price: 50000,
      markets: ["Los Angeles", "New York", "Chicago", "Houston"],
    },
    {
      key: "lobby",
      img: "booth" as const,
      tag: "Tier 2",
      h: "Lobby Takeovers",
      b: "Dress the lobby for opening weekend: a confession booth, a photo wall, branded games and a local comic working the room. The top cities from Yola's audience are all here.",
      list: ["Confession booth or photo wall", "Lobby dressing and games", "Local comedian appearance", "Street team on opening weekend"],
      price: 7500,
      markets: ["Phoenix / Tempe", "San Antonio", "Detroit", "Dallas", "Atlanta", "Miami", "San Diego"],
    },
    {
      key: "kit",
      img: "kit" as const,
      tag: "Tier 3",
      h: "Campus Kits",
      b: "A step-and-repeat, branded cornhole boards, posters and stickers, bulk printed and shipped to every remaining market. Campus ambassadors run them and post them.",
      list: ["Step-and-repeat backdrop", "Branded cornhole set", "Posters and stickers", "Ambassador kit and shipping"],
      price: 2500,
      markets: [] as string[],
    },
  ],
  timeline: [
    { k: "8 weeks out", v: "Lock the markets and the theaters", key: false },
    { k: "6 weeks out", v: "Ambassadors briefed, kits ship", key: false },
    { k: "4 weeks out", v: "The reveal: FKD UP University tells fans there's a movie", key: true },
    { k: "2 weeks out", v: "Marquee stunts filmed and cut", key: false },
    { k: "Opening weekend", v: "Lobbies taken over in every market", key: true },
    { k: "Week two", v: "Recut the best moments, push the winners", key: false },
  ],
  note: "Proposed by Crowd Control. Every market is on AMC's theater list as of December 11, 2026. Tiers, prices and markets can shift once AMC's release calendar is set.",
};

export const BUDGET = {
  intro:
    "One number, three tiers. The fourth marquee city is the lever: drop it and the launch is $300K, add a fifth and it's $400K. Every other market stays the same.",
  options: [
    { marquee: 3, label: "$300K", extra: null as string | null },
    { marquee: 4, label: "$350K", extra: null as string | null },
    { marquee: 5, label: "$400K", extra: "Washington DC" },
  ],
  extras: [
    "Every Improv club's email, screens, social and stages, in kind",
    "@FKDUPUniversity: 2–3M free impressions a month, ambassadors and daily content",
    "Brand partners to take pieces of the stunt costs",
  ],
};

export const KIT_MARKETS = [
  "Austin",
  "Orlando",
  "Tampa",
  "Tallahassee",
  "Jacksonville",
  "Columbus",
  "Cincinnati",
  "Indianapolis",
  "Bloomington",
  "Madison",
  "Minneapolis",
  "Kansas City",
  "Omaha",
  "Louisville",
  "Philadelphia",
  "Boston",
  "Pittsburgh",
  "Baltimore",
  "Richmond",
  "Raleigh-Durham / Chapel Hill",
  "Greensboro",
  "Charlotte",
  "Columbia, SC",
  "Birmingham",
  "Huntsville",
  "Baton Rouge",
  "New Orleans",
  "Knoxville",
  "Nashville",
  "Norman",
  "Stillwater",
  "Denver",
  "Boulder / Broomfield",
  "Fort Collins",
  "Tucson",
  "Las Vegas",
  "Salt Lake City",
  "Oakland / East Bay",
  "Orange County",
];

export const MARKETS = {
  intro:
    "Fifty markets built from our FKD UP! target market work: big college populations, strong comedy towns and the cities already watching Yola. Every market is on AMC's own theater list, checked December 11, 2026. We'd pick the exact AMC near each campus with your team.",
  why: {
    marquee: "Biggest media markets; where stunt content is expected",
    lobby: "Top cities in Yola's current audience and big young Latino markets",
    kit: "Major college town, HBCU or campus market with an AMC nearby",
  } as Record<string, string>,
};

export const WHY_AMC = [
  { h: "No production risk", b: "The film is finished. What you see is what you release." },
  { h: "The audience theaters want back", b: "Young moviegoers who come out as a group and come back every week when there's something for them." },
  { h: "Content in every market", b: "The marquee stunts create the footage that sells the film in all fifty." },
  { h: "Marketing already in motion", b: "@FKDUPUniversity already pulls 2–3M impressions a month for free, and the ambassadors and the Improv are working before AMC spends a dollar." },
  { h: "Measured market by market", b: "Every tier is tracked city by city, so you can see what works and put more behind it." },
  { h: "A slate, not a one-off", b: "FKD UP! is film one of Laff Mobb Studios. The playbook, audience and partners carry into every film after it." },
];

export const ASK = {
  intro: "Simple and small, for a film that's ready to go.",
  items: [
    { h: "Distribute FKD UP!", b: "Release Laff Mobb Presents FKD UP! through AMC's new distribution arm, starting with the fifty college markets." },
    { h: "Fund the launch", b: "$350,000 for the market-by-market plan on this page, or $300K to $400K depending on how many marquee cities you want." },
    { h: "Look at what's next", b: "First look at the Laff Mobb slate that follows, so a win on FKD UP! turns into a pipeline. (Proposed.)" },
    { h: "Pick the window", b: "Spring break, July or back to school 2027. Your calendar decides, and we build the countdown around it." },
  ],
  bring: [
    "A finished, ready-to-screen film",
    "@FKDUPUniversity, with 2–3M free impressions a month and climbing",
    "Campus ambassadors and a daily content team",
    "Full access to every Improv club and its marketing",
    "A slate of Laff Mobb comedies behind this one",
    "Crowd Control running the campaign end to end, with weekly reporting",
  ],
};

export const TEAM = [
  {
    nm: "Arthur Spivak",
    rl: "Co-Founder, Laff Mobb",
    li: [
      "Entertainment executive, producer and personal manager",
      "Produced hit TV including Mad About You and numerous comedy specials",
      "Managed iconic artists from Prince to Tori Amos, plus top comedians",
    ],
  },
  {
    nm: "Jeff Pollack",
    rl: "CEO, Pollack Music & Media",
    li: [
      "Emmy-nominated producer and music executive",
      "Music supervision on 50+ films, including the Oscar-winning Crazy Heart",
      "Produced McCartney 3,2,1 and NAACP Image Award-winning Rhythm + Flow",
    ],
  },
  {
    nm: "Geoff Shames",
    rl: "Co-Founder & CMO, Crowd Control Digital",
    li: [
      "$350M+ in attributable revenue generated",
      "10M+ tickets sold across live events and entertainment",
      "Past work for Live Nation, AEG, NBA, Apple and Amazon",
    ],
  },
];

export const WHY = {
  intro:
    "A full-service agency for entertainment, live events and culture. We sell tickets for a living, and we've built audiences for some of the biggest names in music, sports and film.",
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
    "Out of home and experiential",
    "Analytics and reporting",
  ],
  events: ["Live Nation", "AEG", "Insomniac Events", "Brooklyn Mirage", "Avant Gardner", "Vibra Urbana"],
  brands: ["Warner Bros", "Apple", "Amazon", "Beats By Dre", "NBA", "Golden State Warriors", "Foot Locker", "Monster Energy", "Porsche", "Weedmaps"],
};

export const NEXT = {
  email: "hello@crowdcontroldigital.com",
  line: "We'd love to screen the film for your team and walk through the plan together.",
};

export const PULLED =
  "Prepared December 11, 2026. @FKDUPUniversity impressions are its December 2026 monthly range; Dope As Yola's figures come from his Instagram insights on December 11. The tiers, market list and budget are Crowd Control's proposal; every market was checked against AMC's Find a Theatre list on December 11. Every image on this page was generated with AI for this page and is an example only; no film stills or key art are used.";
