import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  CloudIcon,
  CodeIcon,
  GitHubIcon,
  HeartIcon,
  MailIcon,
} from "@/components/Icons";
import ProjectCard from "@/components/ProjectCard";
import { PROFILE, PROJECTS, SKILLS, WORK_STRENGTHS } from "@/lib/data";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${PROFILE.fullName} — Portfolio`,
  },
  description: `Portfolio pribadi ${PROFILE.fullName} (@${PROFILE.handle}), mahasiswi ${PROFILE.major} ${PROFILE.campus}. Menampilkan profil, proyek web modern biru pastel, galeri UI, dan kontak.`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: absoluteUrl("/"),
    title: `${PROFILE.fullName} — Portfolio`,
    description: `Portfolio pribadi ${PROFILE.fullName} (@${PROFILE.handle}), mahasiswi ${PROFILE.major} ${PROFILE.campus}.`,
    images: [
      {
        url: absoluteUrl(PROFILE.ogImageUrl),
        width: 512,
        height: 512,
        alt: PROFILE.fullName,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${PROFILE.fullName} — Portfolio`,
    description: `Portfolio pribadi ${PROFILE.fullName} (@${PROFILE.handle}), mahasiswi ${PROFILE.major} ${PROFILE.campus}.`,
    images: [absoluteUrl(PROFILE.ogImageUrl)],
  },
};

