// ILLUSTRATIVE market grounds. Not the official Liwa Festival site plan.
// Zones, plots, fees and capacities are demo figures for the prototype.
import type { Application, Plot, Shift, StallDesign, Zone } from "./types";

export const GROUND = { w: 140, d: 90 };
export const SPINE_Y = 44; // main east-west walkway centre
export const GATE = { x: 4, y: SPINE_Y };

export const zones: Zone[] = [
  { id: "z_gate", kind: "gate", name: { en: "Main gate", ar: "البوابة الرئيسية" }, x: 0, y: 34, w: 14, d: 20, capacity: 700 },
  { id: "z_dates", kind: "dates", name: { en: "Dates souq", ar: "سوق التمور" }, x: 16, y: 4, w: 52, d: 36, capacity: 2200 },
  { id: "z_crafts", kind: "crafts", name: { en: "Heritage crafts", ar: "الحرف التراثية" }, x: 16, y: 50, w: 52, d: 36, capacity: 1600 },
  { id: "z_food", kind: "food", name: { en: "Food court", ar: "ساحة الأكل" }, x: 72, y: 4, w: 40, d: 36, capacity: 2400 },
  { id: "z_family", kind: "family", name: { en: "Family and kids", ar: "العائلة والأطفال" }, x: 72, y: 50, w: 40, d: 36, capacity: 1800 },
  { id: "z_stage", kind: "stage", name: { en: "Youth stage", ar: "منصة الشباب" }, x: 116, y: 14, w: 22, d: 62, capacity: 3000 },
];

export const AMENITIES = [
  { id: "a1", kind: "prayer", x: 70, y: 46, name: { en: "Prayer area", ar: "مصلى" } },
  { id: "a2", kind: "wc", x: 112, y: 46, name: { en: "Toilets", ar: "دورات المياه" } },
  { id: "a3", kind: "aid", x: 10, y: 38, name: { en: "First aid", ar: "الإسعافات" } },
  { id: "a4", kind: "info", x: 7, y: 50, name: { en: "Info desk", ar: "الاستعلامات" } },
];

const ZONE_RULES: Record<string, { cols: number; rows: number; w: number; d: number; maxH: number; fee: number; power: boolean; prefix: string }> = {
  z_dates: { cols: 6, rows: 3, w: 6, d: 6, maxH: 3.5, fee: 1800, power: false, prefix: "D" },
  z_crafts: { cols: 6, rows: 3, w: 6, d: 6, maxH: 3.5, fee: 1500, power: false, prefix: "C" },
  z_food: { cols: 4, rows: 3, w: 7, d: 6, maxH: 4, fee: 2600, power: true, prefix: "F" },
  z_family: { cols: 4, rows: 2, w: 7, d: 6, maxH: 4, fee: 2000, power: true, prefix: "K" },
};

export const DEFAULT_DESIGN = (sign = "Baqi", signAr = "باقي"): StallDesign => ({
  tpl: "arish", w: 5, d: 4, h: 3, color: "#a8411d", signEn: sign, signAr, counter: true, shade: true, lights: true, extinguisher: true,
});

const SEEDED: Record<string, { producerId?: string; status: Plot["status"]; design?: Partial<StallDesign> }> = {
  "D-1-2": { producerId: "p6", status: "approved", design: { tpl: "canopy", color: "#2d5141", signEn: "Oasis Greens", signAr: "خضار الواحة" } },
  "D-1-5": { producerId: "p2", status: "approved", design: { tpl: "tent", color: "#c08a2e", signEn: "Sidra Honey", signAr: "عسل السدر" } },
  "C-1-1": { producerId: "p3", status: "approved", design: { tpl: "tent", color: "#7a2e2e", signEn: "Sadu Sisters", signAr: "خوات السدو" } },
  "F-1-2": { producerId: "p4", status: "approved", design: { tpl: "canopy", color: "#2f4b63", signEn: "Mirfa Catch", signAr: "صيد المرفأ" } },
  "F-2-1": { producerId: "p5", status: "pending", design: { tpl: "arish", color: "#8a5a2b", signEn: "Ghaf Kitchen", signAr: "مطبخ الغاف" } },
};
// Plots other exhibitors hold through the organiser, outside Baqi.
const OCCUPIED = ["D-1-1", "D-1-3", "D-2-1", "D-2-5", "D-3-2", "D-3-4", "D-3-6", "C-1-3", "C-2-2", "C-2-4", "C-3-1", "C-3-5", "F-1-1", "F-1-4", "F-2-3", "F-3-2", "K-1-2", "K-2-3"];

