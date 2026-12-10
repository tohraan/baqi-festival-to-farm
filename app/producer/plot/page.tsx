"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { DEMO_PRODUCER } from "@/lib/seed";
import { occupancy } from "@/lib/sim";
import { DEFAULT_DESIGN } from "@/lib/venue";
import { aed } from "@/lib/impact";
import { PlanView } from "@/components/PlanView";
import { PageTitle } from "@/components/ui";

const ST: Record<string, [string, string]> = { held: ["Held for you: design your stall", "محجوزة لك: صمّم جناحك"], pending: ["Design sent: waiting for the organizer", "أُرسل التصميم: بانتظار المنظّم"], approved: ["Approved: you are on the map", "معتمد: أنت على الخريطة"] };

export default function MyPlot() {
  const { s, set, t, tr } = useStore();
  const router = useRouter();
  const me = s.producers.find((p) => p.id === DEMO_PRODUCER)!;
  const mine = s.plots.find((p) => p.producerId === DEMO_PRODUCER);
  const [kind, setKind] = useState<string>("all");
  const [sel, setSel] = useState<string | null>(null);
  const free = s.plots.filter((p) => p.status === "free" && (kind === "all" || s.zones.find((z) => z.id === p.zoneId)?.kind === kind));
  const plot = s.plots.find((p) => p.id === sel);
  const zone = plot ? s.zones.find((z) => z.id === plot.zoneId) : undefined;
  const labels = useMemo(() => Object.fromEntries(s.zones.map((z) => [z.id, tr(z.name)])), [s.zones, tr]);
  const app = s.applications.find((a) => a.producerId === DEMO_PRODUCER);
  // Expected passers-by at the evening peak: a share of the zone's simulated crowd.
  const footfall = zone ? Math.round(occupancy(zone, 20 * 60 + 15).people * 2.4) : 0;

  const hold = () => {
    if (!plot) return;
    const d = { ...DEFAULT_DESIGN("Umm Saeed", me.name.ar), w: plot.w - 1, d: plot.d - 1.5, h: Math.min(3, plot.maxH) };
    set((p) => ({ plots: p.plots.map((x) => (x.id === plot.id ? { ...x, status: "held", producerId: DEMO_PRODUCER, design: d } : x)), toast: t(`${plot.code} held for 24 hours`, `القطعة ${plot.code} محجوزة لمدة ٢٤ ساعة`) }));
    router.push("/producer/stall");
  };
  const release = () => {
    if (!mine) return;
    set((p) => ({
      plots: p.plots.map((x) => (x.id === mine.id ? { ...x, status: "free", producerId: undefined, design: undefined } : x)),
      applications: p.applications.filter((a) => a.producerId !== DEMO_PRODUCER),
    }));
  };

  return (
    <div className="pb-10">
      <PageTitle kicker={t("Exhibitor · my plot", "العارض · قطعتي")} title={mine ? t("Your plot", "قطعتك") : t("Choose where your stall goes", "اختر مكان جناحك")}
        sub={t("Free plots are outlined. Each one shows its size, height limit, power and fee, and how many people pass at the evening peak (simulated). Layout and fees are illustrative.", "القطع المتاحة محددة. تعرض كل قطعة مقاسها وحد الارتفاع والكهرباء والرسوم، وعدد المارّين وقت الذروة المسائية (محاكاة). المخطط والرسوم توضيحية.")} />

      {mine && (
        <div className="card mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-ink/50">{tr(s.zones.find((z) => z.id === mine.zoneId)!.name)}</div>
            <div className="text-2xl font-semibold"><bdi dir="ltr">{mine.code}</bdi> <span className="num text-base font-normal text-ink/60"><bdi dir="ltr">{mine.w} × {mine.d} m</bdi></span></div>
            <div className={`mt-1 text-sm ${mine.status === "approved" ? "text-palm" : "text-saffron"}`}>{t(...(ST[mine.status] ?? ST.held))}</div>
            {app?.status === "changes" && app.note && <p className="mt-1 text-sm text-ink/70">{t("Organizer's note", "ملاحظة المنظّم")}: “{app.note}”</p>}
          </div>
          <div className="flex gap-2">
            <Link className="btn" href="/producer/stall">{mine.status === "approved" ? t("View stall", "اعرض الجناح") : t("Design the stall", "صمّم الجناح")}</Link>
            {mine.status !== "approved" && <button className="btn-ghost" onClick={release}>{t("Release plot", "ألغِ الحجز")}</button>}
          </div>
        </div>
      )}

      {!mine && (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="mb-3 flex flex-wrap gap-2 text-sm">
              {[["all", "All zones", "كل المناطق"], ["dates", "Dates souq", "سوق التمور"], ["crafts", "Crafts", "الحرف"], ["food", "Food court", "ساحة الأكل"], ["family", "Family", "العائلة"]].map(([k, en, ar]) => (
                <button key={k} onClick={() => setKind(k)} className={`rounded-md border px-3 py-1.5 ${kind === k ? "border-ink bg-ink text-sand" : "border-dune bg-white text-ink/70"}`}>{t(en, ar)}</button>
              ))}
            </div>
            <PlanView zones={s.zones} plots={s.plots} labels={labels} highlight={free.map((p) => p.id)} selectedPlot={sel} onPlot={(id) => s.plots.find((p) => p.id === id)?.status === "free" && setSel(id)} />
            <p className="mt-2 text-xs text-ink/50">{free.length} {t("free plots shown", "قطعة متاحة معروضة")}</p>
          </div>
          <aside className="card !p-4 text-sm">
            {plot && zone ? (
              <>
                <div className="text-xs text-ink/50">{tr(zone.name)}</div>
                <h2 className="text-2xl font-semibold"><bdi dir="ltr">{plot.code}</bdi></h2>
                <dl className="mt-3 divide-y divide-dune">
                  {[
                    [t("Size", "المقاس"), `${plot.w} × ${plot.d} m`],
                    [t("Height limit", "حد الارتفاع"), `${plot.maxH} m`],
                    [t("Power", "الكهرباء"), plot.power ? t("Yes", "نعم") : t("No", "لا")],
                    [t("Fee, whole festival", "الرسوم، كامل المهرجان"), aed(plot.fee)],
                    [t("Passers-by at peak hour", "المارّون في ساعة الذروة"), `~${footfall.toLocaleString("en")}`],
                  ].map(([k, v]) => <div key={k} className="flex justify-between py-2"><dt className="text-ink/60">{k}</dt><dd className="num"><bdi dir="ltr">{v}</bdi></dd></div>)}
                </dl>
                <span className="seed mt-2">{t("simulated, demo fee", "محاكاة، رسوم تجريبية")}</span>
                <button className="btn mt-4 w-full" onClick={hold}>{t("Hold this plot and design", "احجز القطعة وصمّم")}</button>
              </>
            ) : <p className="text-ink/60">{t("Tap an outlined plot on the plan.", "اضغط على قطعة محددة في المخطط.")}</p>}
          </aside>
        </div>
      )}
    </div>
  );
}
