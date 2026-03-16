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
  position: [number, number, number];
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
  proficiency: number;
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
