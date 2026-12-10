"use client";
// Digital twin of the (illustrative) market grounds. Crowd numbers come from lib/sim.ts: SIMULATED.
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { AMENITIES, GROUND, SPINE_Y } from "@/lib/venue";
import { heat } from "@/lib/sim";
import type { Plot, StallDesign, Zone } from "@/lib/types";

const OX = GROUND.w / 2;
const OZ = GROUND.d / 2;
const W = (x: number) => x - OX;
const Z = (y: number) => y - OZ;

export interface TwinProps {
  zones: Zone[];
  ratios: Record<string, number>;
  plots: Plot[];
  selectedPlot?: string | null;
  selectedZone?: string | null;
  highlight?: string[]; // plot ids to outline (e.g. free plots for an exhibitor)
  route?: { x: number; y: number }[] | null;
  onPlot?: (id: string) => void;
  onZone?: (id: string) => void;
  labels?: Record<string, string>; // zone id → label
  people?: boolean;
  height?: number | string;
}

/** Text on a camera-facing sprite, drawn to a canvas (Arabic shaped by the browser). */
export function Label3D({ text, position, height = 2.2, fg = "#1e1913", bg = "rgba(245,241,232,0.94)", border = "#d6cab3" }: { text: string; position: [number, number, number]; height?: number; fg?: string; bg?: string; border?: string }) {
  const { tex, aspect } = useMemo(() => {
    if (typeof document === "undefined") return { tex: null, aspect: 4 };
    const fam = getComputedStyle(document.body).fontFamily || "sans-serif";
    const c = document.createElement("canvas");
    const g = c.getContext("2d")!;
    const font = `600 56px ${fam}`;
    g.font = font;
    const w = Math.ceil(g.measureText(text).width) + 48;
    c.width = w; c.height = 88;
    g.font = font;
    g.fillStyle = bg; g.fillRect(0, 0, w, 88);
    g.strokeStyle = border; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, 85);
    g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    g.direction = /[\u0600-\u06FF]/.test(text) ? "rtl" : "ltr";
    g.fillText(text, w / 2, 46);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return { tex: t, aspect: w / 88 };
  }, [text, fg, bg, border]);
  if (!tex) return null;
  return (
    <sprite position={position} scale={[height * aspect, height, 1]} renderOrder={10}>
      <spriteMaterial map={tex} depthTest={false} transparent />
    </sprite>
  );
}

function SignBoard({ text, w, y, z }: { text: string; w: number; y: number; z: number }) {
  const tex = useMemo(() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 160;
    const g = c.getContext("2d")!;
    g.fillStyle = "#1e1913"; g.fillRect(0, 0, c.width, c.height);
    const fam = getComputedStyle(document.body).fontFamily || "sans-serif";
    let size = 96;
    g.font = `700 ${size}px ${fam}`;
    while (g.measureText(text).width > c.width - 60 && size > 30) { size -= 4; g.font = `700 ${size}px ${fam}`; }
    g.fillStyle = "#f5f1e8"; g.textAlign = "center"; g.textBaseline = "middle";
    g.direction = /[\u0600-\u06FF]/.test(text) ? "rtl" : "ltr";
    g.fillText(text, c.width / 2, c.height / 2 + 4);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [text]);
  const bw = Math.min(w * 0.75, 3.4);
  return (
    <mesh position={[0, y, z]}>
      <planeGeometry args={[bw, bw * 0.156]} />
      {tex ? <meshBasicMaterial map={tex} /> : <meshBasicMaterial color="#1e1913" />}
    </mesh>
  );
}

