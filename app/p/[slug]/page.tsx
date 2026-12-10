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
      <div className="pt-6">
        <div className="text-sm text-saffron">{tr(p.village)}, {t("Al Dhafra", "الظفرة")}</div>
        <h1 className="mt-1 text-4xl font-semibold">{tr(p.name)}</h1>
        <p className="mt-3 max-w-lg leading-relaxed text-ink/70">{tr(p.story)}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button className={`btn ${following ? "!bg-palm" : ""}`} disabled={following}
            onClick={() => { set((x) => ({ follows: [...x.follows, p.id] })); log({ type: "follow", amount: 0, count: 1, producerId: p.id, label: "follow" }, t("You'll get a WhatsApp message when rutab is ready.", "ستصلك رسالة واتساب عند جاهزية الرطب.")); }}>
            {following ? t("Following", "تتابع") : t("Follow", "تابِع")}
          </button>
          <button className="btn-ghost" disabled={stamped}
            onClick={() => { set((x) => ({ stamps: [...x.stamps, p.id] })); log({ type: "stamp", amount: 0, count: 1, siteId: "st1", label: "passport stamp" }, t("Stamp added to your passport", "أُضيف الختم إلى جوازك")); }}>
            {stamped ? t("Stamp collected", "تم الختم") : t("Collect passport stamp", "اجمع ختم الجواز")}
          </button>
          <a className="btn-ghost" target="_blank" rel="noreferrer" href={`https://wa.me/${p.whatsapp}`}>WhatsApp</a>
        </div>
      </div>

      {p.id === "p1" && (
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <Link href={`/p/${slug}/order`} className="card group"><div className="font-semibold group-hover:text-saffron">{t("Order again", "اطلب مجدداً")}</div><div className="text-xs text-date/60">{t("Pickup or partner point", "استلام أو نقطة شريكة")}</div></Link>
          <Link href={`/p/${slug}/adopt`} className="card group"><div className="font-semibold group-hover:text-saffron">{t("Adopt a palm", "تبنَّ نخلة")}</div><div className="text-xs text-date/60">{t("A share of the harvest, with photos", "حصة من المحصول مع صور")}</div></Link>
          <Link href={`/p/${slug}/rutab`} className="card group !border-saffron"><div className="font-semibold group-hover:text-saffron">{t("Reserve July rutab", "احجز رطب يوليو")}</div><div className="text-xs text-date/60">{t("Collect at the farm", "استلام من المزرعة")}</div></Link>
        </div>
      )}

      <div className="card mt-4">
        <h2 className="text-xl font-semibold">{t("Products", "المنتجات")}</h2>
        <ul className="mt-3 divide-y divide-date/10">
          {shop.map((x) => (
            <li key={x.id} className="flex items-center gap-3 py-3">
              <div className="flex-1"><div className="font-semibold">{tr(x.name)}</div><div className="text-xs text-date/60">{tr(x.unit)}</div></div>
              <div className="text-end"><div className="display font-semibold">AED {x.price}</div>
                {x.restricted ? <div className="text-[11px] font-semibold text-clay">{t("pending review", "قيد المراجعة")}</div>
                  : <Link href={`/p/${slug}/order?item=${x.id}`} className="text-xs font-semibold text-palm underline">{t("Order", "اطلب")}</Link>}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="card mt-4 flex items-center gap-4">
        <div className="flex-1"><div className="font-semibold">{t("Visit the farm by train", "زر المزرعة بالقطار")}</div><div className="text-sm text-ink/70">{t("Liwa station is 80 min from Abu Dhabi. A local youth host meets you.", "محطة ليوا على بُعد ٨٠ دقيقة من أبوظبي. يستقبلك مضيف من شباب المنطقة.")}</div></div>
        <Link href="/go" className="btn !bg-saffron">{t("Plan", "خطط")}</Link>
      </div>
    </div>
  );
}
