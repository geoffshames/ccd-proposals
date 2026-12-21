// SOWØ debut single plan (Phase One, Jan 4 to Mar 21, 2027). Digital only, Korea and Japan.
// Unit costs are Crowd Control planning estimates, re-set with live results after the first two weeks.

export type Ch = "tt" | "ig" | "yt" | "fan" | "st" | "cr";
export type Mix = Record<Ch, number>;
export const CHANNELS: Ch[] = ["tt", "ig", "yt", "fan", "st", "cr"];
export const MAX: Mix = { tt: 25000, ig: 30000, yt: 20000, fan: 20000, st: 30000, cr: 20000 };

export type PresetId = "focus" | "rec" | "full";
export const PRESETS: { id: PresetId; mix: Mix }[] = [
  { id: "focus", mix: { tt: 7000, ig: 9000, yt: 6000, fan: 6000, st: 4000, cr: 3000 } },
  { id: "rec", mix: { tt: 11000, ig: 15000, yt: 9000, fan: 9000, st: 9000, cr: 7000 } },
  { id: "full", mix: { tt: 15000, ig: 21000, yt: 13000, fan: 13000, st: 18000, cr: 10000 } },
];
export const RETAINER = 30000; // $10,000 a month, January to March
export const FEE = 0.15; // of media and creator spend
export const KR_DEFAULT = 60;

export const spend = (m: Mix) => CHANNELS.reduce((a, c) => a + m[c], 0);
export const allIn = (m: Mix) => { const t = spend(m); return { spend: t, fee: Math.round(t * FEE), retainer: RETAINER, total: t + Math.round(t * FEE) + RETAINER }; };

// Planning cost per result in USD: [Korea, Japan]
export const COST = { ig: [0.9, 1.4], tt: [0.5, 0.6], yt: [1.2, 1.6], fc: [2.0, 2.6], ps: [1.5, 2.1], st: [0.3, 0.4] } as const;

export type KpiId = "ig" | "tt" | "yt" | "fc" | "ps" | "st";
export const KPI: { id: KpiId; target: [number, number]; organic: [number, number]; max: number }[] = [
  { id: "ig", target: [10000, 20000], organic: [2000, 5000], max: 30000 },
  { id: "tt", target: [10000, 30000], organic: [1000, 10000], max: 45000 },
  { id: "yt", target: [3000, 8000], organic: [500, 2000], max: 13000 },
  { id: "fc", target: [2000, 3000], organic: [500, 1000], max: 5000 },
  { id: "ps", target: [3000, 5000], organic: [500, 1500], max: 8000 },
  { id: "st", target: [500000, 1000000], organic: [100000, 250000], max: 1200000 },
];

export function forecast(m: Mix, krPct: number): Record<KpiId, [number, number]> {
  const kr = krPct / 100;
  const unit = (k: keyof typeof COST) => 1 / (kr / COST[k][0] + (1 - kr) / COST[k][1]);
  const total = Math.max(1, spend(m));
  const lift = 1 + Math.min(0.12, m.cr / total); // creators make the ads cheaper, capped at 12%
  const org = Object.fromEntries(KPI.map((k) => [k.id, k.organic])) as Record<KpiId, [number, number]>;
  const r = (id: KpiId, paid: number): [number, number] => [org[id][0] + paid * 0.8, org[id][1] + paid * 1.2];
  const pre = 0.7; // share of follower spend that lands before Feb 21
  const fc = (m.fan * 0.45) / unit("fc");
  const ps = (m.fan * 0.55) / unit("ps");
  return {
    ig: r("ig", (m.ig * pre * lift) / unit("ig")),
    tt: r("tt", (m.tt * pre * lift) / unit("tt")),
    yt: r("yt", (m.yt * pre * lift) / unit("yt")),
    fc: r("fc", fc),
    ps: r("ps", ps),
    st: r("st", (m.st / unit("st")) * 4 + fc * 50 + ps * 0.6 * 10),
  };
}
export type Status = "on" | "reach" | "below";
export const status = (r: [number, number], t: [number, number]): Status => ((r[0] + r[1]) / 2 >= t[0] ? "on" : r[1] >= t[0] ? "reach" : "below");

// Share of spend by week. Weeks 1 to 7 run before the single (65%), weeks 8 to 11 after it (35%).
export const WEEK_SHARE = [4, 6, 9, 10, 11, 12, 13, 16, 9, 5, 5];
export const DEBUT_WEEK = 7; // index of Feb 22
