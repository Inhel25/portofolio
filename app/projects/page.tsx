import type { Metadata } from "next";
import { GitHubIcon } from "@/components/Icons";
import ProjectsClient from "@/components/ProjectsClient";
import { PROFILE } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Kumpulan proyek web, desain UI, dan dokumentasi GitHub @${PROFILE.handle} milik ${PROFILE.fullName}.`,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: absoluteUrl("/projects"),
    title: `Projects | ${PROFILE.fullName}`,
    description: `Jelajahi karya web, desain UI, dan statistik GitHub @${PROFILE.handle}.`,
    images: [
      {
        url: absoluteUrl(PROFILE.ogImageUrl),
        width: 512,
        height: 512,
        alt: `Projects ${PROFILE.fullName}`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `Projects | ${PROFILE.fullName}`,
    description: `Karya web, desain UI, dan statistik GitHub @${PROFILE.handle}.`,
    images: [absoluteUrl(PROFILE.ogImageUrl)],
  },
};

export default function ProjectsPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto pt-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
          Projects & GitHub
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1f3b5c]">
          Karya Kecil yang Ina Bangun
        </h1>
        <p className="text-sm sm:text-base text-[#547596] leading-relaxed">
          Kumpulan proyek dan ruang slot yang siap dilengkapi daftar karya asli{" "}
          <span className="font-bold text-[#2d69a6]">{PROFILE.fullName}</span>{" "}
          (edit di <code className="text-xs px-1.5 py-0.5 rounded bg-[#edf5ff] text-[#2e6aa8]">lib/data.ts</code>).
        </p>
      </section>

      {/* Filter + Cards */}
      <ProjectsClient />

      {/* GitHub Corner */}
      <section className="cute-card rounded-[2rem] p-6 sm:p-9 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
              GitHub Corner
            </p>
            <h2 className="text-2xl font-bold text-[#1f3b5c] mt-1">
              Statistik @{PROFILE.handle}
            </h2>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="squishy-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#4f94e2] text-white text-sm font-bold shadow-[0_8px_20px_-8px_rgba(79,148,226,0.55)]"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>Kunjungi GitHub</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-4 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://github-readme-stats-fast.vercel.app/api?username=${PROFILE.handle}&show_icons=true&hide_border=false&bg_color=f2f8ff&title_color=2f74b5&text_color=3b5b7a&icon_color=6cb4ee&border_color=c2e0ff&border_radius=16&custom_title=Ina%27s%20GitHub%20Stats`}
            alt="Ina's GitHub Stats"
            className="w-full rounded-2xl border border-[#d9ecff]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://streak-stats.demolab.com?user=${PROFILE.handle}&background=F2F8FF&border=C2E0FF&stroke=C2E0FF&ring=6CB4EE&fire=4FA3E3&currStreakNum=2B5B8C&sideNums=2B5B8C&currStreakLabel=2F74B5&sideLabels=2F74B5&dates=6E8FAF&border_radius=16`}
            alt="Ina's GitHub Streak"
            className="w-full rounded-2xl border border-[#d9ecff]"
          />
        </div>
      </section>
    </div>
  );
}
