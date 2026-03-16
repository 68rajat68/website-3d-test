"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

interface CameraKeyframe {
  position: [number, number, number];
  lookAt: [number, number, number];
  scroll: number;
}

const CAMERA_PATH: CameraKeyframe[] = [
  { position: [0, 0, 10], lookAt: [0, 0, 0], scroll: 0 },       // Landing
  { position: [0, 0, 5], lookAt: [0, 0, 0], scroll: 0.1 },      // Approaching
  { position: [0, 0, 2], lookAt: [0, 0, -2], scroll: 0.2 },     // Close to head
  { position: [0, 0, -1], lookAt: [0, 0, -8], scroll: 0.28 },   // Entering
  { position: [0, 0, -5], lookAt: [0, 0, -15], scroll: 0.33 },  // Through tunnel
  { position: [0, 3, -18], lookAt: [0, 0, -30], scroll: 0.40 }, // Hub reveal
  { position: [-12, 2, -26], lookAt: [-15, 0, -30], scroll: 0.50 }, // Web Apps
  { position: [12, 2, -26], lookAt: [15, 0, -30], scroll: 0.60 },  // AI/Python
  { position: [0, 2, -44], lookAt: [0, 0, -50], scroll: 0.70 },    // Games Arcade
  { position: [0, 10, -26], lookAt: [0, 8, -30], scroll: 0.80 },   // Profile
  { position: [0, 4, -42], lookAt: [0, 0, -50], scroll: 0.90 },    // Coming soon
  { position: [0, 3, -20], lookAt: [0, 0, -30], scroll: 1.0 },     // Exit
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function getInterpolatedKeyframe(
  path: CameraKeyframe[],
  progress: number
): { position: THREE.Vector3; lookAt: THREE.Vector3 } {
  let i = 0;
  for (; i < path.length - 1; i++) {
    if (progress <= path[i + 1].scroll) break;
  }
  i = Math.min(i, path.length - 2);

  const from = path[i];
  const to = path[i + 1];
  const segmentProgress =
    (progress - from.scroll) / (to.scroll - from.scroll || 1);

  const t = segmentProgress * segmentProgress * (3 - 2 * segmentProgress);

  return {
    position: new THREE.Vector3(
      lerp(from.position[0], to.position[0], t),
      lerp(from.position[1], to.position[1], t),
      lerp(from.position[2], to.position[2], t)
    ),
    lookAt: new THREE.Vector3(
      lerp(from.lookAt[0], to.lookAt[0], t),
      lerp(from.lookAt[1], to.lookAt[1], t),
      lerp(from.lookAt[2], to.lookAt[2], t)
    ),
  };
}

export function CameraController() {
  const { camera } = useThree();
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const currentPos = useRef(new THREE.Vector3(0, 0, 10));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    const target = getInterpolatedKeyframe(CAMERA_PATH, scrollProgress);

    currentPos.current.lerp(target.position, 0.08);
    currentLookAt.current.lerp(target.lookAt, 0.08);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

export { CAMERA_PATH };
