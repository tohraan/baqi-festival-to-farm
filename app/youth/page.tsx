"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { summarize, aed } from "@/lib/impact";
import { STATIONS } from "@/lib/seed";
import { Kpi, PageTitle, Seed } from "@/components/ui";
import type { Shift, TourBooking } from "@/lib/types";
import { SHIFT_ROLE } from "@/lib/venue";

export default function YouthHome() {
  const { s, set, t, tr, log } = useStore();
  const y = s.youth[0];
  const mineLedger = s.ledger.filter((e) => e.youthId === y.id);
  const m = summarize(mineLedger);
  const mine = s.bookings.filter((b) => b.youthId === y.id);
  const upd = (id: string, patch: Partial<TourBooking>) => set((p) => ({ bookings: p.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)) }));
  function finish(b: TourBooking) {
    upd(b.id, { status: "done" });
    log({ type: "youth_hours", amount: b.fee, count: 1, hours: b.hours, youthId: y.id, label: "Station welcome + farm visit" }, t(`+${b.hours} h logged · AED ${b.fee} earned · badge unlocked `, `+${b.hours} ساعة · ${b.fee} درهم · وسام جديد `));
    if (!y.badges.includes("First farm visit")) set((p) => ({ youth: p.youth.map((x) => (x.id === y.id ? { ...x, badges: [...x.badges, "First farm visit"] } : x)) }));
  }
  const shifts = s.shifts.filter((x) => x.status === "open" || x.youthId === y.id);
  const updS = (id: string, patch: Partial<Shift>) => set((p) => ({ shifts: p.shifts.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
  function endShift(x: Shift) {
    updS(x.id, { status: "done" });
    log({ type: "youth_hours", amount: x.hours * x.rate, count: 1, hours: x.hours, youthId: y.id, label: `Market shift: ${SHIFT_ROLE[x.role].en}` }, t(`+${x.hours} h logged · AED ${x.hours * x.rate} earned`, `+${x.hours} ساعة · ${x.hours * x.rate} درهم`));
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
        <div className="flex items-baseline justify-between"><h2 className="text-xl font-semibold">{t("Market shifts", "مناوبات السوق")}</h2><span className="text-xs text-ink/50">{t("posted by the organizer", "ينشرها المنظّم")}</span></div>
        <ul className="mt-3 divide-y divide-dune">
          {shifts.map((x) => (
            <li key={x.id} className="flex flex-wrap items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{tr(SHIFT_ROLE[x.role])} · {tr(s.zones.find((z) => z.id === x.zoneId)!.name)}</div>
                <div className="num text-xs text-ink/60"><bdi dir="ltr">{x.day} · {x.start}–{x.end} · {x.hours} h · AED {x.hours * x.rate}</bdi></div>
              </div>
              {x.status === "open" && <button className="btn !py-2" onClick={() => updS(x.id, { status: "taken", youthId: y.id })}>{t("Take shift", "خذ المناوبة")}</button>}
              {x.status === "taken" && <button className="btn !py-2" onClick={() => updS(x.id, { status: "in_progress" })}>{t("Check in", "تسجيل حضور")}</button>}
              {x.status === "in_progress" && <button className="btn !bg-saffron !py-2" onClick={() => endShift(x)}>{t("Check out", "تسجيل انصراف")}</button>}
              {x.status === "done" && <span className="text-sm font-semibold text-palm">{t("Paid and logged", "دُفع وسُجّل")}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="card mt-4">
        <h2 className="text-xl font-semibold">{t("Station-to-farm requests", "طلبات الاستقبال من المحطة")}</h2>
        {mine.length === 0 && <p className="mt-2 text-sm text-date/60">{t("No requests yet. Book Hamad from ", "لا طلبات بعد. احجز حمد من ")}<Link className="text-palm underline" href="/go">/go</Link>.</p>}
        <ul className="mt-3 space-y-3">
          {mine.map((b) => (
            <li key={b.id} className="pop flex flex-wrap items-center gap-3 rounded-md bg-sand p-4">
              <div className="flex-1">
                <div className="font-semibold">{tr(STATIONS[b.station])} {b.arrival} → {b.destination}</div>
                <div className="text-xs text-date/60">{b.hours} h · AED {b.fee} · <span className="chip">{b.status}</span></div>
              </div>
              {b.status === "requested" && <button className="btn !bg-palm" onClick={() => upd(b.id, { status: "accepted" })}>{t("Accept", "قبول")}</button>}
              {b.status === "accepted" && <button className="btn" onClick={() => upd(b.id, { status: "in_progress" })}>{t("Check in", "تسجيل حضور")}</button>}
              {b.status === "in_progress" && <button className="btn !bg-saffron" onClick={() => finish(b)}>{t("Check out", "تسجيل انصراف")}</button>}
              {b.status === "done" && <span className="text-sm font-semibold text-palm">{t("Logged", "سُجّل")}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="card mt-4">
        <h2 className="text-xl font-semibold">{t("Badges", "الأوسمة")}</h2>
        <div className="mt-3 flex flex-wrap gap-2">{y.badges.map((b) => <span key={b} className="pop rounded-md bg-dune px-4 py-2 text-sm font-semibold">{b}</span>)}</div>
      </div>
    </div>
  );
}
