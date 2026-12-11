/**
 * PANTEROS666: social, paid and fan audit (Crowd Control Digital).
 * Every figure below was pulled December 10, 2026 from a scrape, the Meta Ad Library,
 * a Lighthouse run, a video AI query or a fetched page. Sources are listed in SOURCES.
 * Sentiment figures are analytical estimates.
 */

export const IMG = "/images/panteros666";
export const P = (id: string) => `${IMG}/posts/${id}.webp`;
export const PH = (f: string) => `${IMG}/photos/${f}.webp`;
export const ART = (f: string) => `${IMG}/art/${f}.webp`;
export const CR = (f: string) => `${IMG}/creative/${f}.webp`;

export const NAV = [
  { id: "summary", label: "Summary" },
  { id: "artist", label: "Artist" },
  { id: "brand", label: "Brand" },
  { id: "social", label: "Social" },
  { id: "peers", label: "Peers" },
  { id: "fans", label: "Fans" },
  { id: "video", label: "Video AI" },
  { id: "funnel", label: "Funnel" },
  { id: "direction", label: "Direction" },
  { id: "plan", label: "Plan" },
  { id: "creative", label: "Creative" },
  { id: "next", label: "Next" },
] as const;

export const HERO = {
  kicker: "Prepared for Panteros666 and Pamplemousse Agency",
  title: "PANTEROS666",
  line: "Social, Paid and Fan Audit",
  sub: "Artist, brand, social, peers, fans, video AI, funnel, a content direction and a plan for 2027.",
  body: "We measured everything public about Panteros666: 44 releases since 2014, more than 370 of his own posts across Instagram, TikTok and YouTube, 230 posts from seven peers, 1,975 fan comments, 40 videos run through video AI, every ad on his Meta page and every link a fan can tap. The short version: a sound that is winning, a character people remember, and a social presence that has not caught up with either.",
  stats: [
    { value: 99, suffix: "x", label: "Spotify monthly listeners for every TikTok follower: 355,041 listeners, 3,574 followers" },
    { value: 23, suffix: "x", label: "the median views of his Instagram grid videos (34,631) against the 75 off-grid Reels posted since November 1 (1,482)" },
    { value: 1.1, decimals: 1, suffix: "%", label: "of 1,975 fan comments get a reply, while 125 ask for a track ID or a tracklist" },
  ],
  date: "Audit date: December 10, 2026",
};

export const MARQUEE = ["Pow", "Twizzy", "Move Fast", "Boom Boom", "Chasing Dreams", "Locomotiva", "Bomba", "Berlin '99", "Chaotic NRG", "Let UwU Go", "Baby F-16", "Clear", "100% Eurotrance", "DopamineWIFI"];

export const SUMMARY = {
  intro: "Panteros666 is having the best run of his career on the records and on the road: six of his eight most streamed releases came out in the last two years, 100% Eurotrance sold out in Paris and Toulouse, and his first Los Angeles headline is being set up now. The social presence has not caught up. Instagram is now testing twice a day off the grid, but with the same three sets each time, so the reach stalls, TikTok has never been built, paid has bought views rather than fans, and the people asking where to see him next are spread across two sign-up lists and a link page. The direction for 2027 puts the character in rooms a rave should never be in, answers the fans in public, and gathers the crew into one list ahead of the US dates.",
  items: [
    { n: "01", to: "social", head: "Off-grid Reels, the same three sets", body: "Since November 1 the account has posted 75 Reels off the grid, about two a day. Posting off the grid is the right instinct; what is being tested is not. Almost every one recycles Boiler Room Lyon, the HÖR room or the kitchen with a new caption, and the median is 1,482 views, 32 likes and no comments. His grid videos over the past 18 months: 34,631 views, 1,507 likes and 68 comments. Run as Trial Reels with new ideas, the same volume becomes a test bench for the grid." },
    { n: "02", to: "video", head: "The posts that travel are ideas, not footage", body: "A rave in a Paris bakery (205,451), a test of the POW effect on 10,000 ravers (293,528), German heat, French mullet in the HÖR room (146,515) and the Boiler Room ID tease (209,618). Each puts him in a new place or answers something fans asked for." },
    { n: "03", to: "artist", head: "355,041 listeners, 3,574 TikTok followers", body: "Spotify counts 99 monthly listeners for every TikTok follower and 5.7 for every Instagram follower. Two Boiler Room and HÖR sets have 698,573 views on other people's channels, against 22,800 subscribers on his own." },
    { n: "04", to: "social", head: "Paid bought views, not fans", body: "Eight promoted TikToks reached a median 44,950 plays at 0.6% engagement, against 6.9% for organic posts, and the account still has 3,574 followers. His Meta page has run 59 ads since February, almost all boosted posts for single shows." },
    { n: "05", to: "fans", head: "Fans ask for the ID and the city", body: "125 comments ask for a track ID, the tracklist or a release date, and 108 ask him to come to their city, led by US cities, Chile, Colombia and Mexico. On Instagram and TikTok he answered 4 of 1,505." },
    { n: "06", to: "funnel", head: "No home, two lists, a slow link page", body: "panteros666.com redirects to a Komi link page that scores 28 for mobile performance. The LA pre-register sits on Laylo and the crew sign-up on a Komi form: two lists that do not talk to each other, and no Meta pixel of his own anywhere a fan lands." },
  ],
};

export const ARTIST_INTRO = "Panteros666 is Victor Watel, a French DJ and producer born in Lille who came up in Club Cheval and on Bromance Records and now runs his own label, DopamineWIFI. Since 2023 he has built a lane he calls eurotrance: 1990s eurodance and trance energy at today's club tempo, released on DopamineWIFI, Insomniac's HARD Recs and, since 2025, Warner Music Central Europe. He tours Europe weekly, completed two US tours in 2025, debuted in Australia and China, and turned the sound into a headline show, 100% Eurotrance, that sold out in Paris and Toulouse this fall.";

export const TIMELINE = [
  { y: "2011", h: "The first EP", b: "Kegstand / X Lova / Horreo on Sound Pellegrino. The name Panteros was taken on Deezer, so he added 666." },
  { y: "2013", h: "Club Cheval and Bromance", b: "Club Cheval with Canblaster, Myd and Sam Tiba; Bromance #8 and Baby F-16 follow. Clear with Woodkid (2015) is still at 3.08M Spotify streams." },
  { y: "2017", h: "Hyperalliance", b: "A label and digital art collective built on 360° video and motion capture, with the album Meteociel. The internet artist years." },
  { y: "2023", h: "DopamineWIFI and HARD Recs", b: "His own label launches with Chaotic NRG (2.35M streams), and Let UwU Go lands on Insomniac's HARD Recs. The eurotrance sound takes shape." },
  { y: "2024", h: "Pow", b: "Pow on HARD Recs becomes his most streamed release at 3.38M. Twizzy follows in March 2025 at 3.36M." },
  { y: "2025", h: "Warner, Boiler Room, the world", b: "Locomotiva and Chasing Dreams on Warner Music Central Europe, Boiler Room Lyon (391,178 views), two US tours with EDC Las Vegas and Escape, first dates in Australia and China, and the show premiere at Dour." },
  { y: "2026", h: "100% Eurotrance", b: "Move Fast, Boom Boom, Bomba and Berlin '99, a sold-out show in Paris and Toulouse, Dreamstate SoCal in November, and his first Los Angeles headline at Exchange LA now in pre-registration." },
];

/** Where people listen: Spotify top cities, December 10, 2026. */
export const CITIES = [
  { k: "Melbourne", n: "Australia", v: 10801 },
  { k: "Berlin", n: "Germany", v: 10767 },
  { k: "Hamburg", n: "Germany", v: 9033 },
  { k: "Munich", n: "Germany", v: 8854 },
  { k: "Frankfurt", n: "Germany", v: 7804 },
];

