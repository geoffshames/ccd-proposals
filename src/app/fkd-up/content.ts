/**
 * FKD UP! x AMC. Launch proposal for AMC's distribution label.
 * Clips and stills are from the finished film. Activation images are AI examples and labeled.
 * Tiers, sizes and line items are Crowd Control's proposal.
 */

export const PASSWORD = "MOBB";
const V = "/fkd-up/v4";
export const V5 = "/fkd-up/v5";
export const V6 = "/fkd-up/v6";
const G = "/fkd-up/v6";

export const NAV = [
  { id: "gap", label: "The Market" },
  { id: "film", label: "The Film" },
  { id: "audience", label: "The Audience" },
  { id: "ideas", label: "The Party" },
  { id: "rollout", label: "The Rollout" },
  { id: "budget", label: "The Number" },
  { id: "ask", label: "The Ask" },
];

export const DEAL = {
  head: "The deal",
  cells: [
    { v: "91 min", l: "A finished hard-R college party comedy. Picture, sound and color locked." },
    { v: "2M+", l: "College-age people reached every month by our meme page, with $0 spent." },
    { v: "$600K", l: "Launches opening weekend as a party in all fifty college markets." },
    { v: "2027", l: "A March, July or September window, released through Leawood Films on AMC screens." },
  ],
};

export const GATE = {
  head: "Warning",
  body: "The following proposal contains mature situations and themes that may be too intense for some viewers. Viewer discretion is advised.",
};

export const HERO = {
  reel: "/fkd-up/reel.mp4",
  poster: "/fkd-up/reel_poster.jpg",
  kicker: "Laff Mobb Studios presents",
  specs: ["Hard R", "91 minutes", "Finished", "For AMC, 2027"],
  containsHead: "This proposal contains",
  contains: [
    "A finished hard-R comedy",
    "An audience of two to three million a month who don't know it's a movie yet",
    "Fifty college markets, sold like a concert",
    "A $600,000 launch",
    "A grown man and an inflatable dolphin",
  ],
  pitch: "A launch proposal for AMC and Leawood Films",
};

/* ---------- 01 the film ---------- */

export const FILM = {
  n: "02",
  label: "The film",
  title: ["Nine scenes.", "Sound on."],
  body: [
    "One night, one party, five versions of what happened, argued over in a diner at 2 a.m. These are the scenes a college crowd will be quoting on the way out, cut from the finished picture.",
  ],
};

export type Clip = { k: string; title: string; at: string; dur: string; line: string; warn?: number; still: string };
export const CLIPS: Clip[] = [
  { k: "horn", title: "The golden horn", at: "31:07", dur: "1:06", line: "Scotty finds out what unicorn-ing means. Gold horn, one glint, then BOOM.", warn: 1, still: `${G}/horn.jpg` },
  { k: "dolphin", title: "Me + Dolphin", at: "72:01", dur: "0:56", line: "The only video on Scotty's phone plays to the whole diner. A grown man, an inflatable dolphin, total commitment.", warn: 8, still: `${G}/dolphin.jpg` },
  { k: "stream", title: "One million viewers", at: "54:52", dur: "0:52", line: "Jenny livestreams the bathroom after the laxatives kick in. The counter hits a million.", still: `${G}/stream.jpg` },
  { k: "flag", title: "The revolution", at: "34:44", dur: "0:44", line: "Naked, draped in the flag, telling the party to let his body guide them.", warn: 7, still: `${G}/flag.jpg` },
  { k: "goblin", title: "The goblin", at: "13:26", dur: "0:46", line: "Avery's video game goblin climbs out of his junk to stage an intervention.", warn: 5, still: `${G}/goblin.jpg` },
  { k: "dickpic", title: "Sent to everyone", at: "39:23", dur: "0:38", line: "One photo, every contact in Scotty's phone, and a proposal for a literal measuring contest.", still: `${G}/chat.jpg` },
  { k: "shrimp", title: "Tastes like shrimp", at: "33:00", dur: "0:34", line: "Ivan wants his weed back. The baggie got used for something else. He tastes it anyway.", warn: 4, still: `${G}/shrimp.jpg` },
  { k: "duet", title: "The duet", at: "26:07", dur: "0:36", line: "Big Rob and Morgan break into song at the party. The lyrics do not hold back.", warn: 2, still: `${G}/duet.jpg` },
  { k: "jesus", title: "Twelve followers", at: "43:31", dur: "0:24", line: "Jenny has almost 39,000 followers. Her mom reminds her Jesus had twelve.", still: `${G}/clip_jesus.jpg` },
];
export const clipSrc = (k: string) => `${V5}/clip_${k}.mp4`;
export const clipPoster = (k: string) => `${G}/clip_${k}.jpg`;

