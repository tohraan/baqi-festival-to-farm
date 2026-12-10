"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { buildSeedLedger, producers as seedProducers, products as seedProducts, youth as seedYouth } from "./seed";
import type { Application, EventCfg, ImpactEvent, Msg, Lang, Origin, Phase, Plot, Producer, Product, Registry, Shift, TourBooking, Youth, Zone } from "./types";
import { buildApplications, buildPlots, buildShifts, zones as seedZones } from "./venue";

export type Persona = "producer" | "visitor" | "youth" | "organizer";

interface State {
  lang: Lang;
  persona: Persona;
  clock: Phase;
  producers: Producer[];
  products: Product[];
  youth: Youth[];
  registry: Record<string, Registry>;
  ledger: ImpactEvent[];
  bookings: TourBooking[];
  follows: string[];
  stamps: string[];
  zones: Zone[];
  plots: Plot[];
  applications: Application[];
  shifts: Shift[];
  acks: string[];
  simT: number;
  event: EventCfg;
  inbox: Msg[];
  toast: string | null;
}

const seedPlots = buildPlots();

/** Build an inbox message. Call inside set() next to the change it reports. */
export const msg = (to: string, en: string, ar: string, href: string, ref?: string): Msg =>
  ({ ref, id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, to, en, ar, href, at: new Date().toISOString(), read: false });

// Seed: the organizer starts with one design waiting, so the inbox is not empty on first open.
const seedInbox = (apps: Application[]): Msg[] =>
  apps.filter((a) => a.status === "pending").map((a, i) => {
    const pr = seedProducers.find((x) => x.id === a.producerId);
    const code = seedPlots.find((x) => x.id === a.plotId)?.code ?? "";
    return { id: `m_seed_${i}`, to: "organizer", en: `New stall design from ${pr?.name.en} for ${code}`, ar: `تصميم جناح جديد من ${pr?.name.ar} للقطعة ${code}`, href: "/admin/applications", ref: code, at: "2026-12-10T18:00:00.000Z", read: false };
  });
const seedApps = buildApplications(seedPlots);

const initial = (): State => ({
  lang: "en",
  persona: "visitor",
  clock: "festival",
  producers: seedProducers,
  products: seedProducts,
  youth: seedYouth,
  registry: {},
  ledger: buildSeedLedger(),
  bookings: [],
  follows: [],
  stamps: [],
  zones: seedZones,
  plots: seedPlots,
  applications: seedApps,
  inbox: seedInbox(seedApps),
  shifts: buildShifts(),
  acks: [],
  simT: 20 * 60 + 15,
  event: {
    nameEn: "Winter market (demo)", nameAr: "سوق الشتاء (تجريبي)",
    start: "2026-12-14", end: "2026-12-27", opens: "16:00", closes: "00:00", applyBy: "2026-12-07",
    docs: { licence: true, food: true, extinguisher: true }, youthRate: 30, setupDone: true,
  },
  toast: null,
});

const KEY = "baqi-demo-v3";
const SEED_V = 2; // bump when lib/venue.ts seed changes

function useStoreImpl() {
  const [s, setS] = useState<State>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        // When the venue seed changes, drop the saved venue so everyone sees the new layout.
        if (saved.seedV !== SEED_V) for (const k of ["zones", "plots", "applications", "shifts", "acks"]) delete saved[k];
        setS({ ...initial(), ...saved, toast: null });
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const { toast, ...rest } = s;
    void toast;
    localStorage.setItem(KEY, JSON.stringify({ ...rest, seedV: SEED_V }));
    document.documentElement.lang = s.lang;
    document.documentElement.dir = s.lang === "ar" ? "rtl" : "ltr";
  }, [s, ready]);

  useEffect(() => {
    if (!s.toast) return;
    const t = setTimeout(() => setS((p) => ({ ...p, toast: null })), 2600);
    return () => clearTimeout(t);
  }, [s.toast]);

  const set = useCallback((patch: Partial<State> | ((p: State) => Partial<State>)) => {
    setS((p) => ({ ...p, ...(typeof patch === "function" ? patch(p) : patch) }));
  }, []);

  const t = useCallback((en: string, ar: string) => (s.lang === "ar" ? ar : en), [s.lang]);
  const tr = useCallback((l: { en: string; ar: string }) => l[s.lang], [s.lang]);

  const log = useCallback(
    (e: Omit<ImpactEvent, "id" | "phase" | "live" | "origin"> & { origin?: Origin; phase?: Phase }, toast?: string) =>
      setS((p) => ({
        ...p,
        toast: toast ?? p.toast,
        ledger: [
          ...p.ledger,
          { id: `live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, origin: "not_stated", phase: p.clock, live: true, ...e },
        ],
      })),
    [],
  );

  const reset = useCallback(() => {
    localStorage.removeItem(KEY);
    setS({ ...initial(), lang: s.lang });
  }, [s.lang]);

  return useMemo(() => ({ s, set, t, tr, log, reset, ready }), [s, set, t, tr, log, reset, ready]);
}

type Store = ReturnType<typeof useStoreImpl>;
const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const store = useStoreImpl();
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

// What the server rendered: seed state in English. Used while a component hydrates.
const SERVER_STATE = initial();
const noop = () => () => {};

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("StoreProvider missing");
  // Suspense content can stream in after the saved demo state (e.g. Arabic) has loaded.
  // During its hydration this is false, so it renders exactly what the server sent,
  // then re-renders with the live state.
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const server = useMemo(() => ({ ...c, s: SERVER_STATE, t: (en: string) => en, tr: (l: { en: string }) => l.en, ready: false }), [c]);
  return hydrated ? c : (server as Store);
}