export function MiniStall({ d, x, z, rot = 0, ghost = false, sign }: { d: StallDesign; x: number; z: number; rot?: number; ghost?: boolean; sign?: string }) {
  const op = ghost ? 0.45 : 1;
  const posts: [number, number][] = [[-d.w / 2 + 0.1, -d.d / 2 + 0.1], [d.w / 2 - 0.1, -d.d / 2 + 0.1], [-d.w / 2 + 0.1, d.d / 2 - 0.1], [d.w / 2 - 0.1, d.d / 2 - 0.1]];
  const mat = (c: string) => <meshStandardMaterial color={c} transparent={ghost} opacity={op} flatShading />;
  return (
    <group position={[x, 0, z]} rotation={[0, rot, 0]}>
      {d.counter && <mesh position={[0, 0.45, d.d / 2 - 0.45]} castShadow>
        <boxGeometry args={[d.w * 0.85, 0.9, 0.7]} />{mat("#e3d3b6")}
      </mesh>}
      {posts.map(([px, pz], i) => (
        <mesh key={i} position={[px, d.h / 2, pz]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, d.h, 6]} />{mat(d.tpl === "arish" ? "#7d5f35" : "#cfc8b8")}
        </mesh>
      ))}
      {d.tpl === "tent" && <mesh position={[0, d.h + 0.45, 0]} rotation={[0, Math.PI / 4, 0]} scale={[d.w / 2.8, 1, d.d / 2.8]} castShadow>
        <coneGeometry args={[2, 0.9, 4]} />{mat(d.color)}
      </mesh>}
      {d.tpl === "canopy" && <mesh position={[0, d.h, 0]} rotation={[0.1, 0, 0]} castShadow>
        <boxGeometry args={[d.w + 0.3, 0.08, d.d + 0.3]} />{mat(d.color)}
      </mesh>}
      {d.tpl === "arish" && <>
        <mesh position={[0, d.h, 0]} castShadow><boxGeometry args={[d.w + 0.3, 0.22, d.d + 0.3]} />{mat("#b48a4c")}</mesh>
        <mesh position={[0, d.h + 0.15, 0]}><boxGeometry args={[d.w, 0.06, d.d]} />{mat(d.color)}</mesh>
      </>}
      {d.shade && d.tpl !== "canopy" && <mesh position={[0, d.h - 0.85, d.d / 2 + 0.55]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[d.w * 0.9, 0.04, 1.2]} />{mat("#efe6d2")}
      </mesh>}
      {d.lights && [-1, 0, 1].map((k) => (
        <mesh key={k} position={[k * d.w * 0.3, d.h - 0.68, d.d / 2 + 0.05]}>
          <sphereGeometry args={[0.09, 8, 8]} /><meshStandardMaterial color="#f3d27a" emissive="#f3c14a" emissiveIntensity={0.6} />
        </mesh>
      ))}
      {sign ? <SignBoard text={sign} w={d.w} y={d.h - 0.4} z={d.d / 2 + 0.03} /> : (
        <mesh position={[0, d.h - 0.4, d.d / 2 + 0.02]}>
          <boxGeometry args={[Math.min(d.w * 0.7, 3.2), 0.42, 0.05]} />{mat("#1e1913")}
        </mesh>
      )}
    </group>
  );
}

function People({ zones, ratios }: { zones: Zone[]; ratios: Record<string, number> }) {
  const MAX = 1400;
  const ref = useRef<THREE.InstancedMesh>(null);
  // Fixed walkers: each belongs to a zone, walks along a lane with its own speed.
  const walkers = useMemo(() => {
    let s = 42;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const out: { zone: string; lane: number; x0: number; speed: number; dir: number; w: number; zx: number; slot: number }[] = [];
    for (const z of zones) {
      const n = Math.round(z.capacity / 9);
      for (let i = 0; i < n; i++) {
        const lanes = z.kind === "stage" || z.kind === "gate" ? [z.y + 2 + r() * (z.d - 4)] : laneYs(z);
        out.push({ zone: z.id, lane: lanes[Math.floor(r() * lanes.length)] + (r() - 0.5) * 2.4, x0: r() * z.w, speed: 0.4 + r() * 0.9, dir: r() > 0.5 ? 1 : -1, w: z.w - 2, zx: z.x + 1, slot: i / n });
      }
    }
    return out.slice(0, MAX);
  }, [zones]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const still = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    const t = still ? 0 : clock.elapsedTime; // reduced motion: people stand still, density still shows
    let k = 0;
    for (const p of walkers) {
      if (p.slot > (ratios[p.zone] ?? 0)) continue;
      const along = ((p.x0 + p.dir * p.speed * t) % p.w + p.w) % p.w;
      dummy.position.set(W(p.zx + along), 0.8, Z(p.lane + Math.sin(t * 0.7 + p.x0) * 0.3));
      dummy.updateMatrix();
      m.setMatrixAt(k++, dummy.matrix);
    }
    m.count = k;
    m.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, MAX]} castShadow>
      <capsuleGeometry args={[0.22, 1.0, 2, 6]} />
      <meshStandardMaterial color="#2b2520" />
    </instancedMesh>
  );
}

