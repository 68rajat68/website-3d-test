"use client";

import { getProjectsByRoom } from "@/data/projects";
import { ProjectDisplay } from "./ProjectDisplay";

const ROOM_POS: [number, number, number] = [15, 0, -30];
const ROOM_COLOR = "#A855F7";

export function AIPythonRoom() {
  const projects = getProjectsByRoom("ai-python");

  return (
    <group position={ROOM_POS}>
      {projects.map((project, i) => (
        <ProjectDisplay
          key={project.id}
          project={project}
          position={[(i - (projects.length - 1) / 2) * 2.2, 0, 0]}
          color={ROOM_COLOR}
        />
      ))}
    </group>
  );
}
