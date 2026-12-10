"use client";
import { useStore } from "@/lib/store";

export function Seed() {
  const { t } = useStore();
  return <span className="seed">◌ {t("Seed data · illustrative", "بيانات تجريبية · توضيحية")}</span>;
}

export function Kpi({ v, l, accent, live }: { v: string; l: string; accent?: boolean; live?: boolean }) {
  return (
    <div className={`card !p-4 ${accent ? "!bg-date text-sand" : ""}`}>
      <div className={`display text-2xl font-semibold sm:text-3xl ${accent ? "text-saffron" : "text-date"}`}>{v}</div>
      <div className={`mt-1 text-xs leading-snug ${accent ? "text-sand/80" : "text-date/70"}`}>{l}</div>
      {live && <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-saffron">● live from demo</div>}
    </div>
  );
}

export function PageTitle({ kicker, title, sub }: { kicker?: string; title: string; sub?: string }) {
  return (
    <div className="mb-6 mt-4">
      {kicker && <div className="text-xs font-bold uppercase tracking-[.2em] text-saffron">{kicker}</div>}
      <h1 className="mt-1 text-3xl font-semibold leading-tight text-date sm:text-4xl">{title}</h1>
      {sub && <p className="mt-2 max-w-2xl text-date/70">{sub}</p>}
    </div>
  );
}
