"use client";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import type { Origin } from "@/lib/types";

const SLOTS = ["Thu 17:00–19:00", "Fri 08:00–10:00", "Sat 09:00–11:00", "Sat 16:00–18:00"];

export function Checkout({ mode }: { mode: "order" | "rutab" | "adopt" }) {
  const { slug } = useParams<{ slug: string }>();
  const q = useSearchParams();
  const { s, t, tr, log } = useStore();
  const p = s.producers.find((x) => x.slug === slug);
  const items = s.products.filter((x) => x.producerId === p?.id && !x.restricted &&
    (mode === "order" ? x.kind === "product" || x.kind === "box" : mode === "rutab" ? x.kind === "rutab" : x.kind === "sponsorship"));
  const [qty, setQty] = useState<Record<string, number>>(() => {
    const pre = q.get("item") ?? (mode === "order" ? items.find((x) => x.kind === "box")?.id : items[0]?.id);
    return pre ? { [pre]: mode === "rutab" ? 2 : 1 } : {};
  });
  const [fulfil, setFulfil] = useState<"pickup" | "partner">("partner");
  const [slot, setSlot] = useState(SLOTS[2]);
  const [origin, setOrigin] = useState<Origin>("uae_resident");
  const [done, setDone] = useState(false);
  if (!p) return null;
  const total = items.reduce((a, x) => a + (qty[x.id] ?? 0) * x.price, 0);
  const titles = { order: t("Reorder from home", "اطلب مرة أخرى من بيتك"), rutab: t("Pre-order fresh rutab", "احجز رطباً طازجاً"), adopt: t("Adopt a palm", "تبنَّ نخلة") };
  const origins: [Origin, string][] = [["uae_national", t("UAE national", "مواطن")], ["uae_resident", t("UAE resident", "مقيم")], ["gcc", t("GCC", "الخليج")], ["other", t("Other", "أخرى")], ["not_stated", t("Prefer not", "أفضّل عدم الإجابة")]];

  function place() {
    const count = Object.values(qty).reduce((a, b) => a + b, 0);
    if (mode === "adopt") log({ type: "sponsorship", amount: total, count, producerId: p!.id, origin, label: `Palm adopted ×${count}` }, t("Palm adopted 🌱 Certificate sent", "تم تبنّي النخلة 🌱 أُرسلت الشهادة"));
    else if (mode === "rutab") {
      log({ type: "preorder", amount: total, count: 1, producerId: p!.id, origin, label: `Rutab pre-order, pickup ${slot}` });
      log({ type: "pickup", amount: 0, count: 1, producerId: p!.id, origin, label: "pickup booked" }, t("Rutab reserved 🟤 Pickup slot booked", "تم حجز الرطب 🟤 وموعد الاستلام"));
    } else log({ type: "order", amount: total, count: 1, repeat: s.clock === "festival" ? 0 : 1, producerId: p!.id, origin, label: `Order (${fulfil})` }, t("Order placed ✓ WhatsApp sent to producer", "تم الطلب ✓ أُرسلت رسالة للمنتج"));
    setDone(true);
  }

  if (done) return (
    <div className="mx-auto max-w-md pt-6">
      <div className="card pop text-center">
        <div className="text-5xl">{mode === "adopt" ? "🌱" : mode === "rutab" ? "🟤" : "✅"}</div>
        <h1 className="mt-2 text-2xl font-semibold">{t("Confirmed", "تم التأكيد")}</h1>
        {mode === "adopt" && (
          <div className="mx-auto mt-4 rounded-2xl border-2 border-double border-saffron bg-sand p-5">
            <div className="text-xs uppercase tracking-widest text-saffron">{t("Certificate of adoption", "شهادة تبنٍّ")}</div>
            <div className="display mt-1 text-xl font-semibold">{t("Palm", "نخلة")} #{(Math.abs([...slug].reduce((a, c) => a + c.charCodeAt(0), 0)) % 500) + 101}</div>
            <div className="text-sm">{tr(p.name)} · {tr(p.village)}</div>
          </div>
        )}
        <div className="mt-4 rounded-2xl bg-[#dcf8c6] p-3 text-start text-sm text-ink shadow-inner">
          <div className="text-[10px] font-bold uppercase text-palm">WhatsApp preview → {tr(p.name)}</div>
          {mode === "rutab" ? `🟤 New rutab pre-order: ${Object.values(qty)[0]} kg, pickup ${slot}. AED ${total}.` : mode === "adopt" ? `🌱 A palm was adopted! AED ${total}.` : `📦 New order: AED ${total}, ${fulfil === "pickup" ? "farm pickup" : "partner point"}.`}
        </div>
        <div className="mt-2 text-xs text-date/50">{t("Demo checkout, no money moves.", "دفع تجريبي، لا تُحوَّل أموال.")}</div>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {mode === "rutab" ? <Link href="/go" className="btn !bg-palm">🚆 {t("Coming by train? Book a host", "قادم بالقطار؟ احجز مضيفاً")}</Link> : <Link href={`/p/${slug}`} className="btn">{t("Back to farm", "العودة للمزرعة")}</Link>}
          <Link href="/impact" className="btn-ghost">{t("See impact", "شاهد الأثر")}</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-md">
      <Link href={`/p/${slug}`} className="text-sm font-semibold text-palm">← {tr(p.name)}</Link>
      <h1 className="mb-4 mt-2 text-3xl font-semibold text-date">{titles[mode]}</h1>
      {mode === "rutab" && <p className="mb-3 text-sm text-date/70">{t("Rutab doesn't travel well, so it's reserved now and collected fresh at the farm during Date Festival week (2027 dates to be confirmed).", "الرطب لا يتحمل الشحن، لذلك يُحجز الآن ويُستلم طازجاً من المزرعة خلال أسبوع مهرجان الرطب (تواريخ ٢٠٢٧ لم تُعلن).")}</p>}
      {mode === "adopt" && <p className="mb-3 text-sm text-date/70">{t("Sponsor one palm for a season: photo updates, a share of the harvest at pickup (estimate), and an invite to the first pick.", "ارعَ نخلة لموسم: صور دورية، وحصة من المحصول عند الاستلام (تقديرية)، ودعوة لأول قطاف.")}</p>}
      <div className="card space-y-3">
        {items.length === 0 && <div className="text-sm text-date/60">{t("Nothing available right now.", "لا يوجد شيء متاح الآن.")}</div>}
        {items.map((x) => (
          <div key={x.id} className="flex items-center gap-3">
            <span className="text-2xl">{x.emoji}</span>
            <div className="flex-1"><div className="font-semibold">{tr(x.name)}</div><div className="text-xs text-date/60">{tr(x.unit)} · AED {x.price}</div></div>
            <div className="flex items-center gap-2">
              <button className="btn-ghost !h-8 !w-8 !p-0" onClick={() => setQty({ ...qty, [x.id]: Math.max(0, (qty[x.id] ?? 0) - 1) })}>−</button>
              <span className="w-5 text-center font-semibold">{qty[x.id] ?? 0}</span>
              <button className="btn-ghost !h-8 !w-8 !p-0" onClick={() => setQty({ ...qty, [x.id]: (qty[x.id] ?? 0) + 1 })}>+</button>
            </div>
          </div>
        ))}
      </div>
      {mode === "order" && (
        <div className="card mt-3"><div className="text-sm font-semibold">{t("Fulfilment", "طريقة الاستلام")}</div>
          <div className="mt-2 flex gap-2">
            {(["partner", "pickup"] as const).map((f) => <button key={f} onClick={() => setFulfil(f)} className={`flex-1 rounded-2xl px-3 py-2 text-sm font-semibold ring-1 ring-date/20 ${fulfil === f ? "bg-date text-sand" : ""}`}>{f === "partner" ? t("Partner pickup point, Abu Dhabi", "نقطة استلام شريكة، أبوظبي") : t("Farm pickup, Liwa", "استلام من المزرعة، ليوا")}</button>)}
          </div></div>
      )}
      {mode === "rutab" && (
        <div className="card mt-3"><div className="text-sm font-semibold">{t("Farm pickup slot", "موعد الاستلام من المزرعة")}</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {SLOTS.map((sl, i) => <button key={sl} disabled={i === 0} onClick={() => setSlot(sl)} className={`rounded-2xl px-3 py-2 text-sm font-semibold ring-1 ring-date/20 disabled:line-through disabled:opacity-40 ${slot === sl ? "bg-date text-sand" : ""}`}>{sl}{i === 0 && " · full"}</button>)}
          </div></div>
      )}
      <div className="card mt-3"><div className="text-sm font-semibold">{t("Where are you visiting from? (optional)", "من أين أنت؟ (اختياري)")}</div>
        <div className="mt-2 flex flex-wrap gap-1.5">{origins.map(([o, l]) => <button key={o} onClick={() => setOrigin(o)} className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-date/20 ${origin === o ? "bg-palm text-white" : ""}`}>{l}</button>)}</div>
      </div>
      <button className="btn mt-4 w-full !py-4 text-base" disabled={!total} onClick={place}>{t("Confirm", "تأكيد")} · AED {total}</button>
      <div className="mt-2 text-center text-xs text-date/50">{t("Demo checkout, no money moves.", "دفع تجريبي، لا تُحوَّل أموال.")}</div>
    </div>
  );
}
