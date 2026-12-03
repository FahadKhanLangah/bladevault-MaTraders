"use client";

import { Gift, Headphones, ShieldCheck, Truck } from "lucide-react";

const benefits = [
  {
    icon: Truck,
    title: "Free Shipping",
    detail: "On orders above Rs. 5,000",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    detail: "Your data is safe",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    detail: "We're here to help",
  },
  {
    icon: Gift,
    title: "Easy Returns",
    detail: "Hassle-free returns",
  },
];

export function Benefits() {
  return (
    <section className="bg-[#070708] px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 rounded-2xl border border-white/10 bg-[#101012] px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {benefits.map((benefit) => (
          <div key={benefit.title} className="flex items-center gap-4 px-2 py-2">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/10 bg-black/40 text-[#E50920]">
              <benefit.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{benefit.title}</p>
              <p className="text-xs text-zinc-400">{benefit.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
