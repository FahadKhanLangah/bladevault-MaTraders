"use client";

import { Search, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useStore } from "@/components/store-provider";

export function SearchDialog() {
  const { searchOpen, setSearchOpen, query, setQuery, filtered } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen, setSearchOpen]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        aria-label="Close search"
        className="absolute inset-0 bg-black/75"
        onClick={() => setSearchOpen(false)}
      />
      <div className="relative mx-auto mt-24 w-[min(640px,calc(100%-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-[#101012] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 px-4">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search blades by name"
            className="h-14 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <ul className="max-h-80 overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-sm text-zinc-400">No products match “{query}”.</li>
          ) : (
            filtered.map((product) => (
              <li key={product.id}>
                <a
                  href={`#product-${product.id}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-sm hover:bg-white/5"
                >
                  <span className="text-white">{product.name}</span>
                  <span className="text-zinc-500">View</span>
                </a>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
