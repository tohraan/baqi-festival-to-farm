"use client";
import { useStore } from "@/lib/store";

export function Seed() {
  const { t } = useStore();
  return <span className="seed">{t("demo figures", "أرقام تجريبية")}</span>;
}

export function Kpi({ v, l, accent }: { v: string; l: string; accent?: boolean }) {
  return (
    <div className="border-t-2 border-ink pt-3">
      <div className={`num text-2xl font-medium sm:text-[28px] ${accent ? "text-saffron" : "text-ink"}`}><bdi dir="ltr">{v}</bdi></div>
      <div className="mt-1 text-[13px] leading-snug text-ink/65">{l}</div>
    </div>
  );
}

export function PageTitle({ kicker, title, sub }: { kicker?: string; title: string; sub?: string }) {
  return (
    <div className="mb-8 mt-6">
      {kicker && <div className="text-sm text-saffron">{kicker}</div>}
      <h1 className="mt-1 text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>
      {sub && <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{sub}</p>}
    </div>
  );
}
