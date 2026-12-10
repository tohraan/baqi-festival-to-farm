"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { SITES } from "@/lib/seed";
import { PageTitle } from "@/components/ui";
import { aed } from "@/lib/impact";

export default function Passport() {
  const { s, t, tr } = useStore();
  const mine = s.ledger.filter((e) => e.live);
  const orders = mine.filter((e) => e.type === "order" || e.type === "preorder" || e.type === "sponsorship");
  const followed = s.producers.filter((p) => s.follows.includes(p.id));
  const stamped = s.producers.filter((p) => s.stamps.includes(p.id));
  return (
    <div className="mx-auto max-w-3xl pb-10">
      <PageTitle kicker={t("Visitor", "الزائر")} title={t("My Al Dhafra passport", "جواز الظفرة الخاص بي")}
        sub={t("Stamps from stalls and places you visited, farms you follow and what you ordered. Kept on this device.", "أختام من الأجنحة والأماكن التي زرتها، والمزارع التي تتابعها، وطلباتك. محفوظة على هذا الجهاز.")} />
      <section className="card">
        <h2 className="font-semibold">{t("Stamps", "الأختام")} <span className="num text-ink/50">{stamped.length}/{SITES.length + s.producers.length}</span></h2>
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {s.producers.map((p) => {
            const on = s.stamps.includes(p.id);
            return (
              <Link key={p.id} href={`/p/${p.slug}`} className={`grid aspect-square place-items-center rounded-md border-2 p-2 text-center text-[11px] leading-tight ${on ? "border-saffron text-saffron" : "border-dashed border-dune text-ink/40"}`}>
                <span>{tr(p.name)}</span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="card mt-4">
        <h2 className="font-semibold">{t("Farms I follow", "مزارع أتابعها")}</h2>
        {followed.length === 0 ? <p className="mt-2 text-sm text-ink/60">{t("None yet. Follow a stall to hear when rutab or a new box is ready.", "لا شيء بعد. تابع جناحاً لتعرف متى يجهز الرطب أو صندوق جديد.")}</p> : (
          <ul className="mt-2 divide-y divide-dune">{followed.map((p) => <li key={p.id} className="flex justify-between py-2 text-sm"><span>{tr(p.name)}</span><Link className="text-saffron" href={`/p/${p.slug}`}>{t("Order again", "اطلب مجدداً")}</Link></li>)}</ul>
        )}
      </section>
      <section className="card mt-4">
        <h2 className="font-semibold">{t("My orders", "طلباتي")}</h2>
        {orders.length === 0 ? <p className="mt-2 text-sm text-ink/60">{t("No orders on this device yet.", "لا طلبات على هذا الجهاز بعد.")}</p> : (
          <ul className="mt-2 divide-y divide-dune">{orders.map((o) => <li key={o.id} className="flex justify-between py-2 text-sm"><span>{o.label}</span><span className="num"><bdi dir="ltr">{aed(o.amount)}</bdi></span></li>)}</ul>
        )}
      </section>
    </div>
  );
}
