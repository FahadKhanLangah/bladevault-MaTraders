"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function Promo() {
  return (
    <section className="bg-[#070708] px-4 pb-16 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#E50920]/30">
        <div className="relative min-h-[340px] sm:min-h-[380px]">
          <Image
            src="/images/promo-warrior.jpg"
            alt="Warrior in dark armor holding a katana"
            fill
            sizes="(min-width: 1280px) 1120px, 100vw"
            className="object-cover object-[center_20%] sm:object-[28%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/55 to-black/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_42%,rgba(229,9,32,0.55),transparent_32%)]" />
          <div
            aria-hidden
            className="absolute left-[7%] top-[18%] h-28 w-28 rounded-full bg-[radial-gradient(circle_at_35%_35%,#ffb4b4,#E50920_40%,#4a0610_68%,transparent_70%)] opacity-90 shadow-[0_0_60px_rgba(229,9,32,0.65)] sm:h-40 sm:w-40"
          />
          <div className="relative flex min-h-[340px] items-center justify-end px-6 py-12 sm:min-h-[380px] sm:px-14">
            <div className="max-w-md text-right">
              <h2 className="font-display text-3xl leading-tight text-white sm:text-5xl">
                CRAFTED FOR
                <span className="mt-1 block">
                  THE <span className="text-[#E50920]">LEGEND</span> IN YOU
                </span>
              </h2>
              <a
                href="#shop"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-white/70 px-5 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
              >
                Shop the Collection
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