export const CREDITS = [
  { k: "A film by", v: "Laff Mobb Studios" },
  { k: "Directed by", v: "Tony E. Valenzuela" },
  { k: "Rated", v: "R" },
  { k: "Running time", v: "91 minutes" },
  { k: "Status", v: "Picture, sound and color locked" },
  { k: "Release window", v: "March, July or September 2027" },
  { k: "Ticket", v: "One low price in all fifty markets" },
  { k: "Campaign host", v: "Dope As Yola, Dean of FKD UP University" },
];

export const CONTAINS = {
  head: "This film contains",
  list: [
    "An overcomplicated marriage proposal that goes wrong",
    "Sexual situations that include unicorn-ing",
    "A musical number that comes out of nowhere",
    "People sitting in a diner discussing existential issues at 2 a.m.",
    "A small plastic baggie being used as a prophylactic",
    "Imaginary friends and/or persons",
    "The painfully obvious product placement that takes you out of the moment",
    "A main character delivering a speech while naked and holding the American flag",
    "A grown man having sex with an inflatable dolphin",
  ],
  note: "From the film's opening card",
  done: "Six of the nine are in the clips above. The other three play in a theater.",
};

/* ---------- 02 the gap ---------- */

export const GAP = {
  n: "01",
  label: "The market",
  title: ["Hard-R comedy was the best return in Hollywood.", "Then the studios stopped making it."],
  body: [
    "From 1995 to 2008, comedy took close to a fifth of every ticket sold in North America. Since 2017 it has not cleared 13% once. The films that built that share were cheap: nine of the defining R-rated comedies cost between $11M and $40M and returned six to twenty-one times their budget.",
    "The audience they were made for is the one coming back to theaters fastest.",
  ],
  genz: [
    { v: "6.1", label: "Gen Z theater visits a year, up from 4.9", src: "Cinema United, Dec 2025" },
    { v: "41%", label: "of Gen Z went six or more times, up from 31%", src: "Cinema United, Dec 2025" },
    { v: "$55M", label: "Scary Movie's opening, 72% aged 18 to 34", src: "TheWrap, June 2026" },
    { v: "$81.5M", label: "Backrooms' opening, from a 20-year-old YouTuber", src: "Screen Daily, May 2026" },
  ],
  leawood: {
    head: "Leawood was built for a film like this one.",
    body: "AMC launched Leawood Films on August 31, 2026 to release completed, filmmaker-financed movies through its own screens. FKD UP! is finished, financed and arrives with its audience and campaign already attached.",
    src: "Variety and The Hollywood Reporter, August 31, 2026",
  },
  quote: { text: "We've also been lacking raunchy R-rated comedies.", who: "Sean Gamble, CEO of Cinemark, to Variety" },
};

/* ---------- 03 the pulse ---------- */