export const ARTIST_STATS = [
  { v: "355K", l: "Spotify monthly listeners on December 10, 2026, with 35,785 followers" },
  { v: "3.38M", l: "Spotify streams on Pow, his most streamed release, with Twizzy at 3.36M" },
  { v: "698K", l: "YouTube views on his Boiler Room Lyon and HÖR Berlin sets, both on the hosts' channels" },
  { v: "62.8K", l: "Instagram followers, plus 22.8K on YouTube and 3.6K on TikTok" },
];

/** Lifetime Spotify streams across all versions of a release, millions. */
export const CATALOG = [
  { k: "Pow (with MCYL)", y: "2024", v: 3.38 },
  { k: "Twizzy (with MCYL)", y: "2025", v: 3.36 },
  { k: "Clear EP (feat. Woodkid)", y: "2015", v: 3.08 },
  { k: "Move Fast (with DJ Dings and Tim Rausch)", y: "2026", v: 2.98 },
  { k: "Chaotic NRG (feat. Chippy Nonstop)", y: "2023", v: 2.35 },
  { k: "Boom Boom (with Linds)", y: "2026", v: 2.33 },
  { k: "Chasing Dreams", y: "2025", v: 1.8 },
  { k: "Bomba", y: "2026", v: 1.6 },
];

/** 2025 and 2026 singles, Spotify streams across all versions, millions. */
export const RECENT = [
  { k: "Twizzy (Mar 2025)", v: 3.36 },
  { k: "Locomotiva (Jun 2025)", v: 0.89 },
  { k: "Chasing Dreams (Oct 2025)", v: 1.8 },
  { k: "Fire II: Dragon Return (Jan 2026)", v: 0.69 },
  { k: "Move Fast (Feb 2026)", v: 2.98 },
  { k: "Boom Boom (Apr 2026)", v: 2.33 },
  { k: "Bomba (Jul 2026)", v: 1.6 },
  { k: "Berlin '99 (Sep 2026)", v: 0.72 },
  { k: "lalala (Around The World) (Oct 2026)", v: 0.1 },
];

export const ARTIST_NOTES = {
  catalog: "The run is recent. Six of his eight most streamed releases came out since November 2024, and the 2025 to 2026 singles add up to about 14.5M streams. Berlin '99, out September 18, is already his most played track this month and leads his Spotify top tracks.",
  tier: "At 355,041 monthly listeners he has 5.7 Spotify listeners for every Instagram follower and 99 for every TikTok follower. The music reaches people the socials never ask to follow. That gap is the opportunity: the audience exists and has never been gathered.",
  listen: "Melbourne leads his listeners, ahead of Berlin, Hamburg, Munich and Frankfurt. No US city is in the top five yet, after two US tours in 2025, Dreamstate SoCal and Escape. With an LA headline and Ubbi Dubbi (April 24, 2027) ahead, the US is the market to build on purpose.",
};

export const BRAND_INTRO = "Panteros666 has been several artists in fifteen years: the net art producer of Club Cheval and Hyperalliance, the man behind a run of 3D toy characters, and since 2023 the mustache, the mullet and the wraparound glasses on almost every cover. That last move is the most valuable thing in the brand. The character is the logo now; what is missing is a system around it.";

export const ERAS = [
  { k: "Net art and Club Cheval", when: "2011-2017", label: "Sound Pellegrino, Bromance, Parlophone, Hyperalliance", covers: ["2011-kegstand-x-lova-horreo", "2013-bromance-8-hyper-reality", "2014-baby-f-16", "2015-clear-ep", "2017-dap", "2017-meteociel"], read: "Chrome globes, opal textures, a jellied 3D face and the Hyperalliance numeral. These covers read as digital art rather than as an artist: no face, no recurring wordmark, the label's look first. They fit the scene they came from and they show the internet thinking that still runs through his work." },
  { k: "The toy characters", when: "2019-2022", label: "Ultra Records, Collection Disques Durs, Tekno Kawaii", covers: ["2020-catch-me-irl", "2020-99-angel-feat-diane-sagnier", "2020-i-see-your-rainbow-feat-kham", "2021-bae-or-bot", "2021-nucl3ar-pow3r", "2022-enter-my-fantasy", "2022-spooky-bitch"], read: "The first real system: 3D vinyl-toy creatures inside a video game select screen, with a chrome PANTEROS666 tab in the corner. Catch Me IRL, 99% Angel and Bae Or Bot share one grid and one lockup. It is the most consistent run in the catalog, and he is not on any of it." },
  { k: "The character becomes the cover", when: "2023-2024", label: "DopamineWIFI, HARD Recs, Tekno Kawaii", covers: ["2023-chaotic-nrg", "2023-car-wash", "2023-ultra-ray", "2023-da-kool", "2023-let-uwu-go", "2024-cyberlink-2xl", "2024-fire", "2024-mallorca", "2024-pow", "2024-boa-reconstructor", "2024-atomic-pulse"], read: "Victor steps onto the cover himself: mustache, wraparound glasses and Y2K sportswear, cut out over saturated backgrounds, with a vertical lowercase panteros666 band down the left edge. The face does the work a logo would. Pow, Fire and Mallorca are the clearest statements of the look, and this is where the brand found itself." },
  { k: "The Warner singles and the kit", when: "2025-2026", label: "Warner Music Central Europe, DopamineWIFI, doof, Playbox", covers: ["2025-twizzy", "2025-locomotiva", "2025-chasing-dreams", "2026-fire-ii-dragon-return", "2026-move-fast", "2026-boom-boom", "2026-bomba", "2026-berlin-99", "2026-lalala-around-the-world"], read: "The character in costume: green tracksuit for Twizzy, a train for Locomotiva, cycling kit for Move Fast, a 1990s goalkeeper for Bomba. The side band survives on most covers. Chasing Dreams, Berlin '99 and Fire II step outside the system, and lalala introduces a goggled smiley that could become a mark of its own." },
];

export const CONSISTENCY = [
  { k: "The character", v: 9, n: "Mustache, mullet, wraparound glasses and a vintage jersey: on 15 of 25 covers since 2023 and in almost every top post" },
  { k: "Side band wordmark", v: 7, n: "The vertical lowercase panteros666 band runs down most DopamineWIFI, HARD Recs and Warner covers" },
  { k: "Show artwork", v: 5, n: "100% Eurodance in 2025, 100% Eurotrance in 2026, a gold chrome Summer Tour 25 wordmark and a purple 3D one for the show" },
  { k: "Color", v: 5, n: "Each single brings a new palette: yellow, orange, cobalt, periwinkle. Nothing repeats on purpose" },
  { k: "Wordmark", v: 4, n: "Three wordmarks in use at once, plus a gothic display name on Instagram. None appears on the socials as a fixed lockup" },
];

export const CONSISTENCY_SUMMARY = {
  overall: 6.0,
  top: 9,
  topLabel: "for the character, the asset that does the brand work",
  note: "A character people remember and recognize, and a loose system around it. The side band and the 100% name are the pieces to formalize across covers, show artwork, video type and merch.",
};

export const ASSETS = [
  { k: "The character", v: "THE KIT", b: "Mustache, mullet, wraparound speed glasses and a vintage Belgian cycling jersey. Nobody else in the scene looks like this, and it reads in a thumbnail.", proof: "ARTE Concert built two posts around the look (58,143 and 55,337 views); German heat, French mullet is one of his five biggest videos." },
  { k: "A named lane", v: "100%", b: "He named the sound, eurotrance, and built a headline show on it. The name is a promise fans can repeat.", proof: "100% Eurotrance sold out La Machine du Moulin Rouge in Paris on September 11 and Le Bikini in Toulouse on October 3. Brussels is on sale for January 30, 2027." },
  { k: "Sets that travel", v: "698K", b: "His long sets travel far beyond the room, on the hosts' channels, and fans hunt the tracklists.", proof: "Boiler Room Lyon 391,178 views, HÖR Berlin 307,395, and the 2016 Boiler Room New York still drawing comments." },
];

