"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { DEMO_PRODUCER } from "@/lib/seed";
import { PageTitle } from "@/components/ui";

const KIND: Record<string, [string, string]> = { product: ["Product", "منتج"], box: ["Box", "صندوق"], rutab: ["July pre-order", "حجز يوليو"], sponsorship: ["Adopt a palm", "تبنّي نخلة"], visit: ["Farm visit", "زيارة"] };

export default function Products() {
  const { s, set, t, tr } = useStore();
  const mine = s.products.filter((p) => p.producerId === DEMO_PRODUCER);
  const upd = (id: string, price: number) => set((p) => ({ products: p.products.map((x) => (x.id === id ? { ...x, price } : x)) }));
  return (
    <div className="mx-auto max-w-3xl pb-10">
      <PageTitle kicker={t("Exhibitor · products", "العارض · المنتجات")} title={t("What you sell", "ما تبيعه")}
        sub={t("The same list sells at the stall (through the QR) and after the festival. Add more by speaking.", "القائمة نفسها تُباع في الجناح (عبر رمز QR) وبعد المهرجان. أضف المزيد بالصوت.")} />
      <Link className="btn mb-5" href="/producer/onboard">{t("Add products by voice", "أضف منتجات بالصوت")}</Link>
      <div className="divide-y divide-dune border-y border-dune">
        {mine.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-3 py-3">
            <div className="min-w-0 flex-1">
              <div className="font-semibold">{tr(p.name)} {p.aiDraft && <span className="chip ms-1">{t("from voice", "من الصوت")}</span>}{p.restricted && <span className="seed ms-1">{t("needs permit", "يحتاج تصريحاً")}</span>}</div>
              <div className="text-sm text-ink/60">{tr(p.unit)} · {t(...KIND[p.kind])}</div>
            </div>
            <label className="flex items-center gap-2 text-sm text-ink/60">AED
              <input type="number" min={1} className="input num w-24 !py-1.5 text-end" value={p.price} onChange={(e) => upd(p.id, Math.max(1, Number(e.target.value)))} />
            </label>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-ink/50">{t("Items marked 'needs permit' stay hidden from buyers until the home-food permit is confirmed.", "العناصر المعلّمة «يحتاج تصريحاً» تبقى مخفية عن المشترين حتى تأكيد تصريح الأغذية المنزلية.")}</p>
    </div>
  );
}
