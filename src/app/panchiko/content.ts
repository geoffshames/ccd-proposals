/**
 * Panchiko at the Kia Forum: recommendations for Nettwerk (December 8, 2026).
 * Built from Geoff's Dec 4, 2026 call with Arielle Rubin Dunn and Viraj Patel (Nettwerk),
 * CCD's own work on Miguel's Kia Forum show (Mar 13, 2026), and public tour listings.
 * Every image on this page is AI-generated for this page and labeled; no band photos or key art are used.
 */

export const PASSWORD = "CHIMERA";
const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_38XpmZPtLEvhHvtskUSttPA3nUB";

export const A = {
  hero: `${CDN}/hf_20261208_185916_51268fdf-614c-434f-8703-3d6849056d95.webp`,
  charity: `${CDN}/hf_20261208_185918_17732f20-7065-444c-a725-26a1a6374772.webp`,
  phones: `${CDN}/hf_20261208_185919_5f77aab1-9479-4302-a471-f29aa6d5ab49.webp`,
  merch: `${CDN}/hf_20261208_185920_14556ea5-fab3-490d-8f82-59e1362b0701.webp`,
  screen: `${CDN}/hf_20261208_185920_607ef6f5-0c03-4ac7-8c7a-b5eb0bd883d2.webp`,
  night: `${CDN}/hf_20261208_185917_0468009e-2432-43a7-9815-c3454c6e63f8.webp`,
  wheat: `${CDN}/hf_20261208_185917_6e73d8af-4d7f-4909-8daf-4b9fe59134d0.webp`,
};

export const NAV = [
  { id: "situation", label: "Situation" },
  { id: "lessons", label: "Lessons" },
  { id: "plan", label: "Plan" },
  { id: "show-night", label: "Show Night" },
  { id: "after", label: "After" },
  { id: "channels", label: "Channels" },
  { id: "next", label: "Next" },
];

export const HERO = {
  kicker: "Recommendations / Kia Forum / May 14, 2027",
  title: "Panchiko",
  date: "Prepared for Nettwerk / December 2026",
  line: "The biggest room yet. Let's make it pay twice.",
  sub: "The Forum is pacing well, so this isn't a rescue plan. It's how to turn the January lift into more tickets, more phone numbers and more merch, without asking the band to change a thing on stage.",
  stats: [
    { value: 320, suffix: "K", label: "TikTok creates a month, six months running" },
    { value: 55, suffix: "M", label: "streams a month" },
    { value: 1000, suffix: "", label: "copies of the new album sold direct already" },
  ],
};

export const MARQUEE = ["Kia Forum", "May 14", "Chimera", "Laylo", "SetLive", "Thank You LA", "Forgot Your Merch", "Live Footage", "Ticketmaster", "Owned Audience"];

export const SITUATION = {
  intro:
    "Panchiko plays the Kia Forum on Friday, May 14, 2027, their biggest room to date. Sales are healthy, and the team expects them to sit flat through the holidays and climb in January.",
  cards: [
    { n: "01", img: "hero" as const, big: "May 14", head: "The show", body: "The Forum is the band's biggest room yet, near the end of a spring tour that opens Apr 13 and closes in Mesa the next night." },
    { n: "02", img: "phones" as const, big: "13 to 21", head: "The fans", body: "A young audience that found the band on TikTok. 320K creates a month and about 55M streams a month, all of it real demand." },
    { n: "03", img: "merch" as const, big: "1,000", head: "The merch", body: "Copies of Chimera sold direct before release, and merch lines that run the length of the concourse. Online sales still run through Bandcamp." },
  ],
  facts: [
    { k: "Album", v: "Chimera, out Apr 9 on Nettwerk, four days before the tour opens." },
    { k: "Pacing", v: "Strong on-sale. Irving Plaza night 3 is sold out and night 4 is close." },
    { k: "Tour marketing", v: "Live Nation and High Road run it, with a strong team at High Road." },
    { k: "Already done", v: "Two LA billboards at the album and show announce." },
    { k: "Owned audience", v: "About two years of Laylo signups, plus post-show Laylo blasts and Fanvids clip asks." },
    { k: "The gap", v: "Nothing yet captures new fans from the room. The band won't do stage callouts, so capture has to be passive." },
    { k: "On-site so far", v: "A QR on the backdrop worked in Dallas and missed elsewhere. Screens did better." },
    { k: "Same night", v: "Interpol plays BMO Stadium. Their fans skew 35 and up, so overlap is small." },
  ],
};

