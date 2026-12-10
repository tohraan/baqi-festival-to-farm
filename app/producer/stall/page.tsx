"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { PageTitle } from "@/components/ui";
import type { Tpl } from "@/components/Stall3D";

const Stall3D = dynamic(() => import("@/components/Stall3D"), { ssr: false, loading: () => <div className="grid h-full place-items-center text-sm text-date/50">Loading 3D…</div> });
const COLORS = ["#a3302a", "#2f5d50", "#d48a1a", "#5a3220", "#2f6f8a", "#efe6d6"];

export default function StallDesigner() {
  const { t, set } = useStore();
  const [tpl, setTpl] = useState<Tpl>("tent");
  const [color, setColor] = useState(COLORS[0]);
  const [sign, setSign] = useState("مزرعة أم سعيد");
  const TPL: [Tpl, string, string][] = [["tent", "Bedouin tent", "خيمة"], ["arish", "Arish (palm frond)", "عريش"], ["canopy", "Canopy", "مظلة"]];
  return (
    <div>
      <PageTitle kicker={t("Prototype · pre-visit planning & stall design", "نموذج أولي · تخطيط وتصميم الجناح")} title={t("Design your stall", "صمّم جناحك")}
        sub={t("Stall applications and allocation stay with the official Liwa festival app. This tool only helps you plan the look.", "التقديم وتوزيع الأجنحة يبقى عبر تطبيق مهرجان ليوا الرسمي. هذه الأداة للتخطيط والشكل فقط.")} />
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="card h-[420px] !p-0 overflow-hidden"><Stall3D tpl={tpl} color={color} sign={sign} /></div>
        <div className="card space-y-5">
          <div><div className="text-sm font-semibold">{t("Template", "القالب")}</div>
            <div className="mt-2 grid grid-cols-3 gap-2">{TPL.map(([k, en, ar]) => <button key={k} onClick={() => setTpl(k)} className={`rounded-2xl px-2 py-3 text-xs font-semibold ring-1 ring-date/20 ${tpl === k ? "bg-date text-sand" : ""}`}>{t(en, ar)}</button>)}</div></div>
          <div><div className="text-sm font-semibold">{t("Colour", "اللون")}</div>
            <div className="mt-2 flex gap-2">{COLORS.map((c) => <button key={c} onClick={() => setColor(c)} className={`h-9 w-9 rounded-full ring-2 ${color === c ? "ring-saffron ring-offset-2" : "ring-transparent"}`} style={{ background: c }} />)}</div></div>
          <label className="block text-sm font-semibold">{t("Sign", "اللافتة")}<input className="input mt-1" value={sign} onChange={(e) => setSign(e.target.value)} /></label>
          <button className="btn w-full" onClick={() => set({ toast: t("Design saved (prototype)", "تم حفظ التصميم (نموذج)") })}>{t("Save design", "احفظ التصميم")}</button>
          <Link href="/producer" className="block text-center text-sm font-semibold text-palm">← {t("Dashboard", "لوحة التحكم")}</Link>
        </div>
      </div>
    </div>
  );
}
