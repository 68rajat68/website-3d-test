"use client";

import { useAppStore } from "@/stores/useAppStore";

export function LandingOverlay() {
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  const opacity = Math.max(0, 1 - scrollProgress / 0.08);
  if (opacity <= 0) return null;

  return (
    <div
      className="fixed inset-0 z-20 flex flex-col items-center justify-center pointer-events-none"
      style={{ opacity }}
    >
      <h1 className="text-6xl font-bold text-gray-900 mb-4">Rajat Jangid</h1>
      <p className="text-xl text-gray-600 mb-12">
        Full-Stack Developer &amp; Game Creator
      </p>
      <div className="animate-bounce text-gray-400 text-sm">
        &darr; Scroll to explore my mind &darr;
      </div>
    </div>
  );
}
