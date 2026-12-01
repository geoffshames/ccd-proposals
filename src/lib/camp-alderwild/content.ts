/**
 * Camp Alderwild: pre-call audit (Crowd Control Digital).
 * Every figure below was pulled on 2026-12-01 from the official site, Instagram and TikTok
 * profile data, Meta's Ad Library, ticketing pages and published coverage. Sources are listed in SOURCES.
 * Example creative is AI-generated for this audit and labeled as such on the page.
 */

export const IMG = "/images/camp-alderwild";
export const PASSWORD = "CAMP";

export const NAV = [
  { id: "summary", label: "Summary" },
  { id: "move", label: "The Move" },
  { id: "website", label: "Website" },
  { id: "social", label: "Social" },
  { id: "paid", label: "Paid" },
  { id: "plan", label: "Plan" },
  { id: "creative", label: "Creative" },
  { id: "next", label: "Next" },
] as const;

export const HERO = {
  kicker: "Prepared for the Camp Alderwild team",
  title: "Camp Alderwild",
  line: "Pre-Call Audit",
  sub: "Year three. August 20 to 22, 2027. Hummingbird Ranch, Rye, Colorado.",
  body: "Camp Alderwild is leaving a mountain town five to six hours from Denver for a ranch about two hours south of it, and growing from two days to three. We looked at every public signal around the festival: the website, Instagram, TikTok, ticketing and Meta's Ad Library. This is what we found, and how we would sell the new home and the third day.",
  stats: [
    { value: 3, suffix: "", decimals: 0, label: "days in 2027, up from two in Telluride" },
    { value: 7, suffix: "x", decimals: 0, label: "more Instagram followers on @ofthetreesmusic than on @campalderwild" },
    { value: 0, suffix: "", decimals: 0, label: "Camp Alderwild ads in Meta's Ad Library today" },
  ],
  date: "Audit date: December 1, 2026",
};

export const MARQUEE = [
  "Presented by Of The Trees",
  "Hummingbird Ranch, Rye, Colorado",
  "August 20 to 22, 2027",
  "Two days become three",
  "Year three",
];

/* ---------------------------------------------------------------- map */

export const MAP = {
  // Colorado drawn as its lat/long rectangle: x = (lon + 109.05) / 7.01 * 700, y = (41 - lat) / 4 * 400
  cities: [
    { k: "Fort Collins", x: 396, y: 41 },
    { k: "Denver", x: 405, y: 126, big: true },
    { k: "Colorado Springs", x: 422, y: 217 },
    { k: "Pueblo", x: 443, y: 275 },
  ],
  old: { k: "Telluride", sub: "2025, 2026", x: 124, y: 306 },
  next: { k: "Hummingbird Ranch, Rye", sub: "2027", x: 411, y: 308 },
};

/* ---------------------------------------------------------------- summary */

export const SUMMARY = {
  intro:
    "Camp Alderwild has the hard part already: a loved festival, a headliner with a real following and a community that shows up. The move changes who can get there, and the third day changes how much has to be sold. Six findings shape everything that follows.",
  items: [
    {
      n: "01",
      head: "The move puts the Front Range in reach",
      body: "Telluride was a five to six hour drive from Denver. Hummingbird Ranch is about two hours south of Denver and 40 minutes from Pueblo. The next buyer lives in Denver, Colorado Springs and Pueblo, and has never had a reason to look at Camp Alderwild before.",
      to: "move",
    },
    {
      n: "02",
      head: "A third day is half again as much to sell",
      body: "Two days become three, early bird GA starts at $290 and VIP at $520, and the 2027 lineup isn't announced. Each day needs its own reason to buy, and the reasons have to be on screen before the names are.",
      to: "move",
    },
    {
      n: "03",
      head: "The artist carries the audience",
      body: "@ofthetreesmusic has 174,575 Instagram followers. @campalderwild has 24,856, about a seventh of that. The festival account is intensely engaged, but the reach sits with Of The Trees.",
      to: "social",
    },
    {
      n: "04",
      head: "The site still says Telluride",
      body: "The homepage description reads \"returns to Telluride, Colorado August 28th + 29th\", the footer says 2025, the menu leads with 2026 events, and the 2027 ticket page is a widget with no dates or venue.",
      to: "website",
    },
    {
      n: "05",
      head: "No paid media in sight",
      body: "Meta's Ad Library shows no ads under the Camp Alderwild name or linking to campalderwild.com. 2026 was sold on organic posts, presales and a billboard, at a two-day festival a long drive from most of Colorado.",
      to: "paid",
    },
    {
      n: "06",
      head: "The Laylo list is the asset to build",
      body: "The only button on the homepage is \"2027 Updates\", a Laylo signup. With no lineup yet, every dollar between now and the presale should grow that list in the drive market, so the drop sells to people who asked for it.",
      to: "plan",
    },
  ],
};

