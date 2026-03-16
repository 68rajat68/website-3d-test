"use client";

import { Canvas } from "@react-three/fiber";
import { Preload, Stats } from "@react-three/drei";
import { Suspense } from "react";
import { CameraController } from "./CameraController";
import { OuterLighting } from "./lighting/OuterLighting";
import { MindLighting } from "./lighting/MindLighting";
import { HeadModel } from "./HeadModel";
import { TransitionTunnel } from "./TransitionTunnel";
import { NeuralParticles } from "./effects/NeuralParticles";
import { PostProcessing } from "./effects/PostProcessing";
import { BackgroundTransition } from "./effects/BackgroundTransition";
import { MindWorld } from "./MindWorld";

export function Scene() {
  return (
    <Canvas
      className="!fixed inset-0 !h-screen !w-screen"
      camera={{ position: [0, 0, 10], fov: 60, near: 0.1, far: 200 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
    >
      <Suspense fallback={null}>
        <CameraController />
        <OuterLighting />
        <MindLighting />
        <HeadModel />
        <TransitionTunnel />
        <NeuralParticles />
        <MindWorld />
        <Preload all />
        <PostProcessing />
      </Suspense>
      <BackgroundTransition />
      {process.env.NODE_ENV === "development" && <Stats />}
    </Canvas>
  );
}
