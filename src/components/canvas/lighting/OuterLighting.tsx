"use client";

import { useAppStore } from "@/stores/useAppStore";

export function OuterLighting() {
  const zone = useAppStore((s) => s.currentZone);

  return (
    <>
      <ambientLight intensity={zone === "outer" ? 0.6 : 0.1} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={zone === "outer" ? 1.0 : 0.2}
        castShadow
      />
      <directionalLight
        position={[-3, 3, -5]}
        intensity={zone === "outer" ? 0.3 : 0.05}
      />
    </>
  );
}