export const BANDS = {
  charity: { img: A.charity, kicker: "The origin story", line: "Found in a charity shop. Now playing the Forum.", alt: "A homemade CD in a bin of old CDs in a dim English charity shop" },
  phones: { img: A.phones, kicker: "The opportunity", line: "Every phone in the air is a signup waiting to happen.", alt: "Young fans filming a concert on their phones under red stage light" },
  night: { img: A.night, kicker: "The 48 hours after", line: "The best time to sell them the next show is the night after this one.", alt: "Fans walking out of a round arena at night beside palm trees" },
};

export const LESSONS = {
  intro:
    "We came into Miguel's Kia Forum show in December, after the on-sale, with Live Nation running the tour. It sold out. Here's what carried over and what we'd do differently.",
  stats: [
    { v: 0, text: "Sold out", label: "Miguel at the Kia Forum, Mar 13, 2026" },
    { v: 0, text: "Jan 15", label: "When sales turned upward after a flat holiday stretch" },
    { v: 0, text: "Stage moved", label: "Pushed back to add seats once the lift came" },
    { v: 0, text: "Meta", label: "The channel that sold the most tickets" },
  ],
  rows: [
    { k: "Expect the holiday lull", miguel: "Sales sat flat through December, then turned sharply upward around Jan 15.", panchiko: "Flat sales now are normal. Have creative, audiences and capture ready by early January so the lift gets spent, not chased." },
    { k: "The promoter plan is a floor", miguel: "Live Nation's plan was Meta, Ticketmaster and programmatic. We added TikTok, Snap and street posters, and pushed for more spend whenever returns were strong.", panchiko: "Start by auditing High Road and Live Nation's Forum plan, then add only what's missing." },
    { k: "Time spend to moments", miguel: "Paid bursts lined up with TV performances sold the most tickets, and the last three weeks drew the most clicks.", panchiko: "Line bursts up with each Chimera single, the Apr 9 album and the Apr 13 tour opening." },
    { k: "Live footage wins", miguel: "Video of the live show beat static tour art.", panchiko: "Fan and show footage leads every ad. Tour art comes last." },
    { k: "Ticketmaster converts", miguel: "Promoted ads on Ticketmaster were the second-best seller.", panchiko: "Keep them running through the close." },
    { k: "TikTok paid is for reach", miguel: "TikTok ads built awareness but sold few tickets.", panchiko: "Point TikTok at signups and views, and keep ticket spend on Meta and Ticketmaster. Panchiko's TikTok audience is the band's engine, so test it rather than assume." },
    { k: "Selling out doesn't build a list", miguel: "A sold-out room doesn't hand you the fans. The promoter keeps the buyer data.", panchiko: "Build capture into the Forum from day one: before the show, in the room and after it." },
  ],
};