export const PULSE = {
  n: "03",
  label: "The pulse",
  title: ["People keep asking where these films went.", "They blame the business, not the jokes."],
  body: [
    "We pulled 23 Reddit threads from 2026 asking some version of one question: why does nobody make raunchy comedies anymore? We read the 299 top replies, which carry 14,943 upvotes between them. Nearly half of those upvotes sit on one answer: the money left when streaming ended DVD income.",
  ],
  stats: [
    { v: "23", label: "threads" },
    { v: "299", label: "top replies read" },
    { v: "14,943", label: "upvotes" },
    { v: "1,316", label: "comments on the largest thread" },
  ],
  themes: [
    { t: "The money left", d: "Streaming ended the DVD income comedies relied on", share: 47.4, k: "biz" },
    { t: "Franchises took the slots", d: "Superheroes and sequels got the release dates", share: 26.8, k: "biz" },
    { t: "Comedy moved to phones", d: "Creators, clips and stand-up online", share: 8.2, k: "aud" },
    { t: "Studios got nervous", d: "Fear of the jokes landing wrong", share: 7.0, k: "aud" },
    { t: "Miss the full theater", d: "Laughing with a room is the part people miss", share: 4.4, k: "pos" },
    { t: "The old ones aged badly", d: "The jokes themselves stopped working", share: 1.1, k: "neg" },
  ],
  themesNote: "Share of upvotes on the 299 top replies, grouped by keyword. A reply can count toward more than one theme.",
  chat: [
    { q: "In general, comedy films are dead right now.", up: "3,622" },
    { q: "Home video sales made comedies profitable. Streaming killed this.", up: "448" },
    { q: "Mid budget movies are really hard to get made now", up: "296" },
    { q: "They do. They just all go straight to streaming.", up: "100" },
    { q: "They don't even make comedies full-stop anymore.", up: "106" },
  ],
  answers: [
    { them: "The business model is gone.", up: "47% of upvotes", us: "For a studio that has to finance, market and split the ticket. This film is already paid for, and AMC keeps the concessions." },
    { them: "Gen Z doesn't like stuff like that.", up: "664 upvotes", us: "Gen Z theater visits rose 25% in a year, 72% of Scary Movie's opening was 18 to 34, and our page already reaches two to three million of them a month." },
    { them: "Those jokes aged badly.", up: "1,416 upvotes", us: "The old ones did. This one was made now, with a diverse young cast, and the joke is on the rich kid and his dolphin." },
  ],
  src: "Reddit: r/NoStupidQuestions, r/movies, r/Millennials, r/decadeology, r/generationology and others, January to November 2026. Pulled December 11, 2026.",
};

/* ---------- 04 the audience ---------- */

export const AUD = {
  n: "03",
  label: "The audience",
  title: ["We're building the crowd first.", "They don't know there's a movie yet."],
  body: [
    "FKD UP University is a college party meme page: clips students send in, campus chaos, and Dope As Yola as the Dean. It launched in July 2026 with no paid media. One clip in September reached 103,000 views and 11,000 shares in a day, and 98.7% of the people who saw it had never followed the account.",
    "That is how the release spreads. By opening weekend, every market already has people in it who know the name.",
  ],
  live: { handle: "@fkdupuniversity", reach: "2,000,000+", reachLabel: "people reached a month", paid: "$0 paid media" },
  comments: ["103K views in 24 hours", "11K shares", "98.7% never followed us", "12.3% share rate", "~100 campus ambassadors"],
  yola: [
    { v: "630K", label: "views in two weeks" },
    { v: "91%", label: "from non-followers" },
    { v: "18 to 24", label: "biggest age group" },
    { v: "100K", label: "on his newsletter" },
  ],
  cities: ["Los Angeles", "San Antonio", "Houston", "Phoenix", "Fresno"],
  improv: {
    head: "Every Improv club, in kind",
    body: "Laff Mobb has a full partnership with The Improv. Every club's email list, screens, social accounts and stage are open to the launch at no cost.",
    stats: [
      { v: "~27", label: "clubs" },
      { v: "~4M", label: "on the email list" },
      { v: "$0", label: "cost to the launch" },
    ],
    note: "Club count and list size as Laff Mobb gave them in June 2026.",
  },
  src: "@fkdupuniversity account analytics, September to December 2026. Dope As Yola Instagram insights, December 11, 2026.",
};

/* ---------- 05 the ideas ---------- */

export const IDEA_PHASES = ["Enroll", "Rush week", "The reveal", "Opening weekend", "Week two"] as const;
export type IdeaPhase = (typeof IDEA_PHASES)[number];
export type Idea = { t: string; phase: IdeaPhase; img: string; vid?: string; src: "film" | "ai"; from: string; what: string; amc: string; where: string };

