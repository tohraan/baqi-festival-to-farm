// Rule-based "voice-to-listing" drafter. Output is always labelled "AI draft, please confirm".
export interface Draft {
  key: string;
  name: { en: string; ar: string };
  emoji: string;
  unit: { en: string; ar: string };
  price: number | null;
  restricted: boolean;
}

const CATALOG: { re: RegExp; key: string; en: string; ar: string; emoji: string; restricted?: boolean }[] = [
  { re: /دباس|dabbas|dabas/i, key: "dabbas", en: "Dabbas dates", ar: "تمر دباس", emoji: "🌴" },
  { re: /خلاص|khalas/i, key: "khalas", en: "Khalas dates", ar: "تمر خلاص", emoji: "🌴" },
  { re: /فرض|fard/i, key: "fard", en: "Fard dates", ar: "تمر فرض", emoji: "🌴" },
  { re: /خنيزي|khenaizi|khunaizi/i, key: "khenaizi", en: "Khenaizi dates", ar: "تمر خنيزي", emoji: "🌴" },
  { re: /رطب|rutab/i, key: "rutab", en: "Fresh rutab (farm pickup)", ar: "رطب طازج (استلام من المزرعة)", emoji: "🟤" },
  { re: /دبس|dibs|syrup/i, key: "dibs", en: "Date syrup (dibs)", ar: "دبس التمر", emoji: "🫙", restricted: true },
  { re: /عسل|honey/i, key: "honey", en: "Honey", ar: "عسل", emoji: "🍯" },
  { re: /لقيمات|luqaimat/i, key: "luqaimat", en: "Luqaimat", ar: "لقيمات", emoji: "🍩", restricted: true },
  { re: /سعف|خوص|basket|saf/i, key: "saf", en: "Palm-frond basket", ar: "سلة سعف", emoji: "🧺" },
  { re: /سدو|sadu/i, key: "sadu", en: "Sadu weaving", ar: "نسيج السدو", emoji: "🧶" },
];

const WORDS: [RegExp, number][] = [
  [/^(مية|مائة|مئة)$/, 100], [/^(ميتين|مئتين|مائتين)$/, 200], [/^(عشرين)$/, 20], [/^(ثلاثين|تلاثين)$/, 30],
  [/^(اربعين|أربعين)$/, 40], [/^(خمسين)$/, 50], [/^(ستين)$/, 60], [/^(سبعين)$/, 70], [/^(ثمانين)$/, 80], [/^(تسعين)$/, 90],
  [/^(عشر|عشرة)$/, 10], [/^(خمس|خمسة)$/, 5], [/^(ست|ستة)$/, 6], [/^(سبع|سبعة)$/, 7], [/^(ثمان|ثمانية)$/, 8],
  [/^(تسع|تسعة)$/, 9], [/^(اربع|أربع|اربعة|أربعة)$/, 4], [/^(ثلاث|ثلاثة)$/, 3], [/^(اثنين|اثنان)$/, 2],
];

function toWestern(s: string) {
  return s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

function priceIn(seg: string): number | null {
  const digits = toWestern(seg).match(/\d+/g);
  if (digits) return Number(digits[digits.length - 1]);
  let total = 0;
  for (let w of seg.split(/[\s،,.]+/)) {
    w = w.replace(/^و?ب?ـ?/, "");
    for (const [re, v] of WORDS) if (re.test(w)) { total += v; break; }
  }
  return total || null;
}

export function draftFromTranscript(transcript: string): Draft[] {
  const hits = CATALOG.map((c) => ({ c, i: transcript.search(c.re) }))
    .filter((h) => h.i >= 0)
    .sort((a, b) => a.i - b.i);
  return hits.map((h, k) => {
    const seg = transcript.slice(h.i, k + 1 < hits.length ? hits[k + 1].i : undefined);
    const box = /صندوق|box|علبة/i.test(seg);
    return {
      key: h.c.key,
      name: { en: h.c.en, ar: h.c.ar },
      emoji: h.c.emoji,
      unit: box ? { en: "box", ar: "صندوق" } : { en: "1 kg", ar: "١ كغ" },
      price: priceIn(seg.replace(h.c.re, "")),
      restricted: !!h.c.restricted,
    };
  });
}

export const SAMPLE_TRANSCRIPT = "عندي تمر دباس، الكيلو بثلاثين. وخلاص الكيلو بخمسة وأربعين. ورطب في الصيف بأربعين. ودبس التمر بخمسة وعشرين";
