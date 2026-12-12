/**
 * FKD UP! x AMC: launch pitch for AMC's new distribution arm (rebuilt December 11, 2026).
 * Film stills and clips are cut from the finished film. Activation images are AI examples and labeled.
 * Tiers, sizes and line items are Crowd Control's proposal.
 */

export const PASSWORD = "MOBB";

export const A = {
  hero: "/fkd-up/ai_hero.jpg",
  backdrop: "/fkd-up/ai_backdrop.jpg",
  kit: "/fkd-up/ai_kit.jpg",
  street: "/fkd-up/ai_street.jpg",
  quad: "/fkd-up/ai_quad.jpg",
  booth: "/fkd-up/ai_booth.jpg",
  stage: "/fkd-up/ai_stage.jpg",
};

export const REEL = { src: "/fkd-up/reel.mp4", poster: "/fkd-up/reel_poster.jpg" };

export const STILLS = [
  "/fkd-up/still_2955.jpg",
  "/fkd-up/still_1515.jpg",
  "/fkd-up/still_4755.jpg",
  "/fkd-up/still_3135.jpg",
  "/fkd-up/still_135.jpg",
  "/fkd-up/still_3015.jpg",
  "/fkd-up/still_3765.jpg",
  "/fkd-up/still_2835.jpg",
  "/fkd-up/still_975.jpg",
  "/fkd-up/still_4365.jpg",
  "/fkd-up/still_2055.jpg",
  "/fkd-up/still_3225.jpg",
];

export const NAV = [
  { id: "film", label: "The Film" },
  { id: "improv", label: "Improv" },
  { id: "studio", label: "Studio" },
  { id: "audience", label: "Audience" },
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
  line: { r: "Not a film. A brand build.", pg: "Not just a film. A brand build." },
  sub: {
    r: "A finished, diverse, hard-R comedy. The audience is already here, every Improv club is behind it and the launch is planned. It's turnkey. All you have to do is fund it.",
    pg: "A finished, diverse, R-rated comedy. The audience is already gathering, every Improv club is behind it and the launch is planned market by market. It's turnkey and ready for your calendar.",
  },
  stats: [
    { value: 0, prefix: "", suffix: "", text: "2–3M", label: "free monthly impressions on @FKDUPUniversity, and climbing" },
    { value: 50, prefix: "", suffix: "", label: "college markets on opening weekend" },
    { value: 600, prefix: "$", suffix: "K", label: "to launch all of it" },
  ],
};

export const PITCH = [
  {
    n: "01",
    r: "Hollywood quit making comedies for people under 30. They didn't stop laughing. They just stopped buying tickets.",
    pg: "Studios stepped away from comedies for audiences under 30. That audience is still here and still wants them.",
  },
  {
    n: "02",
    r: "We didn't make a movie and then go looking for a crowd. We built the crowd first. The movie is the after party.",
    pg: "We built the audience before the release. The film arrives to a crowd that already feels like it's theirs.",
  },
  {
    n: "03",
    r: "One of the three big chains has already put up fifty theaters. We'd rather do it with you. We're doing it either way.",
    pg: "One of the three major chains has already committed fifty theaters. AMC is our first choice to lead the release.",
  },
];

export const MARQUEE = ["Laff Mobb Studios", "FKD UP!", "Not a Film, a Brand Build", "Every Improv Club", "Hard R", "Turnkey", "College Markets", "Lobby Takeovers", "Dope As Yola", "Opening Weekend", "@FKDUPUniversity", "Film One of Many"];
export const FILM = {
  intro: {
    r: "It's done. Shot, cut, scored and colored. Ninety-one minutes of bad decisions, built for the crowd the studios walked away from. Everything on this strip is the real film.",
    pg: "It's finished: shot, cut, scored and colored. Ninety-one minutes built for the young audience studios stopped serving. Everything on this strip is from the film itself.",
  },
  loops: [
    { src: "/fkd-up/loop_0.mp4", poster: "/fkd-up/still_2955.jpg", big: "Done", head: "A finished film", body: "Laff Mobb Presents FKD UP!, directed by Tony E. Valenzuela. Complete and ready to screen. What you see is what you release." },
    { src: "/fkd-up/loop_1.mp4", poster: "/fkd-up/still_4755.jpg", big: "17 to 30", head: "A starving audience", body: "Diverse, college age and ready to go out. The last hard-R comedies made for them came out in the Hangover and Project X era." },
    { src: "/fkd-up/loop_2.mp4", poster: "/fkd-up/still_1515.jpg", big: "Film one", head: "A comedy studio", body: "Laff Mobb is building the Blumhouse of comedy: low budgets, high quality and a steady line of films. This is the first." },
  ],
  facts: [
    { k: "The film", v: "Laff Mobb Presents FKD UP!, an R-rated comedy. 91 minutes. Finished and ready to screen." },
    { k: "The face", v: "Dope As Yola, comedian and one of the biggest names in cannabis culture, is the Dean of FKD UP University." },
    { k: "The brand", v: "@FKDUPUniversity, live since July 2026: a college party meme brand doing 2–3M impressions a month for free, built before the movie is ever revealed." },
    { k: "On campus", v: "About 100 campus ambassadors recruited so far, with more joining through Greek life and student orgs." },
    { k: "Comedy partner", v: "A full partnership with The Improv: every club in the chain and all of its marketing, from email to screens to stages." },
    { k: "The ticket", v: "One low ticket price in every market. High quality, low price, and a reason to bring six friends." },
    { k: "The window", v: "Spring break (March), July or back to school (September) 2027. AMC's calendar picks." },
  ],
  note: "Stills and clips from the finished film. Not for distribution.",
};

