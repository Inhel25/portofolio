import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";
import { PROFILE } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Hubungi ${PROFILE.fullName} (@${PROFILE.handle}) untuk diskusi, kolaborasi proyek web, atau menyapa.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: absoluteUrl("/contact"),
    title: `Contact | ${PROFILE.fullName}`,
    description: `Hubungi ${PROFILE.fullName} (@${PROFILE.handle}) lewat email atau GitHub.`,
    images: [
      {
        url: absoluteUrl(PROFILE.ogImageUrl),
        width: 512,
        height: 512,
        alt: `Contact ${PROFILE.fullName}`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `Contact | ${PROFILE.fullName}`,
    description: `Hubungi ${PROFILE.fullName} (@${PROFILE.handle}) lewat email atau GitHub.`,
    images: [absoluteUrl(PROFILE.ogImageUrl)],
  },
};

export default function ContactPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto pt-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
          Contact
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1f3b5c]">
          Hubungi{" "}
          <span
            className="text-[#3579c2] font-normal"
            style={{ fontFamily: "var(--font-pacifico)" }}
          >
            Kristina Ina Helan
          </span>
        </h1>
        <p className="text-sm sm:text-base text-[#547596] leading-relaxed">
          Terbuka untuk diskusi, kolaborasi proyek web, atau sekadar menyapa
          dan berkenalan.
        </p>
      </section>

      <ContactClient />
    </div>
  );
}