export const WORDMARKS = {
  intro: "The marks in active use in December 2026, from his covers, tour posters and show artwork. Four different typographic voices, and the strongest mark is still his face.",
  items: [
    { img: "side-wordmark", png: false, k: "Side band wordmark", d: "Rounded lowercase italic panteros666, set vertically down the left edge of most covers since 2023 (shown here from Boom Boom, turned on its side)." },
    { img: "eurotrance-lockup", png: false, k: "100% Eurotrance show lockup", d: "A purple extruded 3D panteros666 over a black and white pill reading 100% eurotrance, from the show's 2026 poster." },
    { img: "chrome-wordmark", png: false, k: "Summer Tour 25 wordmark", d: "A gold chrome version of the name from the 2025 summer tour poster, in a different letterform again." },
    { img: "eurodance-lockup", png: false, k: "100% Eurodance, 2025", d: "The first name of the show, a blue pill lockup used for the Dour premiere before it became 100% Eurotrance." },
  ],
  note: "Two of these marks share a pill and two share nothing at all. The side band is the one that already works across covers; the 100% pill is the one fans now know from the show. Together they can be the system.",
};

export const VOICE = [
  { k: "Self-aware humor", e: "“Best combo since croissant + currywurst”" },
  { k: "Talking to the fans", e: "“Been sitting on this ID like it’s a fine wine… now it’s yours !!”" },
  { k: "The costume as a bit", e: "“Who needs a 90s goalkeeper in their team?”" },
  { k: "The outsider in the US", e: "“club asked me to talk about my DJ set in the U.S 🇺🇸 Am I doing this promo right?”" },
];

export const VOICE_NOTE = {
  strong: "The voice is warm, bilingual and funny.",
  body: "On the grid it sounds like him: jokes, direct lines to fans, French and English mixed. The clip stream since November has its own voice, short lowercase lines like “be nice.”, “sorry clubs.” and “they deserve to know.”, posted twice a day over footage from the same three sets. It reads like a template, and the numbers say viewers treat it like one.",
};

export const CHANNELS = [
  { name: "Instagram", handle: "@panteros666", followers: "62,793", last: "Dec 10, 2026", state: "Verified. 120 grid posts since June 2025, own grid videos at a 34,631 median. Since November 1, 75 more Reels posted off the grid, at a 1,482 median." },
  { name: "TikTok", handle: "@panteros666", followers: "3,574", last: "Dec 10, 2026", state: "171 videos and 31,100 likes in total. Organic median 1,380 plays over the last year; 12 posts in December so far, all set clips." },
  { name: "YouTube", handle: "@panteros666", followers: "22,800", last: "Nov 20, 2026", state: "144 videos and 6.19M lifetime views. The ATB 9PM remix (97,000) and Move Fast (74,000) lead the year; his biggest sets live on Boiler Room's and HÖR's channels." },
  { name: "Spotify", handle: "Panteros666", followers: "35,785", last: null, state: "355,041 monthly listeners. Latest release lalala (Around The World), October 9. Four shows listed, against seven on his link page." },
];

export const CADENCE = {
  months: ["2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"],
  ig: [2, 8, 4, 6, 8, 4, 5, 6, 4, 12, 13, 50, 31],
  tt: [1, 3, 12, 4, 8, 0, 5, 1, 4, 1, 11, 0, 12],
  ttPlays: [119020, 40049, 19285, 31139, 69972, 0, 32243, 55292, 20776, 40525, 43316, 1885, 1271],
  note: "Instagram went from 4 to 13 posts a month to 50 in November and 31 in the first ten days of December. Median video views fell from 20,000 to 120,000 a month to 1,885 and then 1,271. The new volume is the off-grid clip stream. Off-grid posting is a sound way to reach new people, but most of these repeat the same three sets, and the reach shows it.",
};

/** Instagram, own and collab grid videos since June 2025, median views by format. */
export const FORMATS = [
  { k: "Posted with a format page (Bakery Session, Let Him Cook, Backyard Mix, ARTE)", n: "10 posts", v: 66756 },
  { k: "ID tease, answering what fans asked for", n: "5 posts", v: 53983 },
  { k: "A bit in a new place (bakery, goalmouth, croissant, towels)", n: "5 posts", v: 33631 },
  { k: "Show recap and tour announce", n: "14 posts", v: 32907 },
  { k: "Release out now", n: "10 posts", v: 30348 },
  { k: "Off-grid clip stream, since November 1", n: "75 posts", v: 1482 },
];

export const RELEASE = [
  { k: "Instagram, median views", rel: 1482, non: 34631, fmt: "n" },
  { k: "Instagram, median likes", rel: 32, non: 1507, fmt: "n" },
  { k: "Instagram, median comments", rel: 0, non: 68, fmt: "n" },
];

export const RELEASE_NOTE = "The clip stream trails on every measure, and it is now the most common thing the account posts: 75 of the 81 Instagram posts since November 1. The fix is what goes into it, not the off-grid placement.";

export const PAID = {
  organic: { er: 6.89, plays: 1380, n: 61 },
  promoted: { er: 0.64, plays: 44950, n: 8 },
  window: "since September 2025",
  note: "Seven of the eight promoted TikToks pushed Chasing Dreams in fall 2025, the eighth teased Fire II. They reached 6,159 to 123,400 plays at a tenth of the organic engagement, and the account is still at 3,574 followers. The most liked TikTok of the year was organic: a street vendor in Barcelona playing his record, 56,900 plays and 5,697 likes.",
};

/** Where the reach came from: median views by who posted it, Instagram. */
export const HOOKS = [
  { k: "Posted with a format page", v: 66756, n: "10 posts" },
  { k: "Posted by him, on the grid", v: 34631, n: "34 posts" },
  { k: "Clip stream, off the grid", v: 1482, n: "75 posts" },
];

export const HOOKS_NOTE = "Partner formats double his own reach, and the clip stream reaches 4% of it. Every format page that hosted him brought an audience he did not have.";

export const RARE = [
  { k: "The experiment", v: "8.5x", l: "his grid median, at 293,528. Testing the POW effect in front of 10,000 ravers put a claim on screen and proved it in seven seconds.", n: "1 post" },
  { k: "The music in the wild", v: "41x", l: "his organic TikTok median, at 56,900 with 5,697 likes. A street vendor in Barcelona playing his record, told in his own words.", n: "1 TikTok" },
  { k: "The ID answer", v: "6.1x", l: "his grid median, at 209,618. The Boiler Room tease told fans the ID was coming next month; You kept asking for this ID added 126,219.", n: "5 posts" },
];

export const TOP_POSTS = [
  { href: "https://www.instagram.com/p/DH4q__8Pwbw/", img: "DH4q__8Pwbw", who: "Instagram reel", metric: "293,528 views", note: "Testing the POW effect in front of 10,000 ravers", date: "2025-04-01", fmt: "Experiment" },
  { href: "https://www.instagram.com/p/DTTNHFzjcBC/", img: "DTTNHFzjcBC", who: "Instagram reel", metric: "209,618 views", note: "Teased this one in my Boiler Room set", date: "2026-01-09", fmt: "ID tease" },
  { href: "https://www.instagram.com/p/DLCE_W8Nfxf/", img: "DLCE_W8Nfxf", who: "Instagram reel", metric: "205,451 views", note: "A rave in a Paris bakery, with Bakery Session", date: "2025-06-18", fmt: "Collab" },
  { href: "https://www.instagram.com/p/De95g4egSE4/", img: "De95g4egSE4", who: "Instagram reel", metric: "146,515 views", note: "German heat, French mullet", date: "2026-10-26", fmt: "Character" },
  { href: "https://www.instagram.com/p/DXezk4tDIMQ/", img: "DXezk4tDIMQ", who: "Instagram reel", metric: "126,219 views", note: "You kept asking for this ID. Boom Boom drops tomorrow", date: "2026-04-23", fmt: "ID tease" },
  { href: "https://www.instagram.com/p/DSNg18ZI6CF/", img: "DSNg18ZI6CF", who: "Instagram reel", metric: "119,020 views", note: "Breaking down a transition, with Backyard Mix", date: "2025-12-13", fmt: "Collab" },
  { href: "https://www.instagram.com/p/DKkPixNtfZw/", img: "DKkPixNtfZw", who: "Instagram reel", metric: "112,668 views", note: "Locomotiva: driving the 666 Railway", date: "2025-06-06", fmt: "Release world" },
  { href: "https://www.tiktok.com/@panteros666/video/7583045998486752534", img: "7583045998486752534", who: "TikTok", metric: "56,900 plays", note: "A street vendor in Barcelona playing his record", date: "2025-12-12", fmt: "In the wild" },
];

