"use client";
import { useStore } from "@/lib/store";
import { fmtTime, PRESETS } from "@/lib/sim";

export function SimBar({ t, setT, running, setRunning }: { t: number; setT: (t: number) => void; running: boolean; setRunning: (b: boolean) => void }) {
  const { t: tx } = useStore();
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="seed">{tx("simulated crowd", "حشود محاكاة")}</span>
      <span className="num text-lg font-medium"><bdi dir="ltr">{fmtTime(t)}</bdi></span>
      <button onClick={() => setRunning(!running)} className="btn-ghost !px-2.5 !py-1 text-xs">
        {running ? tx("Pause", "إيقاف") : tx("Play", "تشغيل")}
      </button>
      <div className="flex overflow-hidden rounded-md border border-dune bg-white">
        {PRESETS.map((p) => (
          <button key={p.t} onClick={() => setT(p.t)} className="num whitespace-nowrap px-2 py-1 text-[11px] text-ink/70 hover:bg-sand hover:text-ink">
            {tx(p.en, p.ar)}
          </button>
        ))}
      </div>
    </div>
  );
}
