import Link from "next/link";
import { CloudIcon, ExternalIcon, GitHubIcon } from "@/components/Icons";
import type { ProjectItem } from "@/lib/data";

export default function ProjectCard({ project }: { project: ProjectItem }) {
  const isInternalDemo = project.demoUrl?.startsWith("/");

  return (
    <article className="cute-card cute-card-hover rounded-3xl overflow-hidden flex flex-col h-full">
      {/* Mini browser window top bar */}
      <div className="px-4 py-2.5 bg-[#f0f7ff] border-b border-[#ddeeff] flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#a8d2ff]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#c4e1ff]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#dceeff]" />
        </div>
        <span className="text-[11px] font-semibold text-[#6489b0] tracking-wide">
          {project.category} • {project.year}
        </span>
      </div>

      {/* Visual Header */}
      <div
        className={`relative h-32 bg-gradient-to-br ${project.accent} flex items-center justify-center overflow-hidden soft-grid-pattern`}
      >
        <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur border border-white shadow-[0_8px_20px_-8px_rgba(79,148,226,0.35)] flex items-center justify-center text-[#4a90d9]">
          <CloudIcon className="w-7 h-7" />
        </div>
        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-white/85 text-[11px] font-bold text-[#3a75b5]">
          {project.isPlaceholder ? "Draft Slot" : project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-[#1f3b5c] leading-snug">
          {project.title}
        </h3>
        {project.role && (
          <p className="mt-0.5 text-xs font-bold text-[#5d96d6]">
            {project.role}
          </p>
        )}
        <p className="mt-2 text-sm text-[#547596] leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full bg-[#edf5ff] text-[#356ea8] text-[11px] font-bold border border-[#d6e9ff]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 pt-3.5 border-t border-[#ebf4ff] flex items-center gap-2">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="squishy-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#edf5ff] text-[#2c66a3] text-xs font-bold hover:bg-[#dceeff]"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>Code</span>
          </a>

          {project.demoUrl &&
            (isInternalDemo ? (
              <Link
                href={project.demoUrl}
                className="squishy-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4f94e2] text-white text-xs font-bold hover:bg-[#3f84d4]"
              >
                <span>Preview</span>
                <ExternalIcon className="w-3 h-3" />
              </Link>
            ) : (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="squishy-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4f94e2] text-white text-xs font-bold hover:bg-[#3f84d4]"
              >
                <span>Lihat</span>
                <ExternalIcon className="w-3 h-3" />
              </a>
            ))}
        </div>
      </div>
    </article>
  );
}
