# 3D Mind Portfolio — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build an immersive 3D portfolio website where visitors scroll into a human head to explore project rooms inside the mind.

**Architecture:** Next.js 15 single-page app with a full-screen R3F canvas rendering the 3D scene, GSAP ScrollTrigger driving camera along a keyframed path synced to scroll position, Zustand managing scene state, and Tailwind CSS for HTML overlay UI.

**Tech Stack:** Next.js 15, React Three Fiber, @react-three/drei, @react-three/postprocessing, Three.js, GSAP 3.13+ (ScrollTrigger, ScrollSmoother), @gsap/react, Zustand, Tailwind CSS 4, TypeScript

---

## Phase 1: Project Setup & Foundation

### Task 1: Initialize Next.js project with all dependencies

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `tailwind.config.ts`
- Create: `src/app/layout.tsx`, `src/app/page.tsx`
- Create: `src/app/globals.css`

**Step 1: Scaffold Next.js 15 project**

```bash
cd /Users/rajatjangid/Desktop/website3d
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

Select: Yes to all defaults, App Router, src/ directory, Tailwind, TypeScript.

**Step 2: Install 3D and animation dependencies**

```bash
npm install three @types/three @react-three/fiber @react-three/drei @react-three/postprocessing gsap @gsap/react zustand leva
```

**Step 3: Configure next.config.ts for Three.js transpilation**

Edit `next.config.ts`:
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
```

**Step 4: Verify dev server runs**

```bash
npm run dev
```
Expected: Server starts at localhost:3000 with no errors.

**Step 5: Commit**

```bash
git init
git add .
git commit -m "feat: initialize Next.js 15 project with R3F, GSAP, Zustand, Tailwind"
```

---

### Task 2: Create project data and type definitions

**Files:**
- Create: `src/types/index.ts`
- Create: `src/data/projects.ts`
- Create: `src/data/profile.ts`

**Step 1: Create type definitions**

Create `src/types/index.ts`:
```typescript
export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl?: string;
  screenshots: string[];
  room: RoomId;
  status: "live" | "coming-soon";
  featured: boolean;
}

export type RoomId =
  | "web-apps"
  | "ai-python"
  | "games-arcade"
  | "profile"
  | "coming-soon-1"
  | "coming-soon-2";

export interface Room {
  id: RoomId;
  name: string;
  description: string;
  status: "open" | "coming-soon";
  theme: {
    primaryNeon: string;
    accentColor: string;
  };
  position: [number, number, number]; // 3D position in mind world
}

export interface Profile {
  name: string;
  title: string;
  photo: string;
  bio: string;
  education: Education[];
  skills: Skill[];
  socials: Social[];
  resumeUrl: string;
  contactEmail: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  description?: string;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools" | "languages" | "gamedev";
  proficiency: number; // 0-100
}

export interface Social {
  platform: string;
  url: string;
  icon: string;
}

export type Zone = "outer" | "transition" | "mind";

export interface AppState {
  scrollProgress: number;
  currentZone: Zone;
  activeRoom: RoomId | null;
  selectedProject: Project | null;
  isLoading: boolean;
  loadedRooms: Set<RoomId>;
  setScrollProgress: (progress: number) => void;
  setCurrentZone: (zone: Zone) => void;
  setActiveRoom: (room: RoomId | null) => void;
  setSelectedProject: (project: Project | null) => void;
  setIsLoading: (loading: boolean) => void;
  markRoomLoaded: (room: RoomId) => void;
}
```

**Step 2: Create project data**

Create `src/data/projects.ts`:
```typescript
import { Project, Room } from "@/types";

export const rooms: Room[] = [
  {
    id: "web-apps",
    name: "Web Apps",
    description: "Full-stack web applications",
    status: "open",
    theme: { primaryNeon: "#00F0FF", accentColor: "#4F46E5" },
    position: [-8, 0, -20],
  },
  {
    id: "ai-python",
    name: "AI / Python",
    description: "AI-powered and Python-based projects",
    status: "open",
    theme: { primaryNeon: "#A855F7", accentColor: "#10B981" },
    position: [8, 0, -20],
  },
  {
    id: "games-arcade",
    name: "Games Arcade",
    description: "Games built with engines and React Native",
    status: "open",
    theme: { primaryNeon: "#F59E0B", accentColor: "#EF4444" },
    position: [0, 0, -28],
  },
  {
    id: "profile",
    name: "Profile",
    description: "About me, education, skills, contact",
    status: "open",
    theme: { primaryNeon: "#00F0FF", accentColor: "#A855F7" },
    position: [0, 4, -20],
  },
  {
    id: "coming-soon-1",
    name: "Mobile Apps",
    description: "Coming soon...",
    status: "coming-soon",
    theme: { primaryNeon: "#6B7280", accentColor: "#6B7280" },
    position: [-6, 0, -28],
  },
  {
    id: "coming-soon-2",
    name: "Full-Stack",
    description: "Coming soon...",
    status: "coming-soon",
    theme: { primaryNeon: "#6B7280", accentColor: "#6B7280" },
    position: [6, 0, -28],
  },
];

export const projects: Project[] = [
  {
    id: "organizenow",
    title: "OrganizeNow",
    description:
      "A versatile note-taking application with iNotebook and Schedulr modules. Add, edit notes, secure login, responsive design across devices.",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://organizenow.vercel.app/",
    screenshots: ["/images/projects/organizenow-1.png"],
    room: "web-apps",
    status: "live",
    featured: true,
  },
  {
    id: "rps-web",
    title: "Rock Paper Scissors",
    description:
      "Multiplayer battle game with private rooms, random matchmaking, and challenge modes. Real-time WebSocket gameplay.",
    techStack: ["JavaScript", "WebSockets", "Node.js"],
    liveUrl: "https://rwebgame1.vercel.app/",
    screenshots: ["/images/projects/rps-1.png"],
    room: "web-apps",
    status: "live",
    featured: true,
  },
  {
    id: "smart-biller",
    title: "SMART-BILLER",
    description:
      "Student account management system using facial recognition technology. Auto-identifies students, manages billing, sends instant notifications.",
    techStack: ["Python", "Firebase", "HTML/CSS/JS", "XML"],
    liveUrl: "https://smart-biller.vercel.app/",
    screenshots: ["/images/projects/smart-biller-1.png"],
    room: "ai-python",
    status: "live",
    featured: true,
  },
  {
    id: "two-slider",
    title: "Two Slider",
    description: "Multiplayer slider game with customizable timers and player settings.",
    techStack: ["GDevelop"],
    liveUrl: "https://gd.games/Jangid_Rajat_15",
    screenshots: ["/images/projects/two-slider-1.png"],
    room: "games-arcade",
    status: "live",
    featured: true,
  },
  {
    id: "odul",
    title: "ODUL",
    description: "A Ludo-style board game with colorful visuals and multiplayer support.",
    techStack: ["GDevelop"],
    liveUrl: "https://gd.games/Jangid_Rajat_15",
    screenshots: ["/images/projects/odul-1.png"],
    room: "games-arcade",
    status: "live",
    featured: false,
  },
  {
    id: "bird-aviator",
    title: "Bird Aviator",
    description: "Side-scrolling arcade game — dodge obstacles and achieve high scores.",
    techStack: ["GDevelop"],
    liveUrl: "https://gd.games/Jangid_Rajat_15",
    screenshots: ["/images/projects/bird-aviator-1.png"],
    room: "games-arcade",
    status: "live",
    featured: false,
  },
  {
    id: "rps-mobile",
    title: "RPS Mobile",
    description: "Rock Paper Scissors for mobile platforms.",
    techStack: ["React Native"],
    liveUrl: "",
    screenshots: [],
    room: "games-arcade",
    status: "coming-soon",
    featured: false,
  },
  {
    id: "game-placeholder-1",
    title: "New Game",
    description: "Coming soon...",
    techStack: ["React Native"],
    liveUrl: "",
    screenshots: [],
    room: "games-arcade",
    status: "coming-soon",
    featured: false,
  },
];

export function getProjectsByRoom(roomId: string): Project[] {
  return projects.filter((p) => p.room === roomId);
}
```

