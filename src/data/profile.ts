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
    { platform: "LinkedIn", url: "https://linkedin.com/in/rajat-jangid", icon: "linkedin" },
  ],
  resumeUrl: "/resume.pdf",
  contactEmail: "68rajat68@gmail.com",
};
