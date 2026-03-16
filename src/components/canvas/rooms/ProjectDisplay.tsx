"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Project } from "@/types";
import { useAppStore } from "@/stores/useAppStore";

interface ProjectDisplayProps {
  project: Project;
  position: [number, number, number];
  color: string;
}

export function ProjectDisplay({ project, position, color }: ProjectDisplayProps) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const setSelectedProject = useAppStore((s) => s.setSelectedProject);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.position.y = position[1] + Math.sin(Date.now() * 0.001) * 0.1;
    const targetScale = hovered ? 1.1 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      delta * 5
    );
  });

  const isComingSoon = project.status === "coming-soon";

  return (
    <group
      ref={meshRef}
      position={position}
      onPointerEnter={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = isComingSoon ? "default" : "pointer";
      }}
      onPointerLeave={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (!isComingSoon) setSelectedProject(project);
      }}
    >
      <RoundedBox args={[1.8, 1.3, 0.08]} radius={0.1} smoothness={4}>
        <meshStandardMaterial
          color={isComingSoon ? "#222" : "#1a1a2e"}
          emissive={isComingSoon ? "#111" : color}
          emissiveIntensity={hovered ? 0.4 : 0.15}
          transparent
          opacity={isComingSoon ? 0.5 : 0.9}
        />
      </RoundedBox>

      <Text position={[0, 0.3, 0.06]} fontSize={0.16} color={isComingSoon ? "#666" : "#ffffff"} anchorX="center" maxWidth={1.6}>
        {project.title}
      </Text>

      <Text position={[0, 0.0, 0.06]} fontSize={0.09} color={color} anchorX="center" maxWidth={1.6}>
        {project.techStack.join(" • ")}
      </Text>

      <Text position={[0, -0.35, 0.06]} fontSize={0.09} color={isComingSoon ? "#F59E0B" : "#10B981"} anchorX="center">
        {isComingSoon ? "Coming Soon" : "View Project →"}
      </Text>

      {hovered && !isComingSoon && (
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[2.0, 1.5]} />
          <meshBasicMaterial color={color} transparent opacity={0.2} />
        </mesh>
      )}
    </group>
  );
}
