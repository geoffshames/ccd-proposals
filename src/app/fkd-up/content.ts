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
  { id: "premise", label: "Premise", tc: 4 },
  { id: "film", label: "The Film", tc: 12 },
  { id: "moment", label: "The Moment", tc: 24 },
  { id: "crowd", label: "The Crowd", tc: 38 },
  { id: "party", label: "The Party", tc: 52 },
  { id: "rollout", label: "The Rollout", tc: 61 },
  { id: "budget", label: "The Number", tc: 74 },
  { id: "ask", label: "The Ask", tc: 83 },
];

export const HERO = {
  kicker: "For AMC / Laff Mobb Studios",
  date: "Prepared for AMC / December 2026",
  lineA: "Not a film.",
  lineB: "A brand build.",
  specs: ["Finished", "Hard R", "91 minutes", "Turnkey"],
  stats: [
    { text: "2–3M", label: "free monthly impressions" },
    { text: "50", label: "college markets" },
    { text: "$600K", label: "to launch it" },
  ],
};

export const CLAIMS = [
  {
    n: "01",
    img: "/fkd-up/still_3135.jpg",
    big: "10%",
    was: "from 21%",
    a: "Comedy got cut in",
    b: "half.",
    body: "In 2008, comedies sold one in five movie tickets in North America. By 2024 it was one in ten. The audience didn't leave. The supply did.",
    src: "Comedy's share of the domestic box office, 2008 and 2024. The Numbers.",
  },
  {
    n: "02",
    img: "/fkd-up/still_2955.jpg",
    big: "2–3M",
    was: "a month, free",
    a: "The crowd came",
    b: "first.",
    body: "@FKDUPUniversity went live in July 2026 and now reaches two to three million people a month without a dollar of paid media. The film arrives to an audience that already thinks it's theirs.",
    src: "@FKDUPUniversity account analytics, December 2026.",
  },
  {
    n: "03",
    img: "/fkd-up/still_2055.jpg",
    big: "50",
    was: "theaters committed",
    a: "Fifty theaters are",
    b: "already in.",
    body: "One of the three major chains has committed fifty college-market theaters to opening weekend. We'd rather open with AMC.",
    src: "Laff Mobb Studios, December 2026.",
  },
];


export const MARQUEE = ["Laff Mobb Studios", "FKD UP!", "Hard R", "Every Improv Club", "50 College Markets", "Dope As Yola", "Opening Weekend", "@FKDUPUniversity", "Film One of Many"];
export const FILM = {
  intro: "Shot, cut, scored and colored. Every frame here is the real film.",
  lede: ["Ninety-one minutes.", "Finished."],
  body: [
    "Laff Mobb Presents FKD UP! is a hard-R comedy directed by Tony E. Valenzuela, made for a diverse 17 to 30 audience and built to be watched in a full room. It is locked: picture, sound, color and credits.",
    "There is no production risk left in it. What plays on this page is what plays on your screens.",
  ],
  loops: [
    { src: "/fkd-up/loop_0.mp4", poster: "/fkd-up/still_2955.jpg", big: "Done", line: "Finished. Ready to screen." },
    { src: "/fkd-up/loop_1.mp4", poster: "/fkd-up/still_4755.jpg", big: "17 to 30", line: "The audience studios stopped serving." },
    { src: "/fkd-up/loop_2.mp4", poster: "/fkd-up/still_1515.jpg", big: "Film one", line: "First of a Laff Mobb slate." },
  ],
  facts: [
    { k: "Title", v: "Laff Mobb Presents FKD UP!" },
    { k: "Rating", v: "R" },
    { k: "Runtime", v: "91 minutes" },
    { k: "Director", v: "Tony E. Valenzuela" },
    { k: "Status", v: "Finished" },
    { k: "Window", v: "March, July or September 2027" },
    { k: "Ticket", v: "One low price in every market" },
    { k: "The face", v: "Dope As Yola, Dean of FKD UP University" },
  ],
  note: "Stills and clips from the finished film. Not for distribution.",
};

