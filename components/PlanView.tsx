"use client";
// Top-down plan of the (illustrative) grounds. Used by visitors (plan mode), exhibitors (plot picker)
// and the organiser (layout editor, with drag to move plots).
import { useRef, useState } from "react";
import { AMENITIES, GATE, GROUND, SPINE_Y } from "@/lib/venue";
import { heat } from "@/lib/sim";
import type { Plot, Zone } from "@/lib/types";

export interface PlanProps {
  zones: Zone[];
  plots: Plot[];
  ratios?: Record<string, number>;
  selectedPlot?: string | null;
  selectedZone?: string | null;
  highlight?: string[];
  route?: { x: number; y: number }[] | null;
  onPlot?: (id: string) => void;
  onZone?: (id: string) => void;
  onMove?: (id: string, x: number, y: number) => void; // drag (organiser)
  labels?: Record<string, string>;
  plotLabel?: (p: Plot) => string | undefined;
  amenityLabel?: (id: string) => string;
}

const FILL: Record<Plot["status"], string> = {
  free: "#fbf8f1",
  held: "#f3dccd",
  pending: "#ecd2a8",
  approved: "#1e1913",
  occupied: "#cbbfa6",
};

export function PlanView(p: PlanProps) {
  const svg = useRef<SVGSVGElement>(null);
  const [drag, setDrag] = useState<{ id: string; dx: number; dy: number } | null>(null);
  const hl = new Set(p.highlight ?? []);
  const toWorld = (e: React.PointerEvent) => {
    const s = svg.current!;
    const pt = s.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const m = s.getScreenCTM()!.inverse();
    const w = pt.matrixTransform(m);
    return { x: w.x, y: w.y };
  };
  return (
    <svg ref={svg} viewBox={`-2 -2 ${GROUND.w + 4} ${GROUND.d + 4}`} className="w-full touch-none select-none rounded-md border border-dune bg-[#efe8da]"
      onPointerMove={(e) => {
        if (!drag || !p.onMove) return;
        const w = toWorld(e);
        p.onMove(drag.id, Math.round((w.x - drag.dx) * 2) / 2, Math.round((w.y - drag.dy) * 2) / 2);
      }}
      onPointerUp={() => setDrag(null)} onPointerLeave={() => setDrag(null)}>
      <rect x={0} y={SPINE_Y - 3} width={116} height={6} fill="#f7f2e7" />
      {p.zones.map((z) => (
        <g key={z.id} onClick={() => p.onZone?.(z.id)} className={p.onZone ? "cursor-pointer" : ""}>
          <rect x={z.x} y={z.y} width={z.w} height={z.d} fill={p.ratios ? heat(p.ratios[z.id] ?? 0) : "#e6dccb"}
            stroke={p.selectedZone === z.id ? "#1e1913" : "#d6cab3"} strokeWidth={p.selectedZone === z.id ? 0.6 : 0.25} />
          {p.labels?.[z.id] && <text x={z.x + 0.3} y={z.y - 0.7} fontSize={2.1} fontWeight={600} fill="#1e1913">{p.labels[z.id]}</text>}
        </g>
      ))}
      {p.plots.map((pl) => {
        const sel = p.selectedPlot === pl.id;
        const dark = pl.status === "approved";
        const label = p.plotLabel?.(pl);
        return (
          <g key={pl.id} className={p.onPlot || p.onMove ? "cursor-pointer" : ""}
            onPointerDown={(e) => {
              p.onPlot?.(pl.id);
              if (p.onMove) { const w = toWorld(e); setDrag({ id: pl.id, dx: w.x - pl.x, dy: w.y - pl.y }); }
            }}>
            <rect x={pl.x} y={pl.y} width={pl.w} height={pl.d} rx={0.3}
              fill={sel ? "#a8411d" : hl.has(pl.id) ? "#f3dccd" : FILL[pl.status]}
              stroke={sel || hl.has(pl.id) ? "#a8411d" : "#b9ab90"} strokeWidth={sel ? 0.6 : 0.25}
              strokeDasharray={pl.status === "free" && !sel ? "0.8 0.5" : undefined} />
            <text x={pl.x + pl.w / 2} y={pl.y + pl.d / 2 + 0.7} fontSize={1.6} textAnchor="middle" fontFamily="var(--font-plex-mono)"
              fill={sel || dark ? "#f5f1e8" : "#5b5246"}>{label ?? pl.code}</text>
          </g>
        );
      })}
      {AMENITIES.map((a) => (
        <g key={a.id}>
          <circle cx={a.x} cy={a.y} r={1.1} fill="#2d5141" />
          {p.amenityLabel && <text x={a.x + 1.6} y={a.y + 0.6} fontSize={1.6} fill="#2d5141">{p.amenityLabel(a.id)}</text>}
        </g>
      ))}
      <g>
        <rect x={GATE.x - 3} y={GATE.y - 2} width={3} height={4} fill="#1e1913" />
      </g>
      {p.route && p.route.length > 1 && (
        <>
          <polyline points={p.route.map((q) => `${q.x},${q.y}`).join(" ")} fill="none" stroke="#a8411d" strokeWidth={0.9} strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={p.route[p.route.length - 1].x} cy={p.route[p.route.length - 1].y} r={1.3} fill="#a8411d" />
        </>
      )}
    </svg>
  );
}
