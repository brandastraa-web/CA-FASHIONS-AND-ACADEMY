"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function ServiceNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-10">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-5 py-3.5 backdrop-blur-xl transition-all duration-500 sm:px-6 ${
          scrolled
            ? "border-[#ffd700]/25 bg-black/70 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
            : "border-white/10 bg-black/35"
        }`}
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
          aria-label="CA Fashion & Academy home"
        >
          <img src="/logo.png" alt="CA Fashion & Academy" className="h-9 w-auto" />

          <span className="font-cinzel text-xl font-semibold tracking-[0.12em] text-white sm:text-2xl">
            CA Fashion <span className="text-[#ffd700]">&amp; Academy</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-[#ffd700] focus-visible:outline-none focus-visible:text-[#ffd700]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-white/80 transition hover:text-[#ffd700] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700] sm:inline-flex"
          >
            Login
          </Link>

          <Link
            href="/services"
            className="rounded-lg border border-[#ffd700]/70 bg-[#ffd700] px-4 py-2.5 text-sm font-semibold text-black shadow-[0_0_28px_rgba(255,215,0,0.28)] transition hover:-translate-y-0.5 hover:bg-[#ffe45c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-5"
          >
            Book Now
          </Link>
        </div>
      </nav>
    </header>
  );
}
