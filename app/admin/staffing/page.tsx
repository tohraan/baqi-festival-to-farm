"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { SHIFT_ROLE } from "@/lib/venue";
import { PageTitle, Kpi } from "@/components/ui";
import { aed } from "@/lib/impact";
import { downloadCsv } from "@/lib/csv";
import type { Shift, ShiftRole } from "@/lib/types";

const hrs = (a: string, b: string) => { const [h1, m1] = a.split(":").map(Number); const [h2, m2] = b.split(":").map(Number); return Math.max(0.5, ((h2 * 60 + m2) - (h1 * 60 + m1)) / 60); };

export default function Staffing() {
  const { s, set, t, tr } = useStore();
  const [f, setF] = useState({ zoneId: "z_food", role: "steward" as ShiftRole, start: "18:00", end: "22:00", rate: s.event.youthRate });
  const cost = s.shifts.reduce((a, x) => a + x.hours * x.rate, 0);
  const filled = s.shifts.filter((x) => x.status !== "open");
  const post = () => {
    const sh: Shift = { id: `sh${Date.now()}`, ...f, day: "14 Dec", hours: hrs(f.start, f.end), status: "open" };
    set((p) => ({ shifts: [...p.shifts, sh], toast: t("Shift posted to the youth crew", "نُشرت المناوبة لفريق الشباب") }));
  };
  return (
    <div className="pb-10">
      <PageTitle kicker={t("Organizer · staffing", "المنظّم · التوظيف")} title={t("Youth shifts", "مناوبات الشباب")}
        sub={t("Paid shifts for young people from Al Dhafra: stewarding, stall help, info desk, parking. Posted here, taken in the youth app, logged to the impact ledger on check-out.", "مناوبات مدفوعة لشباب الظفرة: تنظيم الحشود، مساعدة الأجنحة، الاستعلامات، المواقف. تُنشر هنا، وتُحجز في تطبيق الشباب، وتُسجّل في سجل الأثر عند الانصراف.")} />
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        <Kpi v={String(s.shifts.length)} l={t("shifts tonight", "مناوبات الليلة")} />
        <Kpi v={`${filled.length}/${s.shifts.length}`} l={t("filled", "مشغولة")} />
        <Kpi v={String(s.shifts.reduce((a, x) => a + x.hours, 0))} l={t("hours", "ساعات")} />
        <Kpi v={aed(cost)} l={t("paid to local youth if all filled", "تُدفع لشباب المنطقة إن شُغلت كلها")} accent />
      </div>
      <div className="mt-4 flex justify-end">
        <button className="btn-ghost !py-1.5 text-sm" onClick={() => downloadCsv("baqi-youth-shifts.csv", s.shifts.map((x) => {
          const y = s.youth.find((v) => v.id === x.youthId);
          return { shift: x.id, day: x.day, zone: s.zones.find((z) => z.id === x.zoneId)?.name.en, role: SHIFT_ROLE[x.role].en, start: x.start, end: x.end, hours: x.hours, rate_aed_per_h: x.rate, pay_aed: x.status === "done" ? x.hours * x.rate : 0, youth: y?.name.en ?? "", status: x.status };
        }))}>{t("Export CSV for payroll", "تصدير CSV للرواتب")}</button>
      </div>

      <div className="card mt-6 !p-4">
        <h2 className="font-semibold">{t("Post a shift", "انشر مناوبة")}</h2>
        <div className="mt-3 grid gap-3 text-sm sm:grid-cols-6">
          <select className="input !py-2 sm:col-span-2" value={f.zoneId} onChange={(e) => setF({ ...f, zoneId: e.target.value })}>{s.zones.map((z) => <option key={z.id} value={z.id}>{tr(z.name)}</option>)}</select>
          <select className="input !py-2" value={f.role} onChange={(e) => setF({ ...f, role: e.target.value as ShiftRole })}>{(Object.keys(SHIFT_ROLE) as ShiftRole[]).map((r) => <option key={r} value={r}>{tr(SHIFT_ROLE[r])}</option>)}</select>
          <input className="input num !py-2" type="time" value={f.start} onChange={(e) => setF({ ...f, start: e.target.value })} />
          <input className="input num !py-2" type="time" value={f.end} onChange={(e) => setF({ ...f, end: e.target.value })} />
          <div className="flex gap-2"><input className="input num !py-2" type="number" min={20} value={f.rate} onChange={(e) => setF({ ...f, rate: Number(e.target.value) })} aria-label="AED per hour" /><button className="btn !py-2" onClick={post}>{t("Post", "انشر")}</button></div>
        </div>
        <p className="mt-2 text-xs text-ink/50">{t("Rate is AED per hour (demo figure).", "الأجر بالدرهم للساعة (رقم تجريبي).")}</p>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead><tr className="border-b-2 border-ink text-xs text-ink/60">
            {[t("Zone", "المنطقة"), t("Role", "الدور"), t("Time", "الوقت"), t("Pay", "الأجر"), t("Who", "من"), t("Status", "الحالة"), ""].map((h, i) => <th key={i} className="py-2 text-start font-normal">{h}</th>)}
          </tr></thead>
          <tbody>
            {s.shifts.map((x) => {
              const y = s.youth.find((v) => v.id === x.youthId);
              return (
                <tr key={x.id} className="border-b border-dune">
                  <td className="py-2">{tr(s.zones.find((z) => z.id === x.zoneId)!.name)}</td>
                  <td>{tr(SHIFT_ROLE[x.role])}</td>
                  <td className="num"><bdi dir="ltr">{x.start}–{x.end}</bdi></td>
                  <td className="num"><bdi dir="ltr">{aed(x.hours * x.rate)}</bdi></td>
                  <td>{y ? tr(y.name) : <span className="text-ink/40">—</span>}</td>
                  <td className={x.status === "open" ? "text-saffron" : x.status === "done" ? "text-palm" : ""}>{{ open: t("Open", "شاغرة"), taken: t("Taken", "محجوزة"), in_progress: t("On shift", "في المناوبة"), done: t("Done", "منتهية") }[x.status]}</td>
                  <td className="text-end">{x.status === "open" && <button className="text-xs text-ink/50 hover:text-saffron" onClick={() => set((p) => ({ shifts: p.shifts.filter((v) => v.id !== x.id) }))}>{t("Cancel", "إلغاء")}</button>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