export const BANDS = {
  concert: { src: "/fkd-up/reel.mp4", poster: "/fkd-up/reel_poster.jpg", kicker: "Opening weekend", line: "Sold like a concert." },
};

export const STUDIO = {
  intro: "FKD UP! is film one. Laff Mobb is building the Blumhouse of comedy.",
  body: "Low budgets, high quality and a steady line of releases under one banner. The audience, the ambassadors and the Improv partnership are built once and reused on every film after this one, so each launch costs less than the last.",
  pillars: ["A steady slate", "Yola as a franchise", "Finished films, picked up", "One marketing machine", "TV, touring, merch, podcasts", "Built for theaters"],
};

export const IMPROV = {
  intro: "Every club. Every channel. In kind.",
  body: "Laff Mobb has a full partnership with The Improv, the best-known name in American stand-up. Every club and every marketing channel in the chain is open to FKD UP!, at no cost to the launch.",
  stats: [
    { v: 0, text: "~27", label: "Improv clubs" },
    { v: 0, text: "~4M", label: "on the email list" },
    { v: 0, text: "$0", label: "cost to the launch" },
  ],
  assets: ["Geotargeted email", "Club screens", "Billboards", "Social channels", "Comedians for stunts", "Ticket drops at shows", "Live Yola shows"],
  note: "Club count and list size as Laff Mobb gave them in June 2026.",
};

export const KINETIC = ["FKD UP University is now enrolling", "Hard R is back", "Class of 2027", "Bring your friends"];

export const PROOF = {
  intro: "Studios left. The audience didn't.",
  shift: {
    title: "Comedy's share of the US box office",
    bars: [
      { k: "2008", v: 21 },
      { k: "2022", v: 10 },
    ],
    src: "Roy Price, citing The Numbers",
    line: "Half the comedies. Same appetite.",
  },
  stats: [
    { text: "$55M", label: "Scary Movie's opening weekend", src: "TheWrap, June 9, 2026" },
    { text: "72%", label: "of that crowd was 18 to 34", src: "TheWrap, June 9, 2026" },
    { text: "29%", label: "of US tickets bought by Latino moviegoers", src: "MPA via Axios, 2020 data" },
    { text: "92%", label: "would rather go with other people", src: "Fandango, Spring 2026" },
    { text: "#2", label: "genre people want more of", src: "StatSignificant, Aug 2025" },
    { text: "102%", label: "average return on a comedy budget", src: "StatSignificant, Aug 2025" },
  ],
  listening: [
    { where: "r/movies, Dec 2025", big: "6.5K", head: "Upvotes asking where Apatow-style comedies went" },
    { where: "Judd Apatow, Variety, Feb 2025", big: "$1B", head: "What he says a Hangover would make today" },
    { where: "Scary Movie, June 2026", big: "$105M", head: "Worldwide opening, skewing young" },
    { where: "@DopeAsYola, Dec 2026", big: "91%", head: "Of his views come from non-followers" },
  ],
  quote: { text: "We've also been lacking raunchy R-rated comedies.", who: "Sean Gamble, CEO of Cinemark, to Variety" },
  note: "Each figure names its source. Public conversation read December 11, 2026.",
};

export const PLAYBOOK = {
  phases: [
    { n: "01", h: "Enroll", when: "Now", b: "The meme brand and the list grow." },
    { n: "02", h: "Rush week", when: "12 to 6 weeks out", b: "Ambassadors, Greek life, Yola on campus." },
    { n: "03", h: "The reveal", when: "4 weeks out", b: "Fans find out there's a movie." },
    { n: "04", h: "Opening weekend", when: "Release", b: "All fifty markets, sold like a concert." },
    { n: "05", h: "Repeat", when: "Week two on", b: "Recut the winners. Roll into film two." },
  ],
  channels: ["Daily content", "Campus ambassadors", "Greek life", "Confession booths", "Geofencing", "Email and SMS", "Creators and streamers", "Brand partners", "Campus contests"],
};

