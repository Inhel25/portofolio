"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { PROJECTS, type ProjectCategory } from "@/lib/data";

const CATEGORIES: ProjectCategory[] = ["All", "Web", "Design", "Mini App"];

export default function ProjectsClient() {
  const [selected, setSelected] = useState<ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selected);

  return (
    <div className="space-y-8">
      {/* Segmented Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={`squishy-btn px-5 py-2 rounded-full text-sm font-bold cursor-pointer ${
                active
                  ? "bg-[#4f94e2] text-white shadow-[0_8px_18px_-8px_rgba(79,148,226,0.55)]"
                  : "bg-white/85 text-[#497099] border border-[#d6e9ff] hover:bg-[#edf5ff]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