**Step 3: Create profile data**

Create `src/data/profile.ts`:
```typescript
import { Profile } from "@/types";

export const profile: Profile = {
  name: "Rajat Jangid",
  title: "Full-Stack Developer & Game Creator",
  photo: "/images/profile/photo.png",
  bio: "Passionate developer building web apps, AI-powered tools, and games. I love turning ideas into interactive experiences.",
  education: [
    {
      degree: "YOUR_DEGREE",
      institution: "YOUR_INSTITUTION",
      year: "YOUR_YEAR",
      description: "YOUR_DESCRIPTION",
    },
  ],
  skills: [
    { name: "React", category: "frontend", proficiency: 90 },
    { name: "Next.js", category: "frontend", proficiency: 85 },
    { name: "JavaScript", category: "languages", proficiency: 90 },
    { name: "TypeScript", category: "languages", proficiency: 80 },
    { name: "Node.js", category: "backend", proficiency: 85 },
    { name: "Python", category: "backend", proficiency: 75 },
    { name: "Java", category: "languages", proficiency: 70 },
    { name: "Firebase", category: "backend", proficiency: 75 },
    { name: "MongoDB", category: "backend", proficiency: 80 },
    { name: "HTML/CSS", category: "frontend", proficiency: 95 },
    { name: "Tailwind CSS", category: "frontend", proficiency: 85 },
    { name: "GDevelop", category: "gamedev", proficiency: 75 },
    { name: "Unity", category: "gamedev", proficiency: 60 },
    { name: "React Native", category: "frontend", proficiency: 70 },
    { name: "Blender", category: "tools", proficiency: 65 },
    { name: "Git", category: "tools", proficiency: 85 },
  ],
  socials: [
    { platform: "GitHub", url: "https://github.com/68rajat", icon: "github" },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/rajat-jangid",
      icon: "linkedin",
    },
  ],
  resumeUrl: "/resume.pdf",
  contactEmail: "68rajat68@gmail.com",
};
```

**Step 4: Commit**

```bash
git add src/types/ src/data/
git commit -m "feat: add project data, profile data, and TypeScript types"
```

---

### Task 3: Create Zustand store and custom hooks

**Files:**
- Create: `src/stores/useAppStore.ts`
- Create: `src/hooks/useScrollProgress.ts`

**Step 1: Create the Zustand store**

Create `src/stores/useAppStore.ts`:
```typescript
import { create } from "zustand";
import { AppState, RoomId, Zone, Project } from "@/types";

export const useAppStore = create<AppState>((set) => ({
  scrollProgress: 0,
  currentZone: "outer",
  activeRoom: null,
  selectedProject: null,
  isLoading: true,
  loadedRooms: new Set<RoomId>(),

  setScrollProgress: (progress: number) => {
    let zone: Zone = "outer";
    if (progress > 0.35) zone = "mind";
    else if (progress > 0.25) zone = "transition";

    set({ scrollProgress: progress, currentZone: zone });
  },

  setCurrentZone: (zone: Zone) => set({ currentZone: zone }),
  setActiveRoom: (room: RoomId | null) => set({ activeRoom: room }),
  setSelectedProject: (project: Project | null) =>
    set({ selectedProject: project }),
  setIsLoading: (loading: boolean) => set({ isLoading: loading }),
  markRoomLoaded: (room: RoomId) =>
    set((state) => ({
      loadedRooms: new Set([...state.loadedRooms, room]),
    })),
}));
```

**Step 2: Create scroll progress hook**

Create `src/hooks/useScrollProgress.ts`:
```typescript
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppStore } from "@/stores/useAppStore";

gsap.registerPlugin(ScrollTrigger);

export function useScrollProgress() {
  const containerRef = useRef<HTMLDivElement>(null);
  const setScrollProgress = useAppStore((s) => s.setScrollProgress);

  useEffect(() => {
    if (!containerRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [setScrollProgress]);

  return containerRef;
}
```

**Step 3: Commit**

```bash
git add src/stores/ src/hooks/
git commit -m "feat: add Zustand store and scroll progress hook"
```

---

## Phase 2: 3D Scene Foundation

### Task 4: Set up R3F Canvas and basic scene

