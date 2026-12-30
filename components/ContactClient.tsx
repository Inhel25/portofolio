"use client";

import { useState, type FormEvent } from "react";
import {
  CheckIcon,
  CloudIcon,
  CopyIcon,
  GitHubIcon,
  HeartIcon,
  MailIcon,
} from "@/components/Icons";
import { PROFILE } from "@/lib/data";

export default function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(null), 3200);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      showToast("Email berhasil disalin! Yuk ngobrol.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("Gagal menyalin otomatis, silakan salin manual.");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    showToast(`Terima kasih, ${name.trim()}! Pesanmu sudah dicatat (demo).`);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="grid md:grid-cols-12 gap-6 items-start">
      {/* Postcard Contact Form */}
      <div className="md:col-span-7 cute-card rounded-[2rem] p-7 sm:p-9 relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
              Postcard
            </p>
            <h2 className="text-2xl font-bold text-[#1f3b5c] mt-0.5">
              Kirim Surat untuk Ina
            </h2>
          </div>
          <span className="w-12 h-12 rounded-2xl border-2 border-dashed border-[#a9d2ff] bg-[#f2f8ff] flex items-center justify-center text-[#4f94e2]">
            <MailIcon className="w-5 h-5" />
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-[#3f6790]">Namamu</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Mis. Nadia"
                className="w-full px-4 py-2.5 rounded-2xl bg-[#f5faff] border border-[#d6e9ff] text-sm text-[#1f3b5c] placeholder:text-[#8eb0d1] focus:outline-none focus:border-[#4f94e2] focus:bg-white transition-colors"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-[#3f6790]">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kamu@example.com"
                className="w-full px-4 py-2.5 rounded-2xl bg-[#f5faff] border border-[#d6e9ff] text-sm text-[#1f3b5c] placeholder:text-[#8eb0d1] focus:outline-none focus:border-[#4f94e2] focus:bg-white transition-colors"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-[#3f6790]">Pesan</span>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Halo Ina! Aku mau ngobrol soal project / kolaborasi..."
              className="w-full px-4 py-3 rounded-2xl bg-[#f5faff] border border-[#d6e9ff] text-sm text-[#1f3b5c] placeholder:text-[#8eb0d1] focus:outline-none focus:border-[#4f94e2] focus:bg-white transition-colors resize-none"
            />
          </label>

          <button
            type="submit"
            className="squishy-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#4f94e2] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(79,148,226,0.55)] cursor-pointer hover:bg-[#3f84d4]"
          >
            <HeartIcon className="w-4 h-4 fill-white/40" />
            <span>Kirim Pesan</span>
          </button>
        </form>
      </div>

      {/* Right Info Cards */}
      <div className="md:col-span-5 space-y-5">
        <div className="cute-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-[#edf5ff] text-[#4f94e2] flex items-center justify-center">
              <MailIcon className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5b87b4]">
                Email
              </p>
              <p className="text-sm font-bold text-[#1f3b5c]">
                {PROFILE.email}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="squishy-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#edf5ff] text-[#2c66a3] text-xs font-bold border border-[#d6e9ff] cursor-pointer hover:bg-[#dceeff]"
          >
            {copied ? (
              <>
                <CheckIcon className="w-4 h-4" />
                <span>Email Disalin</span>
              </>
            ) : (
              <>
                <CopyIcon className="w-4 h-4" />
                <span>Salin Alamat Email</span>
              </>
            )}
          </button>
        </div>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cute-card cute-card-hover rounded-3xl p-6 flex items-center justify-between gap-4 block"
        >
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-[#4f94e2] text-white flex items-center justify-center shadow-sm">
              <GitHubIcon className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5b87b4]">
                GitHub
              </p>
              <p className="text-base font-bold text-[#1f3b5c]">
                @{PROFILE.handle}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#edf5ff] text-[#2e6aa8] text-xs font-bold">
            Follow
          </span>
        </a>

        <div className="cute-card rounded-3xl p-6 flex items-start gap-3">
          <span className="w-9 h-9 rounded-xl bg-[#edf5ff] text-[#4f94e2] flex items-center justify-center shrink-0">
            <CloudIcon className="w-4 h-4" />
          </span>
          <p className="text-sm text-[#547596] leading-relaxed">
            Selalu senang kenalan dengan teman baru, ngobrol soal desain web
            biru pastel, atau belajar bareng hal baru.
          </p>
        </div>
      </div>

      {/* Cute Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-full bg-[#1f3b5c] text-white text-sm font-semibold shadow-xl border border-[#4f94e2]/40 flex items-center gap-2">
          <CheckIcon className="w-4 h-4 text-[#8ec5fc]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
