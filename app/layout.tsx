import type { Metadata } from "next";
import { Pacifico, Quicksand } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

export const metadata: Metadata = {
  title: "Kristina Ina Helan — Portfolio",
  description:
    "Portfolio pribadi Kristina Ina Helan (@Inhel25), mahasiswi D4 Manajemen Informatika Universitas Negeri Surabaya (UNESA).",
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
