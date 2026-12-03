"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { useStore } from "@/components/store-provider";

export function VideoModal() {
  const { videoOpen, setVideoOpen } = useStore();

  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [videoOpen, setVideoOpen]);

  if (!videoOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center p-4">
      <button
        type="button"
        aria-label="Close video"
        className="absolute inset-0 bg-black/80"
        onClick={() => setVideoOpen(false)}
      />
      <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
        <Image
          src="/images/hero-samurai.jpg"
          alt="Cinematic still of a samurai with a katana"
          fill
          sizes="(min-width: 896px) 896px, 100vw"
          className="object-cover motion-safe:animate-[ken_18s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/30" />
        <button
          type="button"
          aria-label="Close video"
          onClick={() => setVideoOpen(false)}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white hover:bg-black"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#E50920]">
            MaTraders film
          </p>
          <p className="mt-2 font-display text-3xl text-white sm:text-4xl">
            Forged in silence
          </p>
          <p className="mt-2 max-w-lg text-sm text-zinc-300">
            A still from the atelier reel. The collection below is ready when
            you are.
          </p>
        </div>
      </div>
    </div>
  );
}
