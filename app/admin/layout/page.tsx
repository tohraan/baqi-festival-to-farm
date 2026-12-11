"use client";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { PlanView } from "@/components/PlanView";
import { buildPlots, zones as seedZones } from "@/lib/venue";
import { aed } from "@/lib/impact";
import { downloadCsv } from "@/lib/csv";
import type { Plot } from "@/lib/types";

const Twin3D = dynamic(() => import("@/components/Twin3D"), { ssr: false });

const overlaps = (a: Plot, b: Plot) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.d && b.y < a.y + a.d;

export default function LayoutEditor() {
  const { s, set, t, tr } = useStore();
  const [sel, setSel] = useState<string | null>(null);
  const [zoneSel, setZoneSel] = useState<string>("z_dates");
  const [view, setView] = useState<"plan" | "3d">("plan");
  const plot = s.plots.find((p) => p.id === sel) ?? null;
  const labels = useMemo(() => Object.fromEntries(s.zones.map((z) => [z.id, tr(z.name)])), [s.zones, tr]);

  const problems = useMemo(() => {
    const out: Record<string, string[]> = {};
    for (const p of s.plots) {
      const z = s.zones.find((x) => x.id === p.zoneId)!;
      const issues: string[] = [];
      if (p.x < z.x || p.y < z.y || p.x + p.w > z.x + z.w || p.y + p.d > z.y + z.d) issues.push(t("outside its zone", "خارج منطقتها"));
      if (s.plots.some((q) => q.id !== p.id && overlaps(p, q))) issues.push(t("overlaps another plot", "تتداخل مع قطعة أخرى"));
      if (issues.length) out[p.id] = issues;
    }
    return out;
  }, [s.plots, s.zones, t]);

  const patch = (id: string, v: Partial<Plot>) => set((p) => ({ plots: p.plots.map((x) => (x.id === id ? { ...x, ...v } : x)) }));
  const add = () => {
    const z = s.zones.find((x) => x.id === zoneSel)!;
    const n = s.plots.filter((p) => p.zoneId === z.id).length + 1;
    const prefix = { z_dates: "D", z_crafts: "C", z_food: "F", z_family: "K", z_stage: "S", z_gate: "G" }[z.id] ?? "X";
    const id = `pl_${prefix}-N${n}-${Date.now() % 1000}`;
    const np: Plot = { id, code: `${prefix}-N${n}`, zoneId: z.id, x: z.x + z.w / 2 - 3, y: z.y + z.d / 2 - 3, w: 6, d: 6, aisleY: z.y + z.d / 2 + 5, maxH: 3.5, fee: 1500, power: false, status: "free" };
    set((p) => ({ plots: [...p.plots, np] }));
    setSel(id);
  };
  const totalFees = s.plots.filter((p) => p.status !== "free").reduce((a, p) => a + p.fee, 0);
  const sellable = s.plots.filter((p) => p.status === "free").reduce((a, p) => a + p.fee, 0);

  return (
    <div className="pb-10">
      <div className="mb-4 mt-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm text-saffron">{t("Organizer · layout", "المنظّم · المخطط")}</div>
          <h1 className="mt-1 text-3xl font-semibold">{t("Zones and plots", "المناطق والقطع")}</h1>
          <p className="mt-2 max-w-xl text-sm text-ink/65">{t("Drag a plot to move it (snaps to 0.5 m). Changes show at once in the visitor map and the exhibitor plot picker. Fees are demo figures.", "اسحب القطعة لتحريكها (تثبت كل ٠٫٥ م). تظهر التغييرات فوراً في خريطة الزوار ومنتقي القطع للعارضين. الرسوم أرقام تجريبية.")}</p>
        </div>
        <div className="flex gap-2">
          <div className="flex overflow-hidden rounded-md border border-dune bg-white text-sm">
            {(["plan", "3d"] as const).map((v) => <button key={v} onClick={() => setView(v)} className={`px-3 py-1.5 ${view === v ? "bg-ink text-sand" : "text-ink/60"}`}>{v === "3d" ? "3D" : t("Plan", "مخطط")}</button>)}
          </div>
          <button className="btn-ghost !py-1.5 text-sm" onClick={() => downloadCsv("baqi-plot-bookings.csv", s.plots.map((p) => {
            const pr = s.producers.find((x) => x.id === p.producerId);
            const app = s.applications.find((a) => a.plotId === p.id);
            return { plot: p.code, zone: s.zones.find((z) => z.id === p.zoneId)?.name.en, width_m: p.w, depth_m: p.d, max_height_m: p.maxH, power: p.power ? "yes" : "no", fee_aed: p.fee, status: p.status, exhibitor: pr?.name.en ?? (p.status === "occupied" ? "not on Baqi" : ""), exhibitor_ar: pr?.name.ar ?? "", application: app?.status ?? "", note: app?.note ?? "" };
          }))}>{t("Export CSV", "تصدير CSV")}</button>
          <button className="btn-ghost !py-1.5 text-sm" onClick={() => { set({ plots: buildPlots(), zones: seedZones }); setSel(null); }}>{t("Reset layout", "إعادة المخطط")}</button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div>
          {view === "plan"
            ? <PlanView zones={s.zones} plots={s.plots} labels={labels} selectedPlot={sel} highlight={Object.keys(problems)} onPlot={setSel} onMove={(id, x, y) => patch(id, { x, y, aisleY: y + (s.plots.find((p) => p.id === id)?.d ?? 6) + 2.5 })} />
            : <Twin3D zones={s.zones} plots={s.plots} ratios={{}} labels={labels} selectedPlot={sel} onPlot={setSel} people={false} height={520} />}
          <div className="mt-2 flex flex-wrap gap-4 text-xs text-ink/60">
            <span><span className="me-1 inline-block h-3 w-4 border border-dashed border-ink/40 bg-white align-middle" />{t("free", "متاحة")}</span>
            <span><span className="me-1 inline-block h-3 w-4 bg-[#ecd2a8] align-middle" />{t("design pending", "تصميم قيد المراجعة")}</span>
            <span><span className="me-1 inline-block h-3 w-4 bg-ink align-middle" />{t("on Baqi, approved", "في باقي، معتمد")}</span>
            <span><span className="me-1 inline-block h-3 w-4 bg-[#cbbfa6] align-middle" />{t("other exhibitor", "عارض آخر")}</span>
            {Object.keys(problems).length > 0 && <span className="text-saffron">{Object.keys(problems).length} {t("plot(s) need fixing (outlined)", "قطعة تحتاج إصلاحاً (محددة)")}</span>}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card !p-4 text-sm">
            <h2 className="font-semibold">{t("Add a plot", "أضف قطعة")}</h2>
            <div className="mt-2 flex gap-2">
              <select className="input !py-2" value={zoneSel} onChange={(e) => setZoneSel(e.target.value)}>
                {s.zones.map((z) => <option key={z.id} value={z.id}>{tr(z.name)}</option>)}
              </select>
              <button className="btn !py-2" onClick={add}>{t("Add", "أضف")}</button>
            </div>
          </div>

          {plot ? (
            <div className="card !p-4 text-sm">
              <div className="flex items-baseline justify-between">
                <h2 className="text-lg font-semibold"><bdi dir="ltr">{plot.code}</bdi></h2>
                <span className="chip">{tr(s.zones.find((z) => z.id === plot.zoneId)!.name)}</span>
              </div>
              {problems[plot.id] && <p className="mt-2 text-saffron">{problems[plot.id].join(", ")}</p>}
              {plot.producerId && <p className="mt-2 text-ink/70">{t("Exhibitor", "العارض")}: {tr(s.producers.find((p) => p.id === plot.producerId)!.name)}</p>}
              <div className="mt-3 grid grid-cols-2 gap-3">
                {([["w", t("Width m", "العرض م"), 3, 12], ["d", t("Depth m", "العمق م"), 3, 10], ["maxH", t("Max height m", "أقصى ارتفاع م"), 2.4, 6], ["fee", t("Fee AED", "الرسوم درهم"), 0, 10000]] as const).map(([k, l, min, max]) => (
                  <label key={k} className="block text-xs text-ink/60">{l}
                    <input type="number" className="input num mt-1 !py-1.5" min={min} max={max} step={k === "fee" ? 100 : 0.5} value={plot[k]}
                      onChange={(e) => patch(plot.id, { [k]: Math.min(max, Math.max(min, Number(e.target.value))) } as Partial<Plot>)} />
                  </label>
                ))}
              </div>
              <label className="mt-3 flex items-center gap-2"><input type="checkbox" checked={plot.power} onChange={(e) => patch(plot.id, { power: e.target.checked })} />{t("Power at this plot", "كهرباء في هذه القطعة")}</label>
              {!plot.producerId && (
                <label className="mt-3 block text-xs text-ink/60">{t("Status", "الحالة")}
                  <select className="input mt-1 !py-1.5" value={plot.status} onChange={(e) => patch(plot.id, { status: e.target.value as Plot["status"] })}>
                    <option value="free">{t("Free", "متاحة")}</option>
                    <option value="occupied">{t("Taken by another exhibitor", "محجوزة لعارض آخر")}</option>
                  </select>
                </label>
              )}
              <button disabled={!!plot.producerId} className="btn-ghost mt-4 w-full !py-1.5 text-saffron" onClick={() => { set((p) => ({ plots: p.plots.filter((x) => x.id !== plot.id) })); setSel(null); }}>
                {plot.producerId ? t("Has an exhibitor: cannot delete", "عليها عارض: لا يمكن الحذف") : t("Delete plot", "احذف القطعة")}
              </button>
            </div>
          ) : (
            <div className="card !p-4 text-sm text-ink/60">{t("Select a plot to edit it.", "اختر قطعة لتعديلها.")}</div>
          )}

          <div className="card !p-4 text-sm">
            <h2 className="font-semibold">{t("Zone capacity", "سعة المناطق")}</h2>
            <p className="text-xs text-ink/50">{t("Drives the crowd alerts.", "تحدد تنبيهات الازدحام.")}</p>
            <ul className="mt-2 space-y-2">
              {s.zones.map((z) => (
                <li key={z.id} className="flex items-center justify-between gap-2">
                  <span>{tr(z.name)}</span>
                  <input type="number" step={100} min={100} className="input num w-24 !py-1 text-end text-sm" value={z.capacity}
                    onChange={(e) => set((p) => ({ zones: p.zones.map((x) => (x.id === z.id ? { ...x, capacity: Math.max(100, Number(e.target.value)) } : x)) }))} />
                </li>
              ))}
            </ul>
          </div>

          <div className="card !p-4 text-sm">
            <div className="flex justify-between"><span>{t("Plot fees committed", "رسوم القطع المحجوزة")}</span><span className="num"><bdi dir="ltr">{aed(totalFees)}</bdi></span></div>
            <div className="mt-1 flex justify-between text-ink/60"><span>{t("Still free", "ما زال متاحاً")}</span><span className="num"><bdi dir="ltr">{aed(sellable)}</bdi></span></div>
            <span className="seed mt-2">{t("demo figures", "أرقام تجريبية")}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
