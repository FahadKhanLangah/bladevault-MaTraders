"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Star, X } from "lucide-react";
import Image from "next/image";
import { categoryLabel, discountPercent, formatPkr } from "@/data/products";
import { useStore } from "@/components/store-provider";

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => {
        const amount = Math.min(1, Math.max(0, value - index));
        return (
          <span key={index} className="relative h-3.5 w-3.5">
            <Star className="h-3.5 w-3.5 text-white/15" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${amount * 100}%` }}>
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export function ProductGrid() {
  const { filtered, query, setQuery, category, setCategory, add } = useStore();

  return (
    <section id="blades" className="scroll-mt-24 bg-[#070708] px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-[#E50920] sm:block" />
            <h2 className="font-display text-2xl tracking-[0.16em] text-white sm:text-3xl">
              FEATURED <span className="text-[#E50920]">BLADES</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className="text-sm text-zinc-400 transition hover:text-white"
          >
            View All Products →
          </button>
        </div>

        {category !== "all" || query.trim() ? (
          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-zinc-500">{filtered.length} shown</span>
            {category !== "all" ? (
              <button
                type="button"
                onClick={() => setCategory("all")}
                className="inline-flex items-center gap-1 rounded-full border border-[#E50920]/40 bg-[#E50920]/10 px-3 py-1 text-zinc-100"
              >
                {categoryLabel[category]}
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
            {query.trim() ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-zinc-100"
              >
                “{query.trim()}”
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        ) : null}

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
            <p className="font-display text-2xl text-white">No blades match that search</p>
            <p className="mt-2 text-sm text-zinc-400">Try a product name, or clear the filters.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className="mt-6 h-11 rounded-md bg-[#E50920] px-5 text-sm font-semibold text-white"
            >
              Show the full vault
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {filtered.map((product, index) => (
              <motion.article
                key={product.id}
                id={`product-${product.id}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: (index % 4) * 0.05, duration: 0.4 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121214] shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition hover:-translate-y-1 hover:border-[#E50920]/60"
              >
                <div className="relative h-56 overflow-hidden bg-[#0c0c0e]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className={`object-cover transition duration-700 group-hover:scale-105 ${
                      product.blend === "multiply" ? "mix-blend-multiply" : ""
                    }`}
                    style={{ objectPosition: product.imagePosition }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-md bg-[#E50920] px-2 py-1 text-[11px] font-bold tracking-wide text-white">
                    -{discountPercent(product)}%
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Stars value={product.rating} />
                    <span>
                      {product.rating.toFixed(1)} ({product.reviews})
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg tracking-wide text-white">{product.name}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                    {categoryLabel[product.category]}
                  </p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-semibold text-white">{formatPkr(product.price)}</span>
                    <span className="text-sm text-zinc-500 line-through">
                      {formatPkr(product.originalPrice)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => add(product.id)}
                    className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#E50920] text-sm font-semibold text-white transition hover:bg-[#ff1a32]"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
