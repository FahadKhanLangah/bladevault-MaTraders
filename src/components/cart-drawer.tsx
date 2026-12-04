"use client";

import { Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { formatUsd, products } from "@/data/products";
import { useStore } from "@/components/store-provider";

export function CartDrawer() {
  const { cartOpen, setCartOpen, cart, setQty, remove, subtotal } = useStore();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, setCartOpen]);

  const WHATSAPP_NUMBER = "923110235174";

  const handleWhatsAppCheckout = (cartItems: { id: string; qty: number }[]) => {
    const lines: string[] = [];
    let total = 0;

    for (const { id, qty } of cartItems) {
      if (qty <= 0) continue;

      const product = products.find((p) => p.id === id);
      if (!product) {
        alert(
          "An item in your cart is no longer available. Please update your cart.",
        );
        return;
      }

      const subtotal = product.price * qty;
      total += subtotal;

      lines.push(
        `${lines.length + 1}. ${product.name}\n` +
          `   ${qty} x ${formatUsd(product.price)} = ${formatUsd(subtotal)}`,
      );
    }

    if (lines.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const message = [
      "Hi, I want to buy these products:",
      "",
      ...lines,
      "",
      `Total: ${formatUsd(total)}`,
      "",
      "Please confirm availability and delivery details.",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        aria-label="Close cart"
        className="absolute inset-0 bg-black/70"
        onClick={() => setCartOpen(false)}
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-white/10 bg-[#0c0c0e] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="font-display text-xl tracking-wide text-white">
            Your Cart
          </h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={() => setCartOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {cart.length === 0 ? (
            <p className="text-sm text-zinc-400">
              The vault is empty. Choose a blade to begin.
            </p>
          ) : (
            cart.map((line) => {
              const product = products.find((item) => item.id === line.id);
              if (!product) return null;
              return (
                <div
                  key={line.id}
                  className="flex gap-3 border-b border-white/10 pb-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#161618]">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="80px"
                      className={`object-cover ${product.blend === "multiply" ? "mix-blend-multiply" : ""}`}
                      style={{ objectPosition: product.imagePosition }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-white">{product.name}</p>
                      <button
                        type="button"
                        onClick={() => remove(line.id)}
                        className="text-xs text-zinc-500 hover:text-white"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-1 text-sm text-zinc-300">
                      {formatUsd(product.price)}
                    </p>
                    <div className="mt-3 inline-flex items-center rounded-md border border-white/15">
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name} quantity`}
                        onClick={() => setQty(line.id, line.qty - 1)}
                        className="grid h-8 w-8 place-items-center hover:bg-white/10"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${product.name} quantity`}
                        onClick={() => setQty(line.id, line.qty + 1)}
                        className="grid h-8 w-8 place-items-center hover:bg-white/10"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <div className="border-t border-white/10 px-5 py-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400">Subtotal</span>
            <span className="text-lg font-semibold text-white">
              {formatUsd(subtotal)}
            </span>
          </div>
          <p className="mt-2 text-xs leading-5 text-zinc-500">
            This preview vault keeps your selection on this device. It does not
            take payment.
          </p>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="mt-4 h-11 w-full rounded-md bg-[#E50920] text-sm font-semibold text-white hover:bg-[#ff1a32]"
          >
            Continue browsing
          </button>
          {/* Add here the whatsapp integration button continue to whatsapp */}
          <button
            type="button"
            onClick={() => handleWhatsAppCheckout(cart)}
            className="mt-4 h-11 w-full rounded-md bg-green-500 text-sm font-semibold text-white hover:bg-green-600"
          >
            Continue to WhatsApp
          </button>
        </div>
      </aside>
    </div>
  );
}
