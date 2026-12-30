import type { Metadata, Viewport } from "next";
import { Pacifico, Quicksand } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PROFILE } from "@/lib/data";
import { SITE_URL, absoluteUrl } from "@/lib/site";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: ["400"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e0f4ff" },
    { media: "(prefers-color-scheme: dark)", color: "#1f3354" },
  ],
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.fullName} — Portfolio`,
    template: `%s | ${PROFILE.fullName}`,
  },
  description:
    "Portfolio pribadi Kristina Ina Helan (@Inhel25), mahasiswi D4 Manajemen Informatika Universitas Negeri Surabaya (UNESA). Menampilkan profil, proyek web, eksplorasi UI biru pastel, dan kontak.",
  keywords: [
    "Kristina Ina Helan",
    "Ina Helan",
    "Inhel25",
    "Portfolio",
    "D4 Manajemen Informatika",
    "UNESA",
    "Universitas Negeri Surabaya",
    "Frontend Developer",
    "Web Portfolio",
    "Next.js",
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.githubUrl }],
  creator: PROFILE.fullName,
  publisher: PROFILE.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: `${PROFILE.fullName} — Portfolio`,
    title: `${PROFILE.fullName} — Portfolio`,
    description:
      "Portfolio pribadi Kristina Ina Helan (@Inhel25), mahasiswi D4 Manajemen Informatika Universitas Negeri Surabaya (UNESA).",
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
    description:
      "Portfolio pribadi Kristina Ina Helan (@Inhel25), mahasiswi D4 Manajemen Informatika Universitas Negeri Surabaya (UNESA).",
    images: [absoluteUrl(PROFILE.ogImageUrl)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="inablue"
      suppressHydrationWarning
      className={`${quicksand.variable} ${pacifico.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('ina-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'inadark':'inablue';}document.documentElement.setAttribute('data-theme',t);}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans text-[#1f3b5c]">
        <Navbar />
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
