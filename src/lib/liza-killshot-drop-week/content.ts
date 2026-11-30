/**
 * Liza Soberano KILLSHOT: chapter 03, the drop-week paid plan (Dec 1 to Dec 14, 2026).
 * Reuses chapter 02's example creative (AI-generated, Higgsfield CDN), labeled as directional.
 * Media estimates use the ~$3K per 1M blended YouTube views figure (2/3 PH, 1/3 U.S.) from the Oct 27 call.
 */

import { A as A2 } from "@/lib/liza-killshot-launch/content";

export const A = A2;

export const PASSWORD = "HOPE";

export const NAV = [
  { id: "week", label: "The Week" },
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
  kicker: "Drop week / The paid plan",
  title: "KILLSHOT",
  line: "Ten days. One video.",
  sub: "The paid plan for Friday's premiere, from the tease to the last day before the industry goes quiet.",
  stats: [
    { value: 18, suffix: "M+", label: "Instagram followers" },
    { value: 59.6, decimals: 1, suffix: "M", label: "Adults YouTube ads reach in the Philippines" },
    { value: 4.6, decimals: 1, suffix: "M", label: "Filipino Americans in the U.S." },
  ],
  date: "December 2026",
};

export const MARQUEE = ["Tease Dec 1", "Premiere Dec 4", "Sustain Dec 8", "Wrap Dec 14", "YouTube first", "Shot on 35mm", "Drawn by hand", "Philippines + U.S."];

export const MOMENTS = [
  { n: "01", when: "Tue Dec 1", head: "The tease", body: "Todd's cover art, the countdown and teaser cuts pointing at the premiere.", goal: "Notify" },
  { n: "02", when: "Fri Dec 4", head: "The premiere", body: "The video goes live and the heaviest flight starts the same minute.", goal: "Views" },
  { n: "03", when: "Tue Dec 8", head: "The sustain", body: "Scale what works, tell the craft story and point to the Killer Queens news.", goal: "Momentum" },
  { n: "04", when: "Mon Dec 14", head: "The wrap", body: "Final numbers before the industry goes dark on Dec 15.", goal: "Proof" },
];

/** Timeline: day offsets from Dec 1 across a 16-day window. */
export const TIMELINE = {
  days: 16,
  marks: [
    { d: 0, k: "Tease", sub: "Dec 1", kind: "on", pos: "up" },
    { d: 3, k: "Premiere", sub: "Dec 4", kind: "on", pos: "down" },
    { d: 7, k: "Sustain", sub: "Dec 8", kind: "ghost", pos: "up" },
    { d: 13, k: "Wrap", sub: "Dec 14", kind: "on", pos: "up" },
  ],
  hold: { from: 14, to: 16, k: "Industry dark", sub: "Dec 15 on" },
  ticks: ["Dec 1", "Dec 5", "Dec 9", "Dec 13", "Dec 17"],
  why: [
    { k: "After Cyber Monday", v: "Ad prices fall back from the Black Friday spike" },
    { k: "Friday premiere", v: "A full weekend of viewing in the Philippines and the U.S." },
    { k: "Ten days", v: "Every dollar lands before the industry goes dark" },
  ],
};

export const LEVERS = [
  { k: "YouTube", items: ["In-stream", "In-feed", "Shorts"] },
  { k: "Meta", items: ["Reels to YouTube", "PH Facebook reach", "Partnership ads"] },
  { k: "TikTok", items: ["Spark Ads", "Friends' posts", "The clip swap"] },
  { k: "Friends", items: ["Liza's circle", "PH creators", "Comic and action"] },
  { k: "Retarget", items: ["Teaser viewers", "Partial watchers", "Next single pool"] },
];

export const PHASES = [
  { k: "Tease", when: "Dec 1 to 3", share: 15, items: ["Cover art reveal when Todd's file lands", "6 to 10 second teaser cuts on Reels and TikTok", "Premiere page and notify-me", "Every teaser view goes into a retargeting pool"] },
  { k: "Premiere", when: "Dec 4 to 7", share: 50, items: ["YouTube flight live the minute the video is", "Vertical cuts sending people to YouTube", "Friends' and creators' posts boosted as they land", "Daily read on cost per view and retention"] },
  { k: "Sustain", when: "Dec 8 to 14", share: 35, items: ["Scale the best cuts, retarget partial watchers", "Craft story: 35mm, drawn by hand, no AI", "Comic and action audiences", "Drive to the Killer Queens trade story", "Wound down by Dec 14"] },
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
  platforms: [
    { k: "YouTube", v: 60 },
    { k: "Meta", v: 25 },
    { k: "TikTok", v: 15 },
  ],
  rules: ["Every dollar points at the video", "Money moves daily to what works", "Paid only behind official footage", "No weapons in paid frames", "Wrapped by Dec 14"],
  cpm: { label: "Rise in median Meta CPMs from the fall baseline to Black Friday week 2025", src: "PPC Land" },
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
  { k: "Copy", h: "Captions", b: "On everything, with Taglish variants for the Philippines" },
];