export const LOW_POSTS = [
  { href: "https://www.instagram.com/p/DgppA3puF5R/", img: "DgppA3puF5R", who: "Instagram reel, off grid", metric: "1,133 views", note: "festival pyro budget: 50k. ours: one pan.", date: "2026-12-07", fmt: "Clip stream" },
  { href: "https://www.instagram.com/p/Dgio9qczxrT/", img: "Dgio9qczxrT", who: "Instagram reel, off grid", metric: "1,190 views", note: "the cycling jersey was a strategic choice. aerodynamics.", date: "2026-12-04", fmt: "Clip stream" },
  { href: "https://www.tiktok.com/@panteros666/video/7717721911106473255", img: "7717721911106473255", who: "TikTok", metric: "709 plays", note: "tell me a better feeling than this drop. I'll wait", date: "2026-12-10", fmt: "Clip stream" },
  { href: "https://www.tiktok.com/@panteros666/video/7567106571990355222", img: "7567106571990355222", who: "TikTok, promoted", metric: "123,400 plays, 244 likes", note: "Chasing Dreams full video clip is here", date: "2025-11-05", fmt: "Paid" },
];

export const SOCIAL_NOTES = {
  youtube: "22,800 subscribers and 6.19M lifetime views. The year's uploads are release videos and remixes: the ATB 9PM remix (97,000), Move Fast (74,000) and Boom Boom (28,000). His two biggest videos of the last two years are on other channels: Boiler Room Lyon at 391,178 and HÖR Berlin at 307,395, where fans ask for the tracklist and he answered 17 times. There is no full set, no series and no Shorts strategy on his own channel.",
  x: "TikTok is the one platform where he has no audience yet: 3,574 followers after 171 videos. Reach per follower is healthy (0.34 plays per follower, above mischluft at 0.30), so the problem is not the content landing badly; it is that the account has never been built. Since October it has carried the same set clips as the Instagram stream, at a median 1,012 plays.",
};

export type Peer = { k: string; igF: number; igPw: number; igReel: number; igEr: number; ttF: number; ttPw: number; ttPlays: number; ttPpf: number; self?: boolean };

export const PEERS: Peer[] = [
  { k: "Panteros666", igF: 62793, igPw: 7.85, igReel: 1269, igEr: 0.03, ttF: 3574, ttPw: 2.4, ttPlays: 1215, ttPpf: 0.34, self: true },
  { k: "Funk Tribu", igF: 306019, igPw: 2.46, igReel: 70565, igEr: 1.03, ttF: -1, ttPw: -1, ttPlays: -1, ttPpf: -1 },
  { k: "Hannah Laing", igF: 330782, igPw: 2.62, igReel: 51033, igEr: 0.42, ttF: -1, ttPw: -1, ttPlays: -1, ttPpf: -1 },
  { k: "Anetha", igF: 261084, igPw: 2.62, igReel: 7482, igEr: 0.09, ttF: -1, ttPw: -1, ttPlays: -1, ttPpf: -1 },
  { k: "DJ HEARTSTRING", igF: 165894, igPw: 1.15, igReel: 104030, igEr: 3.04, ttF: 35400, ttPw: -1, ttPlays: 9028, ttPpf: 0.255 },
  { k: "Jacidorex", igF: 123694, igPw: 0.85, igReel: 26901, igEr: 0.68, ttF: 2586, ttPw: -1, ttPlays: 1884, ttPpf: 0.729 },
  { k: "mischluft", igF: 120726, igPw: 3.23, igReel: 3647, igEr: 0.07, ttF: 10500, ttPw: -1, ttPlays: 3152, ttPpf: 0.3 },
  { k: "KETTAMA", igF: 745235, igPw: 0.92, igReel: 523438, igEr: 2.54, ttF: -1, ttPw: -1, ttPlays: -1, ttPpf: -1 },
];

export const METRICS = [
  { id: "igReel", k: "IG reel views", fmt: "num", note: "Median views on the 30 most recent Reels. For Panteros666 these are all from the off-grid clip stream." },
  { id: "igEr", k: "IG engagement", fmt: "pct1", note: "Median (likes + comments) per Reel over current followers, 30 most recent Reels." },
  { id: "igPw", k: "IG posts a week", fmt: "dec", note: "Posts dated September 10 to December 10, 2026, per week, Reels included." },
  { id: "igF", k: "IG followers", fmt: "num", note: "Followers on the pull date." },
  { id: "ttF", k: "TikTok followers", fmt: "num", note: "Followers on the pull date, for the peers whose TikTok accounts could be confirmed. Hidden means not confirmed." },
  { id: "ttPpf", k: "TikTok plays per follower", fmt: "dec3", note: "Median plays on the 30 most recent TikToks over current followers." },
] as const;

export const PEER_INTRO = "Seven peers from the rave and trance revival he plays alongside: Funk Tribu, Hannah Laing, Anetha, DJ HEARTSTRING, Jacidorex (whose remix he called the remix of the year), mischluft (a related artist on his Spotify) and KETTAMA. Panteros666 posts three times as often as anyone in the set and gets the fewest views per Reel.";

export const PEER_READ = [
  { v: "1st", l: "of 8 on posting: 7.85 posts a week since September, three times Hannah Laing and Anetha." },
  { v: "8th", l: "of 8 on Reel views: 1,269 on his last 30, against 104,030 for DJ HEARTSTRING on 165,894 followers." },
  { v: "8th", l: "of 8 on Instagram followers, at 62,793, with more Spotify listeners than most of the set." },
  { v: "10x", l: "DJ HEARTSTRING's TikTok following against his: 35,400 to 3,574." },
];

export const WORLDS = [
  { k: "Jacidorex", w: "Unfaced", b: "A Brussels party he founded and names in his bio. The night is the brand fans join." },
  { k: "Anetha", w: "Mama Told Ya", b: "Her label and parties under one name, with her role spelled out in the bio: Chief Mama." },
  { k: "Funk Tribu", w: "Tribe", b: "His label, tribe.rec, turns the artist name into a crew." },
  { k: "DJ HEARTSTRING", w: "Sentimental Ultra", b: "A debut album title that doubles as the mood of the whole account." },
  { k: "Panteros666", w: "100% Eurotrance", b: "The strongest name in the set, and it already sells out rooms. The feed rarely says it.", self: true },
];

export const BREAKOUTS = [
  { href: "https://www.instagram.com/p/DVI1lnIDQiN/", img: "DVI1lnIDQiN", who: "Anetha", metric: "1.59M views", x: "213x her median", note: "\"Catching build up\" A single crowd moment, filmed close" },
  { href: "https://www.instagram.com/p/DgfvqFRw8ek/", img: "DgfvqFRw8ek", who: "mischluft", metric: "1.31M views", x: "359x the median", note: "\"Give this woman a raise\" A person in the crowd, not the booth" },
  { href: "https://www.instagram.com/p/DezXMLhhySC/", img: "DezXMLhhySC", who: "Funk Tribu", metric: "327,884 views", x: "4.6x his median", note: "\"funkassi at ADE\" A named night at a big moment" },
  { href: "https://www.instagram.com/p/DEko9mXMRX0/", img: "DEko9mXMRX0", who: "Jacidorex", metric: "259,100 views", x: "9.6x his median", note: "\"CAN'T GET ENOUGH OF THIS ONE\" A release told as a crowd reaction" },
];

