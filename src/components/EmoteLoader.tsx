"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

interface EmoteLoaderProps {
  onReveal: () => void;
}

export function EmoteLoader({ onReveal }: EmoteLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (isDone) return;

    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      onReveal();
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        onComplete: () => {
          document.body.style.overflow = "";
          setIsDone(true);
        },
      });
    }, 3450);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [isDone, onReveal]);

  if (isDone) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading Emote Academy"
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-[radial-gradient(circle_at_50%_42%,#FFF5F8_0%,#FFE8F0_58%,#FFD6E4_100%)]"
    >
      <div className="emote-stage relative z-10">
        <div className="emote-ground-shadow" />

        <img className="logo-layer layer-red-mask" src="/images/emote-logo-cropped.png" alt="" />
        <img className="logo-layer layer-E" src="/images/emote-logo-cropped.png" alt="" />
        <img className="logo-layer layer-m" src="/images/emote-logo-cropped.png" alt="" />
        <img className="logo-layer layer-o" src="/images/emote-logo-cropped.png" alt="" />
        <img className="logo-layer layer-t" src="/images/emote-logo-cropped.png" alt="" />
        <img className="logo-layer layer-mic" src="/images/emote-logo-cropped.png" alt="" />
        <img className="logo-layer layer-e" src="/images/emote-logo-cropped.png" alt="" />
        <img className="logo-layer layer-blue-mask" src="/images/emote-logo-cropped.png" alt="" />
        <img className="logo-layer layer-academy" src="/images/emote-logo-cropped.png" alt="" />
        <img
          className="logo-layer layer-tagline"
          src="/images/emote-logo-cropped.png"
          alt="Emote Academy — Explore More Through Expression"
        />

        <div className="logo-sheen" />
      </div>
    </div>
  );
}
