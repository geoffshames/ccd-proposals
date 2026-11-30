/**
 * Liza Soberano KILLSHOT: release plan for Jan 8, 2027 (trial reels from Dec 1, paid Jan 5 to 18).
 * Reuses chapter 02's example creative (AI-generated, Higgsfield CDN), labeled as directional.
 * YouTube media priced at ~$4.7K per 1M views: ~$2K PH and ~$10K U.S. per 1M (Oct 27 call), blended 2/3 PH, 1/3 U.S.
 */

import { A as A2 } from "@/lib/liza-killshot-launch/content";

export const A = A2;

export const PASSWORD = "HOPE";

export const NAV = [
  { id: "week", label: "Timeline" },
  { id: "plan", label: "Plan" },
  { id: "paid", label: "Paid" },
  { id: "audiences", label: "Audiences" },
  { id: "creative", label: "Creative" },
  { id: "amplify", label: "Amplify" },
  { id: "film", label: "New IP" },
  { id: "budget", label: "Budget" },
  { id: "tracking", label: "Tracking" },
  { id: "next", label: "Next" },
];

export const HERO = {
  kicker: "Release plan / Friday, Jan 8",
  title: "KILLSHOT",
  line: "Five weeks to build. One release.",
  sub: "Free trial reels through the holidays, then paid behind what works when KILLSHOT lands on January 8.",
  stats: [
    { value: 18, suffix: "M+", label: "Instagram followers" },
    { value: 59.6, decimals: 1, suffix: "M", label: "Adults YouTube ads reach in the Philippines" },
    { value: 4.6, decimals: 1, suffix: "M", label: "Filipino Americans in the U.S." },
  ],
  date: "December 2026",
};

export const MARQUEE = ["Trial reels from Dec 1", "Holiday quiet", "Golden Globe event Jan 7", "Release Jan 8", "Wrap Jan 18", "YouTube first", "Shot on 35mm", "Philippines + U.S."];

export const MOMENTS = [
  { n: "01", when: "From Dec 1", head: "Trial reels", body: "Existing footage cut into 10+ versions each, posted free to non-followers to find the hook.", goal: "Learn" },
  { n: "02", when: "Jan 5 to 7", head: "The tease", body: "Cover art, the premiere page, the Image deal news and the Golden Globe event on Jan 7.", goal: "Notify" },
  { n: "03", when: "Fri Jan 8", head: "The release", body: "Single and video out, the YouTube flight starts and Hope does DSP rounds in person.", goal: "Views" },
  { n: "04", when: "Mon Jan 18", head: "The wrap", body: "Scale what works through the sustain, then final numbers.", goal: "Proof" },
];

/** Timeline: day offsets from Dec 1 across a 52-day window. */
export const TIMELINE = {
  days: 52,
  marks: [
    { d: 0, k: "Trial reels", sub: "From Dec 1", kind: "on", pos: "up" },
    { d: 35, k: "Tease", sub: "Jan 5 to 7", kind: "ghost", pos: "up" },
    { d: 38, k: "Release", sub: "Jan 8", kind: "on", pos: "down" },
    { d: 48, k: "Wrap", sub: "Jan 18", kind: "on", pos: "up" },
  ],
  hold: { from: 14, to: 35, k: "Holiday quiet", sub: "Dec 15 to Jan 4" },
  ticks: ["Dec 1", "Dec 14", "Dec 27", "Jan 9", "Jan 22"],
  why: [
    { k: "Trial reels first", v: "Five weeks of free testing tells paid which cuts to back" },
    { k: "After the holidays", v: "Teams are back and can move fast if something connects" },
    { k: "One news week", v: "Golden Globe event, Image deal and release side by side" },
  ],
};

export const LEVERS = [
  { k: "Trial reels", items: ["10+ cuts per video", "Free, non-followers", "Find the hook"] },
  { k: "YouTube", items: ["In-stream", "In-feed", "Shorts"] },
  { k: "Meta", items: ["Reels to YouTube", "PH Facebook reach", "Partnership ads"] },
  { k: "TikTok", items: ["Spark Ads", "Friends' posts", "The clip swap"] },
  { k: "Friends", items: ["Liza's circle", "PH creators", "Comic and action"] },
  { k: "DSP rounds", items: ["Hope in person", "Spotify and Apple", "Film team along"] },
];