**Files:**
- Create: `src/components/canvas/Scene.tsx`
- Create: `src/components/canvas/CameraController.tsx`
- Create: `src/components/canvas/lighting/OuterLighting.tsx`
- Create: `src/components/canvas/lighting/MindLighting.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/globals.css`

**Step 1: Create the main Scene component**

Create `src/components/canvas/Scene.tsx`:
```tsx
"use client";

import { Canvas } from "@react-three/fiber";
import { Preload, Stats } from "@react-three/drei";
import { Suspense } from "react";
import { CameraController } from "./CameraController";
import { OuterLighting } from "./lighting/OuterLighting";

export function Scene() {
  return (
    <Canvas
      className="!fixed inset-0 !h-screen !w-screen"
      camera={{ position: [0, 0, 10], fov: 60, near: 0.1, far: 200 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
    >
      <Suspense fallback={null}>
        <CameraController />
        <OuterLighting />
        {/* Placeholder — will add HeadModel, MindWorld, etc. */}
        <mesh>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="#888" wireframe />
        </mesh>
        <Preload all />
      </Suspense>
      {process.env.NODE_ENV === "development" && <Stats />}
    </Canvas>
  );
}
```

**Step 2: Create CameraController**

Create `src/components/canvas/CameraController.tsx`:
```tsx
"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

interface CameraKeyframe {
  position: [number, number, number];
  lookAt: [number, number, number];
  scroll: number;
}

const CAMERA_PATH: CameraKeyframe[] = [
  { position: [0, 0, 10], lookAt: [0, 0, 0], scroll: 0 },
  { position: [0, 0, 5], lookAt: [0, 0, 0], scroll: 0.1 },
  { position: [0, 0, 2], lookAt: [0, 0, 0], scroll: 0.2 },
  { position: [0, 0, 0.5], lookAt: [0, 0, -2], scroll: 0.28 },
  { position: [0, 0, -2], lookAt: [0, 0, -8], scroll: 0.33 },
  { position: [0, 2, -10], lookAt: [0, 0, -18], scroll: 0.4 },
  // Web Apps room
  { position: [-6, 1, -17], lookAt: [-8, 0, -20], scroll: 0.5 },
  // AI/Python room
  { position: [6, 1, -17], lookAt: [8, 0, -20], scroll: 0.6 },
  // Games Arcade room
  { position: [0, 1, -24], lookAt: [0, 0, -28], scroll: 0.7 },
  // Profile room
  { position: [0, 5, -17], lookAt: [0, 4, -20], scroll: 0.8 },
  // Coming soon overview
  { position: [0, 3, -22], lookAt: [0, 0, -28], scroll: 0.9 },
  // Exit / pull back
  { position: [0, 2, -12], lookAt: [0, 0, -18], scroll: 1.0 },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function getInterpolatedKeyframe(
  path: CameraKeyframe[],
  progress: number
): { position: THREE.Vector3; lookAt: THREE.Vector3 } {
  // Find the two keyframes we're between
  let i = 0;
  for (; i < path.length - 1; i++) {
    if (progress <= path[i + 1].scroll) break;
  }
  i = Math.min(i, path.length - 2);

  const from = path[i];
  const to = path[i + 1];
  const segmentProgress =
    (progress - from.scroll) / (to.scroll - from.scroll || 1);

  // Smooth easing
  const t = segmentProgress * segmentProgress * (3 - 2 * segmentProgress);

  return {
    position: new THREE.Vector3(
      lerp(from.position[0], to.position[0], t),
      lerp(from.position[1], to.position[1], t),
      lerp(from.position[2], to.position[2], t)
    ),
    lookAt: new THREE.Vector3(
      lerp(from.lookAt[0], to.lookAt[0], t),
      lerp(from.lookAt[1], to.lookAt[1], t),
      lerp(from.lookAt[2], to.lookAt[2], t)
    ),
  };
}

export function CameraController() {
  const { camera } = useThree();
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const currentPos = useRef(new THREE.Vector3(0, 0, 10));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    const target = getInterpolatedKeyframe(CAMERA_PATH, scrollProgress);

    // Lerp for extra smoothness (0.05 = very smooth, 0.2 = responsive)
    currentPos.current.lerp(target.position, 0.08);
    currentLookAt.current.lerp(target.lookAt, 0.08);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

export { CAMERA_PATH };
```

**Step 3: Create lighting components**

Create `src/components/canvas/lighting/OuterLighting.tsx`:
```tsx
"use client";

import { useAppStore } from "@/stores/useAppStore";

export function OuterLighting() {
  const zone = useAppStore((s) => s.currentZone);

  return (
    <>
      <ambientLight intensity={zone === "outer" ? 0.6 : 0.1} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={zone === "outer" ? 1.0 : 0.2}
        castShadow
      />
      <directionalLight
        position={[-3, 3, -5]}
        intensity={zone === "outer" ? 0.3 : 0.05}
      />
    </>
  );
}
```

Create `src/components/canvas/lighting/MindLighting.tsx`:
```tsx
"use client";

import { useAppStore } from "@/stores/useAppStore";

export function MindLighting() {
  const zone = useAppStore((s) => s.currentZone);

  if (zone === "outer") return null;

  return (
    <>
      <ambientLight intensity={0.05} color="#0A0A2E" />
      <pointLight position={[0, 5, -18]} intensity={2} color="#00F0FF" distance={30} />
      <pointLight position={[-8, 2, -20]} intensity={1.5} color="#00F0FF" distance={15} />
      <pointLight position={[8, 2, -20]} intensity={1.5} color="#A855F7" distance={15} />
      <pointLight position={[0, 2, -28]} intensity={1.5} color="#F59E0B" distance={15} />
      <pointLight position={[0, 6, -20]} intensity={1.5} color="#00F0FF" distance={15} />
    </>
  );
}
```

**Step 4: Update page.tsx and globals.css**

Replace `src/app/page.tsx`:
```tsx
"use client";

import { Scene } from "@/components/canvas/Scene";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function Home() {
  const scrollRef = useScrollProgress();

  return (
    <>
      <Scene />
      <div ref={scrollRef} className="relative z-10" style={{ height: "500vh" }}>
        {/* Scroll container — empty, just drives scroll progress */}
        <div className="pointer-events-none" />
      </div>
    </>
  );
}
```

