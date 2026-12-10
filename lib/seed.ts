// SEED DATA. All producers, people and numbers here are FICTIONAL and ILLUSTRATIVE.
// Real-world facts used for context are cited in docs/research.md.
import type { ImpactEvent, Origin, Phase, Producer, Product, Youth } from "./types";

export const DEMO_PRODUCER = "p1";

export const producers: Producer[] = [
  {
    id: "p1",
    slug: "umm-saeed",
    name: { en: "Umm Saeed's Family Farm", ar: "مزرعة أم سعيد" },
    owner: { en: "Umm Saeed & family (fictional)", ar: "أم سعيد وعائلتها (شخصيات خيالية)" },
    village: { en: "Liwa Oasis", ar: "واحة ليوا" },
    story: {
      en: "Three generations tending palms on the edge of the dunes. Dabbas, Khalas and Fard, hand-sorted and packed by the family.",
      ar: "ثلاثة أجيال ترعى النخيل على أطراف الكثبان. دباس وخلاص وفرض، تُفرز يدوياً وتعبّئها العائلة.",
    },
    category: "dates",
    emoji: "🌴",
    whatsapp: "971500000001",
    color: "#8a4b2a",
  },
  {
    id: "p2",
    slug: "sidra-honey",
    name: { en: "Sidra Honey House", ar: "بيت عسل السدر" },
    owner: { en: "Abu Rashid (fictional)", ar: "أبو راشد (شخصية خيالية)" },
    village: { en: "Madinat Zayed", ar: "مدينة زايد" },
    story: { en: "A small apiary among sidr and ghaf trees.", ar: "منحل صغير بين أشجار السدر والغاف." },
    category: "honey",
    emoji: "🍯",
    whatsapp: "971500000002",
    color: "#c98a12",
  },
  {
    id: "p3",
    slug: "sadu-sisters",
    name: { en: "Sadu Sisters", ar: "خوات السدو" },
    owner: { en: "Two sisters (fictional)", ar: "أختان (شخصيات خيالية)" },
    village: { en: "Ghayathi", ar: "غياثي" },
    story: { en: "Hand-woven Sadu bands and palm-frond (saf) baskets.", ar: "منسوجات السدو اليدوية وسلال السعف." },
    category: "crafts",
    emoji: "🧶",
    whatsapp: "971500000003",
    color: "#a3302a",
  },
  {
    id: "p4",
    slug: "mirfa-catch",
    name: { en: "Mirfa Sea Catch", ar: "صيد المرفأ" },
    owner: { en: "Fishing family (fictional)", ar: "عائلة صيادين (خيالية)" },
    village: { en: "Al Mirfa", ar: "المرفأ" },
    story: { en: "Maleh and dried fish, the coastal way.", ar: "المالح والسمك المجفف على الطريقة الساحلية." },
    category: "sea",
    emoji: "🐟",
    whatsapp: "971500000004",
    color: "#2f6f8a",
  },
  {
    id: "p5",
    slug: "ghaf-kitchen",
    name: { en: "Ghaf Tree Kitchen", ar: "مطبخ الغاف" },
    owner: { en: "Home producer (fictional)", ar: "أسرة منتجة (خيالية)" },
    village: { en: "Madinat Zayed", ar: "مدينة زايد" },
    story: { en: "Luqaimat and date-cardamom sweets.", ar: "لقيمات وحلويات التمر والهيل." },
    category: "food",
    emoji: "🍩",
    whatsapp: "971500000005",
    color: "#d9822b",
  },
  {
    id: "p6",
    slug: "oasis-greens",
    name: { en: "Oasis Greens", ar: "خضرة الواحة" },
    owner: { en: "Farm family (fictional)", ar: "عائلة مزارعين (خيالية)" },
    village: { en: "Liwa", ar: "ليوا" },
    story: { en: "Winter vegetables and herbs.", ar: "خضار شتوية وأعشاب." },
    category: "greens",
    emoji: "🥬",
    whatsapp: "971500000006",
    color: "#3f7a4a",
  },
];

