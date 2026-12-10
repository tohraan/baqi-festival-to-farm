"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { Logo } from "./Logo";
import type { Phase } from "@/lib/types";

export const CLOCK: { id: Phase; en: string; ar: string }[] = [
  { id: "festival", en: "14 Dec", ar: "١٤ ديسمبر" },
  { id: "after", en: "20 Jan", ar: "٢٠ يناير" },
  { id: "july", en: "18 Jul", ar: "١٨ يوليو" },
];

export function Header() {
  const { s, set, t } = useStore();
  const path = usePathname();
  const links = [
    { href: "/producer", match: "/producer", en: "Farm", ar: "المزرعة" },
    { href: "/p/umm-saeed", match: "/p/", en: "Buyer", ar: "المشتري" },
    { href: "/go", match: "/go", en: "Train to farm", ar: "من القطار" },
    { href: "/youth", match: "/youth", en: "Hosts", ar: "المضيفون" },
    { href: "/impact", match: "/impact", en: "Ledger", ar: "السجل" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-dune bg-sand/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <Link href="/"><Logo /></Link>
        <nav className="order-3 -mx-1 flex w-full gap-4 overflow-x-auto px-1 text-sm sm:order-none sm:w-auto">
          {links.map((l) => {
            const on = path.startsWith(l.match);
            return (
              <Link key={l.href} href={l.href} className={`whitespace-nowrap border-b-2 py-1 ${on ? "border-saffron font-semibold text-ink" : "border-transparent text-ink/60 hover:text-ink"}`}>
                {t(l.en, l.ar)}
              </Link>
            );
          })}
        </nav>
        <div className="ms-auto flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="hidden text-[11px] text-ink/50 md:inline">{t("Demo date", "تاريخ العرض")}</span>
            <div className="flex overflow-hidden rounded-md border border-dune bg-white">
              {CLOCK.map((c) => (
                <button key={c.id} onClick={() => set({ clock: c.id })}
                  className={`num px-2 py-1 text-[11px] ${s.clock === c.id ? "bg-ink text-sand" : "text-ink/60 hover:text-ink"}`}>
                  {t(c.en, c.ar)}
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => set({ lang: s.lang === "en" ? "ar" : "en" })} className="text-sm font-semibold text-ink/70 hover:text-ink">
            {s.lang === "en" ? "عربي" : "English"}
          </button>
        </div>
      </div>
      {s.toast && (
        <div className="pop fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-md bg-ink px-4 py-2.5 text-sm text-sand">{s.toast}</div>
      )}
    </header>
  );
}