export const PHASES = [
  { k: "Build", when: "Dec 1 to 14", share: 0, items: ["Kimmy chops existing footage into 10+ versions each", "Mirror, captions, overlay text, different song timestamps", "Every version posted as a free Trial Reel", "Track which hooks win"] },
  { k: "Holiday", when: "Dec 15 to Jan 4", share: 0, items: ["Trial reels keep running while the industry is out", "Pick the winning cuts", "Ad accounts, premiere page and tracking set", "No paid"] },
  { k: "Tease", when: "Jan 5 to 7", share: 15, items: ["Cover art reveal", "Image deal news and the Jan 7 Golden Globe event", "Winning trial-reel cuts as teasers", "Every teaser view goes into a retargeting pool"] },
  { k: "Release", when: "Jan 8 to 11", share: 50, items: ["YouTube flight live the minute the video is", "Hope's in-person DSP rounds", "Friends' and creators' posts boosted as they land", "Daily read on cost per view and retention"] },
  { k: "Sustain", when: "Jan 12 to 18", share: 35, items: ["Scale the best cuts, retarget partial watchers", "Craft story: 35mm, drawn by hand, no AI", "Comic and action audiences", "Wound down by Jan 18"] },
];

export const PAID = {
  jobs: [
    { k: "YouTube", v: "Views", b: "The main engine. Every dollar points at the official video." },
    { k: "Meta", v: "Reach", b: "Reels and Facebook in the Philippines and the U.S., sending people to YouTube." },
    { k: "TikTok", v: "Discovery", b: "Spark Ads behind Liza's posts and friends' posts already working." },
  ],
  markets: [
    { k: "Philippines", v: 67 },
    { k: "U.S.", v: 33 },
  ],
  rules: ["Every dollar points at the video", "Paid backs the cuts trial reels proved", "Money moves daily to what works", "No weapons in paid frames", "Wrapped by Jan 18"],
  yt: { v: 59.6, label: "Adults YouTube ads reach in the Philippines", src: "DataReportal" },
  hrs: { v: 54, label: "Hours a week Filipinos spend on digital media, second in the world", src: "GMA News / DataReportal" },
};

export const AUDIENCES = [
  { k: "Core", h: "Liza's fans", where: "Philippines", b: "The biggest base and the cheapest views. Drives first-day velocity." },
  { k: "Diaspora", h: "Filipino Americans", where: "U.S., Canada, Middle East, Australia", b: "High affinity, and the bridge into U.S. credibility." },
  { k: "Music", h: "U.S. pop and R&B", where: "U.S.", b: "Grows Liza as a music artist beyond her home market." },
  { k: "Comics", h: "Todd McFarlane fans", where: "U.S.", b: "A separate fandom with open white space and a long tail." },
  { k: "Action", h: "Stunt and action fans", where: "U.S.", b: "The John Wick crew's credibility and the 35mm action look." },
  { k: "Retarget", h: "Everyone who watched", where: "All markets", b: "Teaser viewers, engagers and partial watchers, saved for the next single." },
];

export const PH = {
  reach: [
    { k: "Facebook", v: 95.8 },
    { k: "TikTok", v: 64.0, hi: true },
    { k: "YouTube", v: 59.6, hi: true },
    { k: "Instagram", v: 26.9 },
  ],
  diaspora: [
    { k: "Los Angeles", v: 500 },
    { k: "San Francisco", v: 290 },
    { k: "New York", v: 250 },
  ],
};

export const CUTS = [
  { k: "16:9", h: "YouTube", b: "Full video plus 15 and 30 second cutdowns" },
  { k: "9:16", h: "Reels, TikTok, Shorts", b: "3 to 5 cuts, 6 to 15 seconds, hook in the first second" },
  { k: "4:5", h: "Facebook feed", b: "2 cuts for the Philippines" },
  { k: "Cover", h: "Todd's art", b: "Static plus a short animated version" },
  { k: "BTS", h: "The craft", b: "35mm camera, Todd drawing, stunt rehearsal, if footage exists" },
  { k: "Trial reels", h: "10+ versions each", b: "Mirrored, captioned, overlaid and cut to different song timestamps, with Taglish variants" },
];

export const CREATIVE = {
  phones: [
    { k: "Trial reel cut", fmt: "Build / 9:16", vid: A2.actionVid, poster: A2.actionPoster },
    { k: "The swap", fmt: "Clipping / from Jan 8", vid: A2.rooftopVid, poster: A2.rooftopPoster },
    { k: "Out-now feed ad", fmt: "Meta / 4:5", img: A2.metaAd },
    { k: "Liza said KILLSHOT??", fmt: "PH creators", img: A2.ph },
  ],
};

