"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { msg, useStore } from "@/lib/store";
import { DEMO_PRODUCER } from "@/lib/seed";
import { checkDesign } from "@/lib/venue";
import { PageTitle } from "@/components/ui";
import type { StallDesign, Tpl } from "@/lib/types";

const StallPreview = dynamic(() => import("@/components/StallPreview"), { ssr: false, loading: () => <div className="grid h-[460px] place-items-center rounded-md border border-dune text-sm text-ink/50">Loading 3D…</div> });
const COLORS = ["#a8411d", "#2d5141", "#c08a2e", "#5a3220", "#2f4b63", "#7a2e2e", "#efe6d6"];
const TPL: [Tpl, string, string][] = [["arish", "Arish (palm frond)", "عريش"], ["tent", "Tent", "خيمة"], ["canopy", "Canopy", "مظلة"]];

export default function StallDesigner() {
  const { s, set, t, tr } = useStore();
  const plot = s.plots.find((p) => p.producerId === DEMO_PRODUCER);
  const zone = plot ? s.zones.find((z) => z.id === plot.zoneId) : undefined;
  const app = s.applications.find((a) => a.producerId === DEMO_PRODUCER);

  if (!plot || !plot.design) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <h1 className="text-2xl font-semibold">{t("Pick a plot first", "اختر قطعة أولاً")}</h1>
        <p className="mt-2 text-ink/65">{t("Your stall is designed on the real size and height limit of your plot.", "يُصمَّم جناحك على المقاس الفعلي وحد الارتفاع لقطعتك.")}</p>
        <Link className="btn mt-6" href="/producer/plot">{t("Choose a plot", "اختر قطعة")}</Link>
      </div>
    );
  }
  const d = plot.design;
  const locked = plot.status === "pending" || plot.status === "approved";
  const checks = checkDesign(d, plot, zone?.kind);
  const ok = checks.every((c) => c.ok);
  const upd = (v: Partial<StallDesign>) => set((p) => ({ plots: p.plots.map((x) => (x.id === plot.id ? { ...x, design: { ...x.design!, ...v } } : x)) }));
  const submit = () => set((p) => ({
    plots: p.plots.map((x) => (x.id === plot.id ? { ...x, status: "pending" } : x)),
    applications: [...p.applications.filter((a) => a.producerId !== DEMO_PRODUCER), { id: `ap_${Date.now()}`, producerId: DEMO_PRODUCER, plotId: plot.id, design: d, status: "pending", at: new Date().toISOString() }],
    inbox: [...p.inbox, msg("organizer", `New stall design from ${p.producers.find((x) => x.id === DEMO_PRODUCER)!.name.en} for ${plot.code}`, `تصميم جناح جديد من ${p.producers.find((x) => x.id === DEMO_PRODUCER)!.name.ar} للقطعة ${plot.code}`, "/admin/applications", plot.code)],
    toast: t("Sent to the organizer for approval", "أُرسل إلى المنظّم للاعتماد"),
  }));
  const slider = (k: "w" | "d" | "h", label: string, min: number, max: number) => (
    <label className="block text-sm">
      <div className="flex justify-between"><span>{label}</span><span className="num text-ink/60"><bdi dir="ltr">{d[k].toFixed(1)} / {max} m</bdi></span></div>
      <input type="range" className="mt-1 w-full accent-[#a8411d]" min={min} max={max} step={0.1} value={d[k]} disabled={locked} onChange={(e) => upd({ [k]: Number(e.target.value) })} />
    </label>
  );

  return (
    <div className="pb-10">
      <PageTitle kicker={t(`Exhibitor · stall design · plot ${plot.code}`, `العارض · تصميم الجناح · القطعة ${plot.code}`)} title={t("Design your stall on your plot", "صمّم جناحك على قطعتك")}
        sub={t("The box shows what the plot allows: footprint and height. The sliders stop at those limits. When every rule passes, send it to the organizer.", "يوضح الإطار ما تسمح به القطعة: المساحة والارتفاع. تتوقف أشرطة التمرير عند هذه الحدود. عندما تتحقق كل القواعد، أرسله إلى المنظّم.")} />
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <StallPreview plot={plot} design={d} sign={s.lang === "ar" ? d.signAr : d.signEn} height="min(64vh, 520px)" />
          <div className="mt-3 card !p-4 text-sm">
            <h2 className="font-semibold">{t("Plot rules", "قواعد القطعة")}</h2>
            <ul className="mt-2 grid gap-1 sm:grid-cols-2">
              {checks.map((c, i) => <li key={i} className={c.ok ? "text-ink/80" : "text-saffron"}>{c.ok ? "✓" : "✕"} {t(c.en, c.ar)}</li>)}
            </ul>
          </div>
        </div>
        <div className="card space-y-5">
          {app && (
            <div className={`rounded-md border p-3 text-sm ${app.status === "approved" ? "border-palm text-palm" : app.status === "changes" ? "border-saffron text-saffron" : "border-dune"}`}>
              {app.status === "pending" && t("Waiting for the organizer. You can't edit while it's under review.", "بانتظار المنظّم. لا يمكن التعديل أثناء المراجعة.")}
              {app.status === "approved" && <>{t("Approved. Your stall is on the visitor map.", "معتمد. جناحك على خريطة الزوار.")} <Link className="underline" href="/visit">{t("See it", "شاهده")}</Link></>}
              {app.status === "changes" && <>{t("Changes asked", "طُلبت تعديلات")}: “{app.note}”</>}
            </div>
          )}
          <div>
            <div className="text-sm font-semibold">{t("Structure", "الهيكل")}</div>
            <div className="mt-2 grid grid-cols-3 gap-2">{TPL.map(([k, en, ar]) => <button key={k} disabled={locked} onClick={() => upd({ tpl: k })} className={`rounded-md border px-2 py-2.5 text-xs font-semibold ${d.tpl === k ? "border-ink bg-ink text-sand" : "border-dune bg-white"}`}>{t(en, ar)}</button>)}</div>
          </div>
          <div className="space-y-3">
            {slider("w", t("Width", "العرض"), 2, +(plot.w - 0.5).toFixed(1))}
            {slider("d", t("Depth", "العمق"), 2, +(plot.d - 0.5).toFixed(1))}
            {slider("h", t("Height", "الارتفاع"), 2.2, plot.maxH)}
          </div>
          <div>
            <div className="text-sm font-semibold">{t("Colour", "اللون")}</div>
            <div className="mt-2 flex flex-wrap gap-2">{COLORS.map((c) => <button key={c} disabled={locked} aria-label={c} onClick={() => upd({ color: c })} className={`h-8 w-8 rounded-md border ${d.color === c ? "ring-2 ring-saffron ring-offset-2 ring-offset-sand" : "border-dune"}`} style={{ background: c }} />)}</div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">{t("Sign, Arabic", "اللافتة، عربي")}<input dir="rtl" disabled={locked} className="input mt-1" value={d.signAr} onChange={(e) => upd({ signAr: e.target.value })} /></label>
            <label className="block text-sm">{t("Sign, English", "اللافتة، إنجليزي")}<input dir="ltr" disabled={locked} className="input mt-1" value={d.signEn} onChange={(e) => upd({ signEn: e.target.value })} /></label>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {([["counter", "Counter", "طاولة عرض"], ["shade", "Front shade", "مظلة أمامية"], ["lights", "Lights", "إضاءة"], ["extinguisher", "Fire extinguisher", "طفاية حريق"]] as const).map(([k, en, ar]) => (
              <label key={k} className="flex items-center gap-2"><input type="checkbox" disabled={locked} checked={d[k]} onChange={(e) => upd({ [k]: e.target.checked })} />{t(en, ar)}</label>
            ))}
          </div>
          {!locked && <button className="btn w-full" disabled={!ok} onClick={submit}>{ok ? t("Send to the organizer", "أرسل إلى المنظّم") : t("Fix the rules marked ✕ first", "أصلح القواعد المعلّمة ✕ أولاً")}</button>}
          <Link href="/producer/plot" className="block text-center text-sm text-ink/60 hover:text-ink">{t("Plot", "القطعة")} <bdi dir="ltr">{plot.code}</bdi> · {zone && tr(zone.name)}</Link>
        </div>
      </div>
    </div>
  );
}