export const products: Product[] = [
  { id: "x1", producerId: "p1", name: { en: "Khalas dates", ar: "تمر خلاص" }, unit: { en: "1 kg", ar: "١ كغ" }, price: 45, emoji: "🌴", kind: "product" },
  { id: "x2", producerId: "p1", name: { en: "Fard dates", ar: "تمر فرض" }, unit: { en: "1 kg", ar: "١ كغ" }, price: 30, emoji: "🌴", kind: "product" },
  { id: "x3", producerId: "p1", name: { en: "Family date box", ar: "صندوق تمر عائلي" }, unit: { en: "3 kg mixed", ar: "٣ كغ مشكل" }, price: 95, emoji: "📦", kind: "box" },
  { id: "x4", producerId: "p1", name: { en: "Fresh rutab (July pre-order)", ar: "رطب طازج (حجز مسبق يوليو)" }, unit: { en: "1 kg, farm pickup", ar: "١ كغ، استلام من المزرعة" }, price: 40, emoji: "🟤", kind: "rutab" },
  { id: "x5", producerId: "p1", name: { en: "Adopt a palm (1 season)", ar: "تبنَّ نخلة (موسم)" }, unit: { en: "harvest share + photo updates", ar: "حصة من المحصول + صور" }, price: 350, emoji: "🌱", kind: "sponsorship" },
  { id: "x6", producerId: "p2", name: { en: "Sidr honey", ar: "عسل سدر" }, unit: { en: "500 g", ar: "٥٠٠ غ" }, price: 180, emoji: "🍯", kind: "product" },
  { id: "x7", producerId: "p3", name: { en: "Sadu cushion", ar: "وسادة سدو" }, unit: { en: "each", ar: "للقطعة" }, price: 220, emoji: "🧶", kind: "product" },
  { id: "x8", producerId: "p4", name: { en: "Maleh jar", ar: "مرطبان مالح" }, unit: { en: "750 g", ar: "٧٥٠ غ" }, price: 70, emoji: "🐟", kind: "product" },
  { id: "x9", producerId: "p5", name: { en: "Luqaimat box", ar: "علبة لقيمات" }, unit: { en: "20 pcs", ar: "٢٠ قطعة" }, price: 35, emoji: "🍩", kind: "product", restricted: true },
  { id: "x10", producerId: "p6", name: { en: "Winter veg box", ar: "صندوق خضار شتوي" }, unit: { en: "5 kg", ar: "٥ كغ" }, price: 65, emoji: "🥬", kind: "box" },
];

export const youth: Youth[] = [
  { id: "y1", slug: "hamad", name: { en: "Hamad", ar: "حمد" }, age: 19, town: { en: "Madinat Zayed", ar: "مدينة زايد" }, languages: ["AR", "EN"], licensed: false, badges: ["First shift", "Storyteller"], rate: 180 },
  { id: "y2", slug: "shamma", name: { en: "Shamma", ar: "شمّة" }, age: 23, town: { en: "Liwa", ar: "ليوا" }, languages: ["AR", "EN", "FR"], licensed: true, badges: ["DCT-licensed guide", "Bilingual"], rate: 240 },
  { id: "y3", slug: "khalifa", name: { en: "Khalifa", ar: "خليفة" }, age: 20, town: { en: "Al Mirfa", ar: "المرفأ" }, languages: ["AR", "EN"], licensed: false, badges: ["First shift"], rate: 160 },
];

export const STATIONS = {
  liwa: { en: "Liwa station", ar: "محطة ليوا" },
  madinat_zayed: { en: "Madinat Zayed station", ar: "محطة مدينة زايد" },
};

export const SITES = [
  { id: "st1", name: { en: "Liwa 2027 festival stalls", ar: "أجنحة مهرجان ليوا ٢٠٢٧" } },
  { id: "st2", name: { en: "Umm Saeed's farm", ar: "مزرعة أم سعيد" } },
  { id: "st3", name: { en: "Tal Moreeb dune", ar: "تل مرعب" } },
  { id: "st4", name: { en: "Al Mirfa Fort", ar: "حصن المرفأ" } },
  { id: "st5", name: { en: "Madinat Zayed souq (verify)", ar: "سوق مدينة زايد (للتحقق)" } },
];