export function buildPlots(): Plot[] {
  const out: Plot[] = [];
  for (const z of zones) {
    const r = ZONE_RULES[z.id];
    if (!r) continue;
    const gapX = (z.w - 3 - r.cols * r.w) / Math.max(1, r.cols - 1);
    const rowPitch = (z.d - 2) / r.rows;
    for (let row = 0; row < r.rows; row++) {
      for (let col = 0; col < r.cols; col++) {
        const code = `${r.prefix}-${row + 1}-${col + 1}`;
        const x = +(z.x + 3 + col * (r.w + gapX)).toFixed(1);
        const y = +(z.y + 1 + row * rowPitch).toFixed(1);
        const seeded = SEEDED[code];
        const design = seeded?.design ? { ...DEFAULT_DESIGN(), w: r.w - 1, d: r.d - 1.5, h: Math.min(3.2, r.maxH), ...seeded.design } : undefined;
        out.push({
          id: `pl_${code}`, code, zoneId: z.id, x, y, w: r.w, d: r.d,
          aisleY: +(y + r.d + (rowPitch - r.d) / 2).toFixed(1),
          maxH: r.maxH, fee: r.fee, power: r.power,
          status: seeded?.status ?? (OCCUPIED.includes(code) ? "occupied" : "free"),
          producerId: seeded?.producerId,
          design,
        });
      }
    }
  }
  return out;
}

export function buildApplications(plots: Plot[]): Application[] {
  return plots
    .filter((p) => p.status === "pending" && p.producerId && p.design)
    .map((p) => ({ id: `ap_${p.code}`, producerId: p.producerId!, plotId: p.id, design: p.design!, status: "pending" as const, at: "2026-12-09T18:20:00+04:00" }));
}

export const SHIFT_ROLE = {
  steward: { en: "Crowd steward", ar: "منظّم حشود" },
  stall_help: { en: "Stall helper", ar: "مساعد جناح" },
  info: { en: "Info desk", ar: "مكتب الاستعلامات" },
  parking: { en: "Parking guide", ar: "مرشد المواقف" },
};

export function buildShifts(): Shift[] {
  const rows: [string, Shift["role"], string, string, number, number, string?, Shift["status"]?][] = [
    ["z_dates", "steward", "16:00", "22:00", 6, 30, "y1", "done"],
    ["z_food", "steward", "18:00", "23:00", 5, 30],
    ["z_stage", "steward", "19:00", "23:30", 4.5, 35],
    ["z_gate", "info", "15:00", "20:00", 5, 28, "y3", "taken"],
    ["z_gate", "parking", "15:00", "19:00", 4, 28],
    ["z_crafts", "stall_help", "16:00", "21:00", 5, 25],
    ["z_family", "steward", "16:00", "21:00", 5, 30],
    ["z_dates", "stall_help", "17:00", "22:00", 5, 25],
  ];
  return rows.map(([zoneId, role, start, end, hours, rate, youthId, status], i) => ({
    id: `sh${i + 1}`, zoneId, role, day: "14 Dec", start, end, hours, rate, youthId, status: status ?? (youthId ? "taken" : "open"),
  }));
}

export const zoneOf = (id: string) => zones.find((z) => z.id === id)!;
export const center = (r: { x: number; y: number; w: number; d: number }) => ({ x: r.x + r.w / 2, y: r.y + r.d / 2 });

/** Walking route from the main gate to the front of a plot, along the spine and aisles. */
export function routeTo(p: Plot): { pts: { x: number; y: number }[]; metres: number } {
  const z = zoneOf(p.zoneId);
  const crossX = z.x + 1.5;
  const cx = p.x + p.w / 2;
  const pts = [GATE, { x: crossX, y: SPINE_Y }, { x: crossX, y: p.aisleY }, { x: cx, y: p.aisleY }];
  let m = 0;
  for (let i = 1; i < pts.length; i++) m += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  return { pts, metres: Math.round(m) };
}

export function checkDesign(d: StallDesign, p: Plot, zoneKind?: string) {
  return [
    { ok: d.w <= p.w - 0.5 && d.d <= p.d - 0.5, en: `Fits the plot with a 0.5 m margin (${p.w} × ${p.d} m)`, ar: `يتسع في القطعة بهامش ٠٫٥ م (${p.w} × ${p.d} م)` },
    { ok: d.h <= p.maxH, en: `Under the height limit (${p.maxH} m)`, ar: `ضمن حد الارتفاع (${p.maxH} م)` },
    { ok: !!(d.signEn.trim() || d.signAr.trim()), en: "Sign with the stall name", ar: "لافتة باسم الجناح" },
    { ok: d.extinguisher, en: "Fire extinguisher on site", ar: "طفاية حريق في الموقع" },
    { ok: zoneKind !== "food" || d.shade, en: "Shade over food (food court)", ar: "تظليل فوق الطعام (ساحة الأكل)" },
    { ok: !d.lights || p.power, en: p.power ? "Power available for lights" : "Lights need power and this plot has none: turn them off", ar: p.power ? "كهرباء متوفرة للإضاءة" : "الإضاءة تحتاج كهرباء وهذه القطعة بلا كهرباء: أطفئها" },
  ];
}