export const AMPLIFY = {
  intro: "This is the week everyone posts. Paid goes behind every post that's working within a day.",
  rows: [
    { when: "Jan 5 on", k: "DSP rounds", b: "Hope in person at Spotify and Apple, with the film team along where schedules allow" },
    { when: "Fri Jan 8", k: "Liza's circle", b: "Friends, family and the wider network post on release day, boosted as partnership and Spark ads" },
    { when: "Jan 8 to 10", k: "PH reactors", b: "A round of Philippine reaction channels on the video" },
    { when: "Jan 8 on", k: "The clip swap", b: "Clippers move from found footage to the official video" },
    { when: "Jan 12 on", k: "Comics and action", b: "Todd's fandom and stunt creators, with the craft story" },
  ],
  proof: [
    { v: 114, suffix: "M", label: "\"APT.\" YouTube views in six days, with 400K+ fan TikToks", src: "JoongAng Daily" },
    { v: 1100, prefix: "+", suffix: "%", label: "\"In the Air Tonight\" sales after one reaction video", src: "Rolling Stone" },
  ],
};

export const FILM = {
  intro: "Release week lands next to the Image deal and the Jan 7 Golden Globe event. The video ends on what's coming, and every viewer becomes a film and comic audience.",
  plays: ["Image deal news", "End card: coming soon", "Retarget viewers with the news", "Film and comic audiences"],
};

export const TIERS = [
  { v: "3M", media: "≈$9.4K", h: "Proof of concept", org: 33, ph: 45, us: 22, items: ["Philippines-led flight", "One PH reactor round", "Light U.S. test"] },
  { v: "6M", media: "≈$23.5K", h: "A statement", org: 17, ph: 55, us: 28, items: ["Full YouTube flight in both markets", "Philippines and U.S. in-stream, in-feed and Shorts", "Comic and action audiences in sustain"], rec: true },
  { v: "10M", media: "≈$42.3K", h: "An event", org: 10, ph: 60, us: 30, items: ["Heavier U.S. weight", "Longer flight into the sustain", "Every audience, every day"] },
];

export const TRACKING = {
  rally: [
    { k: "24 hours", v: "1M", b: "Release day" },
    { k: "72 hours", v: "2.5M", b: "End of the weekend" },
    { k: "Day 7", v: "4.5M", b: "Into the sustain" },
    { k: "Jan 18", v: "6M", b: "The wrap" },
  ],
  pills: ["Live CCD report page, updated daily", "Google Ads on the official channel", "Tagged links on every placement", "Spotify and Apple data from Gamma"],
};

export const NEXT = {
  steps: [
    { h: "Start trial reels", b: "Kimmy chops existing footage into 10+ versions each and posts from this week." },
    { h: "Pick the tier", b: "Agree the view goal and who's paying before the holiday quiet. By Mon Dec 14." },
    { h: "Go", b: "Tease from Jan 5, full YouTube flight Friday Jan 8." },
  ],
  need: [
    "Existing footage and video selects for trial reels: Team Liza, this week",
    "Trial reels posting plan: Kimmy, Fri Dec 4",
    "Tier and who's paying: Team Liza, Mon Dec 14",
    "YouTube channel and Google Ads access: Gamma, Mon Dec 14",
    "Meta and Instagram partner access: Team Liza, Mon Dec 14",
    "Todd's high-res cover art, Mon Dec 14",
    "Smart link and premiere link: Gamma, Mon Jan 4",
    "DSP round schedule: Milano, Mon Jan 4",
    "Image deal and trade story timing, as soon as set",
    "TikTok Spark codes, rolling from Jan 5",
  ],
  email: "hello@crowdcontroldigital.com",
};

export const SOURCES = [
  { t: "DataReportal: Digital 2026, The Philippines", u: "https://datareportal.com/reports/digital-2026-philippines" },
  { t: "GMA News: Filipinos lead in video streaming, Digital 2026", u: "https://gmanetwork.com/news/scitech/technology/963273/filipinos-lead-in-online-shopping-video-streaming-global-report/story/" },
  { t: "Pew Research Center: Filipinos in the U.S., May 2025", u: "https://www.pewresearch.org/race-and-ethnicity/fact-sheet/asian-americans-filipinos-in-the-u-s/" },
  { t: "Korea JoongAng Daily: \"APT.\" tops Spotify Global, 114M YouTube views, Oct 2024", u: "https://www.koreajoongangdaily.com/entertainment/rose-and-bruno-mars-apt-tops-spotify-global-chart-hits-114-million-views-on-youtube/12459130" },
  { t: "Rolling Stone: Phil Collins \"In the Air Tonight\" sales after a reaction video, Aug 2020", u: "https://www.rollingstone.com/pro/news/phil-collins-in-air-tonight-sales-1042139/" },
];
