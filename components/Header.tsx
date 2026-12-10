"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import type { Phase } from "@/lib/types";

const CLOCK: { id: Phase; en: string; ar: string }[] = [
  { id: "festival", en: "Liwa 2027 · Dec", ar: "ليوا ٢٠٢٧ · ديسمبر" },
  { id: "after", en: "+30 days · Jan", ar: "+٣٠ يوماً · يناير" },
  { id: "july", en: "Date Festival · Jul", ar: "مهرجان الرطب · يوليو" },
];

export function Header() {
  const { s, set, t } = useStore();
  const path = usePathname();
  const links = [
    { href: "/producer", en: "Producer", ar: "المنتج" },
    { href: "/p/umm-saeed", en: "Visitor", ar: "الزائر" },
    { href: "/youth", en: "Youth", ar: "الشباب" },
    { href: "/impact", en: "Impact", ar: "الأثر" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-date/10 bg-sand/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="display text-2xl font-semibold tracking-tight text-date">Baqi</span>
          <span className="text-lg font-semibold text-saffron">باقي</span>
        </Link>
        <nav className="order-3 flex w-full gap-1 overflow-x-auto sm:order-none sm:w-auto">
          {links.map((l) => (
            <Link key={l.href} href={l.href}
              className={`rounded-full px-3 py-1.5 text-sm font-medium ${path.startsWith(l.href.split("/").slice(0, 2).join("/")) && l.href !== "/" ? "bg-date text-sand" : "hover:bg-dune/60"}`}>
              {t(l.en, l.ar)}
            </Link>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <div className="flex rounded-full bg-white/70 p-0.5 ring-1 ring-date/15" title={t("Demo clock: sets the phase for new actions", "ساعة العرض: تحدد مرحلة الإجراءات الجديدة")}>
            {CLOCK.map((c) => (
              <button key={c.id} onClick={() => set({ clock: c.id })}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold sm:text-xs ${s.clock === c.id ? "bg-saffron text-white" : "text-date/70"}`}>
                {t(c.en, c.ar)}
              </button>
            ))}
          </div>
          <button onClick={() => set({ lang: s.lang === "en" ? "ar" : "en" })} className="btn-ghost !px-3 !py-1.5">
            {s.lang === "en" ? "عربي" : "EN"}
          </button>
        </div>
      </div>
      {s.toast && (
        <div className="pop fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-sand shadow-xl">
          {s.toast}
        </div>
      )}
    </header>
  );
}
