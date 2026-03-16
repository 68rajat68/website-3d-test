"use client";

import { Text, Float } from "@react-three/drei";
import { rooms } from "@/data/projects";

export function ComingSoonRooms() {
  const comingSoonRooms = rooms.filter((r) => r.status === "coming-soon");

  return (
    <>
      {comingSoonRooms.map((room) => (
        <group key={room.id} position={room.position}>
          <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[3, 2.5, 0.1]} />
              <meshStandardMaterial
                color="#1a1a2e"
                transparent
                opacity={0.3}
                emissive="#333"
                emissiveIntensity={0.1}
              />
            </mesh>
            <Text position={[0, 0.3, 0.06]} fontSize={0.3} color="#666" anchorX="center">
              {room.name}
            </Text>
            <Text position={[0, -0.3, 0.06]} fontSize={0.2} color="#F59E0B" anchorX="center">
              COMING SOON
            </Text>
          </Float>
        </group>
      ))}
    </>
  );
}
