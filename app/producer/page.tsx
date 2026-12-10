"use client";
import { CrowdCurve } from "@/components/CrowdCurve";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { DEMO_PRODUCER } from "@/lib/seed";
import { summarize, aed, PHASE_LABEL } from "@/lib/impact";
import { Kpi, PageTitle, Seed } from "@/components/ui";

export default function ProducerHome() {
  const { s, t, tr } = useStore();
  const p = s.producers.find((x) => x.id === DEMO_PRODUCER)!;
  const m = summarize(s.ledger, DEMO_PRODUCER);
  const before = s.ledger.filter((e) => e.producerId === DEMO_PRODUCER && e.type === "order" && e.phase === "festival").reduce((a, e) => a + e.amount, 0);
  const after = m.firstMonth;
  const max = Math.max(before, after);
  const mine = s.products.filter((x) => x.producerId === DEMO_PRODUCER);
  const live = m.live.filter((e) => e.amount > 0).reverse();
  const msg = encodeURIComponent(t("Salam! New season date boxes are ready from Umm Saeed's farm Order: ", "السلام عليكم! صناديق التمر للموسم الجديد جاهزة من مزرعة أم سعيد للطلب: ") + "/p/umm-saeed");
  return (
    <div>
      <PageTitle kicker={t("Farm", "المزرعة")} title={tr(p.name)} sub={`${tr(p.village)} · ${tr(p.owner)}`} />
      <div className="mb-4 flex flex-wrap gap-2">
        <Link className="btn" href="/producer/onboard">{t("Add products by voice", "أضف منتجات بالصوت")}</Link>
        <Link className="btn-ghost" href="/producer/qr">{t("Print stall code", "اطبع رمز الجناح")}</Link>
        <Link className="btn-ghost" href="/producer/plot">{t("My plot and stall", "قطعتي وجناحي")}</Link>
        <a className="btn-ghost" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${msg}`}>{t("Tell buyers on WhatsApp", "أرسل «الصندوق جاهز» عبر واتساب")}</a>
      </div>

      <PlotStatus />

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="card">
          <div className="flex items-center justify-between"><h2 className="text-xl font-semibold">{t("What the stall earned", "ما كسبه الجناح")}</h2><Seed /></div>
          <div className="mt-5 space-y-4">
            {[{ l: t("Festival stall only", "الجناح في المهرجان فقط"), v: before, sub: t("0 buyer contacts kept", "٠ تواصل محفوظ مع الزبائن"), c: "bg-dune" },
              { l: t("Festival plus the next 30 days, with Baqi", "المهرجان + ٣٠ يوماً مع باقي"), v: after, sub: `${m.followers} ${t("followers", "متابع")} · ${m.repeatBuyers} ${t("repeat buyers", "مشترٍ عائد")} · ${m.palms} ${t("palms adopted", "نخلة متبناة")}`, c: "bg-saffron" }].map((r) => (
              <div key={r.l}>
                <div className="flex justify-between text-sm"><span className="font-medium">{r.l}</span><span className="display font-semibold">{aed(r.v)}</span></div>
                <div className="mt-1 h-4 rounded-md bg-sand"><div className={`h-4 rounded-md ${r.c} transition-all duration-700`} style={{ width: `${(r.v / max) * 100}%` }} /></div>
                <div className="mt-1 text-xs text-date/60">{r.sub}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Kpi accent v={aed(m.producerRevenue)} l={t("season total, all phases", "إجمالي الموسم بكل مراحله")} />
          <Kpi v={`${Math.round(m.retainedShare * 100)}%`} l={t("of sales came after the festival", "من المبيعات جاءت بعد المهرجان")} />
          <Kpi v={String(m.pickups)} l={t("rutab farm pickups (July)", "استلام رطب من المزرعة (يوليو)")} />
          <Kpi v={String(m.palms)} l={t("palms adopted", "نخلة متبناة")} />
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-xl font-semibold">{t("Orders placed in this demo", "طلبات هذا العرض")}</h2>
          {live.length === 0 ? (
            <p className="mt-3 text-sm text-date/60">{t("Nothing yet. Open the farm page as a buyer and place an order.", "لا طلبات بعد. اطبع الرمز ثم امسحه كزائر.")}</p>
          ) : (
            <ul className="mt-3 divide-y divide-date/10">
              {live.map((e) => (
                <li key={e.id} className="pop flex items-center justify-between py-2.5 text-sm">
                  <span><span className="chip me-2">{tr(PHASE_LABEL[e.phase])}</span>{e.label ?? e.type}</span>
                  <span className="display font-semibold">{aed(e.amount)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold">{t("Products", "المنتجات")}</h2>
          <ul className="mt-3 divide-y divide-date/10">
            {mine.map((x) => (
              <li key={x.id} className="flex items-center gap-3 py-2 text-sm">
                <span className="flex-1">{tr(x.name)} {x.aiDraft && <span className="chip ms-1">{t("voice", "صوتي")}</span>} {x.restricted && <span className="chip ms-1 !bg-saffron/20">{t("pending review", "قيد المراجعة")}</span>}</span>
                <span className="font-semibold">AED {x.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function PlotStatus() {
  const { s, t, tr } = useStore();
  const plot = s.plots.find((p) => p.producerId === DEMO_PRODUCER);
  const app = s.applications.find((a) => a.producerId === DEMO_PRODUCER);
  const steps = [
    { done: !!plot, en: "Pick a plot", ar: "اختر قطعة", href: "/producer/plot" },
    { done: !!plot && plot.status !== "held", en: "Design the stall and send it", ar: "صمّم الجناح وأرسله", href: "/producer/stall" },
    { done: plot?.status === "approved", en: "Organizer approves", ar: "يعتمد المنظّم", href: "/producer/stall" },
    { done: plot?.status === "approved", en: "You appear on the visitors' live map", ar: "تظهر على خريطة الزوار", href: "/visit" },
  ];
  const next = steps.find((x) => !x.done);
  return (
    <div className="card mb-4 !p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-semibold">{t("Festival stall", "جناح المهرجان")} {plot && <span className="chip ms-1"><bdi dir="ltr">{plot.code}</bdi> · {tr(s.zones.find((z) => z.id === plot.zoneId)!.name)}</span>}</h2>
        {next && <Link className="text-sm font-semibold text-saffron" href={next.href}>{t(`Next: ${next.en} →`, `التالي: ${next.ar} ←`)}</Link>}
      </div>
      <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-4">
        {steps.map((x, i) => (
          <li key={i} className={`border-t-2 pt-2 ${x.done ? "border-palm text-ink" : "border-dune text-ink/50"}`}>
            <span className="num me-1 text-xs">{i + 1}</span>{t(x.en, x.ar)}
          </li>
        ))}
      </ol>
      {plot && (() => {
        const zone = s.zones.find((z) => z.id === plot.zoneId)!;
        const sales = s.ledger.filter((e) => e.producerId === DEMO_PRODUCER && e.type === "order" && e.phase === "festival").reduce((a, e) => a + e.amount, 0);
        const cover = plot.fee ? sales / plot.fee : 0;
        return (
          <div className="mt-4 grid gap-5 border-t border-ink/10 pt-4 sm:grid-cols-2">
            <div>
              <div className="mb-1 text-sm font-medium">{t(`Footfall in ${zone.name.en} tonight`, `الحركة في ${zone.name.ar} الليلة`)} <span className="seed ms-1">{t("simulated", "محاكاة")}</span></div>
              <CrowdCurve zone={zone} now={s.simT} peak label={t("Busiest 17:00–22:00, staff up then", "الذروة ١٧:٠٠–٢٢:٠٠، زد العاملين حينها")} />
            </div>
            <div>
              <div className="mb-2 text-sm font-medium">{t("Plot fee against festival sales", "رسوم القطعة مقابل مبيعات المهرجان")}</div>
              <div className="flex justify-between text-sm"><span className="text-ink/60">{t("Fee", "الرسوم")}</span><span className="num">{aed(plot.fee)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-ink/60">{t("Festival sales so far", "مبيعات المهرجان حتى الآن")}</span><span className="num">{aed(sales)}</span></div>
              <div className="mt-2 h-2 bg-sand" role="img" aria-label={`${Math.round(cover * 100)}%`}><div className={`h-2 ${cover >= 1 ? "bg-palm" : "bg-saffron"}`} style={{ width: `${Math.min(100, cover * 100)}%` }} /></div>
              <p className="mt-1 text-xs text-ink/60">{cover >= 1
                ? t(`Fee covered ${cover.toFixed(1)} times. Everything after the festival is on top.`, `غُطيت الرسوم ${cover.toFixed(1)} مرة. كل ما بعد المهرجان إضافة.`)
                : t(`${Math.round(cover * 100)}% of the fee covered so far.`, `غُطي ${Math.round(cover * 100)}% من الرسوم حتى الآن.`)}</p>
            </div>
          </div>
        );
      })()}
      {app?.status === "changes" && <p className="mt-2 text-sm text-saffron">{t("The organizer asked for changes", "طلب المنظّم تعديلات")}: “{app.note}”</p>}
    </div>
  );
}
