"use client";

import Image from "next/image";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-[#070708] px-4 pb-16 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-white/10 lg:grid-cols-2">
        <div className="relative min-h-72">
          <Image
            src="/images/hero-pagoda.jpg"
            alt="A five-story pagoda lit at night"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/20 lg:bg-gradient-to-r" />
        </div>
        <div className="relative bg-[#101012] px-6 py-10 sm:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#E50920]">
            The atelier
          </p>
          <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">
            Steel with a story
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-300 sm:text-base">
            MaTraders gathers swords, axes, and katanas chosen for balance,
            finish, and presence. Each piece in the vault is listed with a
            collector&apos;s price in PKR, ready to be held, displayed, or
            passed on.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {[
              ["08", "Featured blades"],
              ["04", "Lineages"],
              ["24/7", "Atelier desk"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl text-white">{value}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