export const BREAKOUTS_ASIDE = "Peer posts at 4.6x to 359x their own median";

export const PEER_PATTERNS = [
  { h: "Volume does not buy reach", b: "He posts 7.85 times a week for a 1,269 median Reel. DJ HEARTSTRING posts 1.15 times a week for 104,030 and KETTAMA 0.92 times for 523,438. What gets posted decides the reach, not how often." },
  { h: "One human moment can do a year's work", b: "mischluft and Anetha post often at small medians (3,647 and 7,482), then one clip of a person in the crowd reaches 1.31M and 1.59M. The breakout is somebody a viewer wants to send to a friend, not the booth from behind." },
  { h: "A named night is something fans join", b: "Unfaced, Mama Told Ya and Tribe give fans a name to belong to. 100% Eurotrance is that name for him, and it is the most proven of the set: two sold-out cities in a month." },
  { h: "TikTok is built, not found", b: "DJ HEARTSTRING has 35,400 TikTok followers and mischluft 10,500. His posts already land per follower (0.34, above mischluft); he has 3,574 because nobody has run the account as a channel of its own." },
];

export const FAN_INTRO = "We pulled 2,130 comments on December 10, 2026: Instagram comments on 120 grid posts and 80 Reels, TikTok comments on his eight biggest videos, and YouTube comments on Boiler Room Lyon, HÖR Berlin and Boiler Room New York. After removing duplicates and his own, 1,975 remain, and 99.7% of those with a clear tone are positive. Fans love the energy and ask for two things over and over: what the track was, and when he is coming to their city.";

export const FANS = {
  collected: 2130,
  analyzed: 1975,
  sources: [
    { k: "Instagram", v: 1398 },
    { k: "YouTube", v: 470 },
    { k: "TikTok", v: 107 },
  ],
  positive: 99.7,
  themes: [
    { k: "Love for the set, the energy and the joy", share: 34.5, pos: 100, neg: 0.3 },
    { k: "Emoji-only hype", share: 23.5, pos: 100, neg: 0 },
    { k: "Track IDs, the tracklist and when it is out", share: 6.3, pos: 18.4, neg: 0 },
    { k: "Come to my city or country (US cities, Chile, Colombia, Mexico)", share: 5.5, pos: 26.9, neg: 0 },
    { k: "French and Spanish comments", share: 3.8, pos: 47.4, neg: 0 },
    { k: "The 1990s and 2000s originals he flips (ATB, Vengaboys, Oakenfold)", share: 1.7, pos: 50, neg: 0 },
    { k: "The look: mustache, mullet, jersey, glasses", share: 0.8, pos: 40, neg: 0 },
    { k: "Long-time fans since Club Cheval", share: 0.6, pos: 54.5, neg: 0 },
  ],
  questions: [
    { k: "Track ID, tracklist or release date", n: 125 },
    { k: "Come to my city or country", n: 108 },
    { k: "Where is the setlist guy", n: 11 },
    { k: "Play a specific classic in your set", n: 6 },
  ],
  replies: [
    { k: "Instagram", v: "0.2%", n: "3 replies from his account across 1,398 fan comments. One is a perfect answer to an ID request, the track and the collaborator, with 19 likes." },
    { k: "TikTok", v: "0.9%", n: "1 reply across 107 fan comments on his eight biggest TikToks. He liked 51 and pinned none." },
    { k: "YouTube", v: "3.6%", n: "17 replies across 470 comments on the Boiler Room and HÖR uploads, including a full tracklist and new track coming up next month. Where he answers, fans thank him." },
  ],
  places: ["Bay Area", "Chicago", "New York", "Seattle", "Miami", "Denver", "Texas", "Florida", "Toronto", "Chile", "Colombia", "Mexico", "Berlin"],
};

export const QUOTES = [
  { q: "Thats how u know you’ve made it", who: "TikTok, the Barcelona street vendor (367 likes)", href: "https://www.tiktok.com/@panteros666/video/7583045998486752534", tone: "pos" },
  { q: "One of the most underrated djs of our time", who: "YouTube, Boiler Room New York (105 likes)", href: "https://www.youtube.com/watch?v=OMeengDUKtg", tone: "pos" },
  { q: "Early 90s hard trance is back?", who: "YouTube, Boiler Room Lyon (90 likes)", href: "https://www.youtube.com/watch?v=IaMrQXjOYwM", tone: "pos" },
  { q: "Amazing set. Happy to see him around after so many years since Club Cheval, Holy Ship, etc.", who: "YouTube, Boiler Room Lyon (43 likes)", href: "https://www.youtube.com/watch?v=IaMrQXjOYwM", tone: "pos" },
  { q: "Come to the Bay Area papa😩😩", who: "TikTok, the Barcelona street vendor (49 likes)", href: "https://www.tiktok.com/@panteros666/video/7583045998486752534", tone: "mix" },
  { q: "We need the setlist guy", who: "YouTube, Boiler Room Lyon (32 likes)", href: "https://www.youtube.com/watch?v=IaMrQXjOYwM", tone: "mix" },
  { q: "Et avec ceci ? - Un drop.", who: "Instagram, the bakery set (21 likes)", href: "https://www.instagram.com/p/DLCE_W8Nfxf/", tone: "pos" },
  { q: "Guess we flying from Chicago to Chicago social club ✈️", who: "Instagram, Amsterdam show announce", href: "https://www.instagram.com/p/DezJ2ObtKB5/", tone: "mix" },
];

export const FAN_BRIEF = [
  { h: "Answer the ID, every time", b: "125 comments ask for an ID, a tracklist or a release date, and YouTube fans call for the setlist guy. The ID tease is already his second strongest format (53,983 median). Put the ID on screen, pin it in the comments, and make the tracklist a post of its own after every big set." },
  { h: "Turn come to my city into a list", b: "108 comments ask him to come to their city, led by the Bay Area, Chicago, New York, Seattle and Miami, then Chile, Colombia and Mexico. Every one of those is a fan who should be on one list, by city, before the LA headline goes on sale." },
  { h: "Lead with the classics he flips", b: "Comments about the 1990s and 2000s originals are 1.7% of the set and hold 5.2% of all comment likes. The ATB 9PM remix is his biggest YouTube upload of the year and the HÖR edit is his most shared organic TikTok. Name the original in the first frame." },
  { h: "Reply like he talks", b: "4 replies across 1,505 Instagram and TikTok comments. On YouTube, where he answered 17 times with tracklists and dates, the replies are the most thanked comments on the page. Reply in English, French and Spanish, and in his voice." },
];

