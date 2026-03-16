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
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold text-white">{selectedProject.title}</h2>
          <button
            onClick={() => setSelectedProject(null)}
            className="text-gray-500 hover:text-white text-xl"
          >
            &#x2715;
          </button>
        </div>

        <p className="text-gray-400 mb-6">{selectedProject.description}</p>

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

        {selectedProject.screenshots.length > 0 && (
          <div className="w-full h-48 bg-[#111] rounded-lg mb-6 flex items-center justify-center text-gray-600">
            Screenshot Preview
          </div>
        )}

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