export default function HomePage() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    alternateName: [PROFILE.name, PROFILE.handle],
    url: SITE_URL,
    image: absoluteUrl(PROFILE.avatarUrl),
    sameAs: [PROFILE.githubUrl],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.campus,
    },
    knowsAbout: PROFILE.focusAreas,
    description: `Mahasiswi ${PROFILE.major} di ${PROFILE.campus}.`,
  };

  return (
    <div className="space-y-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {/* HERO SECTION */}
      <section className="relative pt-6 sm:pt-10">
        <div className="cute-card rounded-[2rem] p-7 sm:p-12 overflow-hidden relative soft-grid-pattern">
          {/* Decorative soft clouds */}
          <div className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#c9e4ff]/50 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-12 w-60 h-60 rounded-full bg-[#d8eeff]/60 blur-3xl" />

          <div className="relative grid md:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
            {/* Left Copy */}
            <div className="space-y-5 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5ff] border border-[#cde3fc] text-xs font-bold text-[#2f6ba8]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6cb4ee] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4f94e2]" />
                </span>
                <span>{PROFILE.status}</span>
              </div>

              <div>
                <p className="text-sm sm:text-base font-semibold text-[#5a82aa]">
                  Haii, aku <span className="font-bold text-[#2d69a6]">{PROFILE.fullName}</span>
                </p>
                <h1
                  className="mt-1 text-5xl sm:text-6xl text-[#2d69a6] leading-tight"
                  style={{ fontFamily: "var(--font-pacifico)" }}
                >
                  {PROFILE.name}
                </h1>
                <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#5d96d6]">
                  {PROFILE.roleHeadline}
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#4c6f91] max-w-xl mx-auto md:mx-0 leading-relaxed font-medium">
                Mahasiswi <span className="font-bold text-[#2d69a6]">{PROFILE.major}</span> di{" "}
                <span className="font-bold text-[#2d69a6]">{PROFILE.campus}</span>.
                Fokus membangun tampilan web yang{" "}
                <span className="font-bold text-[#3f84d4]">modern, responsif, rapi, dan tetap manis</span>.
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                <Link
                  href="/projects"
                  className="squishy-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4f94e2] text-white font-bold text-sm shadow-[0_10px_24px_-8px_rgba(79,148,226,0.6)] hover:bg-[#3e83d3]"
                >
                  <span>Lihat Karyaku</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
            <Link
              href="/contact"
              className="squishy-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#2d69a6] font-bold text-sm border border-[#cde3fc] hover:bg-[#f0f7ff]"
            >
              <MailIcon className="w-4 h-4" />
              <span>Hubungi Ina</span>
            </Link>
              </div>
            </div>

            {/* Right Cute Avatar Frame */}
            <div className="flex flex-col items-center">
              <div className="relative">
                {/* Floating mini stickers */}
                <div className="animate-float absolute -top-4 -left-5 px-3 py-1.5 rounded-full bg-white border border-[#cde3fc] shadow-md text-xs font-bold text-[#2d69a6] flex items-center gap-1.5 z-10">
                  <HeartIcon className="w-3.5 h-3.5 text-[#5aa6f2] fill-[#c2e0ff]" />
                  <span>blue vibes</span>
                </div>
                <div className="animate-float-delayed absolute -bottom-3 -right-4 px-3 py-1.5 rounded-full bg-white border border-[#cde3fc] shadow-md text-xs font-bold text-[#2d69a6] flex items-center gap-1.5 z-10">
                  <CodeIcon className="w-3.5 h-3.5 text-[#4f94e2]" />
                  <span>@{PROFILE.handle}</span>
                </div>

                {/* Soft Frame */}
                <div className="w-72 sm:w-80 rounded-[2.5rem] rotate-2 bg-gradient-to-br from-[#e2f1ff] via-[#c7e4ff] to-[#98cbff] p-2.5 shadow-[0_20px_50px_-18px_rgba(79,148,226,0.45)]">
                  <div className="w-full rounded-[2rem] -rotate-2 bg-white/90 border border-white flex flex-col items-center justify-center px-5 py-6 text-center">
                    <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full p-1.5 bg-gradient-to-br from-[#dceeff] to-[#8bc6ff] mb-4 shadow-md">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={PROFILE.avatarUrl}
                        alt={PROFILE.name}
                        className="w-full h-full rounded-full object-cover bg-white"
                      />
                    </div>
                    <p
                      className="text-2xl text-[#2d69a6]"
                      style={{ fontFamily: "var(--font-pacifico)" }}
                    >
                      Ina
                    </p>
                    <p className="mt-1 text-xs font-bold tracking-wider uppercase text-[#6a90b8]">
                      cute • calm • curious
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO GRID HIGHLIGHTS */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
              Little Snapshot
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f3b5c] mt-1">
              Sekilas tentang Ina
            </h2>
          </div>
          <Link
            href="/about"
            className="text-sm font-bold text-[#3f84d4] hover:text-[#2863a3] inline-flex items-center gap-1"
          >
            <span>Selengkapnya</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {/* Bio Mini Card */}
          <div className="cute-card cute-card-hover rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#eaf4ff] text-[#4a90d9] mb-4">
                <CloudIcon className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-bold text-[#1f3b5c]">Vibe & Gaya</h3>
              <p className="mt-2 text-sm text-[#547596] leading-relaxed">
                Menyukai desain bersih dengan sudut membulat, warna biru pastel
                yang menenangkan, dan interaksi kecil yang bikin senyum.
              </p>
            </div>
            <p className="mt-5 text-xs font-bold text-[#5a92cf]">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>
          </div>

          {/* Skills Preview Card */}
          <div className="cute-card cute-card-hover rounded-3xl p-6">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#eaf4ff] text-[#4a90d9] mb-4">
              <CodeIcon className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold text-[#1f3b5c]">
              Sedang Dipelajari
            </h3>
            <p className="mt-1.5 text-sm text-[#547596]">
              Tools favorit untuk merakit halaman web yang rapi dan manis:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill.name}
                  className="px-3 py-1 rounded-full bg-[#edf5ff] text-[#2e6aa8] text-xs font-bold border border-[#d6e9ff]"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          {/* Work Strengths Card */}
          <div className="cute-card cute-card-hover rounded-3xl p-6">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#eaf4ff] text-[#4a90d9] mb-4">
              <HeartIcon className="w-5 h-5 fill-[#c7e4ff]" />
            </span>
            <h3 className="text-lg font-bold text-[#1f3b5c]">Nilai & Etos Kerja</h3>
            <div className="mt-4 space-y-3">
              {WORK_STRENGTHS.slice(0, 3).map((meter) => (
                <div key={meter.label}>
                  <div className="flex justify-between text-xs font-bold text-[#3f6790] mb-1">
                    <span>{meter.label}</span>
                    <span>{meter.value}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#e6f2ff] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#8dc5fc] to-[#4f94e2]"
                      style={{ width: `${meter.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
              Selected Works
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f3b5c] mt-1">
              Karya Pilihan Ina
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-bold text-[#3f84d4] hover:text-[#2863a3] inline-flex items-center gap-1"
          >
            <span>Semua Project</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* SOFT CTA BANNER */}
      <section className="cute-card rounded-[2rem] p-8 sm:p-10 text-center relative overflow-hidden">
        <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#d3eaff]/50 blur-3xl" />
        <div className="relative space-y-4 max-w-xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
            Say Hello
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1f3b5c]">
            Punya ide seru atau mau ngobrol soal web?
          </h2>
          <p className="text-sm sm:text-base text-[#547596]">
            Jangan sungkan mampir ke GitHub atau kirim pesan singkat lewat
            halaman kontak Ina.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="squishy-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#4f94e2] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(79,148,226,0.55)]"
            >
              <MailIcon className="w-4 h-4" />
              <span>Kirim Pesan</span>
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="squishy-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#2d69a6] text-sm font-bold border border-[#cde3fc]"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Follow @{PROFILE.handle}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
