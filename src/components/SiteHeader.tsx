"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#results", label: "Results" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur supports-backdrop-filter:bg-white/60">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="group inline-flex items-center rounded-xl bg-[#0F0F10] px-2 py-1.5">
          <Image
            src="/adivyon-logo.png"
            alt="Adivyon Digital"
            width={120}
            height={40}
            className="h-8 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-black/70 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-black"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/login"
            className="rounded-full border border-black/10 px-4 py-2 text-black/80 transition-colors hover:border-black/20 hover:text-black"
          >
            Client Login
          </Link>
        </nav>

        <motion.a
          href="#contact"
          className="hidden rounded-full px-4 py-2 text-sm font-medium text-white md:inline-flex gradient-pill shadow-sm shadow-blue-500/10"
          whileHover={{ y: -1 }}
          whileTap={{ y: 0 }}
        >
          Start a Project
        </motion.a>

        <Link
          href="/login"
          className="md:hidden rounded-full border border-black/10 px-4 py-2 text-sm text-black/80"
        >
          Login
        </Link>
      </div>
    </header>
  );
}

