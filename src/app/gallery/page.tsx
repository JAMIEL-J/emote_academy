"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHeader } from "@/components/InnerPageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GALLERY_ALL_IMAGES } from "@/data/programsData";

const FRAME_STYLES = [
  "border-2 border-dashed border-[#F23D75]",
  "border-2 border-[#FFB800]",
  "border-2 border-dashed border-[#1CA7C9]",
  "border-2 border-dashed border-[#7BC950]",
  "border-2 border-[#F23D75]",
];

export default function GalleryPage() {
  const [activeImg, setActiveImg] = useState<string | null>(null);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar />

      <InnerPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        emoji="📸"
        title="Happy Moments"
        subtitle="Smiles, stage performances, workshops, and learning in action at Emote Academy."
      />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ALL_IMAGES.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveImg(src)}
              className={`group overflow-hidden rounded-3xl ${FRAME_STYLES[idx % FRAME_STYLES.length]} bg-[#FFF8EE] p-2.5 text-left transition hover:scale-[1.02] cursor-pointer`}
            >
              <img
                src={src}
                alt={`Emote Academy gallery moment ${idx + 1}`}
                className="h-64 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </main>

      {/* Lightbox Modal */}
      {activeImg && (
        <div
          onClick={() => setActiveImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div className="relative max-h-[90vh] max-w-4xl">
            <img
              src={activeImg}
              alt="Enlarged gallery view"
              className="max-h-[85vh] w-auto rounded-3xl border-4 border-white object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setActiveImg(null)}
              className="absolute -top-4 -right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#F23D75] text-sm font-bold text-white shadow-lg cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 54" preserveAspectRatio="none" className="h-8 w-full sm:h-12">
          <path
            d="M0,24 C60,48 120,0 180,24 C240,48 300,0 360,24 C420,48 480,0 540,24 C600,48 660,0 720,24 C780,48 840,0 900,24 C960,48 1020,0 1080,24 C1140,48 1200,0 1260,24 C1320,48 1380,0 1440,24 L1440,54 L0,54 Z"
            fill="#FFF8EE"
          />
        </svg>
      </div>

      <SiteFooter />
    </div>
  );
}