function laneYs(z: Zone) {
  // Aisles: one in front of each plot row, plus the cross aisle edge.
  const rows = z.kind === "family" ? 2 : 3;
  const pitch = (z.d - 2) / rows;
  return Array.from({ length: rows }, (_, i) => z.y + 1 + i * pitch + 6 + (pitch - 6) / 2);
}

function PlotMesh({ p, selected, highlighted, onPlot }: { p: Plot; selected: boolean; highlighted: boolean; onPlot?: (id: string) => void }) {
  const click = (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onPlot?.(p.id); };
  const cx = W(p.x + p.w / 2);
  const cz = Z(p.y + p.d / 2);
  if (p.design && (p.status === "approved" || p.status === "pending" || p.status === "held")) {
    return (
      <group onClick={click}>
        <mesh position={[cx, 0.04, cz]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[p.w, p.d]} /><meshStandardMaterial color={selected ? "#a8411d" : "#d8cbb0"} />
        </mesh>
        <MiniStall d={p.design} x={cx} z={cz} ghost={p.status !== "approved"} sign={p.design.signEn} />
      </group>
    );
  }
  if (p.status === "occupied") {
    return (
      <mesh position={[cx, 1.2, cz]} onClick={click} castShadow>
        <boxGeometry args={[p.w - 1, 2.4, p.d - 1.5]} />
        <meshStandardMaterial color={selected ? "#a8411d" : "#cbbfa6"} flatShading />
      </mesh>
    );
  }
  return (
    <group onClick={click}>
      <mesh position={[cx, 0.05, cz]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[p.w, p.d]} />
        <meshStandardMaterial color={selected ? "#a8411d" : highlighted ? "#f0d9c4" : "#efe8da"} />
      </mesh>
      {(highlighted || selected) && (
        <Line points={rect(p)} color="#a8411d" lineWidth={selected ? 3 : 1.5} dashed={!selected} dashSize={0.8} gapSize={0.5} />
      )}
    </group>
  );
}

const rect = (p: Plot): [number, number, number][] => [
  [W(p.x), 0.08, Z(p.y)], [W(p.x + p.w), 0.08, Z(p.y)], [W(p.x + p.w), 0.08, Z(p.y + p.d)], [W(p.x), 0.08, Z(p.y + p.d)], [W(p.x), 0.08, Z(p.y)],
];

