"use client";

import { Text, RoundedBox } from "@react-three/drei";
import { profile } from "@/data/profile";

const ROOM_POS: [number, number, number] = [0, 8, -30];
const ROOM_COLOR = "#00F0FF";

function SkillBar({
  name,
  proficiency,
  position,
  color,
}: {
  name: string;
  proficiency: number;
  position: [number, number, number];
  color: string;
}) {
  return (
    <group position={position}>
      <Text position={[-1.5, 0, 0.06]} fontSize={0.09} color="#ccc" anchorX="left">
        {name}
      </Text>
      <mesh position={[0.5, 0, 0]}>
        <planeGeometry args={[1.5, 0.15]} />
        <meshBasicMaterial color="#222" transparent opacity={0.8} />
      </mesh>
      <mesh position={[0.5 - (1 - proficiency / 100) * 0.75, 0, 0.01]}>
        <planeGeometry args={[(proficiency / 100) * 1.5, 0.15]} />
        <meshBasicMaterial color={color} transparent opacity={0.8} />
      </mesh>
      <Text position={[1.45, 0, 0.06]} fontSize={0.07} color={color} anchorX="left">
        {proficiency}%
      </Text>
    </group>
  );
}

export function ProfileRoom() {
  const topSkills = [...profile.skills]
    .sort((a, b) => b.proficiency - a.proficiency)
    .slice(0, 10);

  return (
    <group position={ROOM_POS}>
      <Text position={[-2, 1.2, 0]} fontSize={0.28} color="#fff" anchorX="left">
        {profile.name}
      </Text>
      <Text position={[-2, 0.85, 0]} fontSize={0.15} color={ROOM_COLOR} anchorX="left">
        {profile.title}
      </Text>

      <Text position={[-2, 0.4, 0]} fontSize={0.10} color="#aaa" anchorX="left" maxWidth={3.5}>
        {profile.bio}
      </Text>

      <Text position={[1.5, 1.2, 0]} fontSize={0.18} color="#fff" anchorX="left">
        Skills
      </Text>
      {topSkills.map((skill, i) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          proficiency={skill.proficiency}
          position={[2.5, 1 - i * 0.22, 0]}
          color={ROOM_COLOR}
        />
      ))}

      <RoundedBox args={[3.5, 1.2, 0.08]} radius={0.1} position={[-0.5, -1, 0]}>
        <meshStandardMaterial color="#1a1a2e" emissive={ROOM_COLOR} emissiveIntensity={0.1} />
      </RoundedBox>
      <Text position={[-2, -0.6, 0.06]} fontSize={0.15} color="#fff" anchorX="left">
        Education
      </Text>
      {profile.education.map((edu, i) => (
        <Text key={i} position={[-2, -0.85 - i * 0.2, 0.06]} fontSize={0.10} color="#aaa" anchorX="left">
          {`${edu.degree} — ${edu.institution} (${edu.year})`}
        </Text>
      ))}

      <Text position={[-2, -1.8, 0]} fontSize={0.12} color={ROOM_COLOR} anchorX="left">
        {`Contact: ${profile.contactEmail}`}
      </Text>
    </group>
  );
}