Add to `src/app/globals.css` (keep existing Tailwind directives, add):
```css
/* After existing @tailwind directives */

html {
  scroll-behavior: auto; /* GSAP handles smoothing */
}

body {
  overflow-x: hidden;
  background: #f5f5f5;
}

canvas {
  position: fixed !important;
  top: 0;
  left: 0;
}
```

**Step 5: Verify — run dev server, scroll should move camera toward wireframe sphere**

```bash
npm run dev
```
Expected: Wireframe sphere visible, scrolling moves camera forward.

**Step 6: Commit**

```bash
git add src/components/ src/app/ src/hooks/
git commit -m "feat: set up R3F canvas, camera controller, and scroll-driven camera path"
```

---

### Task 5: Add the 3D head model (placeholder)

**Files:**
- Create: `src/components/canvas/HeadModel.tsx`
- Create: `public/models/` directory
- Modify: `src/components/canvas/Scene.tsx`

**Step 1: Download a free head model**

Download a GLTF/GLB head model from Sketchfab. Recommended starting models:
- "Default Human Head" — https://sketchfab.com/3d-models/default-human-head-2bbf48eb2a1e4194bae80026e1d03522
- "Human Face GLTF" — https://sketchfab.com/3d-models/human-face-gltf-424ed9cf643846f78c0de5f9014a5c28

Download the GLB file and save it to `public/models/head.glb`.

If no model is available yet, we'll use a placeholder sphere that will be swapped later.

**Step 2: Create HeadModel component**

Create `src/components/canvas/HeadModel.tsx`:
```tsx
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

// Placeholder head using a sphere — swap with GLTF model when available
function PlaceholderHead() {
  const meshRef = useRef<THREE.Mesh>(null);
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    // Gentle idle rotation
    meshRef.current.rotation.y += delta * 0.15;
    // Scale down as camera approaches to simulate entering
    const scale = scrollProgress < 0.25
      ? 1
      : Math.max(0, 1 - (scrollProgress - 0.25) / 0.1);
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshStandardMaterial
        color="#c4a882"
        roughness={0.4}
        metalness={0.1}
        transparent
        opacity={1}
      />
    </mesh>
  );
}

// GLTF head model — uncomment when you have the model file
/*
function GLTFHead() {
  const { scene } = useGLTF("/models/head.glb");
  const groupRef = useRef<THREE.Group>(null);
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.1;
    const scale = scrollProgress < 0.25
      ? 1
      : Math.max(0, 1 - (scrollProgress - 0.25) / 0.1);
    groupRef.current.scale.setScalar(scale);
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]} scale={1}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/head.glb");
*/

export function HeadModel() {
  const zone = useAppStore((s) => s.currentZone);

  // Hide head once we're inside the mind
  if (zone === "mind") return null;

  return <PlaceholderHead />;
  // Swap to: return <GLTFHead />;
}
```

**Step 3: Add HeadModel to Scene**

In `src/components/canvas/Scene.tsx`, replace the placeholder mesh:
```tsx
// Remove the placeholder <mesh> and add:
import { HeadModel } from "./HeadModel";
import { MindLighting } from "./lighting/MindLighting";

// Inside <Suspense>, replace <mesh>...</mesh> with:
<HeadModel />
<MindLighting />
```

**Step 4: Verify — head sphere visible, fades out on scroll past 25%**

```bash
npm run dev
```

**Step 5: Commit**

```bash
git add src/components/canvas/ public/models/
git commit -m "feat: add 3D head model component with scroll-based fade"
```

---

### Task 6: Build the transition tunnel effect

**Files:**
- Create: `src/components/canvas/TransitionTunnel.tsx`
- Create: `src/components/canvas/effects/NeuralParticles.tsx`
- Modify: `src/components/canvas/Scene.tsx`

**Step 1: Create the transition tunnel**

Create `src/components/canvas/TransitionTunnel.tsx`:
```tsx
"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

export function TransitionTunnel() {
  const groupRef = useRef<THREE.Group>(null);
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  // Only visible during transition (25% - 40%)
  const visible = scrollProgress > 0.2 && scrollProgress < 0.45;

  const rings = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 20; i++) {
      arr.push({
        z: -2 - i * 1.5,
        radius: 1.5 + i * 0.1,
        color: i % 2 === 0 ? "#00F0FF" : "#A855F7",
      });
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current || !visible) return;
    groupRef.current.children.forEach((child, i) => {
      child.rotation.z += delta * (0.2 + i * 0.05);
    });
  });

  if (!visible) return null;

  const opacity = scrollProgress < 0.3
    ? (scrollProgress - 0.2) / 0.1
    : scrollProgress > 0.38
      ? 1 - (scrollProgress - 0.38) / 0.07
      : 1;

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <mesh key={i} position={[0, 0, ring.z]}>
          <torusGeometry args={[ring.radius, 0.02, 8, 64]} />
          <meshBasicMaterial
            color={ring.color}
            transparent
            opacity={Math.max(0, opacity * 0.6)}
          />
        </mesh>
      ))}
    </group>
  );
}
```

**Step 2: Create neural particles**

Create `src/components/canvas/effects/NeuralParticles.tsx`:
```tsx
"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

const PARTICLE_COUNT = 500;

export function NeuralParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      // Spread particles around the mind world
      pos[i3] = (Math.random() - 0.5) * 30;
      pos[i3 + 1] = (Math.random() - 0.5) * 15;
      pos[i3 + 2] = -5 + Math.random() * -30;
      vel[i3] = (Math.random() - 0.5) * 0.02;
      vel[i3 + 1] = (Math.random() - 0.5) * 0.02;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    return [pos, vel];
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;
    const posArray = pointsRef.current.geometry.attributes.position
      .array as Float32Array;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      posArray[i3] += velocities[i3];
      posArray[i3 + 1] += velocities[i3 + 1];
      posArray[i3 + 2] += velocities[i3 + 2];

      // Wrap around bounds
      if (Math.abs(posArray[i3]) > 15) velocities[i3] *= -1;
      if (Math.abs(posArray[i3 + 1]) > 8) velocities[i3 + 1] *= -1;
      if (posArray[i3 + 2] > -3 || posArray[i3 + 2] < -35)
        velocities[i3 + 2] *= -1;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  // Only visible after entering the mind
  const opacity = scrollProgress > 0.2
    ? Math.min(1, (scrollProgress - 0.2) / 0.15)
    : 0;

  if (opacity <= 0) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00F0FF"
        transparent
        opacity={opacity * 0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
```