export const IDEAS_HEAD = {
  n: "04",
  label: "The party",
  title: ["The launch is a party.", "Every idea comes from a scene."],
  body: ["FKD UP! is one night at one party, so the launch throws one. Thirteen ideas, each built on a scene from the film, take the party from campus to the AMC lobby on opening weekend. Open any idea for the scene it comes from, the plan and what it does for AMC."],
};

export const LEAD = {
  kicker: "The lead idea",
  title: "Me + Dolphin",
  card: ["\u201cME + DOLPHIN\u201d", "An Anthropomorphic Film", "Inspired By Walter Dolphin", "& Dolphinland"],
  from: "Near the end of the film, the diner plays the only video on Scotty's phone. Its title card announces a serious art film. It is a grown man and an inflatable dolphin.",
  what: [
    "Six weeks out we release Me + Dolphin as if it were a real indie art film: a deadpan prestige trailer, a festival-style poster, a quote from a critic who has clearly seen something.",
    "It plays before anyone knows FKD UP! exists. The internet tries to figure out what it is. At four weeks out, FKD UP University claims it, and the real trailer drops.",
  ],
  amc: "A teaser that earns attention on its own, and a reveal that turns that attention into ticket intent.",
  img: "/fkd-up/v4/st_dolphin_card.jpg",
  img2: `${G}/dolphin.jpg`,
};

