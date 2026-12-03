"use client";

import { FormEvent, useState } from "react";
// import { Facebook, Instagram, Youtube } from "lucide-react";
// Import {} from 'react-icons'
import { Logo } from "@/components/logo";
import { useStore } from "@/components/store-provider";
import { FaBeer } from "react-icons/fa";

export function Footer() {
  const { subscribe, subscribed } = useStore();
  const [email, setEmail] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    subscribe(email);
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setEmail("");
  }

  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-white/10 bg-black"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1.4fr_0.8fr] lg:px-8">
        <div>
          <Logo />
          {/* <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-400">
            MOH GALA MOJDIN GHUMMANA WALA WZD GRW, Jinnah Colony, Peer Mitha
            Road, Wazirabad, Wazirabad, 52000, PK
          </p> */}
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Address</h2>
          <p className="mt-1 text-sm text-zinc-400">
            MOH GALA MOJDIN GHUMMANA WALA WZD GRW, Jinnah Colony, Peer Mitha
            Road, Wazirabad, Wazirabad, 52000, PK
          </p>
          <br />
          <h2 className="text-sm font-semibold text-white">Phone Number</h2>
          <p className="mt-1 text-sm text-zinc-400">+92 3110 235174</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Follow us</h2>
          <div className="mt-4 flex gap-2">
            {[
              {
                label: "Facebook",
                icon: FaBeer,
                href: "https://facebook.com",
              },
              { label: "YouTube", icon: FaBeer, href: "https://youtube.com" },
              {
                label: "Instagram",
                icon: FaBeer,
                href: "https://instagram.com",
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-300 transition hover:border-[#E50920] hover:text-white"
              >
                <item.icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-300 transition hover:border-[#E50920] hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-current"
                aria-hidden="true"
              >
                <path d="M14.7 10.3 22.4 1.5h-1.8l-6.7 7.6L8.4 1.5H1.6l8.1 11.5L1.6 22.5h1.8l7.1-8.1 5.7 8.1h6.8l-8.3-12.2Zm-2.5 2.9-0.8-1.2-6.5-9.3h2.8l5.3 7.5.8 1.2 6.8 9.7h-2.8l-5.6-8Z" />
              </svg>
            </a>
          </div>
          <p className="mt-5 text-sm text-zinc-400">
            Contact Email
            <a
              href="mailto:saadsohail098@gmail.com"
              className="mt-1 block text-white hover:text-[#E50920]"
            >
              saadsohail098@gmail.com
            </a>
          </p>
          <p className="mt-5 text-sm text-zinc-400">
            Additional Email
            <a
              href="mailto:saadsohail098@gmail.com"
              className="mt-1 block text-white hover:text-[#E50920]"
            >
              matraders1963@gmail.com
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 MaTraders. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#about" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#about" className="hover:text-white">
              Terms &amp; Conditions
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