/* ---------------------------------------------------------------- the move */

export const MOVE = {
  intro:
    "The festival's own words for the move are more space and an easier trip from Denver. For marketing, it means a new map, a new audience and a longer weekend to fill.",
  compare: [
    { k: "Years", a: "2025, 2026", b: "2027" },
    { k: "Days", a: "Two", b: "Three" },
    { k: "Site", a: "Telluride Town Park, plus downtown after-parties", b: "Hummingbird Ranch, Rye, in the Wet Mountains" },
    { k: "From Denver", a: "Five to six hours", b: "About two hours" },
    { k: "Size", a: "7,500 capacity, 2,200 campers (2025)", b: "Room to grow; the ranch was home to Sonic Bloom" },
    { k: "Ticketing", a: "Eventim", b: "The Ticketing Co" },
    { k: "Early bird", a: "2-day GA $218.02 (2025)", b: "3-day GA from $290, VIP from $520" },
    { k: "Lineup", a: "Of The Trees, Daily Bread, KOAN Sound and more (2026)", b: "Not announced" },
  ],
  drive: [
    { k: "Denver to Telluride", v: 5.5, label: "5 to 6 hrs", old: true },
    { k: "Denver to Hummingbird Ranch", v: 2.25, label: "2 to 2.5 hrs" },
    { k: "Pueblo to Hummingbird Ranch", v: 0.67, label: "40 min" },
  ],
  driveNote:
    "Drive times as published: Telluride from Denver per EDM Honey; Hummingbird Ranch from Denver and Pueblo per Techno Airlines, with Outdoorsy putting Denver at about two and a half hours.",
  points: [
    { h: "A new audience to introduce", b: "Telluride sold a destination trip. Rye sells a weekend drive. Most of the people who can now make it have never been told the festival exists." },
    { h: "Past campers need a new picture", b: "Everyone who came in 2025 or 2026 knows Town Park and the gondola. They need to see the ranch, the camping and the new day before they commit." },
    { h: "The ranch already has a story", b: "Hummingbird Ranch was the home of Sonic Bloom. Colorado festival fans know the drive and the site, which makes the move easier to explain." },
  ],
};

/* ---------------------------------------------------------------- website */

export const WEBSITE = {
  intro:
    "campalderwild.com is where every ad, bio link and search lands. Right now it tells a 2026 story with a 2027 button on top.",
  story: [
    { where: "Homepage description", says: "\"Camp Alderwild returns to Telluride, Colorado August 28th + 29th with Of The Trees & Daily Bread\"", state: "stale" },
    { where: "Menu", says: "\"2026 Events\" with Thursday to Sunday pages, a 2026 Lineup page and a 2025 Lineup page", state: "stale" },
    { where: "Know Before You Go", says: "Town Park address, gondola, shuttles and 2026 camping lottery details", state: "stale" },
    { where: "Footer", says: "\"© 2025 - Camp Alderwild\"", state: "stale" },
    { where: "/caw27", says: "A Ticketing Co widget; no dates, venue, prices or camping info in the page text", state: "thin" },
    { where: "Homepage button", says: "\"2027 Updates\", a Laylo signup", state: "current" },
  ],
  storyNote:
    "Two ticketers appear: the Know Before You Go page still links to Eventim, while /caw27 and the help page point to The Ticketing Co. The /faq address serves the Live Like A Local page. Social links aren't on the pages we read.",
  fixes: [
    { t: "Rewrite the homepage title and description for 2027: Hummingbird Ranch, Rye, August 20 to 22, three days", w: "Day one" },
    { t: "Give /caw27 real words: dates, venue, drive times, tiers, camping and an FAQ that search engines can read", w: "Week one" },
    { t: "Archive the 2026 pages and move them out of the main menu", w: "Week one" },
    { t: "Install the Meta pixel and Conversions API, TikTok pixel and GA4 on the site, and connect The Ticketing Co purchase events", w: "Week one" },
    { t: "Add a Laylo signup inline on every page, not only the homepage button", w: "Week one" },
    { t: "Add Instagram, TikTok and Of The Trees links to the header and footer", w: "Day one" },
  ],
};