export const IDEAS: Idea[] = [
  {
    t: "This film contains", phase: "The reveal", img: `${G}/idea_warn.jpg`, src: "ai",
    from: "The film opens on a deadpan content warning that lists its own scenes, one line at a time.",
    what: "The reveal runs as warnings. The trailer is the warning card. Posters and lobby standees each carry one line, and every campus gets one written for it.",
    amc: "A standee people photograph, and trailer time that reads as a joke rather than an ad.",
    where: "All fifty markets",
  },
  {
    t: "Talk to your goblin", phase: "Enroll", img: `${G}/goblin_real.jpg`, src: "film",
    from: "In a bathroom, Avery's video game goblin bursts out of his junk and tells him his life is a fantasy.",
    what: "A filter built from the film's own goblin. It pops out of your pants and roasts whatever you just told it. Seeded through the meme page and the campus ambassadors.",
    amc: "The film's character in millions of feeds months before release, made by the audience itself.",
    where: "Online and every campus",
  },
  {
    t: "The Dean's orientation", phase: "Rush week", img: "/fkd-up/idea_7.jpg", src: "ai",
    from: "Dope As Yola hosts the campaign as the Dean of FKD UP University.",
    what: "Yola runs orientation: a live set on campus and at the local Improv, with enrollment at the door. Enrolled students get tickets first.",
    amc: "A list of ticket buyers in every market, sorted by nearest AMC.",
    where: "Marquee and lobby party markets",
  },
  {
    t: "Party in a box", phase: "Rush week", img: "/fkd-up/v6/idea_box.jpg?v=3", src: "ai",
    from: "Jenny's party business is the engine of the plot. She is hired to save Scotty's dead party.",
    what: "Everything the film's party needs, in one box: a gold unicorn horn you will not want to explain to your parents, lube, FKD UP! shot glasses and red cups, a cornhole set, an inflatable dolphin, a disposable camera for evidence, tequila, wristbands, a walk of shame kit, and a baggie marked used as directed. Ambassadors throw a real party with it, the disposable camera rolls get posted, and the best party in each market wins a private screening.",
    amc: "Thirty-three campuses throwing the film's party for it, with unboxing videos that sell the tone before anyone sees a trailer. Every party ends at an AMC.",
    where: "Campus party markets",
  },
  {
    t: "Scotty's phone", phase: "Enroll", img: "/fkd-up/idea_9.jpg", src: "ai",
    from: "A photo from Scotty's phone goes to every contact in it, and the replies pour in.",
    what: "The text list is Scotty's phone. Subscribers get messages clearly meant for someone else, then the trailer, then their ticket link.",
    amc: "A direct line to buyers that doesn't depend on an algorithm.",
    where: "Text and email list",
  },
  {
    t: "One million viewers", phase: "Opening weekend", img: `${G}/stream.jpg`, src: "film",
    from: "Jenny livestreams the bathroom. The stream hits one million viewers and the app throws a party.",
    what: "Opening night is livestreamed from lobbies in all fifty markets. Every viewer milestone unlocks a ticket drop for the next showing.",
    amc: "Fifty lobbies on one stream, and a reason to buy for the second show.",
    where: "All fifty markets",
  },
  {
    t: "The dolphin bucket", phase: "Opening weekend", img: "/fkd-up/idea_0.jpg", vid: `${V}/act_bucket.mp4`, src: "ai",
    from: "Dolphinland, Scotty's obsession, and the video that ends the film.",
    what: "A collectible popcorn bucket shaped like a pool-toy dolphin, sold only at AMC. Limited run, announced by the meme page with no explanation.",
    amc: "Concession revenue on every unit, and an object people post before they've seen the film.",
    where: "All fifty markets",
  },
  {
    t: "The confession booth", phase: "Opening weekend", img: "/fkd-up/ai_booth.jpg", src: "ai",
    from: "The whole film is a confession: five people in a diner at 2 a.m., each swearing their version of the night is the true one.",
    what: "A curtained FKD UP! confession booth in every lobby party. Walk in, confess your worst party night to the camera, walk out with free popcorn. The meme page posts the best ones, and the filthiest become week-two ads.",
    amc: "A lobby line people film themselves standing in, and a steady supply of ads made by paying customers.",
    where: "Lobby party markets",
  },
  {
    t: "The revolution begins", phase: "Opening weekend", img: `${G}/flag.jpg`, src: "film",
    from: "A flag-draped speech that ends with the whole party told to strip and join in.",
    what: "A lobby booth with the flag, the light rig and the speech on a prompter. Fans deliver it on camera. The best takes become week-two ads.",
    amc: "A lobby moment people line up for, and a free supply of content from paying customers.",
    where: "Lobby party markets",
  },
  {
    t: "The driver", phase: "Opening weekend", img: "/fkd-up/idea_4.jpg", src: "ai",
    from: "A rideshare driver hears the whole night from the front seat and keeps none of it to herself.",
    what: "Free rides to AMC on opening weekend in marquee cities, driven by Improv comedians. Riders tell their worst party story on camera.",
    amc: "Groups delivered to the door, and clips from real customers.",
    where: "Marquee cities",
  },
  {
    t: "The golden horn", phase: "Rush week", img: `${G}/reveal.jpg`, src: "film",
    from: "The film warns you about unicorn-ing in its opening card. Thirty-one minutes later it delivers: a gold horn, one glint, and BOOM.",
    what: "Gold unicorn horns become the campaign's merch. Ambassadors hand them out at every campus party, and opening-night crowds get one at the door. No explanation until the reveal.",
    amc: "A prop that turns every lobby photo into an ad, and a question people ask until they buy a ticket.",
    where: "Campus and lobby parties",
  },
  {
    t: "Tastes like shrimp", phase: "Week two", img: `${G}/shrimp.jpg`, src: "film",
    from: "Ivan tastes what is left in the baggie. It tastes like shrimp. Scotty is no longer vegan.",
    what: "One weekend of shrimp-seasoned popcorn at AMC concessions, announced by the meme page with the clip. Nobody who has seen the film will order it without laughing.",
    amc: "Concession revenue on a joke that only works after people have seen the film, which is the reason to come back with friends.",
    where: "All fifty markets",
  },
];

/* ---------- 06 the rollout ---------- */

