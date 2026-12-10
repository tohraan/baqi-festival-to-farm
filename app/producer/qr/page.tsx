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
        <button className="btn" onClick={() => window.print()}>🖨 {t("Print A5", "اطبع A5")}</button>
      </div>
      <div className="overflow-hidden rounded-[2rem] bg-date text-sand shadow-2xl">
        <div className="px-8 pt-8 text-center">
          <div className="text-4xl">{p.emoji}</div>
          <div className="mt-2 text-3xl font-bold">{p.name.ar}</div>
          <div className="display text-xl text-saffron">{p.name.en}</div>
        </div>
        <div className="mx-8 my-6 rounded-3xl bg-white p-6">
          <QRCodeSVG value={url} size={260} fgColor="#2a1d15" className="mx-auto h-auto w-full" />
        </div>
        <div className="space-y-1 px-8 pb-8 text-center">
          <div className="text-lg font-semibold">امسح لتطلب بعد المهرجان</div>
          <div className="text-sm text-sand/80">Scan to reorder after the festival · adopt a palm · July rutab</div>
          <div className="pt-3 text-[10px] uppercase tracking-widest text-sand/40">Baqi · باقي · {t("demo", "تجريبي")}</div>
        </div>
      </div>
      <p className="mt-4 break-all text-center text-xs text-date/50 print:hidden">{url}</p>
    </div>
  );
}
