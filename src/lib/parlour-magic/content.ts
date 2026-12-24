/**
 * PARLOUR MAGIC: social media audit and proposal (Crowd Control Digital).
 * Figures pulled December 23, 2026. Contains unreleased album details: import only from
 * server code (page.tsx) and pass to the client as props, so nothing ships before the gate.
 */
import type { Teardown } from "./types";

const IG = (id: string) => `https://www.instagram.com/reel/${id}/`;
const IGP = (id: string) => `https://www.instagram.com/p/${id}/`;

export const CONTENT = {
  nav: [
    { id: "summary", label: "Summary" },
    { id: "social", label: "Social" },
    { id: "peers", label: "Peers" },
    { id: "fans", label: "Fans" },
    { id: "video", label: "Video" },
    { id: "direction", label: "Direction" },
    { id: "shoots", label: "Shoots" },
    { id: "plan", label: "Plan" },
    { id: "creative", label: "Creative" },
    { id: "pricing", label: "Pricing" },
    { id: "team", label: "Team" },
    { id: "next", label: "Next" },
  ],

  hero: {
    kicker: "Prepared for Luc, Melissa and Zac",
    title: "PARLOUR MAGIC",
    line: "Social Media Audit and Proposal",
    sub: "Where the channels stand, what to film on January 2 and 3, and how we would run social through the album and the tour.",
    body: "We went through every public post on Instagram, TikTok and YouTube, eight acts from your fans-of list, 233 fan comments and the full plan for Super Night Paradise. The short version: the world is already built and the fans who find it talk back. It needs someone posting it every week.",
    stats: [
      { value: 28, label: "Instagram posts in 2026, in a year with an album and a coast-to-coast tour" },
      { value: 2670, label: "median plays on the last 11 Reels, against 23,338 followers" },
      { value: 11763, label: "Spotify followers, 3.6 times the count in January 2024" },
    ],
    date: "Audit date: December 23, 2026",
    credit: "Photography: Parlour Magic press selects",
  },

  summary: {
    intro: "Luc's goal is 250 tickets in 30 US cities. That is 7,500 people who care enough to leave the house, and Spotify already counts 24,071 monthly listeners in the US. The job for social is to turn listeners who like a song into fans who know the band, city by city. The album gives us the way in: a DJ who vanished, and a singer who would rather look for him than talk about himself.",
    items: [
      { n: "01", to: "social", head: "The big TikTok numbers look like paid reach", body: "13 TikToks from July 2024 to early January 2026 drew a median 33,400 plays and 10 comments between them. Since June, organic posts draw a median 167." },
      { n: "02", to: "peers", head: "Fans respond. Not enough people see it", body: "Last of nine acts on Reel plays per follower, but mid-table on comments per follower, ahead of Radio Free Alice and Panchiko. The interest is there and the reach is not." },
      { n: "03", to: "fans", head: "Story beats announcement", body: "The two most commented posts of 2026 are a photographer's story about a hotel room and a 14-second Kokoro TV clip. Neither one says out now." },
      { n: "04", to: "video", head: "The best idea lasted under a second", body: "A MISSING poster for Maxwell House flashes by in the September trailer. It is the strongest hook on the account, and no post has picked it up since." },
      { n: "05", to: "shoots", head: "January 2 and 3 can fill six weeks", body: "Two days with the band, planned around 30 posts, cover the announcement, the on-sale and the run to The Vertigo." },
      { n: "06", to: "pricing", head: "$3,500 a month, one team", body: "Management, editing, posting, replies and shoot direction. Camera crew is quoted separately, before you commit." },
    ],
  },

  social: {
    intro: "28 Instagram posts, 33 TikToks and a run of YouTube uploads in 2026. The look is consistently strong. The gaps are rhythm, first frames and telling people what they are hearing.",
    channels: [
      { name: "Instagram", handle: "@parlour.magic", followers: "23,338", last: "Dec 18, 2026", state: "Home base. An estimated 72% of followers are in the US, led by Los Angeles and New York. No posts in February, April or November." },
      { name: "TikTok", handle: "@parlour.magic", followers: "2,210", last: "Dec 22, 2026", state: "17 posts in June, then a drop to a handful a month. Organic posts since June draw a median 167 plays." },
      { name: "YouTube", handle: "@PARLOURMAGIC", followers: "79,100", last: "Dec 4, 2026", state: "The biggest following on any channel. Outside the official videos, 2026 uploads draw 267 to 4,114 views." },
      { name: "Spotify", handle: "Parlour Magic", followers: "11,763", last: "Halo, Dec 4", state: "54,445 monthly listeners, down from 129,785 at the end of June. Followers have grown nearly every month since early 2024." },
    ],
    cadence: {
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      ig: [2, 0, 1, 0, 1, 7, 1, 2, 6, 4, 0, 4],
      tt: [2, 0, 0, 0, 0, 17, 4, 1, 4, 1, 0, 4],
      note: "The posting follows the releases, then stops. June had 24 posts across both channels. The August leg of the tour had 3. The shows were the best content opportunity of the year, and most of the cities never saw themselves on the feed.",
    },
    paid: {
      before: { v: "611,500", l: "plays across 13 TikToks, July 2024 to early January 2026, with 10 comments between them" },
      after: { v: "6,128", l: "plays across 28 organic TikToks since June 9, 2026, with 12 comments between them" },
      note: "The earlier numbers read as paid reach: huge plays, almost no reaction. Spotify followers kept climbing through the same period, so the awareness was worth having. What has been missing is the organic layer underneath, so people who saw an ad land on a feed that gives them a reason to stay. We will supply Hayley's team at Sonet with that content, plus a weekly note on which posts earned a push.",
    },
    top: [
      { href: IG("DdWxAzYxGee"), img: "DdWxAzYxGee", who: "Instagram Reel, Sep 16", metric: "17 comments", note: "Kokoro TV teaser, no caption" },
      { href: IGP("DZaHJyQO5qP"), img: "DZaHJyQO5qP", who: "Instagram, Jun 10", metric: "17 comments", note: "Greg Girard on taking the photo behind The Embassy" },
      { href: IG("Ddl9KX6urhb"), img: "Ddl9KX6urhb", who: "Instagram Reel, Sep 22", metric: "15 comments", note: "Japanese Bonus Track trailer, the first look at the search" },
      { href: IG("DZ_ZwVKOx7j"), img: "DZ_ZwVKOx7j", who: "Instagram Reel, Jun 25", metric: "14 comments", note: "Camcorder footage from Flux Studios" },
    ],
    low: [
      { href: IG("Dgx4Q74RxBR"), img: "Dgx4Q74RxBR", who: "Instagram Reel, Dec 10", metric: "895 plays", note: "January 1 show promo" },
      { href: IG("Dd4A4ziRlUc"), img: "Dd4A4ziRlUc", who: "Instagram Reel, Sep 29", metric: "1,217 plays", note: "Japanese Bonus Track, out now" },
      { href: IG("Dg-nL_wxeaZ"), img: "Dg-nL_wxeaZ", who: "Instagram Reel, Dec 15", metric: "1,375 plays", note: "26-second walk filmed from behind" },
      { href: IG("Dgh3uTSxliq"), img: "Dgh3uTSxliq", who: "Instagram Reel, Dec 4", metric: "2,077 plays", note: "Halo, new song out now" },
    ],
    girard: "On TikTok the Greg Girard story drew 876 plays, 4.5 times the June organic median, with nothing but photos and text. One fan left the brief on the Instagram version: \"More stories with your posts, please!\"",
  },

  peers: {
    intro: "Eight acts from Zac's fans-of list, from Small Black at 13,475 followers to Panchiko at 423,639. We compared every Reel on their profiles since June 23, 2026, the same window as yours.",
    rows: [
      { k: "Choir Boy", f: 40399, plays: 27180, ppf: 0.67, cpk: 1.14, n: 8 },
      { k: "Panchiko", f: 423639, plays: 246722, ppf: 0.58, cpk: 0.14, n: 7 },
      { k: "Radio Free Alice", f: 42399, plays: 23726, ppf: 0.56, cpk: 0.25, n: 30 },
      { k: "Small Black", f: 13475, plays: 6071, ppf: 0.45, cpk: 1.89, n: 2 },
      { k: "Nation of Language", f: 68102, plays: 30439, ppf: 0.45, cpk: 0.57, n: 9 },
      { k: "Black Marble", f: 37473, plays: 15075, ppf: 0.4, cpk: 0.37, n: 11 },
      { k: "Neon Indian (Alan Palomo)", f: 48297, plays: 16025, ppf: 0.33, cpk: 0.24, n: 4 },
      { k: "Cannons", f: 232432, plays: 63985, ppf: 0.28, cpk: 0.4, n: 27 },
      { k: "Parlour Magic", f: 23338, plays: 2670, ppf: 0.11, cpk: 0.3, n: 11, self: true },
    ],
    metrics: [
      { id: "ppf", k: "Plays per follower", note: "Median Reel plays divided by followers.", d: 2 },
      { id: "cpk", k: "Comments per 1,000 followers", note: "Median comments per Reel, per 1,000 followers.", d: 2 },
      { id: "plays", k: "Median Reel plays", note: "Median plays per Reel.", d: 0 },
      { id: "f", k: "Followers", note: "Instagram followers.", d: 0 },
    ],
    note: "Reels since June 23, 2026, including collaborations on each profile. Small Black and Neon Indian posted fewer than five, so read those two loosely.",
    breakouts: [
      { href: IG("DcL4tiZhAgK"), img: "DcL4tiZhAgK", who: "Black Marble", metric: "53,015 plays", note: "Payphone, diner, tunnel. No talking", x: "3.6x their median" },
      { href: IG("DXho0X8jyxz"), img: "DXho0X8jyxz", who: "Black Marble", metric: "35,033 plays", note: "A made-up music history mystery, told in text", x: "2.4x their median" },
      { href: IG("Cx6CT7CPSDs"), img: "Cx6CT7CPSDs", who: "Choir Boy", metric: "131,764 plays", note: "Lo-fi public access horror character", x: "4.5x their median" },
      { href: IG("DfiNpIoCgXx"), img: "DfiNpIoCgXx", who: "Panchiko", metric: "8,309,107 plays", note: "The sign, the band, then faces in the crowd", x: "53.8x their median" },
    ],
    patterns: [
      { h: "A world in frame one", b: "Black Marble opens on a face and a name, then a payphone. You know where you are before the song starts." },
      { h: "A question worth answering", b: "Black Marble posted a deadpan history of a German dental student and the birth of hypnagogic pop, and it ran at 2.4 times their median. Maxwell House is a better story." },
      { h: "Characters, not confessions", b: "Choir Boy's vampire reel is a singer in costume on public access video. Personality with no talking-head clip in sight." },
      { h: "The crowd on camera", b: "Panchiko's biggest Reel cuts from the sign to the band to people losing it. It sells the next ticket better than a poster." },
    ],
  },

  fans: {
    intro: "233 public comments on Instagram, read one by one. Some come from friends and collaborators, which is normal at this size. The rest ask for three things: come to my city, tell me what this song is, and give me more of the story.",
    themes: [
      { h: "They ask for cities", b: "Pittsburgh, Tucson, San Diego, Chicago, Portland, Toronto, South Florida. Every one is a real person in a market you could play." },
      { h: "They ask what the song is", b: "Three separate comments ask for a title on videos that never put it on screen. That is a listener at the door." },
      { h: "They already play along", b: "Commenters report sightings of the man you are looking for, in character, without being asked." },
    ],
    quotes: [
      { q: "i think i know who you're looking for. spotted him coming out of a free information center in Kabukicho.", w: "Instagram, October 3", href: IGP("DeCLBbVkRoI") },
      { q: "Heard a demo of this in the back of my uber headed to a club in chonqing", w: "Instagram, December 4", href: IG("Dgh3uTSxliq") },
      { q: "Got the ad for this, happy I did! Subbed, new fan!", w: "Instagram, January 16", href: IG("DTkv9i0jlt0") },
      { q: "Been listening since fluid neon and I can't believe I still haven't caught you guys live.", w: "Instagram, June 25", href: IG("DZ_ZwVKOx7j") },
      { q: "More stories with your posts, please!", w: "Instagram, June 10", href: IGP("DZaHJyQO5qP") },
      { q: "Any chance of a reprint of The Embassy?", w: "Instagram, September 22", href: IG("Ddl9KX6urhb") },
    ],
    cities: {
      title: "Where the audience already is",
      note: "Estimated Instagram followers by US city, Chartmetric, December 2026.",
      rows: [
        { k: "Los Angeles", v: 6617, p: true }, { k: "New York", v: 4637, p: true }, { k: "Chicago", v: 1386, p: true }, { k: "San Diego", v: 1086, p: true },
        { k: "Houston", v: 531, p: false }, { k: "Austin", v: 501, p: false }, { k: "Philadelphia", v: 452, p: false }, { k: "Atlanta", v: 451, p: true },
        { k: "Seattle", v: 345, p: false }, { k: "Denver", v: 311, p: true }, { k: "Boston", v: 307, p: false }, { k: "Phoenix", v: 302, p: true },
      ],
      read: "Houston, Austin, Seattle and Boston all show a following and were not on the 2026 tour recap. Seattle and Dallas are also in your top ten Spotify cities worldwide. Worth a look while the 2027 routing is open.",
    },
  },

  video: {
    intro: "We ran 34 videos through video AI: 20 of yours and 14 from the peer set, then checked the key frames by hand. The craft holds up against anyone on the list. Four small habits are costing you viewers.",
    findings: [
      { v: "4 of 19", h: "Reels open on black", b: "Half a second to four seconds of black or a dark title card. In a feed, that is where people leave. The Flux Studios Reel holds a dark title card for four seconds before anyone appears." },
      { v: "0:15", h: "is where the hook sits", b: "The trailer for Japanese Bonus Track reaches the MISSING poster 15 seconds in and shows it for under a second. It should be the first frame." },
      { v: "3 asks", h: "for a song title", b: "Lyrics are captioned, titles usually are not. Every video should name the song on screen while it plays." },
      { v: "The phone", h: "is the signature", b: "Luc singing Operator into a red handset is instantly recognizable, needs no explanation and carries from the last album to this one." },
    ],
    list: [
      { href: IG("DZnP1cRukl3"), img: "DZnP1cRukl3", who: "Operator, live at Flux", metric: "23,932 plays", note: "The telephone performance" },
      { href: IG("Ddl9KX6urhb"), img: "Ddl9KX6urhb", who: "Japanese Bonus Track trailer", metric: "14,877 plays", note: "Kokoro TV and the MISSING poster" },
      { href: IG("Da3GcnCuzst"), img: "Da3GcnCuzst", who: "Watching the Dailies, live", metric: "4,570 plays", note: "Baby's All Right" },
      { href: IG("Dg-nL_wxeaZ"), img: "Dg-nL_wxeaZ", who: "I saw the end go down", metric: "1,375 plays", note: "The alley walk" },
    ],
  },

  direction: {
    intro: "Super Night Paradise comes with a story most bands would pay for. Maxwell House ruled a hotel residency in the 1980s, disappeared, and has finally turned up with a finished record. The feed becomes the search. Luc stays third person, shadowy and mysterious, and that is now what makes people stop.",
    position: { pre: "Everyone is looking for ", em: "Maxwell House", post: ".", b: "Mystery usually costs attention because there is nothing to do with it. A search gives people a job. They can spot a clue, report a sighting, argue about it and come to the show to find out more. Luc never has to explain himself. He just has to keep looking." },
    parts: [
      { r: "The hook", k: "The search", b: "Clues, sightings, flyers and broadcasts. It pulls in people who have never heard a note." },
      { r: "The proof", k: "The band", b: "Rehearsal, synths, the phone, the room. It shows the people and the skill behind the myth." },
      { r: "The payoff", k: "The show", b: "Every city gets its own clips, and every thread leads to a night you can buy a ticket for." },
    ],
    rules: [
      { h: "Luc won't talk to the camera", b: "He sings, performs, acts and looks down the lens. Anything spoken is on-screen text, a Kokoro TV voice or a conversation he is not facing us for." },
      { h: "Luc won't dance", b: "Movement comes from the camera, the lights and the band." },
      { h: "Give before asking", b: "No pre-save push on singles. One for the album. Every ask comes attached to something worth having: a clip, a clue, a story." },
      { h: "No daily lip-sync", b: "Each performance is filmed for its own idea. The same take never runs twice with a new caption." },
      { h: "Nothing posts to fill a slot", b: "Up to five a week. If only three are good, three go out." },
      { h: "An influence, not a costume", b: "CRTs, camcorders and floppy disks are tools for the story. The record is from now, and the feed should feel that way too." },
    ],
    series: [
      { h: "The Search", b: "One new lead a week on Maxwell House. A flyer, a tape, a phone message, a fan sighting pinned to the top of the comments." },
      { h: "One Take on the Phone", b: "Luc, the handset, one song, no cuts. One for every single, so the fourth feels like an event." },
      { h: "The Machine", b: "One synth, one sound, one line of text. The studio at Flux holds instruments people travel to see." },
      { h: "The Room", b: "A song live, cut for the city it was played in, with the crowd in the edit and the next date at the end." },
      { h: "Off Air", b: "Luc answers a question from someone behind the camera while he patches a synth or packs a case. He never faces the lens. This one is Luc's call." },
    ],
    platforms: [
      { k: "Instagram", r: "Home", b: "Up to five posts a week, Stories on show days, and replies to every real comment." },
      { k: "TikTok", r: "Discovery", b: "The same edits, rebuilt with TikTok captions and text. The Search and The Machine lead here." },
      { k: "YouTube", r: "The archive", b: "Shorts from every edit, pointed at the official videos, for the 79,100 people already subscribed." },
      { k: "Facebook", r: "Local", b: "Cross-posted, with show dates and event replies." },
    ],
  },

  shoots: {
    intro: "Two locations are booked, and the January 1 show at Elsewhere happens the night before. This is how we would spend the time so you leave with six weeks of posts, plus material for the ads team. Our direction, shot list and run of day are included in the retainer.",
    days: [
      {
        day: "Friday, January 1", place: "Elsewhere, Brooklyn", when: "Optional: one camera at the show", goal: "The crowd, while there is one",
        blocks: [
          { t: "Soundcheck", b: "The empty room, line check, and the setlist being written." },
          { t: "The set", b: "Two songs from the front, one from the side of the stage, one facing the crowd." },
          { t: "After", b: "The merch table, the load-out and the street. If people came from another city, get the city." },
        ],
      },
      {
        day: "Saturday, January 2", place: "Baby's All Right", when: "11:00 AM to 3:00 PM", goal: "The band as a band",
        blocks: [
          { t: "11:00", b: "Load-in with cameras already rolling. Nobody performs. We want hands, cables and the first joke of the day." },
          { t: "11:45", b: "Blockudoku, full band, four passes: wide, Luc close, each player's hands, then one from the floor." },
          { t: "1:00", b: "One verse and chorus each of The Vertigo, (The Only) Normal Person and Distance. New jacket or light for each, so they look like separate days." },
          { t: "2:15", b: "The rehearsal block. The band works on a section that is not finished yet, and we stay out of the way." },
          { t: "2:45", b: "Luc alone on the stage with the house lights on." },
        ],
      },
      {
        day: "Sunday, January 3", place: "Be Electric", when: "Six-hour block", goal: "The world of the record",
        blocks: [
          { t: "Hour 1", b: "CRT wall. One Take on the Phone for all four singles, back to back." },
          { t: "Hour 3", b: "Kokoro TV. A field reporter follows up on the September broadcast, Maxwell House sightings are read out, and Off Air is filmed if Luc is up for it." },
          { t: "Hour 4", b: "The object table: the yellow floppy, the hard drive with the track list, tapes, flyers, the phone. Macro shots for a month of clues." },
          { t: "Hour 5", b: "Silhouettes and walk-ins for titles, story frames and ad cutdowns." },
          { t: "Last 30 minutes", b: "Anything Luc wants to try." },
        ],
      },
    ],
    moment: { h: "The rehearsal moment we would wait for", b: "The first time a part works. The band has gone round it three times, it locks, and somebody looks up. Then we keep rolling for ten seconds after the song stops. A performance video cuts that part. Fans will watch it on repeat, because it is the one moment that shows who these people are to each other." },
    questions: {
      h: "What we would ask Luc",
      note: "Asked from behind the camera, while he is doing something else.",
      items: [
        "Who was the first person to say the name Maxwell House to you?",
        "Which song on the drive did you play first, and how long before you played it again?",
        "What does singing into a phone let you do that a microphone doesn't?",
        "You cut the first song you wrote for The Embassy. What did this record have to lose?",
        "Which sound on the album took the longest to find?",
        "If he walks into a show on this tour, where does he stand?",
      ],
    },
    yields: [
      { v: "30", l: "vertical posts planned from the two days, six weeks at five a week" },
      { v: "4", l: "singles with their own performance, so nothing repeats before May" },
      { v: "Jan 13", l: "first edits, story frames and ad cutdowns ready for the announcement" },
    ],
  },

  plan: {
    intro: "Six months, built around your dates. Each single gets its own chapter of the search, and the last chapter is the tour.",
    phases: [
      { k: "Setup and shoots", when: "January 1 to 12", items: ["Account access and a one-hour handoff call", "Shoots on January 2 and 3", "First 10 edits approved in one batch", "Flyers and Kokoro TV clips tease the return with no title given away"] },
      { k: "The announcement", when: "January 13 to February 23", items: ["Blockudoku, album and tour go live on January 13", "Three weeks of posts for the on-sale, one city at a time", "The Search opens to fan sightings", "Winning posts handed to the ads team every Monday"] },
      { k: "The singles", when: "February 24 to May 3", items: ["The Vertigo on February 24, (The Only) Normal Person on March 31", "A new clue and a new phone take for each", "The Machine and rehearsal clips carry the weeks between", "One more shoot day, quoted separately, in late February or March"] },
      { k: "Album and tour", when: "May 4 to June 30", items: ["Distance on May 4, Super Night Paradise on May 7", "Maxwell House is found, and fans see the ending first", "Every tour stop filmed by phone brief and cut within 48 hours", "June review with a plan for the second half of the year"] },
    ],
    week: [
      { d: "Monday", s: "The Search", b: "This week's lead" },
      { d: "Tuesday", s: "The Machine", b: "One sound from the record" },
      { d: "Wednesday", s: "One Take on the Phone", b: "Or the current single" },
      { d: "Thursday", s: "The Room", b: "A live clip, tagged to a city" },
      { d: "Friday", s: "Off Air or rehearsal", b: "The people behind it" },
    ],
    kpis: [
      { k: "Instagram median Reel plays", now: "2,670", to: "8,000", when: "End of June, inside the peer range" },
      { k: "Instagram median comments per Reel", now: "7", to: "20", when: "End of June" },
      { k: "TikTok organic median plays", now: "167", to: "1,000", when: "End of June" },
      { k: "Feed posts per month", now: "2 to 3", to: "Up to 20", when: "From January 13" },
      { k: "Comments answered", now: "Not tracked", to: "Every genuine one, within a day", when: "From day one" },
      { k: "Tour cities with their own post", now: "Not tracked", to: "All of them", when: "Before each on-sale and after each show" },
    ],
    note: "These are working targets, not guarantees. Tickets are the number that matters, so if Melissa shares weekly counts by city, we will report social against them and move attention to the markets that need it.",
  },

  creative: {
    intro: "Three edits cut from footage you have already posted, to show what a new first frame and one line of text can do. Below them, set and prop ideas for January. Tap a video for sound.",
    label: "Directional examples only. The videos use your real footage; the stills are AI-generated and do not show Luc",
    videos: [
      { k: "The Search", fmt: "Reels and TikTok, 0:13", video: "search", why: "The MISSING poster moves from 0:15 to the first frame. Same trailer, same world, now with a question a stranger can follow." },
      { k: "One Take on the Phone", fmt: "Reels and TikTok, 0:14", video: "operator", why: "Starts with the handset at his face and tells you why it is there. The song title stays on screen." },
      { k: "The Machine", fmt: "Reels and TikTok, 0:09", video: "synth", why: "The June clip said synth line of the year. This one says why you should care: it is the CS-80, the synth Vangelis played on Blade Runner." },
    ],
    stills: [
      { img: "flyer", k: "Flyers", line: "Up in every tour city", why: "A real flyer on a real wall near each venue. Fans who find one post it for us." },
      { img: "crt", k: "The phone set", line: "Be Electric, hour one", why: "One wall of screens and one handset, relit for each single." },
      { img: "floppy", k: "The disk", line: "Play this one", why: "The album cover as a physical object. Leave a few in record stores and film where they land." },
      { img: "stage", k: "Rehearsal", line: "The hour before", why: "A camcorder left running at Baby's All Right while the band works." },
    ],
  },

  pricing: {
    intro: "One monthly price for running the channels, editing the content and directing the shoots. Camera crew and extra production are quoted before you commit.",
    base: {
      k: "Social media management and content editing", retainer: 3500, lead: "Everything Luc would like to stop thinking about.",
      items: [
        "Content strategy, monthly calendar and weekly approvals in one batch",
        "Up to 5 posts a week, editing included, about 20 finished edits a month",
        "Instagram, TikTok, YouTube Shorts and Facebook, each posted natively",
        "Captions, on-screen text, covers and Stories",
        "Daily replies to comments and messages, with anything personal passed to Luc or Melissa",
        "Creative direction for shoots, including January 2 and 3: concept, shot list, run of day and remote direction",
        "Best posts and clean cutdowns shared with your ads team every week",
        "A live report page and a call every two weeks",
      ],
    },
    extra: [
      { g: "Shoots", k: "Camera crew", price: "Quoted", unit: "per shoot", b: "Director of photography, camera, lighting and sound, sourced and managed by us. You approve the quote first. January 2 and 3 crew sits here." },
      { g: "Production", k: "Sets, props and travel", price: "At cost", unit: "", b: "CRTs, printing, wardrobe, studio time and any travel. Nothing is ordered without approval." },
      { g: "Editing", k: "Work beyond the plan", price: "$125", unit: "/hr", b: "Music videos, long-form edits or extra versions past 20 a month, against an estimate you approve." },
    ],
    split: [
      { who: "Crowd Control", items: ["Channels and calendar", "Editing", "Shoot direction and crew booking", "Community and replies", "Social reporting"] },
      { who: "Your team", items: ["Paid advertising: Hayley Smith, Sonet", "Publicity and management: Melissa Olster", "Marketing: Zac Mantell, Fool's Errand", "Radio, sync and DSP: Planetary Group, House of Synch, Adam Abramson"] },
    ],
    terms: [
      { h: "Six-month minimum", b: "January through June 2027, then month to month. That covers the announcement, every single, the album and the start of the tour." },
      { h: "Billed monthly", b: "$3,500 at the start of each month. $21,000 across the six months, before any shoots." },
      { h: "Your accounts, your footage", b: "You keep ownership of every channel, raw file and finished edit." },
    ],
  },

  team: {
    intro: "Ed is the day-to-day contact. Kiersten and Geoff lead strategy, with a team of editors and designers behind them.",
    people: [
      { n: "Ed Yi", r: "Day-to-day lead", b: "Runs the calendar, posting, approvals and replies, and keeps your ads team and tour in the loop. The person Luc texts." },
      { n: "Kiersten Nagata", r: "Strategy", b: "Shapes the plan for each release with Geoff, and reads what is working so the next month gets better." },
      { n: "Geoff Shames", r: "Strategy and creative direction", b: "Sets the direction with Luc and Melissa, from the January shoots through the album and tour." },
    ],
    flow: [
      { h: "Planning", b: "One calendar a month in advance. Zac and Melissa see it first, Luc sees what needs him." },
      { h: "Filming", b: "We bring the concept, shot list and crew. Luc and the band show up and play." },
      { h: "Editing", b: "In-house. First cuts arrive in one weekly batch, with one round of notes built in." },
      { h: "Posting", b: "Scheduled and published by us, including on show days. Luc can delete the app." },
      { h: "Replying", b: "Every genuine comment, in the band's voice. Fans in tour cities get a real answer about dates." },
      { h: "Time from Luc", b: "Shoot days, and about 15 minutes a week to approve a batch." },
    ],
    about: "Crowd Control is a culture-first marketing agency in Los Angeles. Social management is where we started, and we still run channels for artists, tours and brands every day.",
    services: ["Strategy and consulting", "Social media management", "Creative services", "Paid media", "Creator marketing and clipping", "Social listening", "Email and SMS", "Billboards and out-of-home", "Event production", "World building and tech", "AI enablement"],
    clients: [
      { g: "Music", n: ["Miguel", "Dillon Francis", "ILLENIUM", "Marshmello", "Excision", "FIFTY FIFTY", "bbno$", "Emotional Oranges"] },
      { g: "Live", n: ["Live Nation", "AEG", "Insomniac Events", "Brooklyn Mirage", "Avant Gardner"] },
      { g: "Brands", n: ["Apple", "Beats By Dre", "Warner Bros", "Amazon", "NBA", "Porsche"] },
    ],
  },

  next: {
    steps: [
      { h: "Say yes to the shoots", b: "We confirm crew for January 2 and 3 and send a quote. The shot list above is ready to adjust with Luc's mood board." },
      { h: "Hand over the keys", b: "Account access, footage archive and logins, plus one call to agree the voice." },
      { h: "See the first batch", b: "Ten edits for approval before January 13, so announcement day is already scheduled." },
    ],
    need: ["Instagram, TikTok, YouTube and Facebook access", "Raw footage: Flux, the tour, Tokyo and Berlin", "Blockudoku video and final masters", "Tour routing and on-sale times", "Luc's mood board and album artwork files", "Weekly ticket counts by city, if you can share them"],
    book: "https://app.reclaim.ai/m/team-leads",
    email: "hello@crowdcontroldigital.com",
  },

  sources: [
    "Instagram: public posts and Reels from @parlour.magic, April 2024 to December 18, 2026, and up to 30 recent Reels for each of eight peer acts, pulled December 23, 2026 with Apify",
    "TikTok: all 47 public @parlour.magic videos, April 2024 to December 22, 2026. Organic excludes three posts TikTok marks as ads",
    "YouTube: 37 public uploads from @PARLOURMAGIC",
    "Streaming and audience: Chartmetric, Spotify monthly listeners and followers, listeners by country and city, and estimated Instagram followers by city, December 2026",
    "Fans: 233 unique public Instagram comments available on the posts above",
    "Video: TwelveLabs analysis of 34 videos, with opening frames measured on 19 Instagram Reels and key moments checked by hand",
    "Plan: the project timeline, album materials and call notes shared by the Parlour Magic team on December 23, 2026",
    "Background: interviews in Earmilk, WBRU and the Daily Bruin",
    "Photography: Parlour Magic press selects. Post thumbnails link to the original posts",
  ],
  method: "Instagram hides like counts on most Parlour Magic posts, so we used plays and comments. The view that earlier TikTok reach was paid is our reading of the play-to-comment ratio and should be confirmed with the ads team. Audience locations are estimates.",

  thumbs: ["DdWxAzYxGee", "DZaHJyQO5qP", "Ddl9KX6urhb", "DZ_ZwVKOx7j", "DZnP1cRukl3", "Da3GcnCuzst", "Dgh3uTSxliq", "Dg-nL_wxeaZ", "Dgx4Q74RxBR", "Dd4A4ziRlUc", "DfiNpIoCgXx", "DcL4tiZhAgK", "DXho0X8jyxz", "Cx6CT7CPSDs"],
  teardowns: {
  "DdWxAzYxGee": {
    "verdict": "The world of the record in 14 seconds, and one of the two most commented posts of the year.",
    "date": "Sep 16, 2026",
    "duration": "14s",
    "beats": [
      {
        "t": "0:00",
        "what": "Kokoro TV station card with a scrolling Japanese ticker"
      },
      {
        "t": "0:03",
        "what": "Cartoon corgi title card"
      },
      {
        "t": "0:04",
        "what": "Luc in sunglasses, lit blue and red"
      },
      {
        "t": "0:06",
        "what": "A woman in a bucket hat drinks from a juice bottle"
      },
      {
        "t": "0:10",
        "what": "The horse-headed man walks out of the dark with a briefcase"
      }
    ],
    "works": [
      "No explanation at all, which is why people commented",
      "Each shot raises a new question"
    ],
    "change": [
      "Open on the horse-headed man",
      "Keep the station card as the ending, so it becomes the series sign-off"
    ],
    "own": true
  },
  "Ddl9KX6urhb": {
    "verdict": "The strongest idea on the account, hidden 15 seconds in.",
    "date": "Sep 22, 2026",
    "duration": "38s",
    "beats": [
      {
        "t": "0:00",
        "what": "Black for just over a second, then a tape goes in"
      },
      {
        "t": "0:09",
        "what": "Kokoro TV goes live with a field reporter"
      },
      {
        "t": "0:15",
        "what": "MISSING poster for Maxwell House, on screen for a moment"
      },
      {
        "t": "0:18",
        "what": "Luc in a phone booth. Subtitle: Where is M****** H*****?"
      },
      {
        "t": "0:28",
        "what": "The horse-headed man strikes a lighter"
      }
    ],
    "works": [
      "A full world with its own TV station, reporter and case file",
      "The phone booth ties back to The Embassy"
    ],
    "change": [
      "Start on the MISSING poster",
      "Cut it into six posts, one lead each"
    ],
    "own": true
  },
  "DZ_ZwVKOx7j": {
    "verdict": "The most personal thing on the feed. Fans wrote their longest comments here.",
    "date": "Jun 25, 2026",
    "duration": "96s",
    "beats": [
      {
        "t": "0:00",
        "what": "Dark title card: Flux Studios, NYC, October 2025"
      },
      {
        "t": "0:17",
        "what": "Timestamped camcorder footage of the session"
      },
      {
        "t": "0:33",
        "what": "Luc laughs, close to the lens"
      },
      {
        "t": "1:18",
        "what": "Jump to the live show"
      }
    ],
    "works": [
      "It shows Luc smiling without asking him to talk",
      "The camcorder look is right for the new record"
    ],
    "change": [
      "Lead with the laugh",
      "Break 96 seconds into four posts, each with one moment"
    ],
    "own": true
  },
  "DZnP1cRukl3": {
    "verdict": "A signature performance. One object makes it unmistakable.",
    "date": "Jun 15, 2026",
    "duration": "34s",
    "beats": [
      {
        "t": "0:00",
        "what": "A hand lifts a red handset off the microphone stand"
      },
      {
        "t": "0:05",
        "what": "Luc sings into the phone, tight on his face"
      },
      {
        "t": "0:32",
        "what": "The handset goes back on the stand"
      }
    ],
    "works": [
      "Clear beginning and end",
      "Intense and close without any talking"
    ],
    "change": [
      "Say on screen that he sings this one through a telephone",
      "Show the song title throughout"
    ],
    "own": true
  },
  "Da3GcnCuzst": {
    "verdict": "The band at Baby's All Right, with the lyrics doing the work.",
    "date": "Jul 16, 2026",
    "duration": "19s",
    "beats": [
      {
        "t": "0:00",
        "what": "Luc in white against the blue disc wall"
      },
      {
        "t": "0:06",
        "what": "Close on the bent-over vocal"
      },
      {
        "t": "0:15",
        "what": "Wide, with the drummer"
      }
    ],
    "works": [
      "The room is instantly recognizable",
      "Odd, specific lyrics make good captions"
    ],
    "change": [
      "Tag the city and the next show",
      "Add the song title"
    ],
    "own": true
  },
  "Dg-nL_wxeaZ": {
    "verdict": "Beautiful, and nothing changes for 26 seconds.",
    "date": "Dec 15, 2026",
    "duration": "26s",
    "beats": [
      {
        "t": "0:00",
        "what": "Luc from behind, walking down an alley at night"
      },
      {
        "t": "0:26",
        "what": "Fade to black"
      }
    ],
    "works": [
      "Mood, light and a real sense of place"
    ],
    "change": [
      "Give the walk a reason: one line of text about who he is looking for",
      "Cut to eight seconds with something found at the end"
    ],
    "own": true
  },
  "Dgh3uTSxliq": {
    "verdict": "A great image used as an announcement.",
    "date": "Dec 4, 2026",
    "duration": "13s",
    "beats": [
      {
        "t": "0:00",
        "what": "White flash into a horse-headed man on a dark street"
      },
      {
        "t": "0:06",
        "what": "Red title card for Halo in Japanese"
      }
    ],
    "works": [
      "The horse-headed man stops a scroll on his own"
    ],
    "change": [
      "Write Halo in English as well as Japanese",
      "Tell people who he is, or ask them"
    ],
    "own": true
  },
  "Dgx4Q74RxBR": {
    "verdict": "A flyer that moves.",
    "date": "Dec 10, 2026",
    "duration": "18s",
    "beats": [
      {
        "t": "0:00",
        "what": "Live footage with the band name over it"
      },
      {
        "t": "0:04",
        "what": "Date, venue and guest, one card at a time"
      }
    ],
    "works": [
      "Everything you need to know is there"
    ],
    "change": [
      "Lead with the moment, end with the date",
      "Use a clip of the crowd, so it sells the night"
    ],
    "own": true
  },
  "Dd4A4ziRlUc": {
    "verdict": "Karaoke captions are a good format waiting for a reason.",
    "date": "Sep 29, 2026",
    "duration": "18s",
    "beats": [
      {
        "t": "0:00",
        "what": "Plain blue screen"
      },
      {
        "t": "0:05",
        "what": "Neon silhouettes with karaoke lyrics"
      },
      {
        "t": "0:17",
        "what": "Luc looks around a door"
      }
    ],
    "works": [
      "Karaoke lyrics suit the city pop side of the record"
    ],
    "change": [
      "Start on Luc at the door",
      "Make karaoke the lyric style for the whole album"
    ],
    "own": true
  },
  "DcL4tiZhAgK": {
    "verdict": "The closest neighbor to Parlour Magic, and proof that quiet works.",
    "date": "Aug 18, 2026",
    "duration": "30s",
    "beats": [
      {
        "t": "0:00",
        "what": "Face and band name, both in frame one"
      },
      {
        "t": "0:05",
        "what": "A finger dials a payphone"
      },
      {
        "t": "0:14",
        "what": "He plays guitar in a tunnel"
      },
      {
        "t": "0:24",
        "what": "A jukebox in a dark bar"
      }
    ],
    "works": [
      "Face and name immediately",
      "Every shot is a place you want to go"
    ],
    "change": [
      "Hold the mood, and add the question that Black Marble leaves out"
    ],
    "own": false
  },
  "DXho0X8jyxz": {
    "verdict": "A music history mystery told with text on screen.",
    "date": "Apr 24, 2026",
    "duration": "18s",
    "beats": [
      {
        "t": "0:00",
        "what": "A man lies still over projected clouds and stars"
      },
      {
        "t": "0:02",
        "what": "Text asks whether two strangers invented hypnagogic pop in 1971"
      }
    ],
    "works": [
      "A question nobody has asked before",
      "No performance and no talking"
    ],
    "change": [
      "Tell Maxwell House this way: one strange, specific claim at a time"
    ],
    "own": false
  },
  "Cx6CT7CPSDs": {
    "verdict": "A character piece that looks like late-night cable.",
    "date": "Oct 2, 2023",
    "duration": "38s",
    "beats": [
      {
        "t": "0:00",
        "what": "A vampire crooner over a tape-warped background"
      },
      {
        "t": "0:15",
        "what": "Cutaways and wrestling footage"
      }
    ],
    "works": [
      "Commits fully to the bit",
      "The singer is present without being himself"
    ],
    "change": [
      "Give Kokoro TV the same commitment, with a presenter and a schedule"
    ],
    "own": false
  },
  "DfiNpIoCgXx": {
    "verdict": "The band's name in lights, then the people in the room.",
    "date": "Nov 9, 2026",
    "duration": "44s",
    "beats": [
      {
        "t": "0:00",
        "what": "PANCHIKO sign over the stage"
      },
      {
        "t": "0:14",
        "what": "A fan close to tears"
      },
      {
        "t": "0:29",
        "what": "Two friends mid-cheer"
      },
      {
        "t": "0:43",
        "what": "A field of phone lights"
      }
    ],
    "works": [
      "Faces in the crowd do the selling"
    ],
    "change": [
      "Point one camera at the audience at every show, starting January 1"
    ],
    "own": false
  }
} as Record<string, Teardown>,
};

export type Content = typeof CONTENT;