export const BRAIN = {
  intro: "We indexed 40 videos in a TwelveLabs Jockey knowledge store: his 15 biggest Instagram grid videos, 10 Reels from the off-grid clip stream, his 10 biggest TikToks and his 5 most recent, each labeled with real views, likes and comments. Then we asked what separates the winners from the rest and checked every claim about the first seconds against the posts themselves. Every video referenced on this page opens with a full teardown: the hook, every beat, the on-screen text, the audio and what to repeat.",
  total: 40,
  corpus: [
    { k: "Top Instagram grid videos", v: 15 },
    { k: "Off-grid clip stream", v: 10 },
    { k: "Top TikToks", v: 10 },
    { k: "Most recent TikToks", v: 5 },
  ],
  findings: [
    {
      h: "A new place beats new footage",
      b: "His winners put him somewhere a rave should not be: a Paris bakery (205,451), the Let Him Cook kitchen (101,173), a train he drives for Locomotiva (112,668), a 1990s goalmouth for Bomba. The clip stream does the opposite. It reuses three sets, Boiler Room Lyon, the HÖR room and the kitchen, with a new caption on each, and lands between 709 and 3,022.",
      take: "One new room a month, shot properly, is worth more than sixty captions on old footage.",
      clips: [
        { href: "https://www.instagram.com/p/DLCE_W8Nfxf/", label: "The bakery set, with Bakery Session", views: "205,451 views" },
        { href: "https://www.instagram.com/p/DKkPixNtfZw/", label: "Locomotiva: driving the 666 Railway", views: "112,668 views" },
        { href: "https://www.instagram.com/p/DgppA3puF5R/", label: "\"one pan was enough.\", the kitchen again", views: "1,133 views", low: true },
        { href: "https://www.tiktok.com/@panteros666/video/7717598990082051361", label: "\"I'm escaping the fire\", the kitchen again", views: "715 plays", low: true },
      ],
    },
    {
      h: "Other people's formats carry his reach",
      b: "The ten posts made with a format page or publisher have a 66,756 median, almost double his own grid. Bakery Session, Backyard Mix's transition breakdowns (119,020 and 70,668), Let Him Cook, Techno Germany (90,677) and ARTE Concert each brought an audience he did not have, and the breakdowns spoke straight to the DJs in his audience.",
      take: "Book one partner format a month, and make one of them American before the LA headline.",
      clips: [
        { href: "https://www.instagram.com/p/DSNg18ZI6CF/", label: "Backyard Mix breaks down a transition", views: "119,020 views" },
        { href: "https://www.instagram.com/p/DNlLGmtikEH/", label: "Let Him Cook, the kitchen session", views: "101,173 views" },
        { href: "https://www.instagram.com/p/DU-VI11ivMt/", label: "Move Fast on Techno Germany", views: "90,677 views" },
      ],
    },
    {
      h: "A claim on screen, then the proof",
      b: "His biggest video opens on a line, TESTING THE POW EFFECT IN FRONT OF 10,000 RAVERS, and proves it with the crowd inside seven seconds (293,528). German heat, French mullet sets up the character in one frame (146,515). The clip stream has lines too, but they describe the footage (\"this was the museum.\") instead of setting up something to watch for.",
      take: "Write the line first: a claim, a test or a question the next ten seconds answer.",
      clips: [
        { href: "https://www.instagram.com/p/DH4q__8Pwbw/", label: "Testing the POW effect on 10,000 ravers", views: "293,528 views" },
        { href: "https://www.instagram.com/p/De95g4egSE4/", label: "German heat, French mullet", views: "146,515 views" },
        { href: "https://www.instagram.com/p/Dgio9qczxrT/", label: "\"the cycling jersey was a strategic choice\"", views: "1,190 views", low: true },
      ],
    },
    {
      h: "Answering the fans is a format",
      b: "The Boiler Room tease that promised the ID next month reached 209,618. The day before Boom Boom came out, You kept asking for this ID reached 126,219; the release day clip, built around the cover art, reached 88,692. Fans want the answer more than the announcement.",
      take: "Turn every ID request into the next post: the question, the answer, the date.",
      clips: [
        { href: "https://www.instagram.com/p/DTTNHFzjcBC/", label: "Teased this one in my Boiler Room set", views: "209,618 views" },
        { href: "https://www.instagram.com/p/DXezk4tDIMQ/", label: "You kept asking for this ID", views: "126,219 views" },
        { href: "https://www.instagram.com/p/DXhMxhrjIDe/", label: "Boom Boom out now, the release clip", views: "88,692 views" },
      ],
    },
    {
      h: "Paid bought views, not followers",
      b: "The promoted Chasing Dreams video reached 123,400 plays and 244 likes. The promoted HÖR room tease did best of the paid posts (109,400 plays, 1,452 likes) because the look carried it. The organic Barcelona street vendor clip earned 5,697 likes on 56,900 plays, more than all eight promoted posts combined.",
      take: "Put paid behind posts that already won organically, and point it at the follow, the list or the ticket.",
      clips: [
        { href: "https://www.tiktok.com/@panteros666/video/7567106571990355222", label: "Chasing Dreams video, promoted", views: "123,400 plays, 244 likes", low: true },
        { href: "https://www.tiktok.com/@panteros666/video/7549530009744985366", label: "New track coming soon, promoted", views: "109,400 plays, 1,452 likes" },
        { href: "https://www.tiktok.com/@panteros666/video/7583045998486752534", label: "The Barcelona vendor, organic", views: "56,900 plays, 5,697 likes" },
      ],
    },
    {
      h: "The ask never shows up",
      b: "None of the 40 videos puts an ask on screen except the Code Blues tour announce, which ends on the Paris and Toulouse dates and is the most commented video of the year (183 comments). The Paris sold-out recap names no next date, and the LA pre-register lives only on his link page.",
      take: "Earn the attention first, then one ask at the end: the next city, the pre-register, the list.",
      clips: [
        { href: "https://www.instagram.com/p/DaQWem2Njrt/", label: "Code Blues, the 100% Eurotrance tour announce", views: "88,288 views, 183 comments" },
        { href: "https://www.instagram.com/p/DdMhlA3tMlb/", label: "Paris sold out, no next date", views: "69,337 views" },
        { href: "https://www.tiktok.com/@panteros666/video/7717721911106473255", label: "\"tell me a better feeling than this drop\"", views: "709 plays", low: true },
      ],
    },
  ],
};