// Sourced context (docs/research.md). Shown apart from our metrics, never mixed in.
export const CONTEXT = [
  { v: "700,000+", l: { en: "visits to Liwa 2026 in 23 days", ar: "زيارة لمهرجان ليوا ٢٠٢٦ خلال ٢٣ يوماً" }, src: "Abu Dhabi Media Office" },
  { v: "~80,000", l: { en: "visitors, Liwa Date Festival 2026", ar: "زائر لمهرجان ليوا للرطب ٢٠٢٦" }, src: "Abu Dhabi Media Office" },
  { v: "80 min", l: { en: "Abu Dhabi to Liwa by Etihad Rail (since 30 Nov 2026)", ar: "من أبوظبي إلى ليوا بقطار الاتحاد (منذ ٣٠ نوفمبر ٢٠٢٦)" }, src: "Gulf News / The National" },
];

// ---- Simulated ledger (deterministic, all rows are seed) ----
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ORIGINS: Origin[] = ["uae_national", "uae_resident", "gcc", "other", "not_stated"];

export function buildSeedLedger(): ImpactEvent[] {
  const r = rng(2027);
  const out: ImpactEvent[] = [];
  let n = 0;
  const add = (e: Omit<ImpactEvent, "id">) => out.push({ id: `seed-${n++}`, ...e });
  const o = () => ORIGINS[Math.floor(r() * ORIGINS.length)];

  // Umm Saeed: matches docs/demo-flow.md (illustrative)
  add({ type: "order", amount: 14200, count: 296, producerId: "p1", phase: "festival", origin: "uae_national" });
  add({ type: "follow", amount: 0, count: 186, producerId: "p1", phase: "festival", origin: "not_stated" });
  add({ type: "sponsorship", amount: 42 * 350, count: 42, producerId: "p1", phase: "festival", origin: "gcc" });
  add({ type: "order", amount: 4800, count: 63, repeat: 41, producerId: "p1", phase: "after", origin: "uae_resident" });
  add({ type: "sponsorship", amount: 9 * 350, count: 9, producerId: "p1", phase: "after", origin: "uae_resident" });
  add({ type: "visit", amount: 24 * 60, count: 24, producerId: "p1", phase: "offseason", origin: "uae_resident" });
  add({ type: "preorder", amount: 9600, count: 120, producerId: "p1", phase: "july", origin: "uae_national" });
  add({ type: "pickup", amount: 0, count: 96, producerId: "p1", phase: "july", origin: "uae_national" });

  const base: Record<string, number> = { p2: 9800, p3: 7400, p4: 6100, p5: 8300, p6: 4600 };
  const decay: Record<Phase, number> = { festival: 1, after: 0.32, offseason: 0.22, july: 0.18 };
  for (const [pid, fest] of Object.entries(base)) {
    for (const ph of Object.keys(decay) as Phase[]) {
      const amt = Math.round(fest * decay[ph] * (0.85 + r() * 0.3));
      const cnt = Math.round(amt / 58);
      add({ type: "order", amount: amt, count: cnt, repeat: ph === "festival" ? 0 : Math.round(cnt * (0.5 + r() * 0.2)), producerId: pid, phase: ph, origin: o() });
    }
    add({ type: "follow", amount: 0, count: Math.round(fest / 90), producerId: pid, phase: "festival", origin: "not_stated" });
  }

  // Youth hours (Hamad: 43.5 h / AED 1,920 before the demo adds 2.5 h / AED 180)
  add({ type: "youth_hours", amount: 1920, count: 14, hours: 43.5, youthId: "y1", phase: "festival", origin: "not_stated" });
  add({ type: "youth_hours", amount: 3100, count: 16, hours: 52, youthId: "y2", phase: "festival", origin: "not_stated" });
  add({ type: "youth_hours", amount: 1480, count: 9, hours: 31, youthId: "y3", phase: "after", origin: "not_stated" });
  add({ type: "youth_hours", amount: 2160, count: 9, hours: 27, youthId: "y2", phase: "july", origin: "not_stated" });

  // Passport stamps by site
  const stamps: [string, Phase, number][] = [
    ["st1", "festival", 1840], ["st2", "festival", 212], ["st3", "festival", 960],
    ["st2", "july", 188], ["st4", "offseason", 74], ["st5", "after", 51],
  ];
  for (const [siteId, phase, count] of stamps) add({ type: "stamp", amount: 0, count, siteId, phase, origin: "not_stated" });

  // Self-reported origin of buyers (our users only)
  return out;
}