export const PLAN = {
  intro:
    "Four phases, counted back from May 14. The first is cheap and quiet, the second and third carry the spend, and the last runs for 48 hours after the encore.",
  timeline: [
    { k: "Now", v: "Audit the plan, set up capture", key: false },
    { k: "Jan 15", v: "The usual post-holiday lift", key: true },
    { k: "Apr 9", v: "Chimera out on Nettwerk", key: true },
    { k: "Apr 13", v: "Tour opens in San Antonio", key: false },
    { k: "May 14", v: "Kia Forum", key: true },
    { k: "May 16", v: "The 48-hour window closes", key: false },
  ],
  phases: [
    {
      k: "Set up",
      when: "Now to mid-January",
      items: [
        "Get High Road and Live Nation's Forum plan and spend, so nothing is doubled",
        "Keep paid light: retargeting only until the lift starts",
        "Run a Laylo Forum drop, like a few pairs of tickets or a signed Chimera pressing, for LA signups",
        "Make sure the pixel, Laylo and the store can all be retargeted",
        "Build an ad library from the best fan videos and Fanvids uploads",
      ],
    },
    {
      k: "Spend into the lift",
      when: "Mid-January to Apr 9",
      items: [
        "Meta and Ticketmaster carry tickets, timed to each single and press moment",
        "Test TikTok and Snap for Laylo signups and video views",
        "Live and fan footage first, the origin story as the hook for new fans",
        "Street posters in the LA neighborhoods where the fans are",
        "Album pre-order and bundle ads to the Laylo list and past buyers",
      ],
    },
    {
      k: "Close strong",
      when: "Apr 9 to May 14",
      items: [
        "A closing flight for the last three weeks, cut from the tour's first shows",
        "Watch sales daily and push spend while returns hold",
        "Capture at earlier tour stops, then retarget LA-area fans",
        "Merch pre-order with pickup at the Forum to shorten the line",
      ],
    },
    {
      k: "Show night and after",
      when: "May 14 to May 16",
      items: [
        "Signups on the screens, merch menus and signage, no callouts needed",
        "\"Thank you LA\" ads with a Laylo signup for 48 hours",
        "\"Forgot your merch\" ads the next day",
        "Best clips recut for the remaining dates and the next LA on-sale",
      ],
    },
  ],
  note: "Paid ads target 18 and over, or broad audiences, in line with each platform's rules for younger users. Fans under 18 are reached through organic content, creators and Laylo.",
};

export const SHOW_NIGHT = {
  intro: "The band won't do stage callouts, so every signup in the room has to come from something fans see, scan or buy.",
  tactics: [
    { img: "screen" as const, tag: "On the screens", h: "SetLive on the video walls", b: "Laylo's SetLive lets anyone in the building sign up by phone. Run it on the screens between sets and during changeovers, where it worked better than the backdrop.", foot: "Phone numbers from people who were there" },
    { img: "merch" as const, tag: "At the merch stand", h: "Pre-order and pickup", b: "Sell the Forum merch ahead and let fans pick it up at the venue. Shorter lines, and every buyer's details land in the store, not just the stand's till.", foot: "Buyers you can reach again" },
    { img: "phones" as const, tag: "In the crowd", h: "Fan clips, on purpose", b: "Keep the Fanvids ask, and add a clip uploader if they want a bigger push. The best clips become the next ads.", foot: "Free creative for the rest of the tour" },
  ],
};

export const AFTER = {
  intro: "Fans are most willing to act in the day or two after a great show. We'd work that window hard.",
  tactics: [
    { img: "night" as const, tag: "Next morning", h: "Thank you LA", b: "48 hours of thank-you ads with a Laylo signup, aimed at people who were near the venue or engaged that night. We've seen these collect phone numbers at a low cost per signup.", foot: "A stronger next on-sale" },
    { img: "merch" as const, tag: "Next day", h: "Forgot your merch?", b: "A small discount for fans who skipped the line or didn't want to carry a shirt all night. We've seen a big lift from this one.", foot: "Same-week merch revenue" },
    { img: "wheat" as const, tag: "Next week", h: "Clips into the next run", b: "Recut the best fan and show clips into ads for Mesa the next night and the next LA announce.", foot: "Creative that's already proven" },
  ],
};

