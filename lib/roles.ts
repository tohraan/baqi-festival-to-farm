import type { Persona } from "./store";

export interface RoleDef {
  id: Persona;
  en: string;
  ar: string;
  descEn: string;
  descAr: string;
  home: string;
  nav: { href: string; match: string; en: string; ar: string; exact?: boolean }[];
}

export const ROLES: RoleDef[] = [
  {
    id: "visitor", en: "Visitor", ar: "الزائر", home: "/visit",
    descEn: "Live map of the market, stalls, train to farm", descAr: "خريطة السوق الحية، الأجنحة، من القطار إلى المزرعة",
    nav: [
      { href: "/visit", match: "/visit", en: "Live map", ar: "الخريطة الحية", exact: true },
      { href: "/visit/stalls", match: "/visit/stalls", en: "Stalls", ar: "الأجنحة" },
      { href: "/go", match: "/go", en: "Train to farm", ar: "من القطار" },
      { href: "/visit/passport", match: "/visit/passport", en: "My passport", ar: "جوازي" },
    ],
  },
  {
    id: "producer", en: "Exhibitor", ar: "العارض", home: "/producer",
    descEn: "Plot, stall design, products, sales after the festival", descAr: "القطعة وتصميم الجناح والمنتجات والمبيعات بعد المهرجان",
    nav: [
      { href: "/producer", match: "/producer", en: "Today", ar: "اليوم", exact: true },
      { href: "/producer/plot", match: "/producer/plot", en: "My plot", ar: "قطعتي" },
      { href: "/producer/stall", match: "/producer/stall", en: "Stall design", ar: "تصميم الجناح" },
      { href: "/producer/products", match: "/producer/products", en: "Products", ar: "المنتجات" },
      { href: "/producer/qr", match: "/producer/qr", en: "QR poster", ar: "ملصق QR" },
    ],
  },
  {
    id: "youth", en: "Youth crew", ar: "الشباب", home: "/youth",
    descEn: "Paid market shifts and station-to-farm hosting", descAr: "مناوبات مدفوعة في السوق واستضافة الزوار",
    nav: [
      { href: "/youth", match: "/youth", en: "Shifts and tours", ar: "المناوبات والجولات", exact: true },
      { href: "/youth/join", match: "/youth/join", en: "Join", ar: "انضم" },
    ],
  },
  {
    id: "organizer", en: "Organizer", ar: "المنظّم", home: "/admin",
    descEn: "Live operations, layout, approvals, staffing, impact", descAr: "التشغيل المباشر والمخطط والموافقات والتوظيف والأثر",
    nav: [
      { href: "/admin", match: "/admin", en: "Live ops", ar: "التشغيل المباشر", exact: true },
      { href: "/admin/layout", match: "/admin/layout", en: "Layout", ar: "المخطط" },
      { href: "/admin/applications", match: "/admin/applications", en: "Applications", ar: "الطلبات" },
      { href: "/admin/staffing", match: "/admin/staffing", en: "Staffing", ar: "التوظيف" },
      { href: "/impact", match: "/impact", en: "Impact", ar: "الأثر" },
      { href: "/admin/setup", match: "/admin/setup", en: "Setup", ar: "الإعداد" },
    ],
  },
];

export function roleForPath(path: string): Persona | null {
  if (path.startsWith("/admin") || path.startsWith("/impact")) return "organizer";
  if (path.startsWith("/producer")) return "producer";
  if (path.startsWith("/youth")) return "youth";
  if (path.startsWith("/visit") || path.startsWith("/p/") || path.startsWith("/go")) return "visitor";
  return null;
}
