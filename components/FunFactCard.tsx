"use client";

import { useState } from "react";
import { CloudIcon, HeartIcon } from "@/components/Icons";

export default function FunFactCard({
  front,
  back,
}: {
  front: string;
  back: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((prev) => !prev)}
      className={`text-left w-full rounded-3xl p-5 border transition-all duration-300 cursor-pointer ${
        flipped
          ? "bg-gradient-to-br from-[#e2f1ff] to-[#c7e4ff] border-[#a9d2ff] shadow-[0_14px_30px_-14px_rgba(79,148,226,0.35)]"
          : "cute-card hover:border-[#a9d2ff]"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="w-8 h-8 rounded-full bg-white/80 text-[#4f94e2] flex items-center justify-center border border-[#d6e9ff]">
          {flipped ? (
            <HeartIcon className="w-4 h-4 fill-[#b9dcff]" />
          ) : (
            <CloudIcon className="w-4 h-4" />
          )}
        </span>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#5b87b4]">
          {flipped ? "Jawaban" : "Klik buat balik"}
        </span>
      </div>
      <p className="text-sm font-bold text-[#1f3b5c] leading-relaxed">
        {flipped ? back : front}
      </p>
    </button>
  );
}
