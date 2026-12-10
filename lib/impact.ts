import type { ImpactEvent, Origin, Phase } from "./types";

export const PHASES: Phase[] = ["festival", "after", "offseason", "july"];
const REVENUE = new Set(["order", "preorder", "sponsorship", "visit"]);

// Every metric here is computed from ledger rows only (docs/actions.md, M1–M11).
export function summarize(ledger: ImpactEvent[], producerId?: string) {
  const L = producerId ? ledger.filter((e) => e.producerId === producerId) : ledger;
  const sum = (f: (e: ImpactEvent) => boolean, k: "amount" | "count" | "hours" | "repeat" = "amount") =>
    L.filter(f).reduce((a, e) => a + (e[k] ?? 0), 0);
  const rev = (e: ImpactEvent) => REVENUE.has(e.type) && !!e.producerId;

  const byPhase = PHASES.map((phase) => ({
    phase,
    producer: sum((e) => rev(e) && e.phase === phase),
    youth: sum((e) => e.type === "youth_hours" && e.phase === phase),
  }));
  const producerRevenue = sum(rev);
  const festival = byPhase[0].producer;
  const youthEarnings = sum((e) => e.type === "youth_hours");
  const origins: Record<Origin, number> = { uae_national: 0, uae_resident: 0, gcc: 0, other: 0, not_stated: 0 };
  L.filter(rev).forEach((e) => (origins[e.origin] += e.count));
  const stampsBySite: Record<string, number> = {};
  L.filter((e) => e.type === "stamp").forEach((e) => (stampsBySite[e.siteId!] = (stampsBySite[e.siteId!] ?? 0) + e.count));

  return {
    producerRevenue,
    festival,
    retained: producerRevenue - festival,
    retainedShare: producerRevenue ? (producerRevenue - festival) / producerRevenue : 0,
    firstMonth: festival + byPhase[1].producer,
    repeatBuyers: sum((e) => e.phase !== "festival", "repeat"),
    followers: sum((e) => e.type === "follow", "count"),
    pickups: sum((e) => e.type === "pickup", "count"),
    palms: sum((e) => e.type === "sponsorship", "count"),
    youthEarnings,
    youthHours: sum((e) => e.type === "youth_hours", "hours"),
    kept: producerRevenue + youthEarnings,
    stampsBySite,
    origins,
    byPhase,
    live: L.filter((e) => e.live),
  };
}

export const aed = (n: number) => "AED " + Math.round(n).toLocaleString("en-US");

export const PHASE_LABEL: Record<Phase, { en: string; ar: string }> = {
  festival: { en: "Dec, festival", ar: "ديسمبر، المهرجان" },
  after: { en: "Jan, after", ar: "يناير، بعده" },
  offseason: { en: "Feb to Jun", ar: "فبراير إلى يونيو" },
  july: { en: "Jul, rutab", ar: "يوليو، الرطب" },
};
