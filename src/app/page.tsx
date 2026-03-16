"use client";

import { Scene } from "@/components/canvas/Scene";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { Loader } from "@/components/ui/Loader";
import { LandingOverlay } from "@/components/ui/LandingOverlay";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { Navigation } from "@/components/ui/Navigation";
import { ProjectModal } from "@/components/ui/ProjectModal";

export default function Home() {
  const scrollRef = useScrollProgress();

  return (
    <>
      <Loader />
      <Scene />
      <LandingOverlay />
      <Navigation />
      <ScrollIndicator />
      <ProjectModal />
      {/* Scroll container: pointer-events-none lets clicks pass through to R3F canvas.
          Scrolling still works because the browser handles scroll at document level. */}
      <div
        ref={scrollRef}
        className="relative z-10 pointer-events-none"
        style={{ height: "500vh" }}
      />
    </>
  );
}
