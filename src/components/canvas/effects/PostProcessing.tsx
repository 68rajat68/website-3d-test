"use client";

import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useAppStore } from "@/stores/useAppStore";
import { useMemo } from "react";
import * as THREE from "three";

const ZERO_OFFSET = new THREE.Vector2(0, 0);
const ABERRATION_OFFSET = new THREE.Vector2(0.002, 0.002);

export function PostProcessing() {
  const zone = useAppStore((s) => s.currentZone);

  const offset = useMemo(
    () => (zone === "transition" ? ABERRATION_OFFSET : ZERO_OFFSET),
    [zone]
  );

  return (
    <EffectComposer>
      <Bloom
        intensity={zone === "mind" ? 0.8 : 0.1}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={offset}
      />
    </EffectComposer>
  );
}
