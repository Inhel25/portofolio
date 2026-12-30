import type { Metadata } from "next";
import { CloudIcon, HeartIcon } from "@/components/Icons";
import { GALLERY_ITEMS, PROFILE } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Galeri moodboard, eksperimen warna biru pastel, dan inspirasi UI milik ${PROFILE.fullName}.`,
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    type: "website",
    url: absoluteUrl("/gallery"),
    title: `Gallery | ${PROFILE.fullName}`,
    description: `Scrapbook & moodboard desain biru pastel milik ${PROFILE.fullName}.`,
    images: [
      {
        url: absoluteUrl(PROFILE.ogImageUrl),
        width: 512,
        height: 512,
        alt: `Gallery ${PROFILE.fullName}`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `Gallery | ${PROFILE.fullName}`,
    description: `Scrapbook & moodboard desain biru pastel milik ${PROFILE.fullName}.`,
    images: [absoluteUrl(PROFILE.ogImageUrl)],
  },
};

export default function GalleryPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto pt-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
          Scrapbook
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1f3b5c]">
          Galeri & Moodboard Ina
        </h1>
        <p className="text-sm sm:text-base text-[#547596] leading-relaxed">
          Kumpulan snapshot inspirasi, eksperimen warna biru pastel, dan
          potongan desain kecil ala polaroid.
        </p>
      </section>

      {/* Polaroid Tilt Grid */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
        {GALLERY_ITEMS.map((item) => (
          <figure
            key={item.id}
            className={`group bg-white rounded-3xl p-4 pb-6 border border-[#d9ecff] shadow-[0_14px_34px_-16px_rgba(79,148,226,0.28)] transition-all duration-300 ${item.tilt} hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-16px_rgba(79,148,226,0.36)]`}
          >
            {/* Polaroid frame */}
            <div
              className={`relative aspect-[4/3] rounded-2xl bg-gradient-to-br ${item.gradient} soft-grid-pattern flex items-center justify-center overflow-hidden`}
            >
              <span className="w-16 h-16 rounded-2xl bg-white/75 backdrop-blur border border-white flex items-center justify-center text-[#3f84d4] shadow-sm group-hover:scale-105 transition-transform">
                <CloudIcon className="w-8 h-8" />
              </span>
              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/85 text-[11px] font-bold text-[#2f6ba8]">
                {item.label}
              </span>
              <span className="absolute bottom-3 right-3 w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-[#5aa6f2]">
                <HeartIcon className="w-3.5 h-3.5 fill-[#c7e4ff]" />
              </span>
            </div>

            <figcaption className="mt-4 px-1 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-base font-bold text-[#1f3b5c]">
                  {item.title}
                </h2>
                <span className="text-[11px] font-bold text-[#6c92b8]">
                  {item.date}
                </span>
              </div>
              <p className="text-sm text-[#547596] leading-relaxed">
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </section>
    </div>
  );
}
