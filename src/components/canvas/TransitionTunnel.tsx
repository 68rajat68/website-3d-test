"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

export function TransitionTunnel() {
  const groupRef = useRef<THREE.Group>(null);
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  const visible = scrollProgress > 0.22 && scrollProgress < 0.38;

  const rings = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 20; i++) {
      arr.push({
        z: -2 - i * 1.5,
        radius: 1.5 + i * 0.1,
        color: i % 2 === 0 ? "#00F0FF" : "#A855F7",
      });
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current || !visible) return;
    groupRef.current.children.forEach((child, i) => {
      child.rotation.z += delta * (0.2 + i * 0.05);
    });
  });

  if (!visible) return null;

  const opacity = scrollProgress < 0.3
    ? (scrollProgress - 0.22) / 0.08
    : scrollProgress > 0.34
      ? 1 - (scrollProgress - 0.34) / 0.04
      : 1;

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <mesh key={i} position={[0, 0, ring.z]}>
          <torusGeometry args={[ring.radius, 0.02, 8, 64]} />
          <meshBasicMaterial
            color={ring.color}
            transparent
            opacity={Math.max(0, opacity * 0.6)}
          />
        </mesh>
      ))}
    </group>
  );
}
