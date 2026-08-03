"use client";

import { motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";

const HeroModel = dynamic(() => import("./HeroModel"), {
  ssr: false,
  loading: () => (
    <div
      className="h-[420px] w-full animate-pulse rounded-[2rem] bg-white/[0.03] sm:h-[520px] lg:h-[640px]"
      aria-label="Loading the couture experience"
    />
  ),
});

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const particles = [
  { left: "7%", top: "21%", delay: 0, duration: 7 },
  { left: "19%", top: "78%", delay: 1.5, duration: 9 },
  { left: "39%", top: "12%", delay: 2, duration: 8 },
  { left: "65%", top: "16%", delay: 0.8, duration: 10 },
  { left: "86%", top: "60%", delay: 2.6, duration: 7.5 },
  { left: "74%", top: "85%", delay: 1.1, duration: 9.5 },
];

export default function LuxuryHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative isolate min-h-screen overflow-hidden text-white"
      style={{
        backgroundImage:
          'radial-gradient(circle at 12% 12%, rgba(255,215,0,0.14), transparent 22%), radial-gradient(circle at 88% 18%, rgba(255,255,255,0.08), transparent 24%), linear-gradient(180deg, #090909 0%, #050505 45%, #020202 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-20%] top-[-15%] h-[34rem] w-[34rem] rounded-full bg-[#ffd700]/[0.1] blur-[130px]" />
        <div className="absolute right-[-16%] top-[20%] h-[30rem] w-[30rem] rounded-full bg-amber-600/[0.08] blur-[125px]" />
        <div className="absolute bottom-[-25%] left-[30%] h-[27rem] w-[27rem] rounded-full bg-purple-700/[0.07] blur-[125px]" />

        {particles.map((particle) => (
          <motion.span
            key={`${particle.left}-${particle.top}`}
            className="absolute h-1 w-1 rounded-full bg-[#ffd700] shadow-[0_0_18px_5px_rgba(255,215,0,0.3)]"
            style={{ left: particle.left, top: particle.top }}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, -26, 0],
                    opacity: [0.18, 0.95, 0.18],
                    scale: [0.75, 1.35, 0.75],
                  }
            }
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <header className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6 lg:px-10">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between rounded-[2rem] border border-white/15 bg-black/25 px-5 py-4 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-3xl transition-all duration-500 sm:px-6"
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
            aria-label="CA Fashion & Academy home"
          >
            <img src="/logo.png" alt="CA Fashion & Academy" className="h-20 w-auto object-contain" />

            <span className="hidden font-cinzel text-lg font-semibold tracking-[0.12em] text-white sm:block">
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
              className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 transition hover:border-[#ffd700]/70 hover:text-[#ffd700] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700] sm:inline-flex"
            >
              Login
            </Link>

            <Link
              href="/collection"
              className="rounded-full border border-[#ffd700]/60 bg-[#ffd700] px-5 py-3 text-sm font-semibold text-black shadow-[0_0_30px_rgba(255,215,0,0.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ffe45c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Book Now
            </Link>
          </div>
        </nav>
      </header>

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pb-12 pt-36 sm:px-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8 lg:px-12 lg:pt-28">
        <motion.div
          className="relative z-10 mx-auto max-w-2xl pt-10 text-center lg:pt-0 lg:text-left"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-[#ffd700] opacity-90">
            Welcome
          </p>

          <h1 className="mt-6 max-w-xl font-cinzel text-5xl font-semibold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
            CA Fashion &amp; Academy
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-7 text-white/70 sm:text-xl">
            Luxury Costume Rental • Professional Makeup Courses • Nail Art Training • Fashion Academy
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <Link
              href="/collection"
              className="group inline-flex min-w-[13rem] items-center justify-center gap-3 rounded-full btn-gold px-8 py-4 font-semibold text-black shadow-[0_0_38px_rgba(255,215,0,0.32)] transition duration-300 hover:-translate-y-1 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Collection
            </Link>

            <Link
              href="/services"
              className="inline-flex min-w-[13rem] items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-sm transition duration-300 hover:border-[#ffd700]/70 hover:bg-[#ffd700]/[0.08] hover:text-[#ffe477] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
            >
              Enroll Now
            </Link>

            <Link
              href="#contact"
              className="inline-flex min-w-[13rem] items-center justify-center rounded-full border border-white/10 bg-transparent px-8 py-4 font-semibold text-white/90 transition duration-300 hover:border-[#ffd700]/40 hover:text-[#ffd700] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-12 flex flex-col items-center gap-5 border-t border-white/10 pt-6 text-sm text-white/50 lg:flex-row lg:justify-start lg:items-start">
            <div className="text-center lg:text-left">
              <p className="text-xl font-semibold text-white">500+</p>
              <p>Curated looks</p>
            </div>
            <div className="h-8 w-px bg-white/10 opacity-70" />
            <div className="text-center lg:text-left">
              <p className="text-xl font-semibold text-white">4.9/5</p>
              <p>Client love</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative z-10 mx-auto w-full max-w-xl lg:max-w-none"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
          animate={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [12, 0, 12] }}
          transition={{ delay: 0.12, duration: 6, ease: [0.22, 1, 0.36, 1], repeat: Infinity }}
        >
          <div className="absolute inset-[10%] rounded-full bg-[#ffd700]/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,215,0,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_30%)] pointer-events-none" />
          <div className="absolute left-8 top-12 h-28 w-2 bg-gradient-to-b from-[#ffd700]/55 via-transparent to-transparent blur-2xl opacity-70" />
          <div className="absolute right-8 top-8 h-24 w-1.5 bg-gradient-to-b from-white/50 via-transparent to-transparent blur-2xl opacity-60" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 p-1 shadow-[0_40px_120px_rgba(0,0,0,0.65)]">
            <HeroModel />
          </div>

          <motion.div
            className="absolute bottom-8 left-[-1rem] rounded-2xl border border-white/10 bg-black/50 px-4 py-3 backdrop-blur-xl sm:left-5"
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffd700]">
              Signature craft
            </p>
            <p className="mt-1 text-sm text-white/80">Couture, made memorable</p>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
    </section>
  );
}