export const BANDS = {
  laugh: { img: A.quad, kicker: "The opportunity", line: "This crowd comes back every week. Give them a reason.", alt: "Students at an outdoor movie party on a campus quad at night" },
  street: { img: A.street, kicker: "Marquee markets", line: "A few big stunts. Fifty markets of content.", alt: "A giant red cup stunt on a city street at night with a crowd filming" },
};

export const STUDIO = {
  intro:
    "This is a brand build with a film at the front of it. FKD UP! is the first release from Laff Mobb Studios, a comedy studio built the way Blumhouse built horror: low budgets, high quality and a steady line of films under one brand. AMC isn't picking up one movie. It's getting in on film one of a slate.",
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
  quote: { text: "We've also been lacking raunchy R-rated comedies.", who: "Sean Gamble, CEO of Cinemark, to Variety", line: "The head of a rival chain said it out loud. Nobody has filled the gap since." },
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
    { n: "04", h: "Opening weekend", when: "Release", b: "Marquee stunts, lobby takeovers and campus kits in all fifty markets, pushed by AMC and every Improv club. Sold like a concert: one date, one place, a party before it." },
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
    "Three kinds of activation, so every market gets something and the money goes where the content comes from. Light kits everywhere, real lobby takeovers in the cities that already watch Yola, and full stunts where people expect them.",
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
      b: "Dress the lobby for opening weekend: a confession booth, a photo wall, branded games and a local comic working the room. Aimed at the cities already watching Yola.",
      list: ["Confession booth or photo wall", "Lobby dressing and games", "Local comedian appearance", "Street team on opening weekend"],
      price: 7500,
      markets: ["Cities named with AMC"],
    },
    {
      key: "kit",
      img: "kit" as const,
      tag: "Tier 3",
      h: "Campus Kits",
      b: "A step-and-repeat, branded cornhole boards, posters and stickers, bulk printed and shipped to every remaining market. Campus ambassadors run them and post them.",
      list: ["Step-and-repeat backdrop", "Branded cornhole set", "Posters and stickers", "Ambassador kit and shipping"],
      price: 2500,
      markets: ["College markets named with AMC"],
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
  note: "Proposed by Crowd Control. Activation images are AI examples. Tiers, prices and markets can shift once AMC's release calendar is set.",
};