export const FUNNEL = {
  intro: "Every bio points to panteros666.com, which redirects to a Komi link page. From there fans split between a Laylo pre-register for the LA headline, a Komi sign-up form, Bandsintown tickets and the streaming services. Every door below was opened and checked on December 10, 2026.",
  doors: [
    { where: "Instagram bio", says: "\"Your eurotrance captain\", the DopamineWIFI tag, management and booking emails, and one link: panteros666.com, labeled ON TOUR. 62,793 followers. Clear and on brand; it says nothing about the LA headline.", state: "own" },
    { where: "TikTok bio", says: "\"Your eurotrance captain\" and no link we could find. 3,574 followers, and nothing for them to tap.", state: "thin" },
    { where: "panteros666.com", says: "Redirects to panteros666.komi.io. There is no site of his own: no tour page Google can index, no merch, no press page, and the domain itself never appears in the address bar.", state: "thin" },
    { where: "Komi link page", says: "LA headline pre-register at the top, the Boiler Room set, seven upcoming shows through Bandsintown (Ubbi Dubbi on April 24, 2027 among them), six tracks led by Chasing Dreams, live sets, a crew sign-up and a booking form. Berlin '99 and lalala, his two newest singles, are not on it.", state: "own" },
    { where: "Fan sign-up", says: "Two lists: Laylo for the LA pre-register and a Komi form, Join my Y2K crew. Neither feeds the other, and Bandsintown (20,479 followers) and Bandcamp followers sit apart again.", state: "thin" },
    { where: "Spotify profile", says: "355,041 monthly listeners. Four concerts listed against seven on the link page, and Berlin '99 leading the top tracks. It leads nowhere he owns.", state: "own" },
    { where: "YouTube", says: "22,800 subscribers on his channel. The sets that travel, Boiler Room Lyon and HÖR, sit on the hosts' channels, with no link back from his.", state: "away" },
    { where: "Meta ads", says: "59 ads from his page since February 2026, run in euros, mostly boosted posts and single-show pushes, the newest for the LA headline. No pixel of his own to retarget the people they reach.", state: "own" },
  ],
  scores: [
    { k: "Performance", v: 28, note: "Largest contentful paint 46.2 seconds on mobile, an 8.8 MB page with 80 requests" },
    { k: "Accessibility", v: 99, note: "Contrast, alt text and tap targets all pass" },
    { k: "Best practices", v: 79, note: "Third-party cookies from the page host" },
    { k: "SEO", v: 83, note: "No meta description, and the page lives on komi.io rather than his domain" },
  ],
  lighthouse: "Lighthouse, panteros666.komi.io",
  pixels: [
    { k: "Meta Pixel", ok: false, note: "None on the link page, so Meta ads cannot retarget the fans they send there" },
    { k: "Google Tag Manager", ok: true, note: "Komi's container, not his" },
    { k: "TikTok Pixel", ok: true, note: "Loaded through Komi's tags, with Segment analytics" },
    { k: "Email and SMS capture", ok: true, note: "Two places, Laylo and a Komi form" },
    { k: "One list", ok: false, note: "The LA pre-register and the crew sign-up are separate lists" },
    { k: "A home of his own", ok: false, note: "panteros666.com is a redirect" },
  ],
  ads: [
    { k: "First headline show, Los Angeles, Exchange LA", n: "1 ad", d: "Created December 1, the newest on the page" },
    { k: "100% Eurotrance, Le Botanique, Brussels", n: "1 ad", d: "November" },
    { k: "Boosted posts for shows and singles", n: "56 ads", d: "February to November 2026" },
    { k: "ON TOUR, the link page", n: "1 ad", d: "March 2026" },
    { k: "Sign-up, the crew list, a release presave", n: "None found", d: "" },
  ],
  adsNote: "Meta Ad Library, all statuses, December 10, 2026. 59 ads on his page. Promoters running ads for his dates include 2much in Nantes, Warehouse, Le Bon Air in Marseille and BASIS in Utrecht.",
  autocomplete: [
    { q: "panteros666", a: ["genre", "tour", "upcoming events", "portland", "real name", "ade", "merch", "songs", "soundcloud"] },
    { q: "panteros666 t", a: ["tour", "twizzy", "tour dates", "tracklist", "tickets", "toronto", "toulouse", "around the world"] },
    { q: "panteros666 b", a: ["boiler room", "boom boom", "boiler room lyon", "boiler room lyon tracklist", "bomba", "baby f 16", "bandcamp", "beatport", "brooklyn"] },
    { q: "panteros666 l", a: ["lalala", "leeds", "lyon", "locomotiva", "linds boom boom", "let uwu go", "las vegas", "london", "label", "lille"] },
  ],
  hot: ["merch", "tracklist", "boiler room lyon tracklist", "tickets", "portland", "toronto", "las vegas", "brooklyn"],
  autoNote: "Google autocomplete, US, December 10, 2026. Highlighted: tracklists, merch, tickets and the North American cities.",
  search: "Search confirms the comments. People look for the tour, tickets and the Boiler Room Lyon tracklist, and Portland, Toronto, Las Vegas and Brooklyn already sit next to his name. They also search for merch, and there is no store to find. A real panteros666.com with tour dates, the tracklists and a shop would answer all of it.",
};

export const DIRECTION = {
  intro: "The research points one way: the character and the name are already working, and the feed is spending them on volume. The direction for 2027 puts the eurotrance captain in rooms a rave should never be in, answers the fans in public, and gathers everyone who asks for a city into one crew ahead of the US dates. Everything below is a starting point for the conversation, not a finished brief.",
  position: {
    pre: "The eurotrance ",
    em: "captain",
    post: ", in the room a rave should never be.",
    b: "His best posts already work this way: a bakery, a kitchen, a train, a goalmouth, a street vendor in Barcelona. The character is unmistakable, the sound is a promise (100%), and the joke is always that eurotrance turns up somewhere new. Make that the format, take it to the US cities that ask for him, and let every post end with a place to go next.",
  },
  world: [
    { k: "The captain", r: "The character", b: "Mustache, mullet, speed glasses and the kit. The face of every post, in a new room every time." },
    { k: "The classics", r: "The bridge", b: "The 1990s and 2000s records he flips, ATB, Robert Miles, Vengaboys, named in the first frame so the new track rides in on them." },
    { k: "The crew", r: "The community", b: "One list, one name, one kit. Everyone who asks for their city ends up somewhere he owns." },
  ],
  era: {
    k: "100% EUROTRANCE",
    tag: "Working frame for 2027",
    img: "jersey",
    imgAlt: "A cobalt and lime retro cycling jersey with EUROTRANCE across the chest and a TEAM 666 sleeve patch",
    b: "The show name becomes the name for everything: the headline dates, the crew list fans join, the Team 666 kit they wear to the shows, and the series that take eurotrance into new rooms. It already sells out in France. In 2027 it introduces him to the US.",
  },
  system: [
    { k: "Wordmark", b: "The side band, rounded lowercase italic panteros666, becomes the one lockup on covers, video end cards and merch. The gold chrome and purple 3D versions retire." },
    { k: "The mark", b: "The 100% pill as the show and crew mark, on every video end card and as the avatar for the fan pages." },
    { k: "Covers", b: "The character on every single, in a new costume each time, with the side band always on the left edge." },
    { k: "Palette", b: "Cobalt, lime and periwinkle, already the colors of the show and the Move Fast and lalala art. Release art can change; the band and the pill stay." },
    { k: "Type on video", b: "One typeface, one color and one position for every premise line and track ID, so a clip reads as his before the caption loads." },
    { k: "Home", b: "panteros666.com as a real site: tour dates, tracklists, the crew sign-up and a store, on one pixel and one list." },
  ],
  pillars: [
    { k: "Wrong Room", b: "Eurotrance where it does not belong: a laundromat, a diner, a car wash, a gym. A premise line in the first frame, the new track under the payoff, the next city at the end." },
    { k: "ID?", b: "Every ID request answered as a post: the clip, the track, the date. Tracklists after every big set, pinned." },
    { k: "The Classic", b: "The 1990s original against his edit, named in the first frame. ATB, Robert Miles, Berlin 1999." },
    { k: "The Crew", b: "Fans in the kit, city requests, replies and duets, in English, French and Spanish. The crowd as the subject." },
  ],
  platforms: [
    { k: "Instagram", r: "Home", b: "Four grid posts a week, plus daily Trial Reels testing new ideas with non-followers; winners share to the grid automatically. One partner format a month as a collab post." },
    { k: "TikTok", r: "Discovery", b: "Five a week, native: Wrong Room cuts, ID answers, reply videos. Built as its own channel, not a mirror of Instagram." },
    { k: "YouTube", r: "The sets", b: "Full sets on his own channel with tracklists, a Wrong Room series in 16:9, and Shorts cut from both." },
    { k: "Fan pages", r: "The reach", b: "Instagram and TikTok pairs clipping every set and every ID daily, so the clip volume lives off the main feed and points back to it." },
    { k: "SMS and email", r: "The crew", b: "One list across Laylo, Komi and the shows, by city: first listens, presales and the kit drop." },
    { k: "Paid", r: "The tour", b: "Meta and TikTok behind posts that already won, pointed at the follow, the pre-register and the ticket, city by city." },
  ],
};