/* ---------------------------------------------------------------- social */

export const CHANNELS = [
  { name: "Instagram", handle: "@campalderwild", followers: "24,856", posts: "66", last: "Sep 24, 2026", state: "Engaged, quiet since the 2027 news" },
  { name: "TikTok", handle: "@campalderwild", followers: "2,153", posts: "17 videos", last: "Sep 9, 2026", state: "4,818 likes in total" },
  { name: "Instagram", handle: "@ofthetreesmusic", followers: "174,575", posts: "31", last: "", state: "Verified; the reach behind the festival" },
];

export const SOCIAL_STATS = [
  { v: 15.9, d: 1, s: "%", l: "median engagement rate on the last 12 @campalderwild Instagram posts" },
  { v: 2487, d: 0, s: "", l: "median plays on the last 12 @campalderwild TikToks" },
  { v: 68, d: 0, s: "", l: "days since the last Instagram post, as of this audit" },
];

export const TOP_POSTS = [
  { href: "https://www.instagram.com/p/DcrIwHWs50s/", where: "Instagram", what: "\"One final time in Telluride, with a new world built for the occasion.\"", metric: "7,064 likes", note: "Stage reveal, Aug 30" },
  { href: "https://www.instagram.com/p/Dcv_3xNsKi4/", where: "Instagram", what: "Stick tournament recap", metric: "5,410 likes", note: "Community in-joke, Sep 1" },
  { href: "https://www.instagram.com/p/DcofvFWOtS-/", where: "Instagram", what: "\"And just like that, day 1 is complete.\"", metric: "5,245 likes", note: "Day recap, Aug 29" },
  { href: "https://www.instagram.com/p/DdrvGziTcpy/", where: "Instagram", what: "Camp Alderwild 2026 recap: \"Our second summer in Telluride, and our last.\"", metric: "4,785 likes", note: "Farewell recap, Sep 24" },
  { href: "https://www.tiktok.com/@campalderwild/video/7659506489257643294", where: "TikTok", what: "\"Did you spot our billboard? 55 days until Camp Alderwild begins!\"", metric: "5,519 plays", note: "38 shares, the most of any recent TikTok" },
  { href: "https://www.tiktok.com/@campalderwild/video/7680321669998693663", where: "TikTok", what: "\"Our love letter to Telluride\"", metric: "3,765 plays", note: "Farewell, Aug 31" },
  { href: "https://www.tiktok.com/@campalderwild/video/7679208946657250590", where: "TikTok", what: "Mushroom-themed campsite tour", metric: "3,275 plays", note: "Camper-made setups travel" },
  { href: "https://www.tiktok.com/@campalderwild/video/7610942651340164382", where: "TikTok", what: "Premiere of Of The Trees' 2025 Night 2 set, filmed on 11 cameras in 4K", metric: "2,562 plays", note: "A full-set film already exists" },
];

export const SOCIAL_READS = [
  { h: "The community is the content", b: "Stick tournaments, campsite tours and \"familiar faces\" posts sit alongside the stage reveals at the top. People in frame, doing camp things, is the format that travels." },
  { h: "Instagram is loved, TikTok is underbuilt", b: "A median 15.9% engagement rate on Instagram is rare. TikTok has 17 videos and 2,153 followers, so the platform where new fans find festivals is barely in use." },
  { h: "The feed went quiet after the big news", b: "The move was announced on August 31. Since the farewell recap on September 24, there has been no post on Instagram, so the new home hasn't been shown yet." },
];

