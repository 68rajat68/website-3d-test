"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

export function MindFloor() {
  const gridRef = useRef<THREE.GridHelper>(null);
  const zone = useAppStore((s) => s.currentZone);

  useFrame(() => {
    if (!gridRef.current) return;
    const material = gridRef.current.material as THREE.Material;
    if (Array.isArray(gridRef.current.material)) return;
    material.opacity = zone === "mind" ? 0.3 : 0;
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[100, 100, "#00F0FF", "#1a1a3e"]}
      position={[0, -2, -35]}
      material-transparent
      material-opacity={0}
    />
  );
}
