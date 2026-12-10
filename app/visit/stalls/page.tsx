"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { useSim } from "@/lib/useSim";
import { LEVEL_LABEL, heat, level } from "@/lib/sim";
import { PageTitle } from "@/components/ui";

const CATS = ["all", "dates", "honey", "crafts", "sea", "food", "greens"] as const;
const CAT_L: Record<string, [string, string]> = { all: ["All", "الكل"], dates: ["Dates", "تمور"], honey: ["Honey", "عسل"], crafts: ["Crafts", "حرف"], sea: ["Sea", "بحر"], food: ["Food", "أكل"], greens: ["Greens", "خضار"] };

export default function Stalls() {
  const { s, t, tr } = useStore();
  const sim = useSim(s.zones);
  const [cat, setCat] = useState<(typeof CATS)[number]>("all");
  const rows = s.producers
    .map((p) => ({ p, plot: s.plots.find((x) => x.producerId === p.id && x.status === "approved") }))
    .filter((r) => cat === "all" || r.p.category === cat);
  return (
    <div className="pb-10">
      <PageTitle kicker={t("Visitor", "الزائر")} title={t("Stalls you can buy from again", "أجنحة يمكنك الشراء منها مجدداً")}
        sub={t("Every stall here keeps selling after the festival. Producers are fictional demo data.", "كل جناح هنا يواصل البيع بعد المهرجان. المنتجون بيانات تجريبية خيالية.")} />
      <div className="mb-5 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`rounded-md border px-3 py-1.5 text-sm ${cat === c ? "border-ink bg-ink text-sand" : "border-dune bg-white text-ink/70"}`}>{t(...CAT_L[c])}</button>
        ))}
      </div>
      <div className="divide-y divide-dune border-y border-dune">
        {rows.map(({ p, plot }) => {
          const z = plot ? s.zones.find((x) => x.id === plot.zoneId) : undefined;
          const r = plot ? sim.ratios[plot.zoneId] : 0;
          return (
            <div key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-4">
              <span className="h-10 w-1.5 rounded-sm" style={{ background: p.color }} />
              <Link href={`/p/${p.slug}`} className="min-w-0 flex-1 hover:underline">
                <div className="font-semibold">{tr(p.name)}</div>
                <div className="text-sm text-ink/60">{tr(p.village)} · {t(...CAT_L[p.category])}</div>
              </Link>
              {plot && z ? (
                <div className="flex items-center gap-2 text-sm">
                  <span className="h-3 w-3 rounded-sm" style={{ background: heat(r) }} />
                  <span className="text-ink/70">{tr(z.name)}</span>
                  <span className="chip"><bdi dir="ltr">{plot.code}</bdi></span>
                  <span className="text-xs text-ink/50">{tr(LEVEL_LABEL[level(r)])}</span>
                  <Link href={`/visit?plot=${plot.code}`} className="font-semibold text-saffron">{t("On the map", "على الخريطة")}</Link>
                </div>
              ) : <span className="text-xs text-ink/50">{t("Online only this season", "عبر الإنترنت فقط هذا الموسم")}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
