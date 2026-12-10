"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Html } from "@react-three/drei";

export type Tpl = "tent" | "arish" | "canopy";

function Stall({ tpl, color, sign }: { tpl: Tpl; color: string; sign: string }) {
  const poles: [number, number][] = [[-1.4, -0.9], [1.4, -0.9], [-1.4, 0.9], [1.4, 0.9]];
  return (
    <group>
      <mesh position={[0, 0.45, 0.4]} castShadow><boxGeometry args={[2.8, 0.9, 0.8]} /><meshStandardMaterial color="#e8d5b5" /></mesh>
      <mesh position={[0, 0.92, 0.4]}><boxGeometry args={[2.9, 0.06, 0.9]} /><meshStandardMaterial color="#5a3220" /></mesh>
      {[-0.8, -0.2, 0.4, 1].map((x, i) => <mesh key={i} position={[x, 1.05, 0.4]}><boxGeometry args={[0.4, 0.2, 0.4]} /><meshStandardMaterial color={i % 2 ? "#7a3f1d" : "#a25b2a"} /></mesh>)}
      {poles.map(([x, z], i) => <mesh key={i} position={[x, 1.2, z]} castShadow><cylinderGeometry args={[0.05, 0.05, 2.4]} /><meshStandardMaterial color={tpl === "arish" ? "#8a6a3b" : "#d8d2c4"} /></mesh>)}
      {tpl === "tent" && <mesh position={[0, 2.85, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[2.3, 1.1, 4]} /><meshStandardMaterial color={color} /></mesh>}
      {tpl === "arish" && <mesh position={[0, 2.5, 0]} castShadow><boxGeometry args={[3.3, 0.25, 2.3]} /><meshStandardMaterial color="#b88a4a" /></mesh>}
      {tpl === "canopy" && <mesh position={[0, 2.45, 0]} rotation={[0.12, 0, 0]} castShadow><boxGeometry args={[3.2, 0.08, 2.3]} /><meshStandardMaterial color={color} /></mesh>}
      {tpl === "arish" && <mesh position={[0, 2.66, 0]}><boxGeometry args={[3.0, 0.08, 2.0]} /><meshStandardMaterial color={color} /></mesh>}
      <mesh position={[0, 1.9, 1.0]}><boxGeometry args={[2.2, 0.45, 0.06]} /><meshStandardMaterial color="#2a1d15" /></mesh>
      <Html position={[0, 1.9, 1.05]} center transform distanceFactor={4} occlude={false}>
        <div style={{ color: "#f6eee1", fontWeight: 700, fontSize: 18, whiteSpace: "nowrap", fontFamily: "var(--font-plex)" }}>{sign}</div>
      </Html>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[6, 48]} /><meshStandardMaterial color="#ead8b9" /></mesh>
    </group>
  );
}

export default function Stall3D(props: { tpl: Tpl; color: string; sign: string }) {
  return (
    <Canvas shadows camera={{ position: [4.5, 3.2, 5.5], fov: 40 }} dpr={[1, 2]}>
      <color attach="background" args={["#f6eee1"]} />
      <hemisphereLight args={["#fff6e5", "#c9a77a", 0.9]} />
      <directionalLight position={[5, 8, 4]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <Stall {...props} />
      <ContactShadows position={[0, 0.01, 0]} opacity={0.35} scale={10} blur={2.5} />
      <OrbitControls enablePan={false} minDistance={4} maxDistance={12} maxPolarAngle={1.45} autoRotate autoRotateSpeed={0.6} target={[0, 1.2, 0]} />
    </Canvas>
  );
}