**Step 3: Add to Scene.tsx**

Add imports and components inside `<Suspense>`:
```tsx
import { TransitionTunnel } from "./TransitionTunnel";
import { NeuralParticles } from "./effects/NeuralParticles";

// Add inside <Suspense>:
<TransitionTunnel />
<NeuralParticles />
```

**Step 4: Verify — scroll past 25% shows tunnel rings and particles**

**Step 5: Commit**

```bash
git add src/components/canvas/
git commit -m "feat: add transition tunnel and neural particle effects"
```

---

## Phase 3: Mind World & Rooms

### Task 7: Build the Mind World hub

**Files:**
- Create: `src/components/canvas/MindWorld.tsx`
- Create: `src/components/canvas/MindFloor.tsx`
- Modify: `src/components/canvas/Scene.tsx`

**Step 1: Create the mind floor (neon grid)**

Create `src/components/canvas/MindFloor.tsx`:
```tsx
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

export function MindFloor() {
  const gridRef = useRef<THREE.GridHelper>(null);
  const zone = useAppStore((s) => s.currentZone);

  useFrame(() => {
    if (!gridRef.current) return;
    // Fade in when entering mind
    const material = gridRef.current.material as THREE.Material;
    if (Array.isArray(gridRef.current.material)) return;
    material.opacity = zone === "mind" ? 0.3 : 0;
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[60, 60, "#00F0FF", "#1a1a3e"]}
      position={[0, -2, -20]}
      material-transparent
      material-opacity={0}
    />
  );
}
```

**Step 2: Create the Mind World hub**

Create `src/components/canvas/MindWorld.tsx`:
```tsx
"use client";

import { useAppStore } from "@/stores/useAppStore";
import { rooms } from "@/data/projects";
import { Text, Float } from "@react-three/drei";
import { MindFloor } from "./MindFloor";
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
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[3, 3, 0.2, 32]} />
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
          position={[0, 1.5, 0]}
          fontSize={0.5}
          color={isComingSoon ? "#666" : "#ffffff"}
          anchorX="center"
          anchorY="middle"
          font="/fonts/Inter-Bold.woff"
        >
          {name}
        </Text>

        {/* Glow ring */}
        <mesh position={[0, -1.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.8, 3.1, 64]} />
          <meshBasicMaterial
            color={isComingSoon ? "#444" : color}
            transparent
            opacity={isComingSoon ? 0.2 : 0.5}
            side={THREE.DoubleSide}
          />
        </mesh>

        {isComingSoon && (
          <Text
            position={[0, 0.5, 0]}
            fontSize={0.3}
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
    </group>
  );
}
```

**Step 3: Add MindWorld to Scene.tsx**

```tsx
import { MindWorld } from "./MindWorld";
// Add inside <Suspense>:
<MindWorld />
```

**Step 4: Verify — scroll past 35% shows neon grid floor and room platforms**

**Step 5: Commit**

```bash
git add src/components/canvas/
git commit -m "feat: add mind world hub with neon floor and room markers"
```

---

### Task 8: Build individual room interiors

**Files:**
- Create: `src/components/canvas/rooms/WebAppsRoom.tsx`
- Create: `src/components/canvas/rooms/AIPythonRoom.tsx`
- Create: `src/components/canvas/rooms/GamesArcadeRoom.tsx`
- Create: `src/components/canvas/rooms/ProfileRoom.tsx`
- Create: `src/components/canvas/rooms/ComingSoonRoom.tsx`
- Create: `src/components/canvas/rooms/ProjectDisplay.tsx`
- Modify: `src/components/canvas/MindWorld.tsx`

**Step 1: Create the shared ProjectDisplay component**

Create `src/components/canvas/rooms/ProjectDisplay.tsx`:
```tsx
"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox, Html } from "@react-three/drei";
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
    // Gentle float
    meshRef.current.position.y =
      position[1] + Math.sin(Date.now() * 0.001) * 0.1;
    // Glow on hover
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
      {/* Project card */}
      <RoundedBox args={[2.5, 1.8, 0.1]} radius={0.1} smoothness={4}>
        <meshStandardMaterial
          color={isComingSoon ? "#222" : "#1a1a2e"}
          emissive={isComingSoon ? "#111" : color}
          emissiveIntensity={hovered ? 0.4 : 0.15}
          transparent
          opacity={isComingSoon ? 0.5 : 0.9}
        />
      </RoundedBox>

      {/* Project title */}
      <Text
        position={[0, 0.4, 0.06]}
        fontSize={0.22}
        color={isComingSoon ? "#666" : "#ffffff"}
        anchorX="center"
        maxWidth={2.2}
      >
        {project.title}
      </Text>

      {/* Tech stack */}
      <Text
        position={[0, 0, 0.06]}
        fontSize={0.12}
        color={color}
        anchorX="center"
        maxWidth={2.2}
      >
        {project.techStack.join(" • ")}
      </Text>

      {/* Status badge */}
      <Text
        position={[0, -0.5, 0.06]}
        fontSize={0.13}
        color={isComingSoon ? "#F59E0B" : "#10B981"}
        anchorX="center"
      >
        {isComingSoon ? "Coming Soon" : "View Project →"}
      </Text>

      {/* Glow border */}
      {hovered && !isComingSoon && (
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[2.7, 2.0]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.2}
          />
        </mesh>
      )}
    </group>
  );
}
```

**Step 2: Create WebAppsRoom**