export const ROLLOUT = {
  n: "05",
  label: "The rollout",
  title: ["Fifty markets.", "Fifty parties."],
  body: [
    "Opening weekend is sold like the party nobody wants to miss. Five marquee cities get a public party, filmed and cut into the ads for the other forty-five. Twelve AMC lobbies become the party on opening night. The other thirty-three markets get a campus party thrown by student ambassadors, ending at the nearest AMC.",
  ],
  tiers: [
    { tag: "Tier 1", h: "Marquee parties", b: "A public party in the city, filmed for every other market's ads.", list: ["Party build and permits", "Content crew and edit", "Improv comedians and DJs", "Local paid social"], price: 50000, img: "/fkd-up/ai_street.jpg" },
    { tag: "Tier 2", h: "Lobby parties", b: "The AMC lobby becomes the party on opening night.", list: ["DJ, lights and lobby dressing", "FKD UP! confession booth", "Local comedian host", "Street team on opening weekend"], price: 7500, img: `${G}/ai_lobby.jpg` },
    { tag: "Tier 3", h: "Campus parties", b: "A party in a box, thrown by student ambassadors.", list: ["Gold horn, lube, shot glasses and cups", "Cornhole set and disposable cameras", "Step-and-repeat backdrop", "Ambassador kit and shipping"], price: 2500, img: "/fkd-up/v6/idea_box.jpg?v=3" },
  ],
  marquee: ["Los Angeles", "New York", "Chicago", "Houston"],
  mapNote: "The full fifty-market list is matched to AMC locations once we're working together.",
  clock: {
    channels: ["Meme page and ambassadors", "Text and email list", "Creators and comedians", "The Improv network", "Paid media", "Marquee and lobby parties"],
    phases: [
      { n: "01", h: "Enroll", when: "Now to 12 weeks out", goal: "Grow the page and the list before anyone knows there is a film.", w: [5, 3, 2, 1, 0, 0], kpi: "Followers, list size, share rate" },
      { n: "02", h: "Rush week", when: "12 to 6 weeks out", goal: "Put the brand on campus in person.", w: [5, 3, 3, 4, 0, 2], kpi: "Students enrolled per campus" },
      { n: "03", h: "The reveal", when: "6 to 4 weeks out", goal: "Tell the audience there's a movie, and make it news.", w: [5, 5, 4, 3, 3, 5], kpi: "Trailer views, pre-sales by market" },
      { n: "04", h: "Opening weekend", when: "Release", goal: "Fill fifty theaters on one date.", w: [4, 5, 4, 4, 5, 5], kpi: "Tickets and per-screen average by market" },
      { n: "05", h: "Week two", when: "Days 8 to 21", goal: "Turn first-weekend crowds into second-weekend ads.", w: [4, 4, 3, 2, 4, 2], kpi: "Second-weekend hold" },
    ],
    note: "Bars show relative effort in each phase, not budget.",
  },
  measure: [
    { k: "Tickets by market", d: "Daily sales per theater against each market's tier and spend." },
    { k: "Cost per ticket", d: "By tier, so the next film puts money where it worked." },
    { k: "Pre-sales from the list", d: "Tickets bought through the text and email list before opening." },
    { k: "Per-screen average", d: "Each market against the other forty-nine." },
    { k: "Second-weekend hold", d: "The number that says whether word of mouth is working." },
  ],
};

/* ---------- 07 the number ---------- */

export const BUDGET = {
  n: "06",
  label: "The number",
  title: ["$600,000", "launches all fifty markets."],
  body: ["Every size covers all fifty markets. The small is activations only. The large, which we recommend, adds a fifth marquee party, five more lobby parties, paid media and a content crew. The jumbo adds one more marquee party, eight more lobby parties and five extras we can include at little added cost."],
  sizes: [
    {
      key: "small", name: "Small", price: 350000, tag: "Activations only",
      counts: { stunts: 4, lobbies: 7, kits: 39 },
      lines: [
        { h: "Marquee parties", q: "4 at $50,000", amt: 200000, c: 0 },
        { h: "Lobby parties", q: "7 at $7,500", amt: 52500, c: 1 },
        { h: "Campus parties", q: "39 at $2,500", amt: 97500, c: 2 },
      ],
      bonus: [] as string[],
    },
    {
      key: "large", name: "Large", price: 600000, tag: "Recommended",
      counts: { stunts: 5, lobbies: 12, kits: 33 },
      lines: [
        { h: "Marquee parties", q: "5 at $50,000", amt: 250000, c: 0 },
        { h: "Lobby parties", q: "12 at $7,500", amt: 90000, c: 1 },
        { h: "Campus parties", q: "33 at $2,500", amt: 82500, c: 2 },
        { h: "Paid media", q: "Connected TV and late-night TV", amt: 100000, c: 3 },
        { h: "Content and creators", q: "Crews, comedians and creators", amt: 77500, c: 4 },
      ],
      bonus: [] as string[],
    },
    {
      key: "jumbo", name: "Jumbo", price: 700000, tag: "Most reach",
      counts: { stunts: 6, lobbies: 20, kits: 24 },
      lines: [
        { h: "Marquee parties", q: "6 at $50,000", amt: 300000, c: 0 },
        { h: "Lobby parties", q: "20 at $7,500", amt: 150000, c: 1 },
        { h: "Campus parties", q: "24 at $2,500", amt: 60000, c: 2 },
        { h: "Paid media", q: "Connected TV and late-night TV", amt: 110000, c: 3 },
        { h: "Content and creators", q: "Crews, comedians and creators", amt: 80000, c: 4 },
      ],
      bonus: ["Yola live at five Improv clubs", "New ads cut from opening-weekend crowds", "Twelve-episode social series for AMC's channels", "First look at Laff Mobb's second film", "Live dashboard of every market's results"],
    },
  ],
  extras: ["Every Improv channel, in kind", "@fkdupuniversity and its ambassadors", "Brand partners on party costs"],
  note: "Proposed by Crowd Control. Every size covers fifty markets.",
};

