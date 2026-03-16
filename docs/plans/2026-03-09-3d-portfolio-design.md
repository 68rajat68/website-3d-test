# 3D Portfolio Website — Design Document

**Date:** 2026-03-09
**Author:** Rajat Jangid
**Status:** Approved

---

## 1. Concept

An immersive 3D portfolio website where visitors scroll to enter a human head (3D model) and explore the "mind" — a dark, neon-lit space containing themed rooms/stores showcasing projects by category. The experience transitions from a clean, light exterior to a cyberpunk-inspired interior.

### References
- jeskojets.com — scroll-driven 3D camera animations
- elecctro.com — isometric 3D product showcase with click interactions

---

## 2. Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| 3D Engine | React Three Fiber (R3F) + @react-three/drei |
| Underlying 3D | Three.js |
| Animations | GSAP + ScrollTrigger + ScrollSmoother |
| State | Zustand |
| Styling | Tailwind CSS 4 |
| Dev Tools | Leva (debug controls) |
| Deployment | Vercel |

---

## 3. User Journey (Scroll Timeline)

```
0% - 5%     LANDING
             Light theme, name/title fade in, 3D head floating with idle animation
             "Scroll to explore my mind" indicator

5% - 25%    APPROACHING THE HEAD
             Camera zooms toward head, head rotates to face camera
             Background darkens, neural particles appear

25% - 35%   ENTERING THE MIND
             Camera passes through skull, light-to-dark transition
             Tunnel effect with neural pathways / electric sparks

35% - 45%   MIND WORLD REVEALS
             Dark neon hub with floating rooms in circular layout
             Neural connections linking rooms, labels fade in

45% - 55%   WEB APPS ROOM
             Camera orbits to room, shelves with project displays
             OrganizeNow + RPS Web showcased

55% - 65%   AI / PYTHON ROOM
             SMART-BILLER with sci-fi/lab aesthetic
             Face-scan visuals, data streams

65% - 75%   GAMES ARCADE ROOM
             Retro neon arcade aesthetic
             Arcade cabinet machines per game, placeholders for upcoming

75% - 85%   PROFILE ROOM
             Education, skills, resume, contact, social links
             Floating holographic resume, 3D skill bars

85% - 90%   COMING SOON ROOMS
             Locked/dimmed rooms with "Coming Soon" hologram

90% - 100%  EXIT / CTA
             "Let's Connect" CTA, contact form, back-to-top
```

### Click Interactions
- Click room label/icon → Camera flies to that room (GSAP tween)
- Click project → Overlay slides in with details + live link
- Click outside overlay → Smooth return to room view
- Mini-nav appears after entering mind → Jump between rooms

---

## 4. Theme & Visual Identity

### Theme Transition

```
OUTSIDE (0-25% scroll):
  Background: #F5F5F5 (warm light gray)
  Text: #1A1A1A
  Accent: #4F46E5 (indigo)
  Mood: Clean, professional

TRANSITION (25-35% scroll):
  Morphs via shader from light → dark
  Colors bleed warm → cool neon
  Particles ignite, chromatic aberration

INSIDE MIND (35-100% scroll):
  Background: #0A0A0F (deep dark)
  Primary neon: #00F0FF (cyan)
  Secondary neon: #A855F7 (purple)
  Accent: #F59E0B (amber)
  Bloom post-processing
  Mood: Futuristic, immersive
```

### Room Aesthetics

| Room | Visual Theme | Key Props |
|------|-------------|-----------|
| Web Apps | Modern tech showroom, glass shelves | Floating browser mockups, React/Node holograms |
| AI / Python | Sci-fi lab, data streams | Neural network backdrop, face-scan animation, terminal text |
| Games Arcade | Retro neon arcade | Arcade cabinet machines, pixel accents, neon sign |
| Profile Room | Personal study/office | Floating resume hologram, 3D skill bars, photo frame |
| Coming Soon | Locked vault, foggy | Padlock icon, hologram text, dim neon, mystery fog |

---

## 5. Room Neon Themes

| Room | Primary Neon | Accent |
|------|-------------|--------|
| Web Apps | #00F0FF (cyan) | #4F46E5 (indigo) |
| AI / Python | #A855F7 (purple) | #10B981 (emerald) |
| Games Arcade | #F59E0B (amber) | #EF4444 (red) |
| Profile | #00F0FF (cyan) | #A855F7 (purple) |
| Coming Soon | #6B7280 (gray, dimmed) | — |

---

## 6. Project Data

### Rooms & Projects

**Web Apps Room:**
1. OrganizeNow — React/Node.js note-taking app — organizenow.vercel.app
2. Rock Paper Scissors — JS multiplayer game — rwebgame1.vercel.app

**AI / Python Room:**
1. SMART-BILLER — Python/Firebase facial recognition billing — smart-biller.vercel.app

