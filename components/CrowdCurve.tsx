"use client";
import { fmtTime, heat, occupancy } from "@/lib/sim";
import type { Zone } from "@/lib/types";

/** Simulated crowd for one zone across a festival evening (16:00–24:00), with a "now" marker. */
export function CrowdCurve({ zone, now, onPick, label = "Quietest 17:00–22:00", peak = false }: { zone: Zone; now: number; onPick?: (t: number) => void; label?: string; peak?: boolean }) {
  const pts = Array.from({ length: 33 }, (_, i) => 16 * 60 + i * 15).map((t) => ({ t, r: occupancy(zone, t).ratio }));
  // Quietest (or busiest, with peak) 15-minute slot between 17:00 and 22:00.
  let best = pts[4];
  for (const p of pts) if (p.t >= 17 * 60 && p.t <= 22 * 60 && (peak ? p.r > best.r : p.r < best.r)) best = p;
  const W = 300, H = 70, bw = W / pts.length;
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H + 14}`} className="w-full" role="img" aria-label={`Crowd curve for ${zone.name.en}`}>
        {pts.map((p, i) => (
          <rect key={p.t} x={i * bw + 0.5} y={H - p.r * H} width={bw - 1} height={p.r * H} fill={heat(p.r)} onClick={() => onPick?.(p.t)} className={onPick ? "cursor-pointer" : ""} />
        ))}
        <line x1={0} x2={W} y1={H - 0.85 * H} y2={H - 0.85 * H} stroke="#a8411d" strokeDasharray="3 3" strokeWidth={0.8} />
        {now >= 16 * 60 && now <= 24 * 60 && <line x1={((now - 16 * 60) / 15) * bw} x2={((now - 16 * 60) / 15) * bw} y1={0} y2={H} stroke="#1e1913" strokeWidth={1.5} />}
        {[16, 18, 20, 22, 24].map((h) => (
          <text key={h} x={((h - 16) * 4) * bw} y={H + 11} fontSize={8} fill="#6b6255" fontFamily="var(--font-plex-mono)" textAnchor={h === 16 ? "start" : h === 24 ? "end" : "middle"}>{String(h % 24).padStart(2, "0")}:00</text>
        ))}
      </svg>
      <div className="mt-1 text-xs text-ink/60">{label}: <span className="num"><bdi dir="ltr">{fmtTime(best.t)}</bdi></span> ({Math.round(best.r * 100)}%)</div>
    </div>
  );
}
