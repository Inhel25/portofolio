import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRightIcon,
  CheckIcon,
  CloudIcon,
  ExternalIcon,
  GitHubIcon,
} from "@/components/Icons";
import { PROFILE, PROJECTS } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const pagePath = `/projects/${project.id}`;
  const pageUrl = absoluteUrl(pagePath);
  const metaDescription = `${project.description} — Oleh ${PROFILE.fullName} (@${PROFILE.handle}).`;

  return {
    title: project.title,
    description: metaDescription,
    keywords: [
      project.title,
      project.category,
      ...project.tags,
      PROFILE.fullName,
      PROFILE.handle,
    ],
    alternates: {
      canonical: pagePath,
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      title: `${project.title} | ${PROFILE.fullName}`,
      description: metaDescription,
      authors: [PROFILE.fullName],
      tags: project.tags,
      images: [
        {
          url: absoluteUrl(PROFILE.ogImageUrl),
          width: 512,
          height: 512,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: `${project.title} | ${PROFILE.fullName}`,
      description: metaDescription,
      images: [absoluteUrl(PROFILE.ogImageUrl)],
    },
    robots: {
      index: !project.isPlaceholder,
      follow: true,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const index = PROJECTS.findIndex((p) => p.id === id);

  if (index === -1) {
    notFound();
  }

  const project = PROJECTS[index];
  const prevProject = index > 0 ? PROJECTS[index - 1] : null;
  const nextProject = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;
  const isInternalDemo = project.demoUrl?.startsWith("/");
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.overview,
    url: absoluteUrl(`/projects/${project.id}`),
    codeRepository: project.repoUrl,
    programmingLanguage: project.tags,
    author: {
      "@type": "Person",
      name: PROFILE.fullName,
      url: absoluteUrl("/"),
    },
    dateCreated: project.year,
    genre: project.category,
  };

  return (
    <div className="space-y-10 max-w-4xl mx-auto pt-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      {/* Back link */}
      <div>
        <Link
          href="/projects"
          className="squishy-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 border border-[#d6e9ff] text-xs font-bold text-[#2e6aa8] hover:bg-[#edf5ff]"
        >
          <span aria-hidden="true">←</span>
          <span>Kembali ke Projects</span>
        </Link>
      </div>

      {/* Hero Browser Card */}
      <section className="cute-card rounded-[2rem] overflow-hidden">
        <div className="px-5 py-3 bg-[#f0f7ff] border-b border-[#ddeeff] flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#a8d2ff]" />
            <span className="w-3 h-3 rounded-full bg-[#c4e1ff]" />
            <span className="w-3 h-3 rounded-full bg-[#dceeff]" />
          </div>
          <span className="text-xs font-bold text-[#5a82aa]">
            projects/{project.id}
          </span>
        </div>

        <div
          className={`relative h-48 sm:h-60 bg-gradient-to-br ${project.accent} soft-grid-pattern flex flex-col items-center justify-center p-6 text-center`}
        >
          <div className="w-20 h-20 rounded-3xl bg-white/85 backdrop-blur border border-white shadow-[0_12px_28px_-10px_rgba(79,148,226,0.4)] flex items-center justify-center text-[#3f84d4]">
            <CloudIcon className="w-10 h-10" />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/85 text-xs font-bold text-[#2f6ba8]">
              {project.isPlaceholder ? "Draft Slot" : project.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/85 text-xs font-bold text-[#2f6ba8]">
              {project.year}
            </span>
          </div>
        </div>

        <div className="p-7 sm:p-9 space-y-5">
          <div>
            {project.role && (
              <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
                {project.role}
              </p>
            )}
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1f3b5c] mt-1">
              {project.title}
            </h1>
          </div>

          <p className="text-sm sm:text-base text-[#4e7092] leading-relaxed">
            {project.overview}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1 rounded-full bg-[#edf5ff] text-[#2e6aa8] text-xs font-bold border border-[#d6e9ff]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="squishy-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4f94e2] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(79,148,226,0.55)] hover:bg-[#3f84d4]"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Source Code</span>
            </a>

            {project.demoUrl &&
              (isInternalDemo ? (
                <Link
                  href={project.demoUrl}
                  className="squishy-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#2d69a6] text-sm font-bold border border-[#cde3fc] hover:bg-[#f0f7ff]"
                >
                  <span>Live Preview</span>
                  <ExternalIcon className="w-4 h-4" />
                </Link>
              ) : (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="squishy-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#2d69a6] text-sm font-bold border border-[#cde3fc] hover:bg-[#f0f7ff]"
                >
                  <span>Buka Tautan</span>
                  <ExternalIcon className="w-4 h-4" />
                </a>
              ))}
          </div>
        </div>
      </section>

      {/* Goal & Solution */}
      <section className="grid md:grid-cols-2 gap-5">
        <div className="cute-card rounded-3xl p-6 sm:p-7 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
            Tujuan
          </p>
          <h2 className="text-lg font-bold text-[#1f3b5c]">
            Latar Belakang & Fokus
          </h2>
          <p className="text-sm text-[#547596] leading-relaxed">
            {project.goal}
          </p>
        </div>

        <div className="cute-card rounded-3xl p-6 sm:p-7 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
            Solusi
          </p>
          <h2 className="text-lg font-bold text-[#1f3b5c]">
            Pendekatan & Implementasi
          </h2>
          <p className="text-sm text-[#547596] leading-relaxed">
            {project.solution}
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="cute-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
            Highlights
          </p>
          <h2 className="text-xl font-bold text-[#1f3b5c] mt-1">
            Poin & Fitur Utama
          </h2>
        </div>
        <ul className="grid sm:grid-cols-2 gap-3">
          {project.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#f2f8ff] border border-[#dceeff]"
            >
              <span className="w-5 h-5 rounded-full bg-[#4f94e2] text-white flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3 h-3" />
              </span>
              <span className="text-sm font-medium text-[#2c537a] leading-snug">
                {point}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Prev / Next Navigation */}
      <section className="grid sm:grid-cols-2 gap-4">
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.id}`}
            className="cute-card cute-card-hover rounded-3xl p-5 flex items-center gap-3"
          >
            <span className="text-[#4f94e2] font-bold">←</span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5d96d6]">
                Sebelumnya
              </p>
              <p className="text-sm font-bold text-[#1f3b5c]">
                {prevProject.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.id}`}
            className="cute-card cute-card-hover rounded-3xl p-5 flex items-center justify-end gap-3 text-right"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5d96d6]">
                Selanjutnya
              </p>
              <p className="text-sm font-bold text-[#1f3b5c]">
                {nextProject.title}
              </p>
            </div>
            <ArrowRightIcon className="w-4 h-4 text-[#4f94e2] shrink-0" />
          </Link>
        ) : (
          <div />
        )}
      </section>
    </div>
  );
}