**Games Arcade Room:**
1. Two Slider — GDevelop multiplayer slider game
2. ODUL — GDevelop board game (Ludo-style)
3. Bird Aviator — GDevelop side-scrolling arcade
4. (Placeholder) React Native games — coming soon

All GDevelop games at: gd.games/Jangid_Rajat_15

**Coming Soon Rooms:**
- Mobile Apps
- Full-Stack

---

## 7. Technical Architecture

### Rendering Pipeline

```
Next.js Page
├── HTML DOM Layer (z-index: top)
│   ├── Navigation overlay
│   ├── Project detail modals
│   ├── Scroll indicator
│   └── Loading screen
│
├── R3F Canvas (fixed, fullscreen, behind DOM)
│   ├── Camera (GSAP ScrollTrigger controlled)
│   ├── OuterWorld (light theme, head model)
│   ├── Transition tunnel
│   └── MindWorld
│       ├── Hub (central + neural connections)
│       ├── WebAppsRoom
│       ├── AIPythonRoom
│       ├── GamesArcadeRoom
│       ├── ProfileRoom
│       └── ComingSoonRoom
│   ├── Per-zone lighting
│   ├── Post-processing (bloom, chromatic aberration)
│   └── Particles
│
└── GSAP ScrollSmoother
    └── Scroll container (~500vh)
        └── ScrollTrigger keyframes → camera path
```

### Camera System
- Camera path defined as keyframes (position + lookAt + scroll%)
- GSAP interpolates between keyframes on scroll
- Lerp-based smoothing for buttery movement
- Click-to-room uses GSAP timeline tweens

### State (Zustand)
- scrollProgress (0-1)
- currentZone: 'outer' | 'transition' | 'mind'
- activeRoom: string | null
- selectedProject: Project | null
- isLoading: boolean
- loadedRooms: Set<string>

---

## 8. Performance Strategy

| Technique | Purpose |
|-----------|---------|
| Draco compression | 70-90% smaller GLTF models |
| LOD (Level of Detail) | Simplified meshes for distant rooms |
| Frustum culling | Only render visible geometry |
| Lazy loading rooms | Load details when camera approaches |
| Instanced meshes | Reuse geometry for particles/props |
| Texture atlasing | Reduce draw calls |
| R3F Suspense boundaries | Progressive loading per room |
| requestAnimationFrame | Frame-synced animations |

### Loading Phases
- Phase 1 (Critical): Head model (<2MB), outer world, landing UI
- Phase 2 (Lazy): Transition assets, mind hub, room shells
- Phase 3 (On demand): Room interiors, screenshots, hi-res textures

---

## 9. Project Structure

```
website3d/
├── public/
│   ├── models/          ← GLTF/GLB 3D models
│   ├── textures/        ← Textures, environment maps
│   ├── images/          ← Screenshots, profile photo
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── Scene.tsx
│   │   │   ├── HeadModel.tsx
│   │   │   ├── MindWorld.tsx
│   │   │   ├── rooms/
│   │   │   │   ├── WebAppsRoom.tsx
│   │   │   │   ├── AIPythonRoom.tsx
│   │   │   │   ├── GamesArcadeRoom.tsx
│   │   │   │   ├── ProfileRoom.tsx
│   │   │   │   └── ComingSoonRoom.tsx
│   │   │   ├── effects/
│   │   │   └── lighting/
│   │   ├── ui/
│   │   │   ├── Loader.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   └── ScrollIndicator.tsx
│   │   └── sections/
│   ├── hooks/
│   ├── stores/
│   ├── data/
│   ├── utils/
│   └── styles/
├── docs/plans/
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## 10. Responsive Strategy

- **Desktop-first** — full 3D experience
- **Mobile** — simplified 2D fallback (Phase 2)
  - Replace 3D canvas with static/animated illustrations
  - Keep project data and navigation functional
  - Add later after desktop is polished

---

## 11. Assets Needed from User

| Item | Priority |
|------|----------|
| Project screenshots (2-3 per project, 1280x720) | High |
| Profile photo (headshot) | High |
| Resume PDF | High |
| Education details (degree, institution, year) | High |
| Skills list with proficiency levels | Medium |
| Social links (GitHub, LinkedIn, email) | High |
| 3D Head model (free Sketchfab to start) | Medium |
| Custom Blender models (rooms, head) | Low (Phase 2) |

---

## 12. Key Animation Principles

- **Lerp-based camera** — smooth interpolation, never snaps
- **ScrollSmoother** — GSAP normalizes scroll for 60fps
- **Staggered reveals** — elements animate in sequence per room
- **Parallax depth** — foreground scrolls faster than background
- **Easing** — custom easing curves for organic feel
- **Post-processing** — bloom + chromatic aberration for atmosphere
