"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { PageTitle } from "@/components/ui";
import { PlanView } from "@/components/PlanView";
import { aed } from "@/lib/impact";
import type { EventCfg, Plot, Zone } from "@/lib/types";

const STEPS = [
  { en: "Event", ar: "الفعالية" },
  { en: "Grounds", ar: "الأرض" },
  { en: "Exhibitor rules", ar: "شروط العارضين" },
  { en: "Review", ar: "المراجعة" },
];

const MARKET = ["dates", "crafts", "food", "family"];

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1 block text-sm text-ink/60">{label}</span>{children}</label>;
}

export default function Setup() {
  const { s, set, t, tr } = useStore();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [ev, setEv] = useState<EventCfg>(s.event);
  const [zones, setZones] = useState<Zone[]>(s.zones);
  // Per-zone fee and power for plots nobody has taken yet.
  const firstFree = (z: string) => s.plots.find((p) => p.zoneId === z && p.status === "free");
  const [rules, setRules] = useState<Record<string, { fee: number; power: boolean }>>(() =>
    Object.fromEntries(s.zones.filter((z) => MARKET.includes(z.kind)).map((z) => {
      const p = firstFree(z.id) ?? s.plots.find((x) => x.zoneId === z.id);
      return [z.id, { fee: p?.fee ?? 0, power: p?.power ?? false }];
    })),
  );
  const [zSel, setZSel] = useState<string | null>(null);

  const nights = Math.max(1, Math.round((+new Date(ev.end) - +new Date(ev.start)) / 864e5) + 1);
  const cap = zones.reduce((a, z) => a + z.capacity, 0);
  const freeIn = (z: string) => s.plots.filter((p) => p.zoneId === z && p.status === "free").length;
  const plotsIn = (z: string) => s.plots.filter((p) => p.zoneId === z).length;
  const potential = Object.entries(rules).reduce((a, [z, r]) => a + plotsIn(z) * r.fee, 0);

  const problems = [
    !ev.nameEn.trim() && t("Add an English event name", "أضف اسم الفعالية بالإنجليزية"),
    ev.end < ev.start && t("End date is before start date", "تاريخ الانتهاء قبل البدء"),
    ev.applyBy > ev.start && t("Applications must close before the event starts", "يجب أن تُغلق الطلبات قبل بدء الفعالية"),
  ].filter(Boolean) as string[];

  const save = () => {
    set((p) => ({
      event: { ...ev, setupDone: true },
      zones,
      plots: p.plots.map((x): Plot => (x.status === "free" && rules[x.zoneId] ? { ...x, ...rules[x.zoneId] } : x)),
      toast: t("Event saved. Bookings are open.", "حُفظت الفعالية. الحجز مفتوح."),
    }));
    router.push("/admin");
  };

  return (
    <div className="mx-auto max-w-5xl px-5 pb-16">
      <PageTitle kicker={t("Organizer · setup", "المنظّم · الإعداد")} title={t("Set up your event", "جهّز فعاليتك")}
        sub={t("Four steps. You can come back and change any of it later; plots already booked keep their terms.", "أربع خطوات. يمكنك العودة وتغيير أي شيء لاحقاً، والقطع المحجوزة تحتفظ بشروطها.")} />

      <ol className="mb-6 grid grid-cols-4 gap-2 text-sm">
        {STEPS.map((x, i) => (
          <li key={x.en}>
            <button onClick={() => setStep(i)} className={`w-full border-t-2 pt-2 text-start ${i === step ? "border-saffron font-semibold" : i < step ? "border-ink" : "border-ink/15 text-ink/50"}`} aria-current={i === step ? "step" : undefined}>
              <span className="num me-1">{i + 1}</span>{tr(x)}
            </button>
          </li>
        ))}
      </ol>

      <div className="card">
        {step === 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <F label={t("Event name (English)", "اسم الفعالية (إنجليزي)")}><input className="input w-full" value={ev.nameEn} onChange={(e) => setEv({ ...ev, nameEn: e.target.value })} /></F>
            <F label={t("Event name (Arabic)", "اسم الفعالية (عربي)")}><input className="input w-full" dir="rtl" value={ev.nameAr} onChange={(e) => setEv({ ...ev, nameAr: e.target.value })} /></F>
            <F label={t("First night", "الليلة الأولى")}><input type="date" className="input num w-full" value={ev.start} onChange={(e) => setEv({ ...ev, start: e.target.value })} /></F>
            <F label={t("Last night", "الليلة الأخيرة")}><input type="date" className="input num w-full" value={ev.end} onChange={(e) => setEv({ ...ev, end: e.target.value })} /></F>
            <F label={t("Gates open", "فتح البوابات")}><input type="time" className="input num w-full" value={ev.opens} onChange={(e) => setEv({ ...ev, opens: e.target.value })} /></F>
            <F label={t("Gates close", "إغلاق البوابات")}><input type="time" className="input num w-full" value={ev.closes} onChange={(e) => setEv({ ...ev, closes: e.target.value })} /></F>
            <p className="text-sm text-ink/60 sm:col-span-2"><span className="num">{nights}</span> {t("nights. The crowd simulation uses these hours.", "ليلة. تستخدم محاكاة الحشود هذه الساعات.")}</p>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <PlanView zones={zones} plots={s.plots} selectedZone={zSel} onZone={setZSel} />
              <p className="mt-2 text-xs text-ink/50">{t("Grounds are illustrative (140 × 90 m). Move individual plots later in Layout.", "الأرض توضيحية (١٤٠ × ٩٠ م). حرّك القطع لاحقاً من المخطط.")}</p>
            </div>
            <div className="space-y-2">
              {zones.map((z) => {
                const r = rules[z.id];
                return (
                  <div key={z.id} className={`rule !py-2 ${zSel === z.id ? "bg-saffron/5" : ""}`} onMouseEnter={() => setZSel(z.id)}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">{tr(z.name)}</span>
                      <label className="flex shrink-0 items-center gap-1 text-xs text-ink/60">{t("people", "شخص")}
                        <input type="number" step={100} min={100} className="input num !w-24 !py-1 text-end text-sm" value={z.capacity}
                          onChange={(e) => setZones(zones.map((x) => (x.id === z.id ? { ...x, capacity: Math.max(100, Number(e.target.value)) } : x)))} />
                      </label>
                    </div>
                    {r && (
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink/60">
                        <span><span className="num">{plotsIn(z.id)}</span> {t("plots", "قطعة")}, <span className="num">{freeIn(z.id)}</span> {t("free", "متاحة")}</span>
                        <label className="flex items-center gap-1"><span className="whitespace-nowrap">{t("fee AED", "الرسوم")}</span>
                          <input type="number" step={100} min={0} className="input num !w-24 !py-1 text-end" value={r.fee} onChange={(e) => setRules({ ...rules, [z.id]: { ...r, fee: Math.max(0, Number(e.target.value)) } })} />
                        </label>
                        <label className="flex items-center gap-1"><input type="checkbox" checked={r.power} onChange={(e) => setRules({ ...rules, [z.id]: { ...r, power: e.target.checked } })} />{t("power", "كهرباء")}</label>
                      </div>
                    )}
                  </div>
                );
              })}
              <p className="pt-2 text-sm text-ink/60">{t("Safe capacity on site", "السعة الآمنة")}: <span className="num font-semibold text-ink">{cap.toLocaleString("en-US")}</span></p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <F label={t("Applications close", "إغلاق الطلبات")}><input type="date" className="input num w-full" value={ev.applyBy} onChange={(e) => setEv({ ...ev, applyBy: e.target.value })} /></F>
            <F label={t("Youth crew rate, AED per hour", "أجر فريق الشباب بالساعة")}><input type="number" min={20} className="input num w-full" value={ev.youthRate} onChange={(e) => setEv({ ...ev, youthRate: Math.max(20, Number(e.target.value)) })} /></F>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-sm text-ink/60">{t("Exhibitors must declare", "يجب على العارض أن يقرّ بـ")}</legend>
              {([
                ["licence", "A trade or home-business licence", "رخصة تجارية أو رخصة عمل منزلي"],
                ["food", "Food handling permit (food court only)", "تصريح تداول الأغذية (ساحة الأكل فقط)"],
                ["extinguisher", "A fire extinguisher at the stall", "طفاية حريق في الكشك"],
              ] as const).map(([k, en, ar]) => (
                <label key={k} className="rule flex items-center gap-2 !py-2">
                  <input type="checkbox" checked={ev.docs[k]} onChange={(e) => setEv({ ...ev, docs: { ...ev.docs, [k]: e.target.checked } })} />{t(en, ar)}
                </label>
              ))}
              <p className="mt-2 text-xs text-ink/50">{t("Self-declared in the demo. A real launch would check these with the issuing authority (verify).", "إقرار ذاتي في النسخة التجريبية. الإطلاق الفعلي يتحقق منها مع الجهة المصدرة (للتحقق).")}</p>
            </fieldset>
          </div>
        )}

        {step === 3 && (
          <div>
            <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
              {[
                [t("Event", "الفعالية"), t(ev.nameEn, ev.nameAr)],
                [t("Dates", "التواريخ"), `${ev.start} → ${ev.end} (${nights})`],
                [t("Hours", "الساعات"), `${ev.opens} – ${ev.closes}`],
                [t("Safe capacity", "السعة الآمنة"), cap.toLocaleString("en-US")],
                [t("Plot fees if every plot books", "الرسوم إذا حُجزت كل القطع"), aed(potential)],
                [t("Applications close", "إغلاق الطلبات"), ev.applyBy],
                [t("Youth rate", "أجر الشباب"), `${aed(ev.youthRate)}/h`],
              ].map(([k, v], i) => (
                <div key={k} className="rule flex justify-between gap-4 !py-2"><dt className="text-ink/60">{k}</dt><dd className={`text-end font-medium ${i ? "num" : ""}`}><bdi>{v}</bdi></dd></div>
              ))}
            </dl>
            {problems.length > 0 && (
              <ul className="mt-4 space-y-1 text-sm text-saffron">{problems.map((p) => <li key={p}>{p}</li>)}</ul>
            )}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <button className="btn-ghost" onClick={() => (step ? setStep(step - 1) : router.push("/admin"))}>{step ? t("Back", "رجوع") : t("Cancel", "إلغاء")}</button>
          {step < 3
            ? <button className="btn" onClick={() => setStep(step + 1)}>{t("Next", "التالي")}: {tr(STEPS[step + 1])}</button>
            : <button className="btn" disabled={problems.length > 0} onClick={save}>{t("Save and open bookings", "احفظ وافتح الحجز")}</button>}
        </div>
      </div>
    </div>
  );
}
