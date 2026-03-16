"use client";

import { useAppStore } from "@/stores/useAppStore";

export function ScrollIndicator() {
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const zone = useAppStore((s) => s.currentZone);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-1">
      <div className="w-1 h-32 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="w-full rounded-full transition-all duration-150"
          style={{
            height: `${scrollProgress * 100}%`,
            backgroundColor: zone === "mind" ? "#00F0FF" : "#4F46E5",
          }}
        />
      </div>
      <span
        className="text-xs mt-2"
        style={{ color: zone === "mind" ? "#00F0FF" : "#666" }}
      >
        {Math.round(scrollProgress * 100)}%
      </span>
    </div>
  );
}
