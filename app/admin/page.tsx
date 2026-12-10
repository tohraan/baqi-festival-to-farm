"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";
import { msg, useStore } from "@/lib/store";
import { useSim } from "@/lib/useSim";
import { ALERT_ON, LEVEL_LABEL, fmtTime, heat, level, occupancy, queueMinutes } from "@/lib/sim";
import { SHIFT_ROLE } from "@/lib/venue";
import { SimBar } from "@/components/SimBar";
import { Kpi } from "@/components/ui";

const Twin3D = dynamic(() => import("@/components/Twin3D"), { ssr: false, loading: () => <div className="grid h-[460px] place-items-center rounded-md border border-dune text-sm text-ink/50">Loading the twin…</div> });

export default function LiveOps() {
  const { s, set, t, tr } = useStore();
  const sim = useSim(s.zones);
  const [zoneId, setZoneId] = useState<string | null>(null);
  const labels = useMemo(() => Object.fromEntries(s.zones.map((z) => [z.id, tr(z.name)])), [s.zones, tr]);
  const hour = Math.floor(sim.t / 60);
  const alerts = s.zones
    .filter((z) => sim.ratios[z.id] >= ALERT_ON)
    .map((z) => ({ z, key: `${z.id}@${hour}`, r: sim.ratios[z.id] }))
    .filter((a) => !s.acks.includes(a.key));
  const onDuty = (zid: string) => s.shifts.filter((x) => x.zoneId === zid && x.role === "steward" && (x.status === "taken" || x.status === "in_progress")).length;
  const busiest = [...s.zones].sort((a, b) => sim.ratios[b.id] - sim.ratios[a.id])[0];
  const stallsLive = s.plots.filter((p) => p.status === "approved" || p.status === "occupied").length;
  const youthOn = new Set(s.shifts.filter((x) => x.youthId && x.status !== "open" && x.status !== "done").map((x) => x.youthId)).size;
  const pending = s.applications.filter((a) => a.status === "pending").length;

  const sendSteward = (zid: string, key: string) => {
    const busy = new Set(s.shifts.filter((x) => x.status === "taken" || x.status === "in_progress").map((x) => x.youthId));
    const y = s.youth.find((v) => !busy.has(v.id));
    set((p) => ({
      acks: [...p.acks, key],
      shifts: [...p.shifts, { id: `sh${Date.now()}`, zoneId: zid, role: "steward", day: "14 Dec", start: fmtTime(sim.t), end: fmtTime(sim.t + 120), hours: 2, rate: 35, youthId: y?.id, status: y ? "taken" : "open" }],
      inbox: y ? [...p.inbox, msg(y.id, `Urgent: steward shift in ${s.zones.find((z) => z.id === zid)!.name.en}, ${fmtTime(sim.t)} for 2 h`, `عاجل: مناوبة تنظيم في ${s.zones.find((z) => z.id === zid)!.name.ar}، ${fmtTime(sim.t)} لساعتين`, "/youth")] : p.inbox,
      toast: y ? t(`${y.name.en} sent to ${s.zones.find((z) => z.id === zid)!.name.en}`, `أُرسل ${y.name.ar} إلى ${s.zones.find((z) => z.id === zid)!.name.ar}`) : t("No free youth: urgent shift posted", "لا يوجد شاب متاح: نُشرت مناوبة عاجلة"),
    }));
  };

  return (
    <div className="pb-10">
      <div className="mb-4 mt-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm text-saffron">{t("Organizer · live operations", "المنظّم · التشغيل المباشر")}</div>
          <h1 className="mt-1 text-3xl font-semibold">{t(s.event.nameEn, s.event.nameAr)}</h1>
          <div className="mt-1 text-sm text-ink/60"><span className="num"><bdi dir="ltr">{s.event.start} → {s.event.end} · {s.event.opens}–{s.event.closes}</bdi></span> · <Link href="/admin/setup" className="underline underline-offset-2">{t("Event settings", "إعدادات الفعالية")}</Link></div>
        </div>
        <SimBar {...sim} />
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-5">
        <Kpi v={sim.onSite.toLocaleString("en")} l={t("people on site (simulated)", "شخص في الموقع (محاكاة)")} />
        <Kpi v={`${Math.round(sim.ratios[busiest.id] * 100)}%`} l={t(`busiest: ${busiest.name.en}`, `الأكثر ازدحاماً: ${busiest.name.ar}`)} accent={sim.ratios[busiest.id] >= ALERT_ON} />
        <Kpi v={String(alerts.length)} l={t("open crowd alerts", "تنبيهات ازدحام مفتوحة")} accent={alerts.length > 0} />
        <Kpi v={`${stallsLive}/${s.plots.length}`} l={t("plots trading", "قطع عاملة")} />
        <Kpi v={String(youthOn)} l={t("youth on shift", "شباب في المناوبة")} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_360px]">
        <Twin3D zones={s.zones} plots={s.plots} ratios={sim.ratios} labels={labels} selectedZone={zoneId} onZone={setZoneId} onPlot={(id) => setZoneId(s.plots.find((p) => p.id === id)?.zoneId ?? null)} height="min(60vh, 520px)" />
        <aside className="space-y-4">
          <div className="card !p-4">
            <h2 className="font-semibold">{t("Alerts", "التنبيهات")}</h2>
            {alerts.length === 0 && <p className="mt-2 text-sm text-ink/60">{t(`No zone above ${ALERT_ON * 100}% of capacity.`, `لا توجد منطقة فوق ${ALERT_ON * 100}٪ من سعتها.`)}</p>}
            <ul className="mt-2 space-y-3">
              {alerts.map((a) => (
                <li key={a.key} className="border-s-2 border-saffron ps-3">
                  <div className="text-sm font-semibold">{tr(a.z.name)}: <bdi dir="ltr" className="num">{Math.round(a.r * 100)}%</bdi> {t("of capacity", "من السعة")}</div>
                  <div className="text-xs text-ink/60">{t(`${onDuty(a.z.id)} steward(s) on duty. Suggest: open the overflow lane and send one more steward.`, `${onDuty(a.z.id)} منظّم في المناوبة. المقترح: فتح المسار الإضافي وإرسال منظّم آخر.`)}</div>
                  <div className="mt-2 flex gap-2">
                    <button className="btn !px-3 !py-1.5 text-xs" onClick={() => sendSteward(a.z.id, a.key)}>{t("Send a steward", "أرسل منظّماً")}</button>
                    <button className="btn-ghost !px-3 !py-1 text-xs" onClick={() => set((p) => ({ acks: [...p.acks, a.key] }))}>{t("Acknowledge", "تم الاطلاع")}</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="card !p-4 text-sm">
            <h2 className="font-semibold">{t("Waiting on you", "بانتظارك")}</h2>
            <Link href="/admin/applications" className="mt-2 flex justify-between border-b border-dune py-2 hover:text-saffron"><span>{t("Stall designs to review", "تصاميم أجنحة للمراجعة")}</span><span className="num">{pending}</span></Link>
            <Link href="/admin/staffing" className="flex justify-between py-2 hover:text-saffron"><span>{t("Open shifts", "مناوبات شاغرة")}</span><span className="num">{s.shifts.filter((x) => x.status === "open").length}</span></Link>
          </div>
        </aside>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead><tr className="border-b-2 border-ink text-start text-xs text-ink/60">
            <th className="py-2 text-start font-normal">{t("Zone", "المنطقة")}</th>
            <th className="text-end font-normal">{t("People", "الأشخاص")}</th>
            <th className="text-end font-normal">{t("Capacity", "السعة")}</th>
            <th className="text-end font-normal">{t("Level", "المستوى")}</th>
            <th className="text-end font-normal">{t("Next 30 min", "خلال ٣٠ دقيقة")}</th>
            <th className="text-end font-normal">{t("Queue", "الانتظار")}</th>
            <th className="text-end font-normal">{t("Stewards", "المنظّمون")}</th>
          </tr></thead>
          <tbody>
            {s.zones.map((z) => {
              const o = sim.occ[z.id];
              const next = occupancy(z, sim.t + 30).ratio;
              const d = next - o.ratio;
              return (
                <tr key={z.id} onClick={() => setZoneId(z.id)} className={`cursor-pointer border-b border-dune ${zoneId === z.id ? "bg-white" : ""}`}>
                  <td className="py-2"><span className="me-2 inline-block h-3 w-3 rounded-sm align-middle" style={{ background: heat(o.ratio) }} />{tr(z.name)}</td>
                  <td className="num text-end">{o.people.toLocaleString("en")}</td>
                  <td className="num text-end text-ink/60">{z.capacity.toLocaleString("en")}</td>
                  <td className="text-end">{tr(LEVEL_LABEL[level(o.ratio)])} <span className="num text-ink/50"><bdi dir="ltr">{Math.round(o.ratio * 100)}%</bdi></span></td>
                  <td className={`num text-end ${d > 0.03 ? "text-saffron" : "text-ink/60"}`}>{d > 0.03 ? t("rising", "يرتفع") : d < -0.03 ? t("falling", "ينخفض") : t("steady", "ثابت")}</td>
                  <td className="num text-end"><bdi dir="ltr">{queueMinutes(o.ratio)} min</bdi></td>
                  <td className="num text-end">{onDuty(z.id)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-ink/50">{t("Crowd figures come from a simulation. In use they would come from gate counters or ticket scans.", "أرقام الحشود من محاكاة. عند الاستخدام تأتي من عدادات البوابات أو مسح التذاكر.")} {t("Shift roles:", "أدوار المناوبات:")} {Object.values(SHIFT_ROLE).map((r) => tr(r)).join(", ")}.</p>
      </div>
    </div>
  );
}
