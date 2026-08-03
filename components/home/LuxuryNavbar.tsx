"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "Categories", href: "/#categories" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function LuxuryNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8"
    >
      <nav
        aria-label="Primary navigation"
        className={`relative mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-2xl transition-all duration-500 sm:px-6 ${
          scrolled
            ? "border-[#ffd700]/25 bg-black/70 shadow-[0_18px_60px_rgba(0,0,0,0.6)]"
            : "border-white/10 bg-black/25"
        }`}
      >
        {/* Gold top hairline */}
        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#ffd700]/60 to-transparent" />

        {/* Brand */}
        <Link
          href="/"
          className="group relative z-10 flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
          aria-label="CA Fashion & Academy home"
        >
          <img
            src="/logo.png"
            alt="CA Fashion & Academy logo"
            className="h-[70px] w-auto object-contain transition-transform duration-500 group-hover:scale-105"
          />
          <span className="hidden flex-col sm:flex">
            <span className="font-cinzel text-lg font-semibold leading-tight tracking-[0.12em] text-white">
              CA Fashion <span className="text-[#ffd700]">&amp; Academy</span>
            </span>
            <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.34em] text-white/45">
              Luxury • Couture • Academy
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group relative rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:text-[#ffd700] focus-visible:outline-none focus-visible:text-[#ffd700]"
            >
              {link.label}
              <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-[#ffd700] to-transparent transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="relative z-10 flex items-center gap-2.5">
          <Link
            href="/login"
            className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 transition hover:border-[#ffd700]/70 hover:text-[#ffd700] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700] sm:inline-flex"
          >
            Login
          </Link>

          <Link
            href="/collection"
            className="hidden rounded-full border border-[#ffd700]/70 bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#d4af37] px-5 py-2.5 text-sm font-semibold text-black shadow-[0_0_28px_rgba(255,215,0,0.3)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(255,215,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:inline-flex"
          >
            Book Now
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-[#ffd700]/60 lg:hidden"
          >
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-0.5 w-full rounded bg-current transition-transform duration-300 ${
                  mobileOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 rounded bg-current transition-opacity duration-300 ${
                  mobileOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`h-0.5 w-full rounded bg-current transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#ffd700]/20 bg-black/85 p-4 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-white/80 transition hover:bg-white/5 hover:text-[#ffd700]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-4">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center text-sm font-semibold text-white transition hover:text-[#ffd700]"
              >
                Login
              </Link>
              <Link
                href="/collection"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#d4af37] px-4 py-3 text-center text-sm font-semibold text-black"
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