export const AUDIENCE = {
  intro: "Built before anyone knew there was a movie.",
  brand: [
    { v: 0, text: "2–3M", label: "Monthly impressions" },
    { v: 0, text: "$0", label: "Paid media" },
    { v: 100, prefix: "~", label: "Campus ambassadors" },
    { v: 0, text: "Jul 2026", label: "Live since" },
  ],
  stats: [
    { v: 630, suffix: "K", label: "Views in two weeks" },
    { v: 91, suffix: "%", label: "From non-followers" },
    { v: 0, text: "18 to 24", label: "Biggest age group" },
    { v: 0, text: "17 to 30", label: "Core audience" },
  ],
  cities: ["Los Angeles", "San Antonio", "Houston", "Phoenix", "Fresno"],
  note: "@FKDUPUniversity as of December 2026. Dope As Yola's Instagram insights read December 11, 2026.",
  points: ["Young and diverse", "Latino 18 to 34", "Built online first"],
};

export const PLAN = {
  intro: "Three tiers. Every market gets something.",
  lede: ["Fifty markets.", "Sold like a concert."],
  body: [
    "One date, one place and a party before it. Five marquee cities get a full stunt, filmed properly and cut into the ads for everyone else. A dozen cities get their AMC lobby dressed and staffed for opening weekend. The rest get a kit, shipped in bulk and run by campus ambassadors.",
    "The Improv runs underneath all of it: every club's email list, screens, social and stages, in kind.",
  ],
  tiers: [
    {
      key: "marquee",
      img: "street" as const,
      tag: "Tier 1",
      h: "Marquee Stunts",
      b: "Built for content. Filmed for all fifty.",
      list: ["Stunt build and permits", "Content crew and edit", "Improv comedians and talent", "Local paid social"],
      price: 50000,
      markets: ["Los Angeles", "New York", "Chicago", "Houston"],
    },
    {
      key: "lobby",
      img: "booth" as const,
      tag: "Tier 2",
      h: "Lobby Takeovers",
      b: "Opening weekend, dressed and staffed.",
      list: ["Confession booth or photo wall", "Lobby dressing and games", "Local comedian appearance", "Street team on opening weekend"],
      price: 7500,
      markets: ["Cities named with AMC"],
    },
    {
      key: "kit",
      img: "kit" as const,
      tag: "Tier 3",
      h: "Campus Kits",
      b: "Shipped everywhere. Run by ambassadors.",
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
  note: "Proposed by Crowd Control. Activation images are AI examples.",
};

export const BUDGET = {
  intro: "Three sizes. Order the large.",
  lede: ["$600,000", "launches all of it."],
  body: "The small opens the film. The large adds a fifth stunt, five more lobby takeovers, paid media and a content crew. For $100,000 more the jumbo adds nine big activations and five things that cost us very little and are worth a lot to you.",
  sizes: [
    {
      key: "small",
      name: "Small",
      price: 350000,
      tag: "Opens",
      blurb: "Activations only.",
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
      tag: "Recommended",
      blurb: "Stunts, media and a content crew.",
      lines: [
        { h: "Marquee stunts", q: "5 × $50,000", amt: 250000 },
        { h: "Lobby takeovers", q: "12 × $7,500", amt: 90000 },
        { h: "Campus kits", q: "33 × $2,500", amt: 82500 },
        { h: "Paid media", q: "CTV, late night TV", amt: 100000 },
        { h: "Content and creators", q: "Crews, comedians, creators", amt: 77500 },
      ],
      bonus: [] as string[],
    },
    {
      key: "jumbo",
      name: "Jumbo",
      price: 700000,
      tag: "Best value",
      blurb: "Nine more big activations for $100K.",
      lines: [
        { h: "Marquee stunts", q: "6 × $50,000", amt: 300000 },
        { h: "Lobby takeovers", q: "20 × $7,500", amt: 150000 },
        { h: "Campus kits", q: "24 × $2,500", amt: 60000 },
        { h: "Paid media", q: "CTV, late night TV", amt: 110000 },
        { h: "Content and creators", q: "Crews, comedians, creators", amt: 80000 },
      ],
      bonus: [
        "Yola live at five Improv clubs",
        "Second-weekend recut wave",
        "Twelve-episode AMC series",
        "First look at Laff Mobb film two",
        "Live market dashboard",
      ],
    },
  ],
  extras: ["Every Improv channel, in kind", "@FKDUPUniversity and its ambassadors", "Brand partners on stunt costs"],
  note: "Proposed by Crowd Control. Every size covers fifty markets.",
};



export const MARKETS = {
  intro: "Four named. Forty-six when we shake hands.",
  marquee: ["Los Angeles", "New York", "Chicago", "Houston"],
  note: "Positions of unnamed markets are scrambled.",
};

export const WHY_AMC = ["No production risk", "The audience theaters want back", "Content from every market", "Marketing already running", "Measured city by city", "A slate behind it"];

export const ASK = {
  intro: "The film is done. Fund the launch.",
  lede: ["It's turnkey.", "All you have to do is fund it."],
  items: [
    { h: "Distribute FKD UP!", b: "Through AMC's new distribution arm." },
    { h: "Fund the launch", b: "$600,000. $700,000 for the jumbo." },
    { h: "Pick the window", b: "March, July or September 2027." },
    { h: "Get in the room", b: "One hour. We screen it for your team." },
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
  intro: "Entertainment, live events and culture. We sell tickets for a living.",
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
  line: "We'll screen the film for your team.",
};

export const PULLED =
  "Prepared December 11, 2026. @FKDUPUniversity impressions are its December 2026 monthly range; Dope As Yola's figures come from his Instagram insights on December 11. The activation tiers, sizes and budget are Crowd Control's proposal. Film stills and clips are from the finished film. Images of activations were generated with AI and are examples only.";


/* ----------------------------------------------------------------------------
 * Market data
 * ------------------------------------------------------------------------- */

// The Numbers, "Box Office History for Comedy", domestic market share by year.
export const COMEDY_SHARE: [number, number][] = [
  [1995, 19.55], [1996, 19.67], [1997, 19.74], [1998, 15.27], [1999, 16.24], [2000, 22.63], [2001, 19.49], [2002, 12.85], [2003, 23.3], [2004, 16.26],
  [2005, 18.45], [2006, 19.98], [2007, 15.17], [2008, 20.86], [2009, 15.21], [2010, 14.31], [2011, 13.2], [2012, 12.83], [2013, 15.11], [2014, 12.91],
  [2015, 11.61], [2016, 12.44], [2017, 7.19], [2018, 7.98], [2019, 7.57], [2020, 3.74], [2021, 7.99], [2022, 4.34], [2023, 12.05], [2024, 10.27],
];
export const COMEDY_TOP: Record<number, string> = { 2000: "Meet the Parents", 2003: "Bruce Almighty", 2005: "Wedding Crashers", 2008: "Sex and the City", 2009: "The Hangover", 2012: "Ted", 2017: "Girls Trip", 2023: "Barbie", 2024: "Beetlejuice Beetlejuice" };

// Box Office Mojo: production budget and worldwide gross, in $M.
export const COMPS = [
  { t: "American Pie", y: 1999, budget: 11, ww: 235.5 },
  { t: "Neighbors", y: 2014, budget: 18, ww: 270.7 },
  { t: "The Hangover", y: 2009, budget: 35, ww: 469.3 },
  { t: "Bad Moms", y: 2016, budget: 20, ww: 183.9 },
  { t: "Bridesmaids", y: 2011, budget: 32.5, ww: 289.1 },
  { t: "Superbad", y: 2007, budget: 20, ww: 170.8 },
  { t: "Knocked Up", y: 2007, budget: 30, ww: 219.9 },
  { t: "Wedding Crashers", y: 2005, budget: 40, ww: 288.5 },
  { t: "The 40-Year-Old Virgin", y: 2005, budget: 26, ww: 177.4 },
];

export const MOMENT = {
  lede: ["Hard-R comedy used to be the best trade in Hollywood.", "Then the studios stopped placing it."],
  body: [
    "From 1995 to 2008 comedy averaged close to a fifth of every ticket sold in North America. From 2017 on it has not cleared 13% once. The films that built that share were cheap: nine of the defining R-rated comedies of the era cost between $11M and $40M and returned between six and twenty-one times their budget worldwide.",
    "The audience those films were made for is the one coming back to theaters fastest. Gen Z went from 4.9 visits a year to 6.1 in twelve months, and the two biggest surprises of 2026 were both built by creators with an online audience before they had a release date.",
  ],
  genz: [
    { v: "6.1", was: "4.9", label: "Gen Z theater visits a year", src: "Cinema United, Dec 2025" },
    { v: "41%", was: "31%", label: "of Gen Z went six or more times", src: "Cinema United, Dec 2025" },
    { v: "+25%", was: "", label: "Gen Z frequency, year over year", src: "NRG via Cinema United" },
    { v: "92%", was: "", label: "would rather go with other people", src: "Fandango, Spring 2026" },
  ],
  creators: {
    title: "Backrooms, opening weekend audience",
    bars: [
      { k: "Under 35", v: 86 },
      { k: "Under 25", v: 66 },
      { k: "Under 21", v: 44 },
    ],
    facts: [
      { v: "$81.5M", label: "Backrooms opening weekend, from a 20-year-old YouTuber" },
      { v: "$104.7M", label: "Obsession domestic, on a budget under $1M" },
      { v: "$55M", label: "Scary Movie opening, 72% aged 18 to 34" },
    ],
    src: "Screen Daily and AP, May 31, 2026. TheWrap, June 9, 2026.",
  },
  leawood: {
    head: "Leawood was built for a finished film.",
    body: "AMC launched Leawood Films on August 31, 2026 to release completed, filmmaker-financed movies through its own screens. FKD UP! is that film, with the audience and the campaign already attached.",
    src: "Variety, The Hollywood Reporter, August 31, 2026.",
  },
};

// @FKDUPUniversity follower count, read from the account on each date.
export const GROWTH = [
  { d: "Sep 3", v: 1200 },
  { d: "Sep 4", v: 2000 },
  { d: "Oct 5", v: 3300 },
  { d: "Oct 23", v: 4800 },
  { d: "Nov 11", v: 6500 },
];

export const CROWD = {
  lede: ["We built the audience", "before we told anyone there was a movie."],
  body: [
    "FKD UP University is a college party meme brand: submitted clips, campus chaos and Dope As Yola as the Dean. It launched in July 2026. One found clip in September did 103,000 views and 11,000 shares in 24 hours, and 98.7% of the people who saw it had never followed the account.",
    "That is the mechanic the release runs on. The page reaches strangers, the strangers share, and every market we open already has people in it who know the name.",
  ],
  post: [
    { v: "103K", label: "views in 24 hours" },
    { v: "11K", label: "shares" },
    { v: "12.3%", label: "share rate" },
    { v: "98.7%", label: "non-follower reach" },
  ],
  account: [
    { v: "2–3M", label: "monthly impressions" },
    { v: "$0", label: "paid media" },
    { v: "~100", label: "campus ambassadors" },
    { v: "5.4x", label: "followers in ten weeks" },
  ],
  yola: [
    { v: "630K", label: "views in two weeks" },
    { v: "91%", label: "from non-followers" },
    { v: "18 to 24", label: "biggest age group" },
    { v: "100K", label: "newsletter list" },
  ],
  cities: ["Los Angeles", "San Antonio", "Houston", "Phoenix", "Fresno"],
  src: "@FKDUPUniversity account analytics, September to December 2026. Dope As Yola Instagram insights, December 11, 2026.",
};

export const MARQUEE_DEMO: Record<string, number> = { "New York": 290216, Chicago: 219981, "Los Angeles": 183219, Houston: 175189 };

export const PARTY = {
  lede: "Every campus kit ships with a table.",
  body: "Click where you want the ball to land.",
};
