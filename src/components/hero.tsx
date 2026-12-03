"use client";

import { motion } from "framer-motion";
import { Play, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useStore } from "@/components/store-provider";

export function Hero() {
  const { setVideoOpen } = useStore();

  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden">
      <Image
        src="/images/hero-samurai.jpg"
        alt="Samurai holding a drawn katana against a dark sky"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[68%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-black/40" />
      <div
        aria-hidden
        className="absolute -right-10 top-16 h-72 w-72 rounded-full bg-[#E50920]/50 blur-3xl sm:right-[8%] sm:top-10 sm:h-96 sm:w-96"
      />
      <div
        aria-hidden
        className="absolute right-[12%] top-16 hidden h-44 w-44 rounded-full bg-[radial-gradient(circle_at_35%_35%,#ff6b6b,#b00618_42%,#3a050c_70%,transparent_72%)] opacity-80 shadow-[0_0_80px_rgba(229,9,32,0.55)] lg:block"
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl items-center px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-xl"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.42em] text-zinc-300 sm:text-xs">
            Premium swords &amp; axes
          </p>
          <h1 className="mt-4 font-display text-[2.7rem] font-semibold leading-[0.92] text-white sm:text-6xl lg:text-7xl">
            LEGENDARY
            <span className="mt-1 block text-[#E50920]">BLADES</span>
            <span className="mt-1 block text-[1.7rem] sm:text-4xl lg:text-5xl">
              FOR TRUE <span className="text-[#E50920]">WARRIORS</span>
            </span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-zinc-300 sm:text-base">
            Explore our premium collection of swords and axes, crafted for collectors,
            enthusiasts and warriors at heart.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#shop"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-[#E50920] px-5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(229,9,32,0.35)] transition hover:bg-[#ff1a32]"
            >
              <ShoppingCart className="h-4 w-4" />
              Explore Collection
            </a>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="inline-flex h-12 items-center gap-2 rounded-md border border-white/25 bg-black/30 px-5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/60 hover:bg-white/10"
            >
              <Play className="h-4 w-4 fill-white" />
              Watch Video
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
