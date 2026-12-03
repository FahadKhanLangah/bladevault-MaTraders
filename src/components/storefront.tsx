"use client";

import { About } from "@/components/about";
import { Benefits } from "@/components/benefits";
import { CartDrawer } from "@/components/cart-drawer";
import { Categories } from "@/components/categories";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { ProductGrid } from "@/components/product-grid";
import { Promo } from "@/components/promo";
import { SearchDialog } from "@/components/search-dialog";
import { StoreProvider, useStore } from "@/components/store-provider";
import { VideoModal } from "@/components/video-modal";

function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 rounded-full border border-white/10 bg-black/90 px-4 py-2 text-sm text-white shadow-xl">
      {toast}
    </div>
  );
}

function Shell() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <ProductGrid />
        <Benefits />
        <Promo />
        <About />
      </main>
      <Footer />
      <CartDrawer />
      <SearchDialog />
      <VideoModal />
      <Toast />
    </>
  );
}

export function Storefront() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