Create `src/components/canvas/rooms/WebAppsRoom.tsx`:
```tsx
"use client";

import { getProjectsByRoom } from "@/data/projects";
import { ProjectDisplay } from "./ProjectDisplay";
import { Text } from "@react-three/drei";

const ROOM_POS: [number, number, number] = [-8, 0, -20];
const ROOM_COLOR = "#00F0FF";

export function WebAppsRoom() {
  const projects = getProjectsByRoom("web-apps");

  return (
    <group position={ROOM_POS}>
      {/* Room title */}
      <Text
        position={[0, 3, 0]}
        fontSize={0.6}
        color={ROOM_COLOR}
        anchorX="center"
        font="/fonts/Inter-Bold.woff"
      >
        {"< Web Apps />"}
      </Text>

      {/* Projects arranged in a row */}
      {projects.map((project, i) => (
        <ProjectDisplay
          key={project.id}
          project={project}
          position={[(i - (projects.length - 1) / 2) * 3, 0, 0]}
          color={ROOM_COLOR}
        />
      ))}
    </group>
  );
}
```

**Step 3: Create AIPythonRoom**

Create `src/components/canvas/rooms/AIPythonRoom.tsx`:
```tsx
"use client";

import { getProjectsByRoom } from "@/data/projects";
import { ProjectDisplay } from "./ProjectDisplay";
import { Text } from "@react-three/drei";

const ROOM_POS: [number, number, number] = [8, 0, -20];
const ROOM_COLOR = "#A855F7";

export function AIPythonRoom() {
  const projects = getProjectsByRoom("ai-python");

  return (
    <group position={ROOM_POS}>
      <Text
        position={[0, 3, 0]}
        fontSize={0.6}
        color={ROOM_COLOR}
        anchorX="center"
        font="/fonts/Inter-Bold.woff"
      >
        {"AI / Python"}
      </Text>

      {projects.map((project, i) => (
        <ProjectDisplay
          key={project.id}
          project={project}
          position={[(i - (projects.length - 1) / 2) * 3, 0, 0]}
          color={ROOM_COLOR}
        />
      ))}
    </group>
  );
}
```

**Step 4: Create GamesArcadeRoom**

Create `src/components/canvas/rooms/GamesArcadeRoom.tsx`:
```tsx
"use client";

import { getProjectsByRoom } from "@/data/projects";
import { ProjectDisplay } from "./ProjectDisplay";
import { Text } from "@react-three/drei";

const ROOM_POS: [number, number, number] = [0, 0, -28];
const ROOM_COLOR = "#F59E0B";

export function GamesArcadeRoom() {
  const projects = getProjectsByRoom("games-arcade");

  return (
    <group position={ROOM_POS}>
      <Text
        position={[0, 3, 0]}
        fontSize={0.6}
        color={ROOM_COLOR}
        anchorX="center"
        font="/fonts/Inter-Bold.woff"
      >
        GAMES ARCADE
      </Text>

      {/* Arrange in 2 rows if many projects */}
      {projects.map((project, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <ProjectDisplay
            key={project.id}
            project={project}
            position={[(col - 1) * 3, -row * 2.5, 0]}
            color={ROOM_COLOR}
          />
        );
      })}
    </group>
  );
}
```

**Step 5: Create ProfileRoom**

Create `src/components/canvas/rooms/ProfileRoom.tsx`:
```tsx
"use client";

import { Text, RoundedBox } from "@react-three/drei";
import { profile } from "@/data/profile";

const ROOM_POS: [number, number, number] = [0, 4, -20];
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
      <Text position={[-1.5, 0, 0.06]} fontSize={0.12} color="#ccc" anchorX="left">
        {name}
      </Text>
      {/* Background bar */}
      <mesh position={[0.5, 0, 0]}>
        <planeGeometry args={[2, 0.15]} />
        <meshBasicMaterial color="#222" transparent opacity={0.8} />
      </mesh>
      {/* Fill bar */}
      <mesh position={[0.5 - (1 - proficiency / 100), 0, 0.01]}>
        <planeGeometry args={[(proficiency / 100) * 2, 0.15]} />
        <meshBasicMaterial color={color} transparent opacity={0.8} />
      </mesh>
      <Text position={[1.7, 0, 0.06]} fontSize={0.1} color={color} anchorX="left">
        {proficiency}%
      </Text>
    </group>
  );
}

export function ProfileRoom() {
  const topSkills = profile.skills
    .sort((a, b) => b.proficiency - a.proficiency)
    .slice(0, 10);

  return (
    <group position={ROOM_POS}>
      <Text
        position={[0, 3, 0]}
        fontSize={0.6}
        color={ROOM_COLOR}
        anchorX="center"
        font="/fonts/Inter-Bold.woff"
      >
        PROFILE
      </Text>

      {/* Name & title */}
      <Text position={[-3, 1.5, 0]} fontSize={0.4} color="#fff" anchorX="left">
        {profile.name}
      </Text>
      <Text position={[-3, 1, 0]} fontSize={0.2} color={ROOM_COLOR} anchorX="left">
        {profile.title}
      </Text>

      {/* Bio */}
      <Text
        position={[-3, 0.4, 0]}
        fontSize={0.14}
        color="#aaa"
        anchorX="left"
        maxWidth={5}
      >
        {profile.bio}
      </Text>

      {/* Skills */}
      <Text position={[2, 1.5, 0]} fontSize={0.25} color="#fff" anchorX="left">
        Skills
      </Text>
      {topSkills.map((skill, i) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          proficiency={skill.proficiency}
          position={[3.5, 1 - i * 0.3, 0]}
          color={ROOM_COLOR}
        />
      ))}

      {/* Education card */}
      <RoundedBox args={[5, 1.5, 0.1]} radius={0.1} position={[-1, -1.5, 0]}>
        <meshStandardMaterial
          color="#1a1a2e"
          emissive={ROOM_COLOR}
          emissiveIntensity={0.1}
        />
      </RoundedBox>
      <Text position={[-3, -1, 0.06]} fontSize={0.2} color="#fff" anchorX="left">
        Education
      </Text>
      {profile.education.map((edu, i) => (
        <Text
          key={i}
          position={[-3, -1.4 - i * 0.3, 0.06]}
          fontSize={0.14}
          color="#aaa"
          anchorX="left"
        >
          {`${edu.degree} — ${edu.institution} (${edu.year})`}
        </Text>
      ))}

      {/* Contact / Socials */}
      <Text position={[-3, -2.8, 0]} fontSize={0.18} color={ROOM_COLOR} anchorX="left">
        {`Contact: ${profile.contactEmail}`}
      </Text>
    </group>
  );
}
```

