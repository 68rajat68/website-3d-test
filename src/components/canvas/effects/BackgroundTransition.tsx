"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

const OUTER_COLOR = new THREE.Color("#F5F5F5");
const MIND_COLOR = new THREE.Color("#0A0A0F");

export function BackgroundTransition() {
  const { gl } = useThree();
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const currentColor = useRef(new THREE.Color("#F5F5F5"));

  useFrame(() => {
    const t = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.15));
    const targetColor = new THREE.Color().lerpColors(OUTER_COLOR, MIND_COLOR, t);
    currentColor.current.lerp(targetColor, 0.1);
    gl.setClearColor(currentColor.current);
  });

  return null;
}