export const CREATIVE = {
  phones: [
    { k: "Teaser cut", fmt: "Tease / 9:16", vid: A2.actionVid, poster: A2.actionPoster },
    { k: "The swap", fmt: "Clipping / from Dec 4", vid: A2.rooftopVid, poster: A2.rooftopPoster },
    { k: "Out-now feed ad", fmt: "Meta / 4:5", img: A2.metaAd },
    { k: "Liza said KILLSHOT??", fmt: "PH creators", img: A2.ph },
  ],
};

export const AMPLIFY = {
  intro: "This is the week everyone posts. Paid goes behind every post that's working within a day.",
  rows: [
    { when: "Fri Dec 4", k: "Liza's circle", b: "Friends, family and the wider network post on premiere day, boosted as partnership and Spark ads" },
    { when: "Dec 4 to 6", k: "PH reactors", b: "A round of Philippine reaction channels on the video" },
    { when: "Dec 4 on", k: "The clip swap", b: "Clippers move from found footage to the official video" },
    { when: "Dec 8 on", k: "Comics and action", b: "Todd's fandom and stunt creators, with the craft story" },
  ],
  proof: [
    { v: 114, suffix: "M", label: "\"APT.\" YouTube views in six days, with 400K+ fan TikToks", src: "JoongAng Daily" },
    { v: 1100, prefix: "+", suffix: "%", label: "\"In the Air Tonight\" sales after one reaction video", src: "Rolling Stone" },
  ],
};

export const FILM = {
  intro: "The video ends on what's coming. The Killer Queens trade story turns every viewer into a film audience.",
  plays: ["End card: coming soon", "Link to the trade story", "Retarget viewers with the news", "Film and comic audiences"],
};

export const TIERS = [
  { v: "3M", media: "≈$10K", split: "YouTube $6K / Meta $2.5K / TikTok $1.5K", h: "Proof of concept", org: 33, ph: 45, us: 22, items: ["Philippines-led flight", "One PH reactor round", "Light U.S. test"] },
  { v: "6M", media: "≈$25K", split: "YouTube $15K / Meta $6.25K / TikTok $3.75K", h: "A statement", org: 17, ph: 55, us: 28, items: ["Full YouTube flight in both markets", "Meta and TikTok behind every working post", "Comic and action audiences in sustain"], rec: true },
  { v: "10M", media: "≈$45K", split: "YouTube $27K / Meta $11.25K / TikTok $6.75K", h: "An event", org: 10, ph: 60, us: 30, items: ["Heavier U.S. weight", "Paid behind a tier-one reaction", "Every audience, every day"] },
];

export const TRACKING = {
  rally: [
    { k: "24 hours", v: "1M", b: "Premiere day" },
    { k: "72 hours", v: "2.5M", b: "End of the weekend" },
    { k: "Day 7", v: "4.5M", b: "Into the sustain" },
    { k: "Dec 14", v: "6M", b: "The wrap" },
  ],
  pills: ["Live CCD report page, updated daily", "Google Ads on the official channel", "Tagged links on every placement", "Spotify and Apple data from Gamma"],
};

export const NEXT = {
  steps: [
    { h: "Pick the tier", b: "Agree the view goal, the media behind it and who's paying. By Tue Dec 1." },
    { h: "Open the doors", b: "Ad access, the premiere link and the final file. By Wed Dec 2." },
    { h: "Go", b: "Tease live as soon as the cover art lands, full flight Friday Dec 4." },
  ],
  need: [
    "Tier and who's paying: Team Liza, Tue Dec 1",
    "YouTube channel and Google Ads access: Gamma, Tue Dec 1",
    "Meta and Instagram partner access: Team Liza, Tue Dec 1",
    "Todd's high-res cover art, Tue Dec 1",
    "Smart link for the single: Gamma, Tue Dec 1",
    "Final video and raw selects for cutdowns, Wed Dec 2",
    "Premiere time and YouTube link: Gamma, Wed Dec 2",
    "Posting calendar for Liza, Gamma and friends, Wed Dec 2",
    "TikTok Spark codes, rolling from Dec 1",
    "Trade story date and link, as soon as set",
  ],
  email: "hello@crowdcontroldigital.com",
};

export const SOURCES = [
  { t: "DataReportal: Digital 2026, The Philippines", u: "https://datareportal.com/reports/digital-2026-philippines" },
  { t: "GMA News: Filipinos lead in video streaming, Digital 2026", u: "https://gmanetwork.com/news/scitech/technology/963273/filipinos-lead-in-online-shopping-video-streaming-global-report/story/" },
  { t: "Pew Research Center: Filipinos in the U.S., May 2025", u: "https://www.pewresearch.org/race-and-ethnicity/fact-sheet/asian-americans-filipinos-in-the-u-s/" },
  { t: "PPC Land: Black Friday week 2025 Meta CPMs (Billy Grace vendor data), Dec 2025", u: "https://ppc.land/cost-per-order-drops-18-in-2025-black-friday-week-billy-grace-finds/" },
  { t: "Korea JoongAng Daily: \"APT.\" tops Spotify Global, 114M YouTube views, Oct 2024", u: "https://www.koreajoongangdaily.com/entertainment/rose-and-bruno-mars-apt-tops-spotify-global-chart-hits-114-million-views-on-youtube/12459130" },
  { t: "Rolling Stone: Phil Collins \"In the Air Tonight\" sales after a reaction video, Aug 2020", u: "https://www.rollingstone.com/pro/news/phil-collins-in-air-tonight-sales-1042139/" },
];
