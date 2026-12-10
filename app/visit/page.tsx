"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { useSim } from "@/lib/useSim";
import { LEVEL_LABEL, heat, level, queueMinutes } from "@/lib/sim";
import { routeTo } from "@/lib/venue";
import { PlanView } from "@/components/PlanView";
import { SimBar } from "@/components/SimBar";
import { CrowdCurve } from "@/components/CrowdCurve";

const Twin3D = dynamic(() => import("@/components/Twin3D"), { ssr: false, loading: () => <div className="grid h-[520px] place-items-center rounded-md border border-dune text-sm text-ink/50">Loading the 3D map…</div> });

export default function VisitMap() {
  const { s, set, t, tr } = useStore();
  const sim = useSim(s.zones);
  const q = useSearchParams();
  const [view, setView] = useState<"3d" | "plan">("3d");
  const [zoneId, setZoneId] = useState<string | null>(null);
  const [plotId, setPlotId] = useState<string | null>(null);
  const [routing, setRouting] = useState(false);
  const plot = s.plots.find((p) => p.id === plotId) ?? null;
  const producer = plot?.producerId ? s.producers.find((p) => p.id === plot.producerId) : undefined;
  const route = routing && plot ? routeTo(plot) : null;
  const labels = useMemo(() => Object.fromEntries(s.zones.map((z) => [z.id, tr(z.name)])), [s.zones, tr]);
  const live = s.plots.filter((p) => p.status === "approved" && p.producerId);
  const ranked = [...s.zones].filter((z) => z.kind !== "gate").sort((a, b) => sim.ratios[a.id] - sim.ratios[b.id]);
  const zone = s.zones.find((z) => z.id === (zoneId ?? plot?.zoneId)) ?? null;

  const pick = (id: string) => { setPlotId(id); setRouting(false); const p = s.plots.find((x) => x.id === id); if (p) setZoneId(p.zoneId); };

  // Shared links: /visit?plot=D-1-2 opens the stall with the route drawn.
  const linked = q.get("plot");
  useEffect(() => {
    const p = linked && s.plots.find((x) => x.code === linked.toUpperCase());
    if (!p) return;
    setPlotId(p.id); setZoneId(p.zoneId); setRouting(true);
  }, [linked, s.plots]);

  const share = async (code: string, name: string) => {
    const url = `${location.origin}/visit?plot=${code}`;
    const text = t(`${name} at the festival market, stall ${code}`, `${name} في سوق المهرجان، جناح ${code}`);
    try {
      if (navigator.share) await navigator.share({ title: name, text, url });
      else { await navigator.clipboard.writeText(url); set({ toast: t("Link copied", "نُسخ الرابط") }); }
    } catch { /* closed the share sheet */ }
  };
  const common = {
    zones: s.zones, plots: s.plots, ratios: sim.ratios, selectedPlot: plotId, selectedZone: zoneId,
    route: route?.pts ?? null, onPlot: pick, onZone: (id: string) => { setZoneId(id); setPlotId(null); setRouting(false); }, labels,
  };

  return (
    <div className="pb-10">
      <div className="mb-4 mt-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm text-saffron">{t("Festival market, live map", "سوق المهرجان، خريطة حية")}</div>
          <h1 className="mt-1 text-3xl font-semibold">{t("Where to go right now", "إلى أين تذهب الآن")}</h1>
          <p className="mt-2 max-w-xl text-sm text-ink/65">{t("An illustrative layout, not the official site plan. Crowd levels are simulated to show how the twin works.", "مخطط توضيحي وليس المخطط الرسمي. مستويات الازدحام محاكاة لتوضيح عمل النموذج.")}</p>
        </div>
        <div className="flex overflow-hidden rounded-md border border-dune bg-white text-sm">
          {(["3d", "plan"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)} className={`px-3 py-1.5 ${view === v ? "bg-ink text-sand" : "text-ink/60"}`}>{v === "3d" ? "3D" : t("Plan", "مخطط")}</button>
          ))}
        </div>
      </div>
      <div className="mb-3"><SimBar {...sim} /></div>

      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div>
          {view === "3d" ? <Twin3D {...common} height="min(62vh, 560px)" /> : <PlanView {...common} amenityLabel={(id) => ({ a1: t("Prayer", "مصلى"), a2: t("WC", "دورات مياه"), a3: t("First aid", "إسعاف"), a4: t("Info", "استعلامات") }[id] ?? "")} plotLabel={(p) => p.producerId ? s.producers.find((x) => x.id === p.producerId)?.name.en.split(" ")[0] : undefined} />}
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-ink/60">
            {[0.2, 0.55, 0.8, 0.95].map((r) => (
              <span key={r} className="flex items-center gap-1.5"><span className="h-3 w-5 rounded-sm" style={{ background: heat(r) }} />{tr(LEVEL_LABEL[level(r)])}</span>
            ))}
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-palm" />{t("Prayer, toilets, first aid, info", "مصلى، دورات مياه، إسعاف، استعلامات")}</span>
            <span>{t("Drag to rotate, scroll to zoom. Tap a stall.", "اسحب للتدوير، مرّر للتكبير. اضغط على جناح.")}</span>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card !p-4">
            <label className="text-sm font-semibold" htmlFor="find">{t("Find a stall", "ابحث عن جناح")}</label>
            <select id="find" className="input mt-2" value={plotId ?? ""} onChange={(e) => e.target.value && pick(e.target.value)}>
              <option value="">{t("Choose…", "اختر…")}</option>
              {live.map((p) => {
                const pr = s.producers.find((x) => x.id === p.producerId)!;
                return <option key={p.id} value={p.id}>{tr(pr.name)} · {p.code}</option>;
              })}
            </select>
          </div>

          {plot && (
            <div className="card !p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs text-ink/50"><bdi dir="ltr">{plot.code}</bdi> · {zone && tr(zone.name)}</div>
                  <div className="mt-0.5 text-lg font-semibold">{producer ? tr(producer.name) : plot.status === "occupied" ? t("Exhibitor (not on Baqi)", "عارض (غير مسجل في باقي)") : t("Empty plot", "قطعة فارغة")}</div>
                </div>
                {producer && <span className="chip"><bdi dir="ltr">~{queueMinutes(sim.ratios[plot.zoneId], 0.8 + (plot.code.charCodeAt(4) % 5) / 10)} min</bdi></span>}
              </div>
              {producer && <p className="mt-2 line-clamp-2 text-sm text-ink/65">{tr(producer.story)}</p>}
              {producer && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button className="btn !py-2" onClick={() => setRouting(true)}>{t("Route me", "خذني إليه")}</button>
                  <Link className="btn-ghost !py-2" href={`/p/${producer.slug}`}>{t("Stall page", "صفحة الجناح")}</Link>
                  <button className="btn-ghost !py-2" onClick={() => share(plot.code, tr(producer.name))}>{t("Share", "شارك")}</button>
                </div>
              )}
              {route && (
                <p className="mt-3 text-sm">
                  {t("From the main gate", "من البوابة الرئيسية")}: <span className="num font-semibold"><bdi dir="ltr">{route.metres} m · ~{Math.max(1, Math.round((route.metres / 70) * (1 + sim.ratios[plot.zoneId] * 0.8)))} min</bdi></span>
                  <span className="block text-xs text-ink/50">{t("Walking time grows with the crowd.", "يزيد وقت المشي مع الازدحام.")}</span>
                </p>
              )}
            </div>
          )}

          {zone && zone.kind !== "gate" && (
            <div className="card !p-4">
              <h2 className="font-semibold">{t(`Best time for ${zone.name.en}`, `أفضل وقت لـ${zone.name.ar}`)}</h2>
              <p className="mb-2 text-xs text-ink/50">{t("Tonight, simulated. Tap a bar to jump there. Dashed line: packed.", "الليلة، محاكاة. اضغط عموداً للانتقال إليه. الخط المتقطع: مكتظ.")}</p>
              <CrowdCurve zone={zone} now={sim.t} label={t("Quietest 17:00–22:00", "الأهدأ ١٧:٠٠–٢٢:٠٠")} onPick={(v) => { sim.setT(v); sim.setRunning(false); }} />
            </div>
          )}

          <div className="card !p-4">
            <div className="flex items-baseline justify-between">
              <h2 className="font-semibold">{t("Zones now", "المناطق الآن")}</h2>
              <span className="num text-xs text-ink/50"><bdi dir="ltr">{sim.onSite.toLocaleString("en")}</bdi> {t("on site", "في الموقع")}</span>
            </div>
            <ul className="mt-2 divide-y divide-dune">
              {ranked.map((z, i) => {
                const r = sim.ratios[z.id];
                return (
                  <li key={z.id}>
                    <button onClick={() => { setZoneId(z.id); setPlotId(null); setRouting(false); }} className={`flex w-full items-center gap-3 py-2 text-start text-sm ${zoneId === z.id ? "font-semibold" : ""}`}>
                      <span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: heat(r) }} />
                      <span className="flex-1">{tr(z.name)}{i === 0 && <span className="ms-2 text-xs text-palm">{t("quietest", "الأهدأ")}</span>}</span>
                      <span className="text-xs text-ink/60">{tr(LEVEL_LABEL[level(r)])}</span>
                      <span className="num w-12 text-end text-xs"><bdi dir="ltr">{Math.round(r * 100)}%</bdi></span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
