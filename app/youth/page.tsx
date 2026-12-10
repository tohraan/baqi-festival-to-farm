"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { summarize, aed } from "@/lib/impact";
import { STATIONS } from "@/lib/seed";
import { Kpi, PageTitle, Seed } from "@/components/ui";
import type { TourBooking } from "@/lib/types";

export default function YouthHome() {
  const { s, set, t, tr, log } = useStore();
  const y = s.youth[0];
  const mineLedger = s.ledger.filter((e) => e.youthId === y.id);
  const m = summarize(mineLedger);
  const mine = s.bookings.filter((b) => b.youthId === y.id);
  const upd = (id: string, patch: Partial<TourBooking>) => set((p) => ({ bookings: p.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)) }));
  function finish(b: TourBooking) {
    upd(b.id, { status: "done" });
    log({ type: "youth_hours", amount: b.fee, count: 1, hours: b.hours, youthId: y.id, label: "Station welcome + farm visit" }, t(`+${b.hours} h logged · AED ${b.fee} earned · badge unlocked 🏅`, `+${b.hours} ساعة · ${b.fee} درهم · وسام جديد 🏅`));
    if (!y.badges.includes("First farm visit")) set((p) => ({ youth: p.youth.map((x) => (x.id === y.id ? { ...x, badges: [...x.badges, "First farm visit"] } : x)) }));
  }
  return (
    <div>
      <PageTitle kicker={t("Youth hub", "مركز الشباب")} title={t(`Hamad's season`, "موسم حمد")} sub={t("19 · Madinat Zayed · host (fictional)", "١٩ · مدينة زايد · مضيف (خيالي)")} />
      <div className="mb-3 flex items-center gap-2"><Seed /><Link href="/youth/join" className="text-xs font-semibold text-palm underline">{t("Profile & credentials", "الملف والاعتمادات")}</Link></div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi accent v={`${m.youthHours} h`} l={t("paid hours this season", "ساعات مدفوعة هذا الموسم")} />
        <Kpi v={aed(m.youthEarnings)} l={t("earned, stays in Al Dhafra", "دخل يبقى في الظفرة")} />
        <Kpi v={String(y.badges.length)} l={t("skill badges", "أوسمة مهارات")} />
        <Kpi v={String(mine.filter((b) => b.status === "done").length)} l={t("bookings done today", "حجوزات منجزة اليوم")} />
      </div>
      <div className="card mt-6">
        <h2 className="text-xl font-semibold">{t("Booking requests", "طلبات الحجز")}</h2>
        {mine.length === 0 && <p className="mt-2 text-sm text-date/60">{t("No requests yet. Book Hamad from ", "لا طلبات بعد. احجز حمد من ")}<Link className="text-palm underline" href="/go">/go</Link>.</p>}
        <ul className="mt-3 space-y-3">
          {mine.map((b) => (
            <li key={b.id} className="pop flex flex-wrap items-center gap-3 rounded-2xl bg-sand p-4">
              <div className="flex-1">
                <div className="font-semibold">🚆 {tr(STATIONS[b.station])} {b.arrival} → {b.destination}</div>
                <div className="text-xs text-date/60">{b.hours} h · AED {b.fee} · <span className="chip">{b.status}</span></div>
              </div>
              {b.status === "requested" && <button className="btn !bg-palm" onClick={() => upd(b.id, { status: "accepted" })}>{t("Accept", "قبول")}</button>}
              {b.status === "accepted" && <button className="btn" onClick={() => upd(b.id, { status: "in_progress" })}>{t("Check in", "تسجيل حضور")}</button>}
              {b.status === "in_progress" && <button className="btn !bg-saffron" onClick={() => finish(b)}>{t("Check out", "تسجيل انصراف")}</button>}
              {b.status === "done" && <span className="text-sm font-semibold text-palm">✓ {t("Logged", "سُجّل")}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="card mt-4">
        <h2 className="text-xl font-semibold">{t("Badges", "الأوسمة")}</h2>
        <div className="mt-3 flex flex-wrap gap-2">{y.badges.map((b) => <span key={b} className="pop rounded-2xl bg-dune px-4 py-2 text-sm font-semibold">🏅 {b}</span>)}</div>
      </div>
    </div>
  );
}
