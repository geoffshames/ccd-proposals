/**
 * The Legend of Korra in Concert: 2027 route.
 * Shared by the GEA Live and Senbla audit pages so the two match.
 * Source: official tour site legendofkorrainconcert.com (all date pages), read December 1, 2026.
 * Partner logos on the official site: GEA Live, RoadCo Entertainment, Senbla, Avatar Studios, Paramount Skydance.
 * The July 15 to 16, 2026 announcement (Cartoon Brew, Consequence) names Paramount, GEA Live and Senbla.
 *
 * `mha` = My Hero Academia in Concert (Toho, GEA Live, RoadCo) played the SAME venue in fall 2026; value is its date.
 * `mhaMetro` = MHA played the same metro at a different venue in fall 2026; value is "venue, date".
 * MHA dates from BroadwayWorld, April 22, 2026.
 */

export type KorraDate = {
  date: string; // ISO yyyy-mm-dd
  city: string;
  st: string; // state, or country for Europe
  venue: string;
  region: "West" | "Southwest" | "Central" | "South" | "East" | "UK" | "Europe";
  mha?: string;
  mhaMetro?: string;
  soon?: boolean; // tickets not yet on sale on the official site
};

export const KORRA_ROUTE: KorraDate[] = [
  { date: "2027-01-10", city: "Omaha", st: "NE", venue: "Orpheum Theater", region: "Central", mha: "Oct 1" },
  { date: "2027-01-12", city: "Salt Lake City", st: "UT", venue: "Eccles Theater", region: "West", mha: "Sep 13" },
  { date: "2027-01-14", city: "Los Angeles", st: "CA", venue: "The Wiltern", region: "West", mha: "Sep 16" },
  { date: "2027-01-15", city: "Riverside", st: "CA", venue: "Fox Performing Arts Center", region: "West", mha: "Sep 25" },
  { date: "2027-01-16", city: "Tempe", st: "AZ", venue: "ASU Gammage", region: "Southwest", mhaMetro: "Mesa Arts Center, Sep 27" },
  { date: "2027-01-17", city: "Costa Mesa", st: "CA", venue: "Segerstrom Center for the Arts", region: "West", mha: "Sep 15" },
  { date: "2027-01-19", city: "Boise", st: "ID", venue: "Morrison Center", region: "West" },
  { date: "2027-01-20", city: "Seattle", st: "WA", venue: "5th Avenue Theatre", region: "West", mhaMetro: "Moore Theatre, Sep 19" },
  { date: "2027-01-21", city: "Eugene", st: "OR", venue: "Hult Center", region: "West", mha: "Sep 18" },
  { date: "2027-01-22", city: "Reno", st: "NV", venue: "Grand Sierra Resort", region: "West" },
  { date: "2027-01-23", city: "San Jose", st: "CA", venue: "San Jose Center for the Performing Arts", region: "West", mhaMetro: "San Jose, Sep 23" },
  { date: "2027-01-24", city: "San Francisco", st: "CA", venue: "Golden Gate Theatre", region: "West", mha: "Sep 17" },
  { date: "2027-01-25", city: "Sacramento", st: "CA", venue: "SAFE Credit Union PAC", region: "West" },
  { date: "2027-01-26", city: "San Diego", st: "CA", venue: "Civic Theatre", region: "West", mhaMetro: "Jacobs Music Center, Sep 26" },
  { date: "2027-01-28", city: "Denver", st: "CO", venue: "Buell Theatre", region: "Southwest", mhaMetro: "Paramount Theatre, Sep 30" },
  { date: "2027-01-29", city: "Albuquerque", st: "NM", venue: "Popejoy Hall", region: "Southwest" },
  { date: "2027-01-30", city: "Las Vegas", st: "NV", venue: "The Smith Center", region: "Southwest" },
  { date: "2027-01-31", city: "Tucson", st: "AZ", venue: "Fox Tucson Theatre", region: "Southwest" },
  { date: "2027-01-31", city: "London", st: "UK", venue: "Eventim Apollo", region: "UK" },
  { date: "2027-02-01", city: "Manchester", st: "UK", venue: "Bridgewater Hall", region: "UK" },
  { date: "2027-02-02", city: "Oklahoma City", st: "OK", venue: "Rose State College PAC", region: "South" },
  { date: "2027-02-02", city: "Birmingham", st: "UK", venue: "Symphony Hall", region: "UK" },
  { date: "2027-02-03", city: "Edinburgh", st: "UK", venue: "Usher Hall", region: "UK" },
  { date: "2027-02-04", city: "Chicago", st: "IL", venue: "Auditorium Theatre", region: "Central", mha: "Oct 5" },
  { date: "2027-02-04", city: "Glasgow", st: "UK", venue: "Glasgow Royal Concert Hall", region: "UK" },
  { date: "2027-02-05", city: "Waukee", st: "IA", venue: "Vibrant Music Hall", region: "Central" },
  { date: "2027-02-06", city: "Indianapolis", st: "IN", venue: "Murat Theatre", region: "Central" },
  { date: "2027-02-07", city: "Kansas City", st: "MO", venue: "Muriel Kauffman Theatre", region: "Central", mha: "Oct 6" },
  { date: "2027-02-10", city: "San Antonio", st: "TX", venue: "Majestic Theatre", region: "South" },
  { date: "2027-02-11", city: "Sugar Land", st: "TX", venue: "Smart Financial Centre", region: "South", mhaMetro: "Sugar Land, Oct 8" },
  { date: "2027-02-12", city: "Dallas", st: "TX", venue: "Majestic Theatre", region: "South", mha: "Oct 7" },
  { date: "2027-02-13", city: "Austin", st: "TX", venue: "Bass Concert Hall", region: "South", mha: "Oct 9" },
  { date: "2027-02-16", city: "Minneapolis", st: "MN", venue: "Orpheum Theatre", region: "Central" },
  { date: "2027-02-18", city: "Akron", st: "OH", venue: "Akron Civic Theatre", region: "Central" },
  { date: "2027-02-19", city: "Tysons", st: "VA", venue: "Capital One Hall", region: "East", mhaMetro: "Warner Theatre, Washington, Oct 12" },
  { date: "2027-02-20", city: "Detroit", st: "MI", venue: "Fisher Theatre", region: "Central" },
  { date: "2027-02-21", city: "Milwaukee", st: "WI", venue: "Riverside Theater", region: "Central", mha: "Oct 20" },
  { date: "2027-02-23", city: "Baltimore", st: "MD", venue: "Meyerhoff Symphony Hall", region: "East", mha: "Oct 16" },
  { date: "2027-02-26", city: "Louisville", st: "KY", venue: "The Brown Theatre", region: "South", soon: true },
  { date: "2027-02-27", city: "Atlanta", st: "GA", venue: "Fox Theatre", region: "South" },
  { date: "2027-02-28", city: "New Orleans", st: "LA", venue: "Mahalia Jackson Theatre", region: "South", mha: "Oct 10" },
  { date: "2027-03-02", city: "Reading", st: "PA", venue: "Santander Performing Arts Center", region: "East", mha: "Oct 22" },
  { date: "2027-03-03", city: "Philadelphia", st: "PA", venue: "The Met Philadelphia", region: "East" },
  { date: "2027-03-04", city: "Boston", st: "MA", venue: "Colonial Theatre", region: "East", mhaMetro: "Lowell Memorial Auditorium, Oct 13" },
  { date: "2027-03-05", city: "Newark", st: "NJ", venue: "New Jersey Performing Arts Center", region: "East", mha: "Oct 18" },
  { date: "2027-03-06", city: "Brooklyn", st: "NY", venue: "Kings Theatre", region: "East", mha: "Oct 17" },
  { date: "2027-03-07", city: "Red Bank", st: "NJ", venue: "Count Basie Theatre", region: "East", mha: "Oct 14" },
  { date: "2027-03-12", city: "Antwerp", st: "Belgium", venue: "Stadsschouwburg", region: "Europe" },
  { date: "2027-03-13", city: "Düsseldorf", st: "Germany", venue: "Mitsubishi Electric Halle", region: "Europe" },
  { date: "2027-03-14", city: "Paris", st: "France", venue: "Le Grand Rex", region: "Europe" },
  { date: "2027-03-15", city: "Rotterdam", st: "Netherlands", venue: "de Doelen", region: "Europe" },
  { date: "2027-03-16", city: "Frankfurt", st: "Germany", venue: "Jahrhunderthalle", region: "Europe" },
  { date: "2027-03-17", city: "Hamburg", st: "Germany", venue: "Barclays Arena", region: "Europe" },
  { date: "2027-03-19", city: "Vienna", st: "Austria", venue: "Wiener Stadthalle F", region: "Europe" },
  { date: "2027-03-20", city: "Prague", st: "Czech Republic", venue: "O2 universum", region: "Europe" },
  { date: "2027-03-21", city: "Berlin", st: "Germany", venue: "Tempodrom", region: "Europe" },
];