**Step 6: Create ComingSoonRoom**

Create `src/components/canvas/rooms/ComingSoonRoom.tsx`:
```tsx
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
            <Text
              position={[0, 0.3, 0.06]}
              fontSize={0.3}
              color="#666"
              anchorX="center"
            >
              {room.name}
            </Text>
            <Text
              position={[0, -0.3, 0.06]}
              fontSize={0.2}
              color="#F59E0B"
              anchorX="center"
            >
              COMING SOON
            </Text>
          </Float>
        </group>
      ))}
    </>
  );
}
```

**Step 7: Import all rooms into MindWorld.tsx**

Update `src/components/canvas/MindWorld.tsx` to add room components:
```tsx
import { WebAppsRoom } from "./rooms/WebAppsRoom";
import { AIPythonRoom } from "./rooms/AIPythonRoom";
import { GamesArcadeRoom } from "./rooms/GamesArcadeRoom";
import { ProfileRoom } from "./rooms/ProfileRoom";
import { ComingSoonRooms } from "./rooms/ComingSoonRoom";

// Add inside the <group> return, after room markers:
<WebAppsRoom />
<AIPythonRoom />
<GamesArcadeRoom />
<ProfileRoom />
<ComingSoonRooms />
```

**Step 8: Verify — scroll through entire experience, all rooms visible**

**Step 9: Commit**

```bash
git add src/components/canvas/rooms/ src/components/canvas/MindWorld.tsx
git commit -m "feat: add all room interiors — Web Apps, AI/Python, Games Arcade, Profile, Coming Soon"
```

---

## Phase 4: UI Overlays & Interactions

### Task 9: Build HTML overlay UI components

**Files:**
- Create: `src/components/ui/Loader.tsx`
- Create: `src/components/ui/ScrollIndicator.tsx`
- Create: `src/components/ui/Navigation.tsx`
- Create: `src/components/ui/ProjectModal.tsx`
- Create: `src/components/ui/LandingOverlay.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Create loading screen**

Create `src/components/ui/Loader.tsx`:
```tsx
"use client";

import { useProgress } from "@react-three/drei";
import { useAppStore } from "@/stores/useAppStore";
import { useEffect } from "react";

