import Link from "next/link";
import { CloudIcon, GitHubIcon, HeartIcon } from "@/components/Icons";
import { PROFILE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative mt-auto pt-6">
      {/* Soft pastel wave divider */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 80"
          className="w-full h-12 sm:h-16 fill-[#e8f3ff]"
          preserveAspectRatio="none"
        >
          <path d="M0,48 C240,8 480,76 720,40 C960,4 1200,68 1440,32 L1440,80 L0,80 Z" />
        </svg>
      </div>

      <div className="bg-[#e8f3ff] pb-10 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-[#386694]">
            <span className="w-8 h-8 rounded-full bg-white text-[#4f94e2] flex items-center justify-center shadow-sm border border-[#d6e9ff]">
              <CloudIcon className="w-4 h-4" />
            </span>
            <p className="text-sm font-medium flex items-center gap-1.5">
              <span>Dibuat dengan</span>
              <HeartIcon className="w-4 h-4 text-[#5ca2ed] fill-[#b9dcff]" />
              <span>oleh</span>
              <span
                className="text-base text-[#2b629e]"
                style={{ fontFamily: "var(--font-pacifico)" }}
              >
                {PROFILE.name}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm font-semibold text-[#4e7399]">
            <Link
              href="/about"
              className="hover:text-[#2b629e] transition-colors"
            >
              About
            </Link>
            <span className="text-[#b5d6f7]">•</span>
            <Link
              href="/projects"
              className="hover:text-[#2b629e] transition-colors"
            >
              Projects
            </Link>
            <span className="text-[#b5d6f7]">•</span>
            <Link
              href="/contact"
              className="hover:text-[#2b629e] transition-colors"
            >
              Contact
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="squishy-btn ml-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#2b629e] border border-[#cde3fc] shadow-sm text-xs font-bold"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>@{PROFILE.handle}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
