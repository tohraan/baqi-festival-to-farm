"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";
import { ROLES, roleForPath } from "@/lib/roles";
import { DEMO_PRODUCER } from "@/lib/seed";
import { Logo } from "./Logo";
import type { Phase } from "@/lib/types";

export const CLOCK: { id: Phase; en: string; ar: string }[] = [
  { id: "festival", en: "14 Dec", ar: "١٤ ديسمبر" },
  { id: "after", en: "20 Jan", ar: "٢٠ يناير" },
  { id: "july", en: "18 Jul", ar: "١٨ يوليو" },
];

function RoleMenu() {
  const { s, set, t } = useStore();
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const current = ROLES.find((r) => r.id === (roleForPath(path) ?? s.persona)) ?? ROLES[0];
  useEffect(() => {
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  return (
    <div ref={box} className="relative">
      <button onClick={() => setOpen(!open)} aria-haspopup="menu" aria-expanded={open}
        className="flex items-center gap-2 rounded-md border border-dune bg-white px-2.5 py-1.5 text-sm hover:border-ink">
        <span className="hidden text-ink/50 sm:inline">{t("Viewing as", "تعرض بصفتك")}</span>
        <span className="font-semibold">{t(current.en, current.ar)}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" className={open ? "rotate-180" : ""}><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      {open && (
        <div role="menu" className="absolute end-0 top-full z-50 mt-2 w-72 rounded-md border border-dune bg-sand p-1">
          {ROLES.map((r) => (
            <button key={r.id} role="menuitem"
              onClick={() => { set({ persona: r.id }); setOpen(false); router.push(r.home); }}
              className={`block w-full rounded px-3 py-2.5 text-start hover:bg-white ${r.id === current.id ? "bg-white" : ""}`}>
              <div className="flex items-center justify-between text-sm font-semibold">
                {t(r.en, r.ar)}
                {r.id === current.id && <span className="h-1.5 w-1.5 rounded-full bg-saffron" />}
              </div>
              <div className="mt-0.5 text-xs leading-snug text-ink/60">{t(r.descEn, r.descAr)}</div>
            </button>
          ))}
          <div className="rule mx-3 my-1" />
          <p className="px-3 pb-2 pt-1 text-[11px] leading-snug text-ink/50">
            {t("Demo switch. In use, each role signs in and sees only its own menu.", "للعرض فقط. عند الاستخدام، يسجّل كل دور دخوله ويرى قائمته فقط.")}
          </p>
        </div>
      )}
    </div>
  );
}

/** Messages for the role being viewed: approvals to exhibitors, new designs to the organizer, urgent shifts to youth. */
function Inbox() {
  const { s, set, t } = useStore();
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const role = roleForPath(path) ?? s.persona;
  const to = role === "producer" ? DEMO_PRODUCER : role === "organizer" ? "organizer" : role === "youth" ? s.youth[0]?.id : null;
  useEffect(() => {
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  if (!to) return null;
  const mine = s.inbox.filter((m) => m.to === to).sort((a, b) => b.at.localeCompare(a.at));
  const unread = mine.filter((m) => !m.read).length;
  const markRead = (ids: string[]) => set((p) => ({ inbox: p.inbox.map((m) => (ids.includes(m.id) ? { ...m, read: true } : m)) }));
  return (
    <div ref={box} className="relative">
      <button onClick={() => setOpen(!open)} aria-haspopup="dialog" aria-expanded={open}
        aria-label={t(`Inbox, ${unread} unread`, `الوارد، ${unread} غير مقروء`)}
        className="relative grid h-8 w-8 place-items-center rounded-md border border-dune bg-white hover:border-ink">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M2 9.5V13h12V9.5M2 9.5 4 3h8l2 6.5M2 9.5h3.5l1 1.5h3l1-1.5H14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>
        {unread > 0 && <span className="num absolute -end-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-saffron px-1 text-[10px] font-semibold text-white">{unread}</span>}
      </button>
      {open && (
        <div role="dialog" aria-label={t("Inbox", "الوارد")} className="fixed inset-x-3 top-14 z-50 rounded-md border border-dune bg-sand p-1 sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:mt-2 sm:w-80">
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-sm font-semibold">{t("Inbox", "الوارد")}</span>
            {unread > 0 && <button className="text-xs text-ink/60 underline" onClick={() => markRead(mine.map((m) => m.id))}>{t("Mark all read", "تعليم الكل كمقروء")}</button>}
          </div>
          {mine.length === 0 ? (
            <p className="px-3 pb-3 text-sm text-ink/60">{t("Nothing yet. Updates from the other roles land here.", "لا شيء بعد. تصل هنا التحديثات من الأدوار الأخرى.")}</p>
          ) : (
            <ul className="max-h-80 overflow-y-auto">
              {mine.map((m) => (
                <li key={m.id}>
                  <button onClick={() => { markRead([m.id]); setOpen(false); router.push(m.href); }}
                    className={`flex w-full gap-2 rounded px-3 py-2.5 text-start text-sm hover:bg-white ${m.read ? "text-ink/60" : ""}`}>
                    <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${m.read ? "" : "bg-saffron"}`} />
                    <span className="leading-snug">{t(m.en, m.ar)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { s, set, t } = useStore();
  const path = usePathname();
  const role = ROLES.find((r) => r.id === (roleForPath(path) ?? s.persona)) ?? ROLES[0];
  const isLanding = path === "/";
  const navRef = useRef<HTMLElement>(null);
  // On phones the role nav scrolls sideways: keep the current page's tab in view.
  useEffect(() => {
    navRef.current?.querySelector<HTMLElement>('[aria-current="page"]')?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [path, s.lang]);
  return (
    <header className="sticky top-0 z-40 border-b border-dune bg-sand/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <Link href="/"><Logo /></Link>
        {!isLanding && (
          <nav ref={navRef} aria-label={t("Pages", "الصفحات")} className="no-scrollbar order-3 -mx-1 flex w-full gap-4 overflow-x-auto px-1 text-sm sm:order-none sm:w-auto">
            {role.nav.map((l) => {
              const on = l.exact ? path === l.match : path.startsWith(l.match);
              return (
                <Link key={l.href} href={l.href} aria-current={on ? "page" : undefined} className={`whitespace-nowrap border-b-2 py-1 ${on ? "border-saffron font-semibold text-ink" : "border-transparent text-ink/60 hover:text-ink"}`}>
                  {t(l.en, l.ar)}
                </Link>
              );
            })}
          </nav>
        )}
        <div className="ms-auto flex items-center gap-3">
          <div className="hidden items-center gap-1.5 md:flex">
            <span className="hidden text-[11px] text-ink/50 lg:inline">{t("Demo date", "تاريخ العرض")}</span>
            <div className="flex overflow-hidden rounded-md border border-dune bg-white">
              {CLOCK.map((c) => (
                <button key={c.id} onClick={() => set({ clock: c.id })}
                  className={`num px-2 py-1 text-[11px] ${s.clock === c.id ? "bg-ink text-sand" : "text-ink/60 hover:text-ink"}`}>
                  {t(c.en, c.ar)}
                </button>
              ))}
            </div>
          </div>
          {!isLanding && <Inbox />}
          <RoleMenu />
          <button onClick={() => set({ lang: s.lang === "en" ? "ar" : "en" })} className="text-sm font-semibold text-ink/70 hover:text-ink">
            {s.lang === "en" ? "عربي" : "EN"}
          </button>
        </div>
      </div>
      {s.toast && (
        <div className="pop fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-md bg-ink px-4 py-2.5 text-sm text-sand">{s.toast}</div>
      )}
    </header>
  );
}