export function Loader() {
  const { progress, active } = useProgress();
  const isLoading = useAppStore((s) => s.isLoading);
  const setIsLoading = useAppStore((s) => s.setIsLoading);

  useEffect(() => {
    if (!active && progress === 100) {
      // Delay to let scene settle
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
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="text-[#00F0FF] mt-4 text-sm">{Math.round(progress)}%</div>
    </div>
  );
}
```

**Step 2: Create landing overlay**

Create `src/components/ui/LandingOverlay.tsx`:
```tsx
"use client";

import { useAppStore } from "@/stores/useAppStore";

export function LandingOverlay() {
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  // Fade out as user scrolls
  const opacity = Math.max(0, 1 - scrollProgress / 0.08);
  if (opacity <= 0) return null;

  return (
    <div
      className="fixed inset-0 z-20 flex flex-col items-center justify-center pointer-events-none"
      style={{ opacity }}
    >
      <h1 className="text-6xl font-bold text-gray-900 mb-4">Rajat Jangid</h1>
      <p className="text-xl text-gray-600 mb-12">
        Full-Stack Developer & Game Creator
      </p>
      <div className="animate-bounce text-gray-400 text-sm">
        ↓ Scroll to explore my mind ↓
      </div>
    </div>
  );
}
```

**Step 3: Create scroll indicator**

Create `src/components/ui/ScrollIndicator.tsx`:
```tsx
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
```

**Step 4: Create mini navigation**

Create `src/components/ui/Navigation.tsx`:
```tsx
"use client";

import { useAppStore } from "@/stores/useAppStore";
import { rooms } from "@/data/projects";

export function Navigation() {
  const zone = useAppStore((s) => s.currentZone);
  const activeRoom = useAppStore((s) => s.activeRoom);

  // Only show when inside the mind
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
              color:
                activeRoom === room.id
                  ? "#0A0A0F"
                  : room.theme.primaryNeon,
              backgroundColor:
                activeRoom === room.id
                  ? room.theme.primaryNeon
                  : "transparent",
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
```

**Step 5: Create project detail modal**

Create `src/components/ui/ProjectModal.tsx`:
```tsx
"use client";

import { useAppStore } from "@/stores/useAppStore";

export function ProjectModal() {
  const selectedProject = useAppStore((s) => s.selectedProject);
  const setSelectedProject = useAppStore((s) => s.setSelectedProject);

  if (!selectedProject) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={() => setSelectedProject(null)}
    >
      <div
        className="bg-[#0A0A1A] border border-[#00F0FF]/30 rounded-2xl p-8 max-w-lg w-full mx-4 shadow-2xl shadow-[#00F0FF]/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold text-white">
            {selectedProject.title}
          </h2>
          <button
            onClick={() => setSelectedProject(null)}
            className="text-gray-500 hover:text-white text-xl"
          >
            ✕
          </button>
        </div>

        {/* Description */}
        <p className="text-gray-400 mb-6">{selectedProject.description}</p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {selectedProject.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs rounded-full bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Screenshot placeholder */}
        {selectedProject.screenshots.length > 0 && (
          <div className="w-full h-48 bg-[#111] rounded-lg mb-6 flex items-center justify-center text-gray-600">
            Screenshot Preview
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-4">
          {selectedProject.liveUrl && (
            <a
              href={selectedProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 text-center rounded-lg bg-[#00F0FF] text-[#0A0A0F] font-semibold hover:bg-[#00D4E0] transition-colors"
            >
              View Live
            </a>
          )}
          {selectedProject.githubUrl && (
            <a
              href={selectedProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 text-center rounded-lg border border-[#00F0FF]/30 text-[#00F0FF] hover:bg-[#00F0FF]/10 transition-colors"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
```

**Step 6: Wire everything into page.tsx**

Update `src/app/page.tsx`:
```tsx
"use client";

import { Scene } from "@/components/canvas/Scene";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { Loader } from "@/components/ui/Loader";
import { LandingOverlay } from "@/components/ui/LandingOverlay";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { Navigation } from "@/components/ui/Navigation";
import { ProjectModal } from "@/components/ui/ProjectModal";

export default function Home() {
  const scrollRef = useScrollProgress();

  return (
    <>
      <Loader />
      <Scene />
      <LandingOverlay />
      <Navigation />
      <ScrollIndicator />
      <ProjectModal />
      <div ref={scrollRef} className="relative z-10" style={{ height: "500vh" }}>
        <div className="pointer-events-none" />
      </div>
    </>
  );
}
```

**Step 7: Verify — full experience with overlays working**

**Step 8: Commit**

```bash
git add src/components/ui/ src/app/page.tsx
git commit -m "feat: add UI overlays — loader, landing, navigation, scroll indicator, project modal"
```

---

## Phase 5: Post-Processing & Polish

### Task 10: Add post-processing effects (bloom, background transition)

**Files:**
- Create: `src/components/canvas/effects/PostProcessing.tsx`
- Create: `src/components/canvas/effects/BackgroundTransition.tsx`
- Modify: `src/components/canvas/Scene.tsx`

**Step 1: Create post-processing**

Create `src/components/canvas/effects/PostProcessing.tsx`:
```tsx
"use client";

import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useAppStore } from "@/stores/useAppStore";
import * as THREE from "three";

export function PostProcessing() {
  const zone = useAppStore((s) => s.currentZone);

  return (
    <EffectComposer>
      <Bloom
        intensity={zone === "mind" ? 0.8 : 0.1}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      {zone === "transition" && (
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.002, 0.002)}
        />
      )}
    </EffectComposer>
  );
}
```

**Step 2: Create background color transition**

Create `src/components/canvas/effects/BackgroundTransition.tsx`:
```tsx
"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useAppStore } from "@/stores/useAppStore";

const OUTER_COLOR = new THREE.Color("#F5F5F5");
const MIND_COLOR = new THREE.Color("#0A0A0F");

export function BackgroundTransition() {
  const { gl } = useThree();
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const currentColor = useRef(new THREE.Color("#F5F5F5"));

  useFrame(() => {
    // Transition between 20% and 35%
    const t = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.15));
    const targetColor = new THREE.Color().lerpColors(OUTER_COLOR, MIND_COLOR, t);
    currentColor.current.lerp(targetColor, 0.1);
    gl.setClearColor(currentColor.current);
  });

  return null;
}
```

**Step 3: Add to Scene.tsx**

```tsx
import { PostProcessing } from "./effects/PostProcessing";
import { BackgroundTransition } from "./effects/BackgroundTransition";

// Add inside Canvas but outside Suspense:
<BackgroundTransition />

// Add inside Suspense:
<PostProcessing />
```

**Step 4: Verify — bloom on neon elements, background transitions light → dark**

**Step 5: Commit**

```bash
git add src/components/canvas/effects/
git commit -m "feat: add bloom, chromatic aberration, and background color transition"
```

---

### Task 11: Add font files and final polish

**Files:**
- Create: `public/fonts/` (download Inter font)
- Modify: `src/app/globals.css` (final styling)
- Modify: `src/app/layout.tsx` (metadata, favicon)

**Step 1: Download Inter font**

```bash
mkdir -p public/fonts
curl -L -o public/fonts/Inter-Bold.woff "https://fonts.gstatic.com/s/inter/v18/UcCo3FwrK3iLTcviYwY.woff"
```

Or use any local Inter Bold .woff file.

**Step 2: Update layout.tsx with metadata**

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rajat Jangid — 3D Portfolio",
  description:
    "Explore my mind — an immersive 3D portfolio showcasing web apps, AI projects, and games.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

**Step 3: Final globals.css cleanup**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: auto;
}

body {
  overflow-x: hidden;
  background: #f5f5f5;
  -webkit-font-smoothing: antialiased;
}

canvas {
  position: fixed !important;
  top: 0;
  left: 0;
}

::selection {
  background: #00F0FF;
  color: #0A0A0F;
}

/* Hide scrollbar but keep functionality */
::-webkit-scrollbar {
  width: 0;
}
```

**Step 4: Create placeholder image directories**

```bash
mkdir -p public/images/projects
mkdir -p public/images/profile
```

**Step 5: Commit**

```bash
git add public/ src/app/
git commit -m "feat: add fonts, metadata, final styling, and asset directories"
```

---

## Phase 6: Testing & Deployment

### Task 12: Build verification and Vercel deployment

**Step 1: Run production build**

```bash
npm run build
```
Expected: Build succeeds with no errors.

**Step 2: Test production build locally**

```bash
npm start
```
Expected: Site runs at localhost:3000, full scroll experience works.

**Step 3: Fix any build errors** (if any)

Common issues:
- Server component importing client code → add `"use client"` directive
- Three.js SSR issues → ensure all R3F components are client-only
- Missing font files → verify paths

**Step 4: Deploy to Vercel**

```bash
npx vercel --prod
```
Or push to GitHub and connect to Vercel dashboard.

**Step 5: Commit any final fixes**

```bash
git add .
git commit -m "fix: resolve build issues for production deployment"
```

---

## Summary of All Phases

| Phase | Tasks | Description |
|-------|-------|-------------|
| 1 | Tasks 1-3 | Project setup, data, state management |
| 2 | Tasks 4-6 | 3D canvas, head model, transition tunnel, particles |
| 3 | Tasks 7-8 | Mind world hub, all 5 room interiors |
| 4 | Task 9 | HTML overlay UI (loader, nav, modal, landing) |
| 5 | Tasks 10-11 | Post-processing, polish, fonts, metadata |
| 6 | Task 12 | Build verification and deployment |

## Future Enhancements (Phase 2+)

- Replace placeholder head with custom Blender GLTF model
- Add room click-to-navigate (GSAP camera tween on nav button click)
- Add project screenshot images to displays
- Add sound design (ambient + transition whoosh)
- Add GSAP ScrollSmoother for ultra-smooth scrolling
- Mobile responsive fallback (2D version)
- Custom cursor with room-aware styling
- Neural connection lines (animated bezier curves between rooms)
- Room entrance animations (doors opening, lights turning on)
- Parallax layers inside rooms
