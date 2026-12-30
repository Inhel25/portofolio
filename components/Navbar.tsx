"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloudIcon, GitHubIcon } from "@/components/Icons";
import ThemeToggle from "@/components/ThemeToggle";
import { PROFILE } from "@/lib/data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      <nav className="max-w-4xl mx-auto rounded-full bg-white/80 backdrop-blur-xl border border-[#d6e9ff] shadow-[0_10px_30px_-14px_rgba(79,148,226,0.28)] px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
          onClick={() => setOpen(false)}
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#cfe8ff] to-[#8cc4ff] text-[#1f4d7d] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <CloudIcon className="w-4 h-4" />
          </span>
          <span
            className="text-lg text-[#2c66a3] tracking-wide"
            style={{ fontFamily: "var(--font-pacifico)" }}
          >
            Ina Helan
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                    active
                      ? "bg-[#e3f1ff] text-[#2863a3] shadow-[inset_0_0_0_1px_#b9dcff]"
                      : "text-[#517294] hover:text-[#2863a3] hover:bg-[#f0f7ff]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Inhel25"
            className="squishy-btn hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4f94e2] text-white text-xs font-bold shadow-[0_6px_16px_-6px_rgba(79,148,226,0.55)] hover:bg-[#3f84d4]"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>@{PROFILE.handle}</span>
          </a>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden w-9 h-9 rounded-full bg-[#edf5ff] text-[#2c66a3] flex items-center justify-center border border-[#d6e9ff]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              className="w-4 h-4"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden max-w-4xl mx-auto mt-2 rounded-3xl bg-white/95 backdrop-blur-xl border border-[#d6e9ff] shadow-[0_16px_36px_-14px_rgba(79,148,226,0.3)] p-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#e3f1ff] text-[#2863a3]"
                    : "text-[#517294] hover:bg-[#f0f7ff]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-1 px-4 py-2.5 rounded-2xl bg-[#4f94e2] text-white text-sm font-bold flex items-center justify-center gap-2"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>GitHub @{PROFILE.handle}</span>
          </a>
        </div>
      )}
    </header>
  );
}
