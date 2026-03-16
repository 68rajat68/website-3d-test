"use client";

import { useAppStore } from "@/stores/useAppStore";
import { rooms } from "@/data/projects";
import { Text, Float } from "@react-three/drei";
import { MindFloor } from "./MindFloor";
import { WebAppsRoom } from "./rooms/WebAppsRoom";
import { AIPythonRoom } from "./rooms/AIPythonRoom";
import { GamesArcadeRoom } from "./rooms/GamesArcadeRoom";
import { ProfileRoom } from "./rooms/ProfileRoom";
import { ComingSoonRooms } from "./rooms/ComingSoonRoom";
import * as THREE from "three";

function RoomMarker({
  name,
  position,
  color,
  isComingSoon,
}: {
  name: string;
  position: [number, number, number];
  color: string;
  isComingSoon: boolean;
}) {
  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Room platform */}
        <mesh position={[0, -1.0, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 0.1, 32]} />
          <meshStandardMaterial
            color={isComingSoon ? "#333" : color}
            emissive={isComingSoon ? "#111" : color}
            emissiveIntensity={isComingSoon ? 0.1 : 0.3}
            transparent
            opacity={isComingSoon ? 0.4 : 0.8}
          />
        </mesh>

        {/* Room label */}
        <Text
          position={[0, 1.0, 0]}
          fontSize={0.3}
          color={isComingSoon ? "#666" : "#ffffff"}
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>

        {/* Glow ring */}
        <mesh position={[0, -0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.3, 1.6, 64]} />
          <meshBasicMaterial
            color={isComingSoon ? "#444" : color}
            transparent
            opacity={isComingSoon ? 0.2 : 0.5}
            side={THREE.DoubleSide}
          />
        </mesh>

        {isComingSoon && (
          <Text
            position={[0, 0.3, 0]}
            fontSize={0.18}
            color="#F59E0B"
            anchorX="center"
            anchorY="middle"
          >
            COMING SOON
          </Text>
        )}
      </Float>
    </group>
  );
}

export function MindWorld() {
  const zone = useAppStore((s) => s.currentZone);

  if (zone === "outer") return null;

  return (
    <group>
      <MindFloor />
      {rooms.map((room) => (
        <RoomMarker
          key={room.id}
          name={room.name}
          position={room.position}
          color={room.theme.primaryNeon}
          isComingSoon={room.status === "coming-soon"}
        />
      ))}
      <WebAppsRoom />
      <AIPythonRoom />
      <GamesArcadeRoom />
      <ProfileRoom />
      <ComingSoonRooms />
    </group>
  );
}
