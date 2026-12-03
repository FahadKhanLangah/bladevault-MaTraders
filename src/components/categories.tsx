"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { categories, type CategoryId } from "@/data/products";
import { useStore } from "@/components/store-provider";

export function Categories() {
  const { category, setCategory, setQuery } = useStore();

  function choose(id: CategoryId) {
    setQuery("");
    setCategory(category === id ? "all" : id);
    document.getElementById("blades")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="shop" className="scroll-mt-24 bg-[#070708] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#E50920] sm:w-24" />
            <h2 className="font-display text-2xl tracking-[0.18em] text-[#E50920] sm:text-3xl">
              OUR COLLECTION
            </h2>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#E50920] sm:w-24" />
          </div>
          <p className="mt-3 text-sm text-zinc-400">Premium craftsmanship. Timeless designs.</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((item, index) => {
            const active = category === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => choose(item.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
                className={`group overflow-hidden rounded-2xl border bg-[#101012] text-left shadow-[0_20px_50px_rgba(0,0,0,0.35)] transition ${
                  active
                    ? "border-[#E50920] shadow-[0_0_0_1px_rgba(229,9,32,0.4)]"
                    : "border-white/10 hover:-translate-y-1 hover:border-[#E50920]/70"
                }`}
              >
                <div className="relative h-52 overflow-hidden sm:h-56">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                    style={{ objectPosition: item.imagePosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/20" />
                </div>
                <div className="flex items-center justify-between px-4 py-4">
                  <span className="font-display text-lg tracking-wide text-white">{item.name}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-zinc-400 transition group-hover:text-[#E50920]">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