/* ---------------------------------------------------------------- paid and tickets */

export const PAID = {
  intro:
    "We searched Meta's Ad Library for the festival by name and by website. Nothing came back. 2026 was sold on presales, organic posts and a billboard.",
  findings: [
    { k: "Meta Ad Library", v: "No ads", note: "None under the Camp Alderwild name or linking to campalderwild.com, searched December 1, 2026. Partner pages may have run ads we couldn't attribute." },
    { k: "Presales", v: "Loyalty first", note: "In 2026, past attendees got camping first on February 9 through campalderwild.com/loyalty, then an AEG past purchaser presale and an artist presale before general sale." },
    { k: "Out of home", v: "One billboard", note: "\"Did you spot our billboard?\" ran 55 days out. Its TikTok drew the most shares of any recent post." },
    { k: "Signup", v: "Laylo", note: "The homepage's only button is a Laylo \"2027 Updates\" signup." },
    { k: "Ticketing", v: "New ticketer", note: "2025 and 2026 sold through Eventim. 2027 sells through The Ticketing Co, so purchase tracking has to be set up from scratch." },
    { k: "Giving back", v: "$1 a ticket", note: "The Alderwild Nature Fund gives $1 from every ticket to wildfire relief. A reason to buy that no other festival can borrow." },
  ],
};

/* ---------------------------------------------------------------- plan */

export const SYSTEM = {
  intro:
    "A Laylo-first funnel, built for a festival with a long runway and no lineup yet. Paid media grows the list in the drive market, the list gets the drop first, and every day of the weekend gets its own reason to buy.",
  nodes: [
    { k: "Reach", items: ["Front Range Meta and TikTok", "Of The Trees fan audiences", "Creator and camper content"] },
    { k: "Capture", items: ["Laylo \"2027 Updates\" signup", "SMS and Instagram DM drops", "Cost per signup by market"] },
    { k: "Convert", items: ["List-first presale", "The Ticketing Co purchase tracking", "Retargeting by tier: GA, VIP, camping"] },
    { k: "Fill", items: ["A reason for each day", "Camping and VIP sell-through", "Carpools and travel from Denver"] },
  ],
};

export const AUDIENCES = [
  { k: "Front Range drive market", b: "Denver, Boulder, Fort Collins, Colorado Springs and Pueblo. Two hours instead of five to six is the headline for all of them." },
  { k: "Of The Trees fans", b: "People who engage with @ofthetreesmusic and its 174,575 followers, plus listeners and past headline-show buyers." },
  { k: "Past campers", b: "2025 and 2026 buyers, the loyalty list and the Laylo list, with lookalikes built from each." },
  { k: "The scene", b: "Fans of the acts Camp Alderwild books, from Daily Bread and KOAN Sound to Tycho, EPROM and Jade Cicada." },
  { k: "Southern Colorado and New Mexico", b: "Pueblo, Trinidad, Santa Fe and Albuquerque. The new site moves the festival toward them." },
  { k: "Fly-in VIP", b: "Texas, Arizona and Midwest fans flying into Denver or Colorado Springs, sold the VIP camping and early entry." },
];

export const PHASES = [
  { k: "Foundation", when: "December", items: ["Tracking on the site and The Ticketing Co", "Website fix list", "Audiences and Laylo setup", "Creative plan"] },
  { k: "New home", when: "December to February", items: ["Show the ranch for the first time", "Grow the Laylo list on the Front Range", "Early bird pushes to past campers"] },
  { k: "Lineup and presale", when: "When the lineup lands", items: ["Drop to the list first", "Loyalty and presale windows", "On-sale burst across Meta and TikTok"] },
  { k: "Sell the third day", when: "Spring", items: ["Day-by-day reasons to buy", "Workshops, after-parties, camping", "VIP for fly-in markets"] },
  { k: "Final push", when: "June to August", items: ["Camping sell-through", "Last tickets by day", "Carpools, arrival info, day-of comms"] },
];

