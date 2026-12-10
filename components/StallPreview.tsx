"use client";
// One stall on its plot, inside the plot's allowed envelope (footprint × max height).
import { Canvas } from "@react-three/fiber";
import { Edges, Html, OrbitControls } from "@react-three/drei";
import { MiniStall } from "./Twin3D";
import type { Plot, StallDesign } from "@/lib/types";

export default function StallPreview({ plot, design, sign, autoRotate = true, height = 420 }: { plot: Plot; design: StallDesign; sign?: string; autoRotate?: boolean; height?: number | string }) {
  const over = design.h > plot.maxH || design.w > plot.w - 0.5 || design.d > plot.d - 0.5;
  const env = over ? "#a8411d" : "#1e1913";
  return (
    <div style={{ height }} className="w-full overflow-hidden rounded-md border border-dune bg-[#efe8da]">
      <Canvas shadows camera={{ position: [plot.w * 1.3, plot.maxH * 2.1, plot.d * 2.7], fov: 40 }} dpr={[1, 2]}>
        <color attach="background" args={["#efe8da"]} />
        <hemisphereLight args={["#fff8ea", "#c4a77c", 1.0]} />
        <directionalLight position={[6, 10, 5]} intensity={1.5} castShadow shadow-mapSize={[1024, 1024]} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[plot.w + 14, plot.d + 14]} /><meshStandardMaterial color="#e6dac2" /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow><planeGeometry args={[plot.w, plot.d]} /><meshStandardMaterial color="#f3ecdd" /></mesh>
        {/* Aisle in front */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, plot.d / 2 + 2]}><planeGeometry args={[plot.w + 14, 3.5]} /><meshStandardMaterial color="#f9f5ec" /></mesh>
        {/* Allowed envelope */}
        <mesh position={[0, plot.maxH / 2, 0]}>
          <boxGeometry args={[plot.w, plot.maxH, plot.d]} />
          <meshBasicMaterial transparent opacity={over ? 0.08 : 0.03} color={env} depthWrite={false} />
          <Edges color={env} />
        </mesh>
        {/* Neighbours */}
        {[-1, 1].map((k) => (
          <mesh key={k} position={[k * (plot.w + 2.4), 1.2, 0]} castShadow><boxGeometry args={[plot.w - 1, 2.4, plot.d - 1.5]} /><meshStandardMaterial color="#d3c7ae" flatShading /></mesh>
        ))}
        <MiniStall d={design} x={0} z={0} sign={sign ?? design.signAr} />
        <Html position={[plot.w / 2, plot.maxH, -plot.d / 2]} style={{ pointerEvents: "none" }}>
          <div style={{ font: "500 11px var(--font-plex-mono)", color: env, whiteSpace: "nowrap", background: "rgba(245,241,232,.9)", padding: "1px 4px" }}>max {plot.maxH} m</div>
        </Html>
        <OrbitControls makeDefault enablePan={false} minDistance={5} maxDistance={30} maxPolarAngle={1.45} autoRotate={autoRotate} autoRotateSpeed={0.5} target={[0, 1.2, 0]} />
      </Canvas>
    </div>
  );
}
