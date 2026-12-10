"use client";
import { useEffect, useMemo, useState } from "react";
import { occupancy, type SimTime } from "./sim";
import type { Zone } from "./types";

/** A simulated festival-evening clock: 1 sim minute every 2 real seconds while running. */
export function useSim(zones: Zone[], start: SimTime = 20 * 60 + 15) {
  const [t, setT] = useState<SimTime>(start);
  const [running, setRunning] = useState(true);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setT((v) => (v + 0.25 >= 24 * 60 ? 15 * 60 : v + 0.25)), 500);
    return () => clearInterval(id);
  }, [running]);
  const occ = useMemo(() => {
    const o: Record<string, { people: number; ratio: number }> = {};
    for (const z of zones) o[z.id] = occupancy(z, t);
    return o;
  }, [zones, t]);
  const ratios = useMemo(() => Object.fromEntries(Object.entries(occ).map(([k, v]) => [k, v.ratio])), [occ]);
  const onSite = Object.values(occ).reduce((a, v) => a + v.people, 0);
  return { t, setT, running, setRunning, occ, ratios, onSite };
}