export const BUDGET = {
  intro: {
    r: "Movie theaters invented this pricing, so you already know how it ends. Nobody orders the small. The large is the launch. And for a little more, the jumbo is ridiculous.",
    pg: "Three sizes. The large is the launch we recommend. The jumbo adds the most for the least.",
  },
  sizes: [
    {
      key: "small",
      name: "Small",
      price: 350000,
      tag: "The kiddie size",
      blurb: "Enough to open. Not enough to own the weekend.",
      lines: [
        { h: "Marquee stunts", q: "4 × $50,000", amt: 200000 },
        { h: "Lobby takeovers", q: "7 × $7,500", amt: 52500 },
        { h: "Campus kits", q: "39 × $2,500", amt: 97500 },
      ],
      bonus: [] as string[],
    },
    {
      key: "large",
      name: "Large",
      price: 600000,
      tag: "The launch",
      blurb: "Fifty markets, five real stunts, paid media and a content crew behind all of it.",
      lines: [
        { h: "Marquee stunts", q: "5 × $50,000", amt: 250000 },
        { h: "Lobby takeovers", q: "12 × $7,500", amt: 90000 },
        { h: "Campus kits", q: "33 × $2,500", amt: 82500 },
        { h: "Paid media", q: "CTV, late night TV, off-platform video", amt: 100000 },
        { h: "Content and creators", q: "Capture crews, comedians, creators, ambassadors", amt: 77500 },
      ],
      bonus: [] as string[],
    },
    {
      key: "jumbo",
      name: "Jumbo",
      price: 700000,
      tag: "Best value",
      blurb: "Nine more big activations and everything below, for $100K more.",
      lines: [
        { h: "Marquee stunts", q: "6 × $50,000", amt: 300000 },
        { h: "Lobby takeovers", q: "20 × $7,500", amt: 150000 },
        { h: "Campus kits", q: "24 × $2,500", amt: 60000 },
        { h: "Paid media", q: "CTV, late night TV, off-platform video", amt: 110000 },
        { h: "Content and creators", q: "Capture crews, comedians, creators, ambassadors", amt: 80000 },
      ],
      bonus: [
        "Yola live at five Improv clubs in release week",
        "A second-weekend recut wave in every market",
        "A twelve-episode AMC series on @FKDUPUniversity",
        "First look at Laff Mobb film two",
        "A live market-by-market dashboard for your team",
      ],
    },
  ],
  extras: [
    "Every Improv club's email, screens, social and stages, in kind",
    "@FKDUPUniversity: 2–3M free impressions a month, ambassadors and daily content",
    "Brand partners to take pieces of the stunt costs",
  ],
  note: "Proposed by Crowd Control. Every size covers fifty markets.",
};



export const MARKETS = {
  intro: {
    r: "Fifty markets, picked from a year of FKD UP! targeting work: big college populations, strong comedy towns and the cities already watching Yola. The marquee cities are on the map. The rest are yours when we shake hands.",
    pg: "Fifty markets, chosen from a year of FKD UP! targeting work: big college populations, strong comedy towns and the cities already watching Yola. The marquee cities are shown. We'll walk through the full list together.",
  },
  marquee: ["Los Angeles", "New York", "Chicago", "Houston"],
  note: "Pin positions for unnamed markets are scrambled on purpose.",
};

export const WHY_AMC = [
  { h: "No production risk", b: "The film is finished. What you see is what you release." },
  { h: "The audience theaters want back", b: "Young moviegoers who come out as a group and come back every week when there's something for them." },
  { h: "Content in every market", b: "The marquee stunts create the footage that sells the film in all fifty." },
  { h: "Marketing already in motion", b: "@FKDUPUniversity already pulls 2–3M impressions a month for free, and the ambassadors and the Improv are working before AMC spends a dollar." },
  { h: "Measured market by market", b: "Every activation is tracked city by city, so you can see what works and put more behind it." },
  { h: "A slate, not a one-off", b: "FKD UP! is film one of Laff Mobb Studios. The playbook, audience and partners carry into every film after it." },
];

export const ASK = {
  intro: {
    r: "It's turnkey. The film is done, the crowd is built and the plan is written. All you have to do is give us money.",
    pg: "It's turnkey. The film is finished, the audience is built and the plan is written. All that's left is the launch budget.",
  },
  items: [
    { h: "Distribute FKD UP!", b: "Release Laff Mobb Presents FKD UP! through AMC's new distribution arm, starting with fifty college markets." },
    { h: "Fund the launch", b: "$600,000 for the launch on this page. $700,000 if you want the jumbo." },
    { h: "Pick the window", b: "Spring break, July or back to school 2027. Your calendar decides, and we build the countdown around it." },
    { h: "Get in the room", b: "Give us an hour. We'll screen the film and walk your team through every market." },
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
  "Prepared December 11, 2026. @FKDUPUniversity impressions are its December 2026 monthly range; Dope As Yola's figures come from his Instagram insights on December 11. The activation tiers, sizes and budget are Crowd Control's proposal. Film stills and clips are from the finished film. Images of activations were generated with AI and are examples only.";

export const GAME = {
  r: { name: "Dildo Darts", line: "A real game from the lobby takeover kit. Five throws. Hit the cup." },
  pg: { name: "Lobby Darts", line: "A game from the lobby takeover kit. Five throws. Hit the cup." },
};
