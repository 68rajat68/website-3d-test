"use client";

import { useProgress } from "@react-three/drei";
import { useAppStore } from "@/stores/useAppStore";
import { useEffect, useState } from "react";

export function Loader() {
  const { progress, active } = useProgress();
  const isLoading = useAppStore((s) => s.isLoading);
  const setIsLoading = useAppStore((s) => s.setIsLoading);
  const [displayProgress, setDisplayProgress] = useState(0);

  useEffect(() => {
    // If no assets are being loaded (active was never true), auto-dismiss after a short delay
    const autoTimer = setTimeout(() => {
      setDisplayProgress(100);
      setTimeout(() => setIsLoading(false), 500);
    }, 1500);

    return () => clearTimeout(autoTimer);
  }, [setIsLoading]);

  useEffect(() => {
    if (active) {
      setDisplayProgress(progress);
    }
    if (!active && progress === 100) {
      setDisplayProgress(100);
      const timer = setTimeout(() => setIsLoading(false), 800);
      return () => clearTimeout(timer);
    }
  }, [active, progress, setIsLoading]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0F]">
      <div className="text-4xl font-bold text-white mb-8">Loading Mind...</div>
      <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#00F0FF] rounded-full transition-all duration-300"
          style={{ width: `${displayProgress}%` }}
        />
      </div>
      <div className="text-[#00F0FF] mt-4 text-sm">{Math.round(displayProgress)}%</div>
    </div>
  );
}
