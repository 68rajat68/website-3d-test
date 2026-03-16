# 3D Mind Portfolio — Project Context

## Purpose

Immersive 3D portfolio website for **Rajat Jangid**. Visitors scroll into a 3D human head to explore "rooms inside the mind" — each room showcases projects by category. Theme transitions from light (outside) to dark cyberpunk neon (inside mind).

**Reference sites:** jeskojets.com, elecctro.com

## Tech Stack

- **Framework:** Next.js 15 (App Router, TypeScript)
- **3D:** React Three Fiber (R3F) + @react-three/drei + @react-three/postprocessing
- **Animations:** GSAP 3.14+ (ScrollTrigger, ScrollSmoother)
- **State:** Zustand
- **Styling:** Tailwind CSS v4 (CSS-based config, NOT tailwind.config.ts)
- **Deploy:** Vercel

## Architecture

Single-page scroll experience. Fixed fullscreen R3F Canvas renders 3D scene. GSAP ScrollTrigger drives camera along keyframed path synced to scroll progress (0-100%). HTML overlay components (nav, modal, loader) sit on top via z-index.

```
page.tsx
├── Loader (z-50, auto-dismisses)
├── Scene (R3F Canvas, fixed fullscreen)
│   ├── CameraController (keyframed scroll path)
│   ├── HeadModel (placeholder sphere, fades on scroll)
│   ├── TransitionTunnel (neon torus rings, 22-38% scroll)
│   ├── NeuralParticles (500 floating particles)
│   ├── MindWorld (hub + room markers + all rooms)
│   ├── PostProcessing (bloom + chromatic aberration)
│   └── BackgroundTransition (light→dark color lerp)
├── LandingOverlay (name + title, fades out)
├── Navigation (room pills, mind zone only)
├── ScrollIndicator (right side progress bar)
├── ProjectModal (click project → detail overlay)
└── Scroll container (500vh, pointer-events-none)
```

## Room Layout (3D positions)

| Room | Position | Neon Color | Status |
|------|----------|------------|--------|
| Web Apps | [-15, 0, -30] | #00F0FF cyan | open |
| AI / Python | [15, 0, -30] | #A855F7 purple | open |
| Games Arcade | [0, 0, -50] | #F59E0B amber | open |
| Profile | [0, 8, -30] | #00F0FF cyan | open |
| Mobile Apps | [-10, 0, -50] | #6B7280 gray | coming-soon |
| Full-Stack | [10, 0, -50] | #6B7280 gray | coming-soon |

## Projects

| Project | Room | Tech | Live URL |
|---------|------|------|----------|
| OrganizeNow | web-apps | React, Node.js, Express, MongoDB | organizenow.vercel.app |
| Rock Paper Scissors | web-apps | JavaScript, WebSockets, Node.js | rwebgame1.vercel.app |
| SMART-BILLER | ai-python | Python, Firebase, HTML/CSS/JS | smart-biller.vercel.app |
| Two Slider | games-arcade | GDevelop | gd.games/Jangid_Rajat_15 |
| ODUL | games-arcade | GDevelop | gd.games/Jangid_Rajat_15 |
| Bird Aviator | games-arcade | GDevelop | gd.games/Jangid_Rajat_15 |
| RPS Mobile | games-arcade | React Native | coming-soon |

## Key Files

- `src/data/projects.ts` — Room definitions + project data + `getProjectsByRoom()`
- `src/data/profile.ts` — Name, bio, skills, education, socials, contact
- `src/types/index.ts` — All TypeScript interfaces
- `src/stores/useAppStore.ts` — Zustand: scrollProgress, currentZone, activeRoom, selectedProject
- `src/hooks/useScrollProgress.ts` — GSAP ScrollTrigger → Zustand
- `src/components/canvas/CameraController.tsx` — 12-keyframe camera path
- `src/components/canvas/Scene.tsx` — Main R3F Canvas wrapper
- `src/components/canvas/MindWorld.tsx` — Hub with room markers + all room components
- `src/components/canvas/rooms/` — WebAppsRoom, AIPythonRoom, GamesArcadeRoom, ProfileRoom, ComingSoonRoom, ProjectDisplay

## Theme System

- **Outside (0-25% scroll):** Light — bg #F5F5F5, text #1A1A1A, accent #4F46E5
- **Transition (25-35%):** Shader morph light→dark, tunnel rings, chromatic aberration
- **Inside mind (35-100%):** Dark — bg #0A0A0F, neon cyan #00F0FF, purple #A855F7, amber #F59E0B, bloom post-processing

## Current State (as of 2026-03-10)

### Completed
- Full scroll-driven 3D experience working
- All 5 rooms with project cards (clickable → modal)
- Transition tunnel + neural particles
- Post-processing (bloom, chromatic aberration, bg transition)
- UI overlays (loader, landing, nav, scroll indicator, project modal)
- Room spacing and visual clarity fixes applied

### Known Issues / TODO
- **Head model is placeholder sphere** — needs real 3D GLTF model (user has Blender skills, will create custom; free model from Sketchfab as interim)
- **Profile room education** — has placeholder text (YOUR_DEGREE, YOUR_INSTITUTION) — user needs to provide real data
- **Social links** — GitHub (68rajat) and LinkedIn need verification
- **Project screenshots missing** — `public/images/projects/` is empty, needs screenshots
- **Profile photo missing** — `public/images/profile/photo.png` needed
- **Resume PDF missing** — `public/resume.pdf` needed
- **Nav buttons don't navigate** — clicking room name in top nav doesn't fly camera to room yet
- **Mobile not supported yet** — desktop-first, mobile 2D fallback planned for Phase 2
- **Visual polish ongoing** — room layouts, card sizes, camera angles may need more tuning based on user feedback
- **No sound design yet** — ambient sounds and transition whoosh planned
- **FPS Stats panel visible** — shows in dev mode (top-left), hidden in production

## User Preferences

- Wants the **best possible 3D feel** — smooth animations are top priority
- Knows **Blender** — can create custom 3D models
- Deploys on **Vercel**
- Desktop-first, mobile later
- Contact: 68rajat68@gmail.com

## Design Document

Full design spec at `docs/plans/2026-03-09-3d-portfolio-design.md`
Full implementation plan at `docs/plans/2026-03-09-3d-portfolio-implementation.md`
