import type { Metadata } from "next";
import { CloudIcon, CodeIcon, HeartIcon } from "@/components/Icons";
import FunFactCard from "@/components/FunFactCard";
import {
  FAVORITES,
  FUN_FACTS,
  PROFILE,
  SKILLS,
  TIMELINE,
  WORK_STRENGTHS,
} from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tentang",
  description: `Kenalan lebih dekat dengan ${PROFILE.fullName}, mahasiswi ${PROFILE.major} ${PROFILE.campus}. Skills, nilai kerja, dan perjalanan belajar.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "profile",
    url: absoluteUrl("/about"),
    title: `Tentang | ${PROFILE.fullName}`,
    description: `Profil singkat, latar belakang studi ${PROFILE.major} di ${PROFILE.campus}, dan ketertarikan ${PROFILE.fullName}.`,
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
    title: `Tentang | ${PROFILE.fullName}`,
    description: `Profil singkat ${PROFILE.fullName} — ${PROFILE.major}, ${PROFILE.campus}.`,
    images: [absoluteUrl(PROFILE.ogImageUrl)],
  },
};

export default function AboutPage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <section className="text-center max-w-2xl mx-auto pt-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
          About Me
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1f3b5c]">
          Kenalan lebih dekat dengan{" "}
          <span
            className="text-[#3579c2] font-normal"
            style={{ fontFamily: "var(--font-pacifico)" }}
          >
            {PROFILE.fullName}
          </span>
        </h1>
        <p className="text-sm sm:text-base text-[#547596] leading-relaxed">
          Profil singkat, latar belakang studi di {PROFILE.campus}, dan
          ketertarikan Ina di dunia web & manajemen informasi.
        </p>
      </section>

      {/* Bento Bio + Favorites */}
      <section className="grid md:grid-cols-12 gap-5">
        <div className="md:col-span-7 cute-card rounded-3xl p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full p-1.5 bg-gradient-to-br from-[#dceeff] to-[#8bc6ff] shadow-lg shrink-0 mx-auto sm:mx-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="w-full h-full rounded-full object-cover bg-white"
              />
            </div>
            <div className="space-y-1.5 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#edf5ff] text-[#2e6aa8] text-xs font-bold">
                <CloudIcon className="w-3.5 h-3.5" />
                <span>Halo! Aku {PROFILE.nickname}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1f3b5c]">
                Modern look, soft blue heart.
              </h2>
            </div>
          </div>
          <p className="text-sm sm:text-base text-[#4e7092] leading-relaxed">
            Saya <strong>{PROFILE.fullName}</strong> (biasa dipanggil{" "}
            {PROFILE.nickname}), mahasiswi{" "}
            <strong>{PROFILE.major}</strong> di{" "}
            <strong>{PROFILE.campus}</strong>. Tertarik membangun tampilan
            website yang <strong>bersih, responsif, dan nyaman digunakan</strong>{" "}
            dengan sentuhan visual biru pastel yang lembut.
          </p>
          <p className="text-sm sm:text-base text-[#4e7092] leading-relaxed">
            Proyek dan progres belajar saya didokumentasikan secara rapi di
            GitHub{" "}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#3f84d4] hover:underline"
            >
              @{PROFILE.handle}
            </a>
            . Selalu terbuka untuk berdiskusi, belajar hal baru, dan
            berkolaborasi pada proyek yang bermanfaat.
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            {PROFILE.focusAreas.map((focus) => (
              <span
                key={focus}
                className="px-3 py-1 rounded-full bg-[#edf5ff] text-[#2e6aa8] text-xs font-bold border border-[#d6e9ff]"
              >
                {focus}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-5 cute-card rounded-3xl p-7">
          <div className="flex items-center gap-2 mb-4">
            <HeartIcon className="w-5 h-5 text-[#4f94e2] fill-[#c7e4ff]" />
            <h2 className="text-lg font-bold text-[#1f3b5c]">
              Hal-Hal Favorit
            </h2>
          </div>
          <dl className="space-y-3">
            {FAVORITES.map((item) => (
              <div
                key={item.category}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2.5 border-b border-[#ebf4ff] last:border-none last:pb-0"
              >
                <dt className="text-xs font-bold uppercase tracking-wider text-[#5b87b4]">
                  {item.category}
                </dt>
                <dd className="text-sm font-medium text-[#24486f] sm:text-right max-w-[260px]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Fun Facts Flip Cards */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
            Interactive
          </p>
          <h2 className="text-2xl font-bold text-[#1f3b5c] mt-1">
            Fun Facts (klik kartunya!)
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {FUN_FACTS.map((fact) => (
            <FunFactCard key={fact.front} front={fact.front} back={fact.back} />
          ))}
        </div>
      </section>

      {/* Skills + Mood Meter */}
      <section className="grid md:grid-cols-2 gap-5">
        <div className="cute-card rounded-3xl p-7">
          <div className="flex items-center gap-2 mb-5">
            <CodeIcon className="w-5 h-5 text-[#4f94e2]" />
            <h2 className="text-lg font-bold text-[#1f3b5c]">Skills & Tools</h2>
          </div>
          <div className="space-y-4">
            {SKILLS.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-xs font-bold text-[#35628f] mb-1.5">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#e6f2ff] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#93cbff] to-[#4f94e2]"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cute-card rounded-3xl p-7">
          <div className="flex items-center gap-2 mb-5">
            <HeartIcon className="w-5 h-5 text-[#4f94e2] fill-[#c7e4ff]" />
            <h2 className="text-lg font-bold text-[#1f3b5c]">
              Nilai & Vibe Kerja
            </h2>
          </div>
          <div className="space-y-4">
            {WORK_STRENGTHS.map((meter) => (
              <div key={meter.label}>
                <div className="flex justify-between text-xs font-bold text-[#35628f] mb-1.5">
                  <span>{meter.label}</span>
                  <span className="text-[#5d89b5]">
                    {meter.value}% • {meter.note}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#e6f2ff] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#a8d5ff] to-[#5da2eb]"
                    style={{ width: `${meter.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="cute-card rounded-3xl p-7 sm:p-9">
        <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
          Journey
        </p>
        <h2 className="text-2xl font-bold text-[#1f3b5c] mt-1 mb-6">
          Perjalanan Belajar Ina
        </h2>
        <div className="space-y-6 border-l-2 border-[#cde3fc] pl-6 ml-2">
          {TIMELINE.map((item) => (
            <div key={item.title} className="relative">
              <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#4f94e2] border-4 border-[#e8f3ff]" />
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#edf5ff] text-[#2e6aa8] text-[11px] font-bold mb-1.5">
                {item.period}
              </span>
              <h3 className="text-base font-bold text-[#1f3b5c]">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-[#547596] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
