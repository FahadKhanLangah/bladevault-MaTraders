"use client";

import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { useStore } from "@/components/store-provider";

const links = [
  { href: "#top", id: "top", label: "Home" },
  { href: "#shop", id: "shop", label: "Shop" },
  { href: "#about", id: "about", label: "About" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export function Navbar() {
  const { count, setCartOpen, setSearchOpen, menuOpen, setMenuOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = links
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled || menuOpen
          ? "border-b border-white/10 bg-black/80 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo compact />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((link) => {
            const current = active === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`rounded-md px-4 py-1.5 text-sm font-medium transition ${
                  current
                    ? "bg-[#E50920] text-white shadow-[0_8px_24px_rgba(229,9,32,0.35)]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            aria-label="Search products"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
            className="grid h-10 w-10 place-items-center rounded-full text-zinc-200 transition hover:bg-white/10 hover:text-white"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            aria-label={`Open cart, ${count} items`}
            onClick={() => {
              setMenuOpen(false);
              setCartOpen(true);
            }}
            className="relative grid h-10 w-10 place-items-center rounded-full text-zinc-200 transition hover:bg-white/10 hover:text-white"
          >
            <ShoppingCart className="h-[18px] w-[18px]" />
            <span className="absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-[#E50920] px-1 text-[10px] font-semibold leading-4 text-white">
              {count}
            </span>
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-zinc-200 hover:bg-white/10 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav className="border-t border-white/10 px-4 py-3 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-3 text-sm font-medium ${
                  active === link.id ? "bg-[#E50920] text-white" : "text-zinc-200 hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