export const PLAN = {
  intro: "A plan built on the 2027 calendar: the LA headline and Brussels in the new year, Ubbi Dubbi in April, the French spring dates and festival season, then the 100% Eurotrance tour in the fall.",
  phases: [
    { k: "Foundation", when: "December 2026 to January 2027", items: ["The off-grid stream becomes Trial Reels: new bits, hooks and ID answers tested with non-followers, set to share to the grid when they perform; recycled set clips move to fan pages", "One crew list: Laylo, the Komi form and the show sign-ups merged, by city", "panteros666.com as a real site with tour dates, tracklists and the sign-up, on one pixel", "Replies to every ID and city request in three languages", "TikTok run as its own channel from day one", "Brussels, Le Botanique, January 30, shot as content"] },
    { k: "Wrong Room USA", when: "February to April 2027", items: ["LA headline on sale to the crew list first, then paid by city", "Wrong Room episodes shot in LA ahead of the date", "One American partner format before the show", "Ubbi Dubbi, April 24, cut within 24 hours for the main feed and the fan pages"] },
    { k: "The Crew", when: "May to August 2027", items: ["Les Grandes Locos (May 5) and Marseille (May 14) shot as content", "Team 666 kit drop to the list first", "The Classic series through festival season", "Paid behind organic winners, pointed at the list and the next ticket"] },
    { k: "100% on tour", when: "September to December 2027", items: ["100% Eurotrance A/V tour: every city announced to its list first", "Tracklist posts after every show", "Year-end recap and the 2028 plan"] },
  ],
  series: [
    { k: "Wrong Room", b: "Eurotrance in a room that should not host a rave. The bakery set reached 205,451; this makes it a weekly format." },
    { k: "ID?", b: "The fan's question on screen, the clip, the answer and the date. The ID teases run at a 53,983 median." },
    { k: "The Classic", b: "The 1990s original, then his version. The ATB remix is his biggest YouTube upload of the year." },
    { k: "Team 666", b: "Fans in the kit at every show, the city list as the crew, the jersey as the ticket to it." },
  ],
  kpis: [
    { k: "Instagram median video views", now: "1,482", to: "40,000", when: "90 days, back to his grid level" },
    { k: "TikTok followers", now: "3,574", to: "25,000", when: "6 months" },
    { k: "TikTok organic median plays", now: "1,380", to: "10,000", when: "6 months" },
    { k: "Replies to ID and city requests", now: "1.1%", to: "Every one", when: "From January" },
    { k: "Fan sign-up lists", now: "2 separate", to: "1 crew list", when: "60 days" },
    { k: "Link page mobile performance", now: "28", to: "70+", when: "On a site of his own, 60 days" },
  ],
  measure: ["Reach and engagement by platform, against the seven peers", "Median views by series, so formats earn their slot", "Fan page reach and follows sent to the main feed", "Crew list sign-ups by city and source", "Spotify listeners and US share around every release and US date", "Organic and promoted reported separately, with cost per follow and per sign-up"],
};

export const CREATIVE = {
  intro: "What the direction could look like, made for this audit from his own photography and look: three short videos and six stills. Two of the stills are mockups built from real photos.",
  label: "AI-generated examples and mockups, directional only. Not final artwork",
  videos: [
    { k: "Wrong Room: Laundromat", fmt: "TikTok and Reels, 9:16", video: "laundromat.mp4", poster: "laundromat-frame", top: "WRONG ROOM, EP. 1", big: "eurotrance at the laundromat. 1am. Los Angeles.", cta: "LA: pre-register in bio", why: "The bakery idea as a series. A room that should not host a rave, the new track under the payoff, the LA pre-register as the one ask." },
    { k: "Wrong Room: Diner", fmt: "TikTok and Reels, 9:16", video: "diner.mp4", poster: "diner-frame", top: "WRONG ROOM, EP. 2", big: "they only asked for coffee", cta: "Which room next? Comment", why: "Built for the US: an American diner, a waitress, a drop. A question at the end, because fans already ask where he should play next." },
    { k: "Team 666", fmt: "YouTube, 16:9", video: "team.mp4", poster: "team-frame", wide: true, why: "The kit as the crew: fans in the EUROTRANCE jersey riding in formation behind him onto the stage. A launch film for the merch drop and the tour." },
  ],
  stills: [
    { img: "laundromat", k: "Wrong Room", line: "Eurotrance where it does not belong", why: "The first episode as a still: a laundromat at 1am, the character at the decks on the washing machines." },
    { img: "jersey", k: "Team 666 kit", line: "The jersey fans wear to the show", why: "A cycling jersey in the show colors with EUROTRANCE on the chest, sold to the crew list first." },
    { img: "admat", k: "100% Eurotrance, Los Angeles", line: "The show artwork in one system", why: "The side band, the 100% headline and the character in the kit: one lockup for every city.", fit: "contain" },
    { img: "diner", k: "Wrong Room, LA", line: "Ahead of the headline date", why: "A diner in Los Angeles: the kind of room that makes a first headline show feel like news." },
    { img: "fan-mock", k: "Fan pages", line: "Every set, every ID, every classic", why: "A clip page built from his own photography, posting daily and pointing back to the main feed.", ai: false },
    { img: "sms-mock", k: "The crew list", line: "Presales by city", why: "The LA presale and the next ID first, to one list he owns.", ai: false },
  ],
};

export const WHY = {
  intro: "Crowd Control is a culture-first marketing agency. We run social, paid, creative and data for artists, labels, tours and festivals, and we build research like this before we spend a dollar.",
  points: [
    { h: "We have run your ads before", b: "CCD ran the Meta campaign for your Las Vegas date at Park on Fremont in April 2025, and we buy tour media across the US every week." },
    { h: "One network, not one feed", b: "We run the main feed, fan pages and the list as one system, so the clip volume lives where it helps and every fan ends up somewhere Panteros666 owns." },
    { h: "Listening before posting", b: "Video AI, social listening and peer teardowns decide what we make, the way this audit was built." },
    { h: "Reporting you can open", b: "A live report page refreshed every week, for Panteros666, management and the agents." },
  ],
  clients: ["Insomniac Events", "Live Nation", "AEG", "Brooklyn Mirage", "Avant Gardner", "Vibra Urbana", "Excision", "ILLENIUM", "Marshmello", "Dillon Francis"],
};

export const NEXT = {
  steps: [
    { h: "Confirm scope", b: "Social, fan pages and the list, plus tour paid for the US dates. We agree priorities and a start date." },
    { h: "Foundation, December and January", b: "Trial Reels testing new ideas daily, recycled clips on fan pages, one crew list, replies on every post, a real panteros666.com, and Brussels shot as content." },
    { h: "February: Wrong Room USA", b: "The series launches in LA ahead of the headline, with the list and paid ready to carry the on-sale." },
  ],
  need: ["Instagram, TikTok and YouTube access", "Meta Business Manager and TikTok Ads access", "Laylo and Komi access", "panteros666.com domain access", "Set and archive footage, Boiler Room and HÖR included", "Release and show calendar into 2027", "Label contacts at DopamineWIFI and Warner for collab posts"],
  book: "https://app.reclaim.ai/m/team-leads",
  email: "hello@crowdcontroldigital.com",
  name: "Crowd Control Digital",
  role: "Los Angeles",
};

export const SOURCES = [
  "Instagram: Apify instagram-scraper, profile and reel scrapers, 120 grid posts since June 2025, 80 recent Reels with play counts, and the 30 most recent Reels for seven peers, pulled December 10, 2026",
  "TikTok: Apify clockworks TikTok scraper, all 171 @panteros666 videos (April 2021 to December 10, 2026) with TikTok's promoted flags, and the 30 most recent per peer where the account could be confirmed",
  "YouTube: Apify YouTube channel and video scrapers, 60 channel items, plus Boiler Room Lyon, HÖR Berlin and Boiler Room New York",
  "Streaming: Spotify artist pages via Apify, monthly listeners, followers, top cities, top tracks and 46 releases with play counts, December 10, 2026",
  "Fans: 2,130 comments (Instagram on 200 posts, TikTok on 8 videos, YouTube on 3 sets), 1,975 analyzed. Theme and tone scored with keyword rules checked against hand read comments. Sentiment is an analytical estimate",
  "Video AI: TwelveLabs Jockey knowledge store \"Panteros666 Creative Brain\", 40 videos, with a teardown of every video checked against the posts",
  "Brand: 44 release covers since 2014 from Spotify; marks from his covers, tour posters and show artwork",
  "Funnel: bios, panteros666.com, the Komi page, a Lighthouse mobile lab run, Meta Ad Library, Google autocomplete, December 10, 2026",
  "Career facts: Bandsintown, Mixmag Latin America, Schön Magazine, Salacious Sound, Paris.fr, iamsterdam, Insomniac and official posts",
  "Photography: Panteros666 official Instagram. Peer thumbnails link to the original posts",
];
