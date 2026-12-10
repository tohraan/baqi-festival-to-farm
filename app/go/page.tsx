"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { STATIONS } from "@/lib/seed";
import { PageTitle } from "@/components/ui";

export default function Go() {
  const { s, t, tr } = useStore();
  const [station, setStation] = useState<"liwa" | "madinat_zayed">("liwa");
  const [arrival, setArrival] = useState("08:20");
  return (
    <div className="mx-auto max-w-3xl">
      <PageTitle kicker={t("Station to farm", "من المحطة إلى المزرعة")} title={t("Arrive by train. A local host meets you.", "تعال بالقطار، ويستقبلك مضيف محلي.")}
        sub={t("Liwa and Madinat Zayed stations opened on 30 Nov 2026. The last mile is taxi or car hire, so local youth hosts fill the gap.", "افتُتحت محطتا ليوا ومدينة زايد في ٣٠ نوفمبر ٢٠٢٦. الميل الأخير بسيارة أجرة أو مستأجرة، والمضيفون الشباب يسدّون الفجوة.")} />
      <div className="card grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2"><div className="text-sm font-semibold">{t("Station", "المحطة")}</div>
          <div className="mt-2 flex gap-2">{(Object.keys(STATIONS) as (keyof typeof STATIONS)[]).map((k) => (
            <button key={k} onClick={() => setStation(k)} className={`flex-1 rounded-2xl px-3 py-3 text-sm font-semibold ring-1 ring-date/20 ${station === k ? "bg-date text-sand" : ""}`}>🚆 {tr(STATIONS[k])}</button>))}
          </div></div>
        <label className="text-sm font-semibold">{t("Your train arrives", "وصول قطارك")}<input type="time" className="input mt-2" value={arrival} onChange={(e) => setArrival(e.target.value)} /></label>
      </div>
      <div className="mt-2 text-xs text-date/60">ℹ️ {t("Transport by licensed taxi or your hire car. Hosts don't drive passengers for pay (rule to verify). No timetable integration in this demo.", "التنقل بسيارة أجرة مرخّصة أو سيارتك المستأجرة. المضيفون لا ينقلون الركاب بأجر (قاعدة للتحقق). لا ربط بجداول القطار في هذا العرض.")}</div>
      <h2 className="mb-3 mt-8 text-xl font-semibold">{t("Available hosts", "المضيفون المتاحون")}</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {s.youth.map((y) => (
          <Link key={y.id} href={`/go/guide/${y.slug}?station=${station}&arrival=${arrival}`} className="card transition hover:-translate-y-1">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-palm text-lg font-bold text-white">{tr(y.name)[0]}</div>
              <div><div className="font-semibold">{tr(y.name)}, {y.age}</div><div className="text-xs text-date/60">{tr(y.town)} · {y.languages.join(" · ")}</div></div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              <span className={`chip ${y.licensed ? "!bg-palm !text-white" : ""}`}>{y.licensed ? t("Licensed guide", "مرشد مرخّص") : t("Host", "مضيف")}</span>
              {y.badges.slice(0, 2).map((b) => <span key={b} className="chip">{b}</span>)}
            </div>
            <div className="display mt-3 text-lg font-semibold">AED {y.rate} <span className="text-xs font-normal text-date/60">/ 2.5 h</span></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
