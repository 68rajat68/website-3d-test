"use client";

import { getProjectsByRoom } from "@/data/projects";
import { ProjectDisplay } from "./ProjectDisplay";

const ROOM_POS: [number, number, number] = [0, 0, -50];
const ROOM_COLOR = "#F59E0B";

export function GamesArcadeRoom() {
  const projects = getProjectsByRoom("games-arcade");

  return (
    <group position={ROOM_POS}>
      {projects.map((project, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <ProjectDisplay
            key={project.id}
            project={project}
            position={[(col - 1) * 2.2, -row * 1.8, 0]}
            color={ROOM_COLOR}
          />
        );
      })}
    </group>
  );
}