export const KORRA_NA = KORRA_ROUTE.filter((d) => d.region !== "UK" && d.region !== "Europe");
export const KORRA_UK = KORRA_ROUTE.filter((d) => d.region === "UK");
export const KORRA_EU = KORRA_ROUTE.filter((d) => d.region === "Europe");

export const KORRA_FACTS = {
  start: "January 10, 2027, Omaha",
  end: "March 21, 2027, Berlin",
  onSale: "July 17, 2026",
  format: "Jeremy Zuckerman's score played live by an orchestra, synced to scenes from all four seasons on a cinema-size screen, about two hours, in story order",
  next: "Asia and Australia dates announced as coming next on the official site",
  site: "https://www.legendofkorrainconcert.com/",
  socials: "The official site's follow links point to Paramount's Avatar Legends channels, not to a tour account",
};

export const KORRA_SOURCES = [
  "Official tour site, legendofkorrainconcert.com, all date pages, read December 1, 2026",
  "Cartoon Brew, \"The Legend of Korra Turns 15 With A New Global Concert Tour\", July 15, 2026",
  "Consequence, Legend of Korra 15th anniversary tour announcement, July 16, 2026",
  "BroadwayWorld, \"My Hero Academia in Concert Reveals US Dates for 2026 Tour\", April 22, 2026 (MHA venue overlap)",
];
