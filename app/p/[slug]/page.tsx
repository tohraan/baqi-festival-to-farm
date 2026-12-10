"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore } from "@/lib/store";

export default function ProducerPage() {
  const { slug } = useParams<{ slug: string }>();
  const { s, set, t, tr, log } = useStore();
  const p = s.producers.find((x) => x.slug === slug);
  if (!p) return <div className="card mt-10 text-center">{t("Producer not found.", "المنتج غير موجود.")} <Link className="text-palm underline" href="/">{t("Home", "الرئيسية")}</Link></div>;
  const items = s.products.filter((x) => x.producerId === p.id);
  const following = s.follows.includes(p.id);
  const stamped = s.stamps.includes(p.id);
  const shop = items.filter((x) => x.kind === "product" || x.kind === "box");
  return (
    <div className="mx-auto max-w-2xl">
      <div className="relative overflow-hidden rounded-[2rem] p-6 text-sand sm:p-8" style={{ background: `linear-gradient(135deg, ${p.color}, #2a1d15)` }}>
        <div className="text-xs font-bold uppercase tracking-[.2em] text-saffron">{tr(p.village)} · Al Dhafra</div>
        <h1 className="mt-2 text-4xl font-semibold">{tr(p.name)}</h1>
        <p className="mt-3 max-w-lg text-sand/85">{tr(p.story)}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button className={`btn ${following ? "!bg-palm" : "!bg-saffron"}`} disabled={following}
            onClick={() => { set((x) => ({ follows: [...x.follows, p.id] })); log({ type: "follow", amount: 0, count: 1, producerId: p.id, label: "follow" }, t("Following. You'll hear when rutab is ready.", "تتابع الآن. سنخبرك عند جاهزية الرطب.")); }}>
            {following ? t("✓ Following", "✓ تتابع") : t("+ Follow farm", "+ تابع المزرعة")}
          </button>
          <button className="btn-ghost !text-sand !ring-sand/30" disabled={stamped}
            onClick={() => { set((x) => ({ stamps: [...x.stamps, p.id] })); log({ type: "stamp", amount: 0, count: 1, siteId: p.id === "p1" ? "st1" : "st1", label: "passport stamp" }, t("Passport stamp collected 🏅", "تم جمع ختم الجواز 🏅")); }}>
            {stamped ? "🏅 " + t("Stamped", "مختوم") : "🏅 " + t("Collect passport stamp", "اجمع ختم الجواز")}
          </button>
          <a className="btn-ghost !text-sand !ring-sand/30" target="_blank" rel="noreferrer" href={`https://wa.me/${p.whatsapp}`}>💬 WhatsApp</a>
        </div>
      </div>

      {p.id === "p1" && (
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Link href={`/p/${slug}/order`} className="card group"><div className="text-3xl">📦</div><div className="mt-2 font-semibold">{t("Reorder & boxes", "أعد الطلب والصناديق")}</div><div className="text-xs text-date/60">{t("Pickup or partner point", "استلام أو نقطة شريكة")}</div></Link>
          <Link href={`/p/${slug}/adopt`} className="card group"><div className="text-3xl">🌱</div><div className="mt-2 font-semibold">{t("Adopt a palm", "تبنَّ نخلة")}</div><div className="text-xs text-date/60">{t("Harvest share + photos", "حصة من المحصول + صور")}</div></Link>
          <Link href={`/p/${slug}/rutab`} className="card group ring-2 ring-saffron/50"><div className="text-3xl">🟤</div><div className="mt-2 font-semibold">{t("July rutab pre-order", "حجز رطب يوليو")}</div><div className="text-xs text-date/60">{t("Collect at the farm", "استلام من المزرعة")}</div></Link>
        </div>
      )}

      <div className="card mt-4">
        <h2 className="text-xl font-semibold">{t("Products", "المنتجات")}</h2>
        <ul className="mt-3 divide-y divide-date/10">
          {shop.map((x) => (
            <li key={x.id} className="flex items-center gap-3 py-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sand text-2xl">{x.emoji}</span>
              <div className="flex-1"><div className="font-semibold">{tr(x.name)}</div><div className="text-xs text-date/60">{tr(x.unit)}</div></div>
              <div className="text-end"><div className="display font-semibold">AED {x.price}</div>
                {x.restricted ? <div className="text-[11px] font-semibold text-clay">{t("pending review", "قيد المراجعة")}</div>
                  : <Link href={`/p/${slug}/order?item=${x.id}`} className="text-xs font-semibold text-palm underline">{t("Order", "اطلب")}</Link>}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="card mt-4 flex items-center gap-4 !bg-palm text-sand">
        <div className="text-4xl">🚆</div>
        <div className="flex-1"><div className="font-semibold">{t("Visit the farm by train", "زر المزرعة بالقطار")}</div><div className="text-sm text-sand/80">{t("Liwa station is 80 min from Abu Dhabi. A local youth host meets you.", "محطة ليوا على بُعد ٨٠ دقيقة من أبوظبي. يستقبلك مضيف من شباب المنطقة.")}</div></div>
        <Link href="/go" className="btn !bg-saffron">{t("Plan", "خطط")}</Link>
      </div>
    </div>
  );
}
