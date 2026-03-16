"use client";

import { useAppStore } from "@/stores/useAppStore";

export function MindLighting() {
  const zone = useAppStore((s) => s.currentZone);

  if (zone === "outer") return null;

  return (
    <>
      <ambientLight intensity={0.05} color="#0A0A2E" />
      <pointLight position={[0, 8, -30]} intensity={2} color="#00F0FF" distance={40} />
      <pointLight position={[-15, 3, -30]} intensity={1.5} color="#00F0FF" distance={20} />
      <pointLight position={[15, 3, -30]} intensity={1.5} color="#A855F7" distance={20} />
      <pointLight position={[0, 3, -50]} intensity={1.5} color="#F59E0B" distance={20} />
      <pointLight position={[0, 10, -30]} intensity={1.5} color="#00F0FF" distance={20} />
    </>
  );
}
