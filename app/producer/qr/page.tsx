"use client";
import { QRCodeSVG } from "qrcode.react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { DEMO_PRODUCER } from "@/lib/seed";

export default function QrPoster() {
  const { s, t } = useStore();
  const p = s.producers.find((x) => x.id === DEMO_PRODUCER)!;
  const [origin, setOrigin] = useState("https://baqi.app");
  useEffect(() => setOrigin(window.location.origin), []);
  const url = `${origin}/p/${p.slug}?src=stall`;
  return (
    <div className="mx-auto max-w-md">
      <div className="mb-4 flex items-center justify-between print:hidden">
        <Link href="/producer" className="text-sm font-semibold text-palm">← {t("Dashboard", "لوحة التحكم")}</Link>
        <button className="btn" onClick={() => window.print()}>{t("Print A5", "اطبع A5")}</button>
      </div>
      <div className="border-[1.5px] border-saffron bg-white p-2" style={{ borderRadius: 4 }}>
        <div className="border border-saffron/40 px-8 py-8 text-center" style={{ borderRadius: 2 }}>
          <div className="text-3xl font-bold">{p.name.ar}</div>
          <div className="mt-1 text-lg text-ink/70">{p.name.en}</div>
          <div className="mx-auto my-6 w-64"><QRCodeSVG value={url} size={256} fgColor="#1e1913" className="h-auto w-full" /></div>
          <div className="text-xl font-semibold">امسح لتطلب بعد المهرجان</div>
          <div className="mt-1 text-sm text-ink/70">Scan to order again after the festival</div>
          <div className="mt-6 flex items-center justify-between border-t border-dune pt-4 text-xs text-ink/50">
            <span>{p.village.ar} · {p.village.en}</span><span className="font-bold text-saffron">باقي</span>
          </div>
        </div>
      </div>
      <p className="mt-4 break-all text-center text-xs text-date/50 print:hidden">{url}</p>
    </div>
  );
}