function Scene(props: TwinProps) {
  const { zones, ratios, plots, selectedPlot, selectedZone, highlight = [], route, onPlot, onZone, labels, people = true } = props;
  const hl = useMemo(() => new Set(highlight), [highlight]);
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[GROUND.w + 40, GROUND.d + 40]} /><meshStandardMaterial color="#e9dfca" />
      </mesh>
      {/* Main walkway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[W(58), 0, Z(SPINE_Y)]} receiveShadow>
        <planeGeometry args={[116, 6]} /><meshStandardMaterial color="#f7f2e7" />
      </mesh>
      {zones.map((z) => {
        const r = ratios[z.id] ?? 0;
        const sel = selectedZone === z.id;
        return (
          <group key={z.id}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[W(z.x + z.w / 2), 0.01, Z(z.y + z.d / 2)]} receiveShadow
              onClick={(e) => { e.stopPropagation(); onZone?.(z.id); }}>
              <planeGeometry args={[z.w, z.d]} />
              <meshStandardMaterial color={heat(r)} />
            </mesh>
            {sel && <Line points={[[W(z.x), 0.1, Z(z.y)], [W(z.x + z.w), 0.1, Z(z.y)], [W(z.x + z.w), 0.1, Z(z.y + z.d)], [W(z.x), 0.1, Z(z.y + z.d)], [W(z.x), 0.1, Z(z.y)]]} color="#1e1913" lineWidth={2.5} />}
            {labels?.[z.id] && <Label3D text={labels[z.id]} position={[W(z.x + z.w / 2), 4, Z(z.y + 2)]} height={3.6} />}
            {z.kind === "stage" && (
              <mesh position={[W(z.x + z.w - 4), 0.8, Z(z.y + z.d / 2)]} castShadow>
                <boxGeometry args={[6, 1.6, 18]} /><meshStandardMaterial color="#3a2f26" flatShading />
              </mesh>
            )}
          </group>
        );
      })}
      {plots.map((p) => <PlotMesh key={p.id} p={p} selected={selectedPlot === p.id} highlighted={hl.has(p.id)} onPlot={onPlot} />)}
      {AMENITIES.map((a) => (
        <mesh key={a.id} position={[W(a.x), 0.6, Z(a.y)]}>
          <cylinderGeometry args={[0.6, 0.6, 1.2, 12]} /><meshStandardMaterial color="#2d5141" />
        </mesh>
      ))}
      {people && <People zones={zones} ratios={ratios} />}
      {route && route.length > 1 && (
        <>
          <Line points={route.map((p) => [W(p.x), 0.6, Z(p.y)] as [number, number, number])} color="#ffffff" lineWidth={10} />
          <Line points={route.map((p) => [W(p.x), 0.7, Z(p.y)] as [number, number, number])} color="#1e1913" lineWidth={5} dashed dashSize={1.5} gapSize={0.8} />
          <mesh position={[W(route[route.length - 1].x), 5.5, Z(route[route.length - 1].y)]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[1.4, 3.5, 4]} /><meshStandardMaterial color="#1e1913" />
          </mesh>
          <mesh position={[W(route[0].x), 1.5, Z(route[0].y)]}>
            <sphereGeometry args={[1.2, 16, 16]} /><meshStandardMaterial color="#1e1913" />
          </mesh>
        </>
      )}
    </>
  );
}

function Fit() {
  // Keep the whole ground visible on narrow screens.
  useFrame(({ camera, size }) => {
    const cam = camera as THREE.PerspectiveCamera;
    // Keep ~64° horizontal coverage whatever the aspect ratio (phone portrait → wider vertical fov).
    const aspect = size.width / size.height;
    const want = Math.min(78, Math.max(36, (2 * Math.atan(Math.tan((32 * Math.PI) / 180) / aspect) * 180) / Math.PI));
    if (Math.abs(cam.fov - want) > 0.5) { cam.fov = want; cam.updateProjectionMatrix(); }
  });
  return null;
}

export default function Twin3D(props: TwinProps) {
  return (
    <div style={{ height: props.height ?? 520 }} className="w-full overflow-hidden rounded-md border border-dune bg-[#efe8da]">
      <Canvas shadows camera={{ position: [0, 100, 92], fov: 38 }} dpr={[1, 1.5]}>
        <color attach="background" args={["#efe8da"]} />
        <hemisphereLight args={["#fff8ea", "#c4a77c", 1.0]} />
        <directionalLight position={[60, 90, 40]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-90} shadow-camera-right={90} shadow-camera-top={70} shadow-camera-bottom={-70} />
        <Scene {...props} />
        <Fit />
        <OrbitControls makeDefault maxPolarAngle={1.25} minDistance={25} maxDistance={190} target={[0, 0, 0]} />
      </Canvas>
    </div>
  );
}