export const MEASURE = [
  "Laylo signups and cost per signup, by market",
  "Presale conversion from the list",
  "Tickets and revenue by tier: GA, VIP, camping",
  "Sales by market: Front Range, southern Colorado and New Mexico, fly-in",
  "Creative performance: hook rate, cost per signup and cost per purchase by concept",
  "Site and ticket page conversion, from first visit to purchase",
];

/* ---------------------------------------------------------------- creative */

export const CREATIVE = {
  label: "Example creative. Generated with AI for this audit. Directional only.",
  intro:
    "Concepts built from the findings above: the new home on screen, the drive time as the headline, people doing camp things in the first frame, and a reason for each day. Final assets would be cut from the festival's own footage and filmed with the community.",
  ads: [
    {
      k: "New home",
      fmt: "Reels and TikTok, 9:16",
      video: "new-home.mp4",
      poster: "new-home.webp",
      top: "Camp Alderwild 2027",
      big: "A new home. A third day.",
      small: ["August 20 to 22", "Hummingbird Ranch, Rye, CO"],
      cta: "Get 2027 Updates",
      why: "The announcement past campers haven't seen yet: the ranch, the stage, the longer weekend.",
      ratio: "916",
    },
    {
      k: "Two hours from Denver",
      fmt: "Reels and TikTok, 9:16",
      video: "drive-south.mp4",
      poster: "drive-south.webp",
      top: "Front Range",
      big: "Two hours from Denver.",
      small: ["Three days at Hummingbird Ranch", "August 20 to 22, 2027"],
      cta: "Join the List",
      why: "The single biggest change, said as a headline to the people it changes things for.",
      ratio: "916",
    },
    {
      k: "After dark",
      fmt: "Feed, 3:4",
      video: "after-dark.mp4",
      poster: "after-dark.webp",
      top: "Camp Alderwild",
      big: "Same trees. More night.",
      small: ["Three days in the Wet Mountains", "Lineup coming soon"],
      cta: "Get Updates",
      why: "Sells the music before the names exist, for Of The Trees fans and the wider scene.",
      ratio: "34",
    },
  ],
  stills: [
    { img: "camp-morning.webp", k: "Camp", line: "Wake up at camp. Coffee's on.", why: "Camping as the experience, not an add-on. Built on the campsite tours that travel on TikTok." },
    { img: "creek-workshop.webp", k: "Day programming", line: "Fly fishing at ten. Music till late.", why: "A reason for the third day. The 2026 fly fishing intro and plant workshops become the daytime pitch." },
    { img: "vip-lounge.webp", k: "VIP", line: "Shade, early entry, camping in.", why: "VIP sold on what the tier actually includes, for fly-in buyers." },
  ],
};

/* ---------------------------------------------------------------- why and next */

export const WHY = {
  intro:
    "Crowd Control is a culture-first agency. We run paid digital, social and creative for festivals, tours, venues and brands, and we build the reporting our clients' partners see.",
  points: [
    { h: "Festivals and tours are the core", b: "Event campaigns with a hard date and a field to fill, from on-sale bursts to camping sell-through." },
    { h: "List-first funnels", b: "Laylo drops, SMS and DM signups, built so presales sell to people who already raised their hand." },
    { h: "Promoters and headliners", b: "We work with promoters including Live Nation, AEG and Insomniac Events, sold 150,000+ tickets on Illenium's Ascend Tour, and have worked with bass artists from Excision to Subtronics." },
    { h: "Creative from data", b: "Video AI, social listening and competitor teardowns decide what we make before we make it." },
  ],
  services: [
    "Paid media across Meta, Google, YouTube, TikTok and Spotify",
    "Content production, including AI video",
    "Social strategy and channel management",
    "Brand strategy and creative direction",
    "Web design and development",
    "Email and SMS",
    "Release, tour and event marketing",
  ],
  events: ["Live Nation", "AEG", "Insomniac Events", "Vibra Urbana", "Brooklyn Mirage", "Avant Gardner"],
  artists: ["Illenium", "Marshmello", "Excision", "Subtronics", "Liquid Stranger", "Slander", "NGHTMRE", "Knife Party"],
};

