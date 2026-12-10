"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { DEMO_PRODUCER } from "@/lib/seed";
import { summarize, aed } from "@/lib/impact";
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
  const msg = encodeURIComponent(t("Salam! New season date boxes are ready from Umm Saeed's farm 🌴 Order: ", "السلام عليكم! صناديق التمر للموسم الجديد جاهزة من مزرعة أم سعيد 🌴 للطلب: ") + "/p/umm-saeed");
  return (
    <div>
      <PageTitle kicker={t("Producer dashboard", "لوحة المنتج")} title={tr(p.name)} sub={`${tr(p.village)} · ${tr(p.owner)}`} />
      <div className="mb-4 flex flex-wrap gap-2">
        <Link className="btn" href="/producer/onboard">🎙️ {t("Add products by voice", "أضف منتجات بالصوت")}</Link>
        <Link className="btn-ghost" href="/producer/qr">▦ {t("QR poster", "ملصق الرمز")}</Link>
        <Link className="btn-ghost" href="/producer/stall">⛺ {t("Stall designer (prototype)", "مصمم الجناح (نموذج)")}</Link>
        <a className="btn-ghost" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${msg}`}>💬 {t("Send 'New box ready' on WhatsApp", "أرسل «الصندوق جاهز» عبر واتساب")}</a>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="card">
          <div className="flex items-center justify-between"><h2 className="text-xl font-semibold">{t("Before / after", "قبل / بعد")}</h2><Seed /></div>
          <div className="mt-5 space-y-4">
            {[{ l: t("Festival stall only", "الجناح في المهرجان فقط"), v: before, sub: t("0 buyer contacts kept", "٠ تواصل محفوظ مع الزبائن"), c: "bg-dune" },
              { l: t("Festival + 30 days with Baqi", "المهرجان + ٣٠ يوماً مع باقي"), v: after, sub: `${m.followers} ${t("followers", "متابع")} · ${m.repeatBuyers} ${t("repeat buyers", "مشترٍ عائد")} · ${m.palms} ${t("palms adopted", "نخلة متبناة")}`, c: "bg-saffron" }].map((r) => (
              <div key={r.l}>
                <div className="flex justify-between text-sm"><span className="font-medium">{r.l}</span><span className="display font-semibold">{aed(r.v)}</span></div>
                <div className="mt-1 h-4 rounded-full bg-sand"><div className={`h-4 rounded-full ${r.c} transition-all duration-700`} style={{ width: `${(r.v / max) * 100}%` }} /></div>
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
          <h2 className="text-xl font-semibold">{t("Live orders from this demo", "طلبات مباشرة من هذا العرض")}</h2>
          {live.length === 0 ? (
            <p className="mt-3 text-sm text-date/60">{t("No live orders yet. Print your QR, then scan it as a visitor.", "لا طلبات بعد. اطبع الرمز ثم امسحه كزائر.")}</p>
          ) : (
            <ul className="mt-3 divide-y divide-date/10">
              {live.map((e) => (
                <li key={e.id} className="pop flex items-center justify-between py-2.5 text-sm">
                  <span><span className="chip me-2">{e.phase}</span>{e.label ?? e.type}</span>
                  <span className="display font-semibold">{aed(e.amount)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold">{t("My products", "منتجاتي")}</h2>
          <ul className="mt-3 divide-y divide-date/10">
            {mine.map((x) => (
              <li key={x.id} className="flex items-center gap-3 py-2 text-sm">
                <span className="text-xl">{x.emoji}</span>
                <span className="flex-1">{tr(x.name)} {x.aiDraft && <span className="chip ms-1">✨ {t("voice", "صوتي")}</span>} {x.restricted && <span className="chip ms-1 !bg-saffron/20">{t("pending review", "قيد المراجعة")}</span>}</span>
                <span className="font-semibold">AED {x.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