/* ---------- 08 the ask ---------- */

export const ASK = {
  n: "07",
  label: "The ask",
  title: ["The film is finished. The campaign is built.", "We need a distributor and a launch budget."],
  items: [
    { h: "Distribute FKD UP!", b: "Through Leawood Films, on AMC screens." },
    { h: "Fund the launch", b: "$600,000, or $700,000 for the jumbo." },
    { h: "Pick the window", b: "March, July or September 2027." },
    { h: "Watch it with us", b: "One hour. We screen the film for your team." },
  ],
  slateHead: "Film one of many",
  slate: "Laff Mobb is building the Blumhouse of comedy: low budgets, theatrical quality and a steady run of releases under one name. The meme page, the ambassadors and the Improv partnership are built once and carry every film after this one, so each launch costs less than the last.",
  pillars: ["Several comedies a year", "Dope As Yola returns as the Dean", "Finished films, acquired not developed", "One audience for every release", "Tours, merch and podcasts between films", "Made for a full theater"],
};

export const NEXT = { email: "hello@crowdcontroldigital.com", line: "We'll screen the film for your team." };

export const FOOT = "Prepared December 11, 2026. @fkdupuniversity reach is its December 2026 monthly range. Dope As Yola's figures are from his Instagram insights on December 11. Tiers, sizes and budget are Crowd Control's proposal. Clips and stills are from the finished film. Activation images marked as AI examples were generated for this proposal.";

/* ---------- data ---------- */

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

export const COMEDY_SHARE: [number, number][] = [
  [1995, 19.55], [1996, 19.67], [1997, 19.74], [1998, 15.27], [1999, 16.24], [2000, 22.63], [2001, 19.49], [2002, 12.85], [2003, 23.3], [2004, 16.26],
  [2005, 18.45], [2006, 19.98], [2007, 15.17], [2008, 20.86], [2009, 15.21], [2010, 14.31], [2011, 13.2], [2012, 12.83], [2013, 15.11], [2014, 12.91],
  [2015, 11.61], [2016, 12.44], [2017, 7.19], [2018, 7.98], [2019, 7.57], [2020, 3.74], [2021, 7.99], [2022, 4.34], [2023, 12.05], [2024, 10.27],
];

export const COMEDY_TOP: Record<number, string> = { 2000: "Meet the Parents", 2003: "Bruce Almighty", 2005: "Wedding Crashers", 2008: "Sex and the City", 2009: "The Hangover", 2012: "Ted", 2017: "Girls Trip", 2023: "Barbie", 2024: "Beetlejuice Beetlejuice" };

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

export const GROWTH = [
  { d: "Sep 3", v: 1200 },
  { d: "Sep 4", v: 2000 },
  { d: "Oct 5", v: 3300 },
  { d: "Oct 23", v: 4800 },
  { d: "Nov 11", v: 6500 },
];

export const MARQUEE_DEMO: Record<string, number> = { "New York": 290216, Chicago: 219981, "Los Angeles": 183219, Houston: 175189 };