export const AI_NOTE = "AI-generated visual for this audit";

export const HERO_IMG = `${IMG}/bands/band-ranch.webp`;

export const BANDS = {
  drive: { img: `${IMG}/bands/band-drive.webp`, line: "Two hours from Denver.", sub: "The new map, in one line" },
  camp: { img: `${IMG}/bands/band-camp.webp`, line: "Three days. One camp.", sub: "What the third day has to sell" },
  night: { img: `${IMG}/bands/band-night.webp`, line: "Sell the music before the names.", sub: "Creative for a lineup that isn't out yet" },
  day: { img: `${IMG}/bands/band-day.webp`, line: "Room to roam.", sub: "The ranch in daylight" },
  golden: { img: `${IMG}/bands/band-golden.webp`, line: "See you at the ranch.", sub: "Year three, August 20 to 22" },
};

export const STRIP = [
  { img: `${IMG}/bands/strip-morning.webp`, alt: "Morning movement workshop on a meadow", cap: "Mornings on the meadow" },
  { img: `${IMG}/bands/strip-hammock.webp`, alt: "Friends in a hammock between pines", cap: "Afternoons in the pines" },
  { img: `${IMG}/bands/strip-dance.webp`, alt: "A dancer backlit by the evening sun", cap: "Sunset at the stage" },
];
export const TELLURIDE = {
  head: "The Telluride past campers remember",
  photos: [
    { src: `${IMG}/ig/DcpI7DRFl6s.webp`, alt: "Crowd in front of the Town Park stage in Telluride", cap: "Town Park, 2026" },
    { src: `${IMG}/ig/DcmpHVlljQ4.webp`, alt: "Two campers at a waterfall near Telluride", cap: "Around camp, 2026" },
  ],
  credit: "From @campalderwild on Instagram",
};

export const NEXT = {
  steps: [
    { h: "Walk-through call", b: "We take the team through this audit and hear what year three needs to do." },
    { h: "Foundation sprint", b: "Two weeks: tracking on the site and The Ticketing Co, the website fixes, audiences, Laylo and the creative plan." },
    { h: "Launch", b: "The new home goes out with paid support behind it, growing the list before the lineup lands." },
  ],
  need: [
    "Meta Business Manager and ad account access",
    "TikTok Ads Manager access",
    "Website and GA4 access",
    "The Ticketing Co dashboard and pixel settings",
    "Laylo admin access",
    "2025 and 2026 buyer and loyalty list exports",
    "Photo and video archive, including the 2025 set film, with usage rights",
  ],
  email: "hello@crowdcontroldigital.com",
};

export const SOURCES = [
  "campalderwild.com, /caw27, /know-before-you-go, /help and /live-like-a-local, read December 1, 2026",
  "Instagram profiles @campalderwild and @ofthetreesmusic, and the last 12 @campalderwild posts, pulled December 1, 2026",
  "TikTok profile @campalderwild and its 12 most recent videos, pulled December 1, 2026",
  "Meta Ad Library, searched by name and by campalderwild.com, US, all ads, December 1, 2026",
  "EDM Identity, \"Camp Alderwild 2027 dates and tickets\" (August 31, 2026) and Camp Alderwild 2026 review (September 5, 2026)",
  "Grateful Web, Of The Trees announces Camp Alderwild 2027 at Hummingbird Ranch",
  "Techno Airlines, Camp Alderwild (Rye, CO) 2027 listing",
  "EDM Honey, Know Before You Go: Camp Alderwild 2025 (capacity, 2025 pricing, Denver drive time)",
  "Westword, second Camp Alderwild set for summer in Telluride (2026 presales)",
  "Visit Telluride, Of The Trees returns to Camp Alderwild with Daily Bread (loyalty camping)",
  "The Daily Frequency, Camp Alderwild 2026 lineup (April 30, 2026)",
  "EDM Identity, Alderwild Nature Fund launches (August 11, 2026)",
  "Outdoorsy, Sonic Bloom guide (Hummingbird Ranch)",
];
