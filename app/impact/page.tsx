"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { summarize, aed, PHASES, PHASE_LABEL } from "@/lib/impact";
import { CONTEXT, SITES } from "@/lib/seed";
import { Kpi, PageTitle, Seed } from "@/components/ui";

export default function Impact() {
  const { s, t, tr, reset } = useStore();
  const m = summarize(s.ledger);
  const PL: Record<string, [string, string]> = { festival: ["Festival (Dec)", "المهرجان (ديسمبر)"], after: ["+30 days", "+٣٠ يوماً"], offseason: ["Off-season", "خارج الموسم"], july: ["July rutab", "رطب يوليو"] };
  const max = Math.max(...m.byPhase.map((b) => b.producer + b.youth));
  const originTotal = Object.values(m.origins).reduce((a, b) => a + b, 0) || 1;
  const OL: Record<string, [string, string]> = { uae_national: ["UAE national", "مواطن"], uae_resident: ["UAE resident", "مقيم"], gcc: ["GCC", "الخليج"], other: ["Other", "أخرى"], not_stated: ["Not stated", "غير محدد"] };
  const live = [...m.live].reverse().slice(0, 8);
  return (
    <div>
      <PageTitle kicker={t("Impact ledger", "سجل الأثر")} title={t("Who in Al Dhafra gained, and how much", "من استفاد في الظفرة، وبكم")}
        sub={t("Every number below is computed from the platform's own records. Official figures are shown separately as context, never mixed in.", "كل رقم أدناه محسوب من سجلات المنصة نفسها. الأرقام الرسمية معروضة منفصلة كسياق فقط.")} />
      <div className="mb-4 flex flex-wrap items-center gap-2"><Seed /><span className="chip">{s.ledger.filter((e) => e.live).length} {t("live events this session", "حدث مباشر في هذه الجلسة")}</span>
        <a href="/api/impact" target="_blank" className="chip !bg-white underline">/api/impact JSON</a>
        <button onClick={reset} className="chip !bg-white">↺ {t("Reset demo", "إعادة ضبط العرض")}</button></div>

      {live.length > 0 && (
        <div className="card mb-4 !border-saffron">
          <div className="text-sm font-semibold text-saffron">{t("Added during this demo", "أُضيف أثناء هذا العرض")}</div>
          <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">{live.map((e) => <li key={e.id} className="pop flex justify-between gap-2 border-b border-dune py-1"><span>{e.label ?? e.type} <span className="text-ink/50">· {tr(PHASE_LABEL[e.phase])}</span></span><span className="font-semibold text-saffron">{e.amount ? aed(e.amount) : e.hours ? `${e.hours} h` : "+" + e.count}</span></li>)}</ul>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi accent v={aed(m.kept)} l={t("M11 · kept in Al Dhafra = producer revenue + local youth earnings (fees: 0)", "بقيت في الظفرة = إيرادات المنتجين + دخل الشباب")} />
        <Kpi v={aed(m.retained)} l={t(`M2 · sales after the festival (${Math.round(m.retainedShare * 100)}% of all)`, `مبيعات بعد المهرجان (${Math.round(m.retainedShare * 100)}٪)`)} />
        <Kpi v={String(m.repeatBuyers)} l={t("M3 · repeat buyers after 2 Jan", "مشترون عائدون بعد ٢ يناير")} />
        <Kpi v={aed(m.youthEarnings)} l={t(`M7 · paid to local youth for ${m.youthHours} hours`, `دُفعت لشباب المنطقة مقابل ${m.youthHours} ساعة`)} />
        <Kpi v={String(m.followers)} l={t("M4 · followers kept", "متابعون محفوظون")} />
        <Kpi v={String(m.pickups)} l={t("M5 · rutab farm pickups", "استلام الرطب من المزرعة")} />
        <Kpi v={String(m.palms)} l={t("M6 · palms adopted", "نخيل متبناة")} />
        <Kpi v={Object.values(m.stampsBySite).reduce((a, b) => a + b, 0).toLocaleString()} l={t("M8 · passport stamps", "أختام الجواز")} />
      </div>

      {(() => {
        const trading = s.plots.filter((p) => p.status === "approved" || p.status === "occupied");
        const inReview = s.plots.filter((p) => p.status === "pending" || p.status === "held").length;
        const fees = trading.reduce((a, p) => a + p.fee, 0);
        const done = s.shifts.filter((x) => x.status === "done");
        const hours = done.reduce((a, x) => a + x.hours, 0);
        return (
          <div className="card mt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-semibold">{t("The market itself", "السوق نفسه")}</h2>
              <span className="text-sm text-ink/60">{t(s.event.nameEn, s.event.nameAr)}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
              <Kpi v={`${trading.length}/${s.plots.length}`} l={t("plots trading", "قطع تعمل")} />
              <Kpi v={String(inReview)} l={t("plots held or in review", "قطع محجوزة أو قيد المراجعة")} />
              <Kpi v={aed(fees)} l={t("plot fees committed", "رسوم القطع الملتزم بها")} />
              <Kpi v={`${hours} h`} l={t(`youth shifts worked, ${aed(done.reduce((a, x) => a + x.hours * x.rate, 0))}`, `ساعات ورديات الشباب، ${aed(done.reduce((a, x) => a + x.hours * x.rate, 0))}`)} />
              <Kpi v={String(s.acks.length)} l={t("crowd alerts handled", "تنبيهات حشود عولجت")} />
            </div>
            <p className="mt-3 text-xs text-ink/50">{t("Plot fees go to the organizer and are not counted as money kept by producers above.", "رسوم القطع تذهب للمنظّم ولا تُحتسب ضمن ما بقي للمنتجين أعلاه.")}</p>
          </div>
        );
      })()}

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="card">
          <h2 className="text-xl font-semibold">{t("Income by season phase", "الدخل حسب مرحلة الموسم")}</h2>
          <div className="mt-6 flex h-56 items-end gap-4">
            {m.byPhase.map((b) => (
              <div key={b.phase} className="flex flex-1 flex-col items-center gap-2">
                <div className="display text-sm font-semibold">{aed(b.producer + b.youth)}</div>
                <div className="flex w-full flex-col justify-end overflow-hidden rounded-t-sm" style={{ height: `${((b.producer + b.youth) / max) * 170}px` }}>
                  <div className="bg-saffron" style={{ flex: b.youth }} />
                  <div className="bg-date" style={{ flex: b.producer }} />
                </div>
                <div className="text-center text-xs font-medium text-date/70">{t(...PL[b.phase])}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-4 text-xs"><span className="flex items-center gap-1"><i className="h-3 w-3 rounded bg-date" />{t("Producers", "المنتجون")}</span><span className="flex items-center gap-1"><i className="h-3 w-3 rounded bg-saffron" />{t("Youth", "الشباب")}</span></div>
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold">{t("M9 · buyer origin (our users only)", "أصل المشترين (مستخدمونا فقط)")}</h2>
          <p className="text-xs text-date/60">{t("Self-reported at checkout. No regional split is published, so this is not one.", "إقرار ذاتي عند الطلب. لا يوجد توزيع رسمي منشور للمنطقة.")}</p>
          <div className="mt-4 space-y-2">{Object.entries(m.origins).map(([k, v]) => (
            <div key={k}><div className="flex justify-between text-sm"><span>{t(...OL[k])}</span><span>{Math.round((v / originTotal) * 100)}%</span></div>
              <div className="h-2 rounded-md bg-sand"><div className="h-2 rounded-md bg-palm" style={{ width: `${(v / originTotal) * 100}%` }} /></div></div>))}</div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h2 className="text-xl font-semibold">{t("Who gains what", "من يستفيد وماذا")}</h2>
          <table className="mt-3 w-full text-sm"><tbody className="divide-y divide-date/10">
            {s.producers.map((p) => { const pm = summarize(s.ledger, p.id); return (
              <tr key={p.id}><td className="py-2"><Link className="font-medium underline-offset-2 hover:underline" href={`/p/${p.slug}`}>{tr(p.name)}</Link></td><td className="text-date/60">{tr(p.village)}</td><td className="text-end display font-semibold">{aed(pm.producerRevenue)}</td><td className="text-end text-xs text-palm">{Math.round(pm.retainedShare * 100)}% {t("after", "بعد")}</td></tr>); })}
            {s.youth.map((y) => { const ym = summarize(s.ledger.filter((e) => e.youthId === y.id)); return (
              <tr key={y.id}><td className="py-2">{tr(y.name)}</td><td className="text-date/60">{tr(y.town)}</td><td className="text-end display font-semibold">{aed(ym.youthEarnings)}</td><td className="text-end text-xs text-palm">{ym.youthHours} h</td></tr>); })}
          </tbody></table>
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold">{t("Stamps by site", "الأختام حسب الموقع")}</h2>
          <ul className="mt-3 space-y-1 text-sm">{SITES.map((st) => <li key={st.id} className="flex justify-between"><span>{tr(st.name)}</span><span className="font-semibold">{(m.stampsBySite[st.id] ?? 0).toLocaleString()}</span></li>)}</ul>
          <h3 className="mt-6 text-sm font-semibold text-ink/60">{t("Public figures, for context only", "أرقام عامة، للسياق فقط")}</h3>
          <ul className="mt-2 space-y-2 text-xs">{CONTEXT.map((c) => <li key={c.v}><b className="text-date">{c.v}</b> {tr(c.l)} <span className="text-date/40">· {c.src}</span></li>)}</ul>
        </div>
      </div>
      <details className="card mt-4 text-sm"><summary className="cursor-pointer font-semibold">{t("Metric definitions", "تعريفات المؤشرات")}</summary>
        <ul className="mt-3 list-disc space-y-1 ps-5 text-date/80">
          <li>M2 Sales retained = producer revenue with phase ≠ festival (orders, pre-orders, adoptions, farm visits).</li>
          <li>M3 Repeat buyers = buyers who ordered at the festival and again after 2 Jan 2027.</li>
          <li>M5 Pickups = booked rutab farm-pickup slots. M6 Palms = active sponsorships.</li>
          <li>M7 Youth = checked-in/out hours and payouts on bookings and shifts.</li>
          <li>M9 Origin = optional self-report at checkout; our users only.</li>
          <li>M11 Kept in Al Dhafra = revenue of Al Dhafra producers + earnings of Al Dhafra youth − platform fees (0 in pilot).</li>
          <li>{t("Phases:", "المراحل:")} {PHASES.join(" → ")}. Full spec: docs/actions.md.</li>
        </ul></details>
    </div>
  );
}
