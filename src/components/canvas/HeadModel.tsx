"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

function PlaceholderHead() {
  const meshRef = useRef<THREE.Mesh>(null);
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.15;
    const scale = scrollProgress < 0.25
      ? 1
      : Math.max(0, 1 - (scrollProgress - 0.25) / 0.1);
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshStandardMaterial
        color="#c4a882"
        roughness={0.4}
        metalness={0.1}
        transparent
        opacity={1}
      />
    </mesh>
  );
}

export function HeadModel() {
  const zone = useAppStore((s) => s.currentZone);
  if (zone === "mind") return null;
  return <PlaceholderHead />;
}
