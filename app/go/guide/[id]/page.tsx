"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { STATIONS } from "@/lib/seed";

function Inner() {
  const { id } = useParams<{ id: string }>();
  const q = useSearchParams();
  const { s, set, t, tr } = useStore();
  const y = s.youth.find((x) => x.slug === id);
  const station = (q.get("station") as "liwa" | "madinat_zayed") ?? "liwa";
  const arrival = q.get("arrival") ?? "08:20";
  const [sent, setSent] = useState(false);
  if (!y) return <div className="card mt-6"><h1 className="font-semibold">{t("Host not found", "المضيف غير موجود")}</h1><Link href="/go" className="mt-2 inline-block text-sm underline">{t("See all hosts", "كل المضيفين")}</Link></div>;
  function book() {
    set((p) => ({ bookings: [...p.bookings, { id: `b-${Date.now()}`, youthId: y!.id, station, arrival, destination: "Umm Saeed's farm", status: "requested", fee: y!.rate, hours: 2.5 }], toast: t("Request sent to " + y!.name.en, "أُرسل الطلب إلى " + y!.name.ar) }));
    setSent(true);
  }
  return (
    <div className="mx-auto max-w-md">
      <Link href="/go" className="text-sm font-semibold text-palm">← {t("Hosts", "المضيفون")}</Link>
      <div className="card mt-3 text-center">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-md bg-palm text-4xl font-bold text-white">{tr(y.name)[0]}</div>
        <h1 className="mt-3 text-3xl font-semibold">{tr(y.name)}, {y.age}</h1>
        <div className="text-sm text-date/60">{tr(y.town)} · {t("fictional", "خيالي")}</div>
        <div className="mt-3 flex flex-wrap justify-center gap-1">
          <span className={`chip ${y.licensed ? "!bg-palm !text-white" : ""}`}>{y.licensed ? t("DCT-licensed guide (self-declared)", "مرشد مرخّص (إقرار ذاتي)") : t("Host, not a licensed guide", "مضيف، غير مرخّص كمرشد")}</span>
          {y.badges.map((b) => <span key={b} className="chip">{b}</span>)}
        </div>
      </div>
      <div className="card mt-3 space-y-2 text-sm">
        <div className="font-semibold">{t("Station welcome + farm visit", "استقبال من المحطة + زيارة مزرعة")}</div>
        <div>{tr(STATIONS[station])} · {arrival}</div>
        <div>{t("Umm Saeed's farm: rutab pickup, palm walk, coffee", "مزرعة أم سعيد: استلام الرطب، جولة بين النخيل، قهوة")}</div>
        <div>2.5 h · <span className="display font-semibold">AED {y.rate}</span> {t("(100% to the host in this pilot)", "(١٠٠٪ للمضيف في هذه التجربة)")}</div>
      </div>
      {sent ? (
        <div className="card pop mt-3 text-center">
          <div className="font-semibold">{t("Request sent. Hamad will confirm on WhatsApp.", "تم إرسال الطلب. سيؤكد المضيف عبر واتساب.")}</div>
          <Link href="/youth" className="btn mt-3">{t("Switch to youth view →", "انتقل لواجهة الشباب ←")}</Link>
        </div>
      ) : <button className="btn mt-4 w-full !py-4" onClick={book}>{t("Request booking", "اطلب الحجز")}</button>}
    </div>
  );
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
