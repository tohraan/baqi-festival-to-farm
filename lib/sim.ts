// SIMULATED crowd model for the digital twin. Not live data.
// In a real deployment this would be fed by gate counters or ticket scans.
import { zones } from "./venue";
import type { Zone } from "./types";

/** Minutes after midnight, fractional. */
export type SimTime = number;

// Hour-of-day curve for a festival evening (0..1), interpolated.
const CURVE: [number, number][] = [
  [0, 0.02], [14, 0.03], [15, 0.12], [16, 0.3], [17, 0.48], [18, 0.62], [19, 0.8], [20, 0.95], [21, 0.92], [22, 0.7], [23, 0.45], [24, 0.15],
];
// Each zone peaks at its own time and draws its own share.
const ZONE_SHAPE: Record<string, { weight: number; shift: number }> = {
  z_gate: { weight: 0.55, shift: -1.2 },
  z_dates: { weight: 0.86, shift: -1.4 },
  z_crafts: { weight: 0.68, shift: -0.8 },
  z_food: { weight: 0.97, shift: 0.3 },
  z_family: { weight: 0.8, shift: -1.6 },
  z_stage: { weight: 0.94, shift: 1.0 },
};

function curve(h: number) {
  h = Math.max(0, Math.min(24, h));
  for (let i = 1; i < CURVE.length; i++) {
    const [h1, v1] = CURVE[i];
    const [h0, v0] = CURVE[i - 1];
    if (h <= h1) {
      const k = (h - h0) / (h1 - h0);
      const s = k * k * (3 - 2 * k);
      return v0 + (v1 - v0) * s;
    }
  }
  return CURVE[CURVE.length - 1][1];
}

function seedOf(id: string) {
  let h = 7;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 1000;
  return h / 97;
}

export function occupancy(z: Zone, t: SimTime) {
  const shape = ZONE_SHAPE[z.id] ?? { weight: 0.7, shift: 0 };
  const h = t / 60 - shape.shift;
  const s = seedOf(z.id);
  const noise = Math.sin(t * 0.21 + s) * 0.035 + Math.sin(t * 0.047 + s * 2.3) * 0.055;
  const ratio = Math.max(0, Math.min(1.08, curve(h) * shape.weight + noise * curve(h)));
  return { people: Math.round(ratio * z.capacity), ratio };
}

export function queueMinutes(ratio: number, popularity = 1) {
  return Math.max(0, Math.round((ratio - 0.35) * 22 * popularity));
}

export type Level = "quiet" | "steady" | "busy" | "packed";
export function level(ratio: number): Level {
  return ratio < 0.4 ? "quiet" : ratio < 0.65 ? "steady" : ratio < 0.85 ? "busy" : "packed";
}
export const LEVEL_LABEL: Record<Level, { en: string; ar: string }> = {
  quiet: { en: "Quiet", ar: "هادئ" },
  steady: { en: "Steady", ar: "معتدل" },
  busy: { en: "Busy", ar: "مزدحم" },
  packed: { en: "Packed", ar: "مكتظ" },
};

/** Sand → ochre → henna. No red/green traffic lights. */
export function heat(ratio: number) {
  const stops: [number, [number, number, number]][] = [
    [0, [236, 228, 211]], [0.45, [221, 186, 120]], [0.75, [196, 120, 58]], [1, [150, 48, 22]],
  ];
  const r = Math.max(0, Math.min(1, ratio));
  for (let i = 1; i < stops.length; i++) {
    if (r <= stops[i][0]) {
      const [a, ca] = stops[i - 1];
      const [b, cb] = stops[i];
      const k = (r - a) / (b - a);
      const c = ca.map((v, j) => Math.round(v + (cb[j] - v) * k));
      return `rgb(${c[0]},${c[1]},${c[2]})`;
    }
  }
  return "rgb(150,48,22)";
}

export function snapshot(t: SimTime) {
  const zs = zones.map((z) => {
    const o = occupancy(z, t);
    return { id: z.id, people: o.people, ratio: +o.ratio.toFixed(3), level: level(o.ratio), queue: queueMinutes(o.ratio), capacity: z.capacity };
  });
  return { t, onSite: zs.reduce((a, z) => a + z.people, 0), zones: zs };
}

export const ALERT_ON = 0.85;
export const ALERT_OFF = 0.7;

export function fmtTime(t: SimTime) {
  const m = Math.floor(((t % 1440) + 1440) % 1440);
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

/** Sim clock presets for the scrubber. */
export const PRESETS = [
  { t: 16 * 60, en: "16:00 opening", ar: "١٦:٠٠ الافتتاح" },
  { t: 18 * 60 + 30, en: "18:30", ar: "١٨:٣٠" },
  { t: 20 * 60 + 15, en: "20:15 peak", ar: "٢٠:١٥ الذروة" },
  { t: 22 * 60 + 45, en: "22:45 late", ar: "٢٢:٤٥ متأخر" },
];
