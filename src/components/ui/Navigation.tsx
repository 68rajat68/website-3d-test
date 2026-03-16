"use client";

import { useAppStore } from "@/stores/useAppStore";
import { rooms } from "@/data/projects";

export function Navigation() {
  const zone = useAppStore((s) => s.currentZone);
  const activeRoom = useAppStore((s) => s.activeRoom);

  if (zone !== "mind") return null;

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-30 flex gap-3 px-4 py-2 bg-[#0A0A0F]/80 backdrop-blur-md rounded-full border border-[#00F0FF]/20">
      {rooms
        .filter((r) => r.status === "open")
        .map((room) => (
          <button
            key={room.id}
            className="px-3 py-1 text-xs rounded-full transition-all duration-300"
            style={{
              color: activeRoom === room.id ? "#0A0A0F" : room.theme.primaryNeon,
              backgroundColor: activeRoom === room.id ? room.theme.primaryNeon : "transparent",
              borderWidth: 1,
              borderColor: room.theme.primaryNeon + "40",
            }}
          >
            {room.name}
          </button>
        ))}
    </nav>
  );
}