export const CHANNELS = {
  intro: "Where each channel earns its place, and when it runs.",
  rows: [
    { c: "Meta", role: "Ticket sales and retargeting", when: "Light now, heavy from mid-January, closing flight in the last three weeks" },
    { c: "Ticketmaster promoted", role: "High-intent ticket buyers", when: "From mid-January through show day" },
    { c: "TikTok", role: "Reach and Laylo signups, tested for tickets", when: "Around each single and the album" },
    { c: "Snap", role: "Reach with the youngest fans", when: "Test from mid-January" },
    { c: "Street posters", role: "Local presence in LA", when: "Album weeks into the close" },
    { c: "Laylo and SetLive", role: "Owned audience: phone numbers and email", when: "Always on, with drops and show-night capture" },
    { c: "Merch store", role: "Pre-orders, pickup and next-day offers", when: "Album weeks, show night and after" },
  ],
};

export const MODES = [
  {
    k: "Option A",
    h: "Supplemental",
    b: "We audit Live Nation and High Road's Forum plan, then add the media, capture and post-show work it doesn't cover.",
    items: ["Plan audit and gaps", "Supplemental paid and street posters", "Show-night capture and the 48 hours after"],
  },
  {
    k: "Option B",
    h: "Own the Forum",
    b: "We act as the Forum's marketing team alongside management: every promoter call, every ad, every report, start to finish.",
    items: ["Everything in Option A", "Promoter coordination and daily pacing", "Weekly reporting on our Tour Control dashboard"],
  },
];

export const WHY = {
  intro:
    "A full-service agency for music, live events and entertainment. We started in touring, inside a booking agency, and tour marketing is still the core of what we do.",
  points: [
    { h: "Touring first", b: "Fourteen years marketing tours for artists, promoters, venues and festivals, from club runs to arenas." },
    { h: "Laylo's first agency", b: "We were Laylo's first agency partner, and they built their agency program with us." },
    { h: "Tour Control", b: "Our dashboard shows spend, pace and cost per ticket for every show, every week." },
    { h: "Creative at tour speed", b: "Fan footage, live clips and AI-assisted production, cut for every audience and moment." },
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
    "Out of home and experiential",
    "Analytics and reporting",
  ],
  events: ["Live Nation", "AEG Presents", "Insomniac Events", "Brooklyn Mirage", "Avant Gardner", "Vibra Urbana"],
  artists: ["Miguel", "Marshmello", "Illenium", "Excision", "Kygo", "Imagine Dragons", "Travis Scott", "Snoop Dogg"],
  labels: ["Sony Music", "Universal Music Group", "Warner Music Group", "CAA", "United Talent Agency", "Wasserman"],
};

export const NEXT = {
  email: "hello@crowdcontroldigital.com",
  line: "We'd love to walk Arielle, Viraj and the High Road team through this, and hear what's already planned for the Forum.",
  steps: [
    { h: "Walk-through", b: "Thirty minutes on this page with Nettwerk and management." },
    { h: "Plan audit", b: "We review High Road and Live Nation's Forum plan and mark the gaps." },
    { h: "Set up before January", b: "Capture, tracking and the ad library in place before the lift starts." },
  ],
  need: [
    "The current Forum plan and spend, by channel",
    "Forum tickets sold to date, and the room setup",
    "Access to the band's Laylo account",
    "Whether ticket buyer data can be used for retargeting",
    "Who the new merch company is, and where the store will live",
    "Whether the band will film content on the road",
  ],
};

export const SOURCES = [
  "Call with Arielle Rubin Dunn and Viraj Patel (Nettwerk), December 4, 2026: pacing, demand figures, Laylo, on-site capture, merch and the Interpol date",
  "TicketNews, Panchiko Kia Forum on-sale listing, October 2026: show date May 14, 2027",
  "Dead Set Live, Panchiko 2027 US tour announcement: Chimera out April 9 on Nettwerk, tour April 13 to May 15",
  "Crowd Control Digital campaign records for Miguel at the Kia Forum, March 13, 2026",
];

export const PULLED =
  "Prepared December 8, 2026. Panchiko figures are the ones Nettwerk shared on our December 4 call. Every image on this page was generated with AI for this page and is directional only; no band photos, show footage or key art are used.";
