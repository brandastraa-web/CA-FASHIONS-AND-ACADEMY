"use client";

import { motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";

const HeroModel = dynamic(() => import("./HeroModel"), {
  ssr: false,
  loading: () => (
    <div
      className="h-[420px] w-full animate-pulse rounded-[2rem] bg-white/[0.03] sm:h-[520px] lg:h-[640px]"
      aria-label="Loading the couture experience"
    />
  ),
});

const offerings = [
  "Luxury Costume Rental",
  "Professional Makeup Courses",
  "Professional Nail Art Classes",
  "Fashion Designing",
];

const particles = [
  { left: "6%", top: "18%", delay: 0, duration: 7 },
  { left: "16%", top: "76%", delay: 1.5, duration: 9 },
  { left: "36%", top: "10%", delay: 2, duration: 8 },
  { left: "60%", top: "14%", delay: 0.8, duration: 10 },
  { left: "90%", top: "22%", delay: 2.6, duration: 7.5 },
  { left: "82%", top: "78%", delay: 1.1, duration: 9.5 },
  { left: "48%", top: "88%", delay: 3, duration: 8.5 },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Mouse parallax effect — subtle translate on the background glow & model frame
  const handleMouseMove = (event: React.MouseEvent) => {
    if (reduceMotion || !sectionRef.current) return;

    const { clientX, clientY } = event;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 2;
    const y = (clientY / innerHeight - 0.5) * 2;

    const glow = sectionRef.current.querySelector<HTMLElement>(
      "[data-parallax-glow]"
    );
    if (glow) {
      glow.style.transform = `translate3d(${x * -18}px, ${y * -14}px, 0)`;
    }
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative isolate min-h-screen overflow-hidden text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at 12% 12%, rgba(255,215,0,0.14), transparent 24%), radial-gradient(circle at 88% 18%, rgba(255,255,255,0.08), transparent 26%), linear-gradient(180deg, #090909 0%, #050505 45%, #020202 100%)",
      }}
      aria-label="CA Fashion & Academy — luxury costume rental and beauty academy"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          data-parallax-glow
          className="absolute left-[-20%] top-[-15%] h-[34rem] w-[34rem] rounded-full bg-[#ffd700]/[0.1] blur-[130px] transition-transform duration-300 ease-out"
        />
        <div className="absolute right-[-16%] top-[20%] h-[30rem] w-[30rem] rounded-full bg-amber-600/[0.08] blur-[125px]" />
        <div className="absolute bottom-[-25%] left-[30%] h-[27rem] w-[27rem] rounded-full bg-purple-700/[0.07] blur-[125px]" />

        {/* Gold particles */}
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

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pb-16 pt-32 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:px-12 lg:pt-24">
        {/* LEFT — Copy */}
        <motion.div
          className="relative z-10 mx-auto max-w-2xl text-center lg:mx-0 lg:text-left"
          variants={reduceMotion ? undefined : container}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
        >
          <motion.p
            variants={reduceMotion ? undefined : item}
            className="inline-flex items-center gap-3 rounded-full border border-[#ffd700]/30 bg-[#ffd700]/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#ffd700] backdrop-blur-sm"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#ffd700] shadow-[0_0_10px_rgba(255,215,0,0.9)]" />
            Welcome to
          </motion.p>

          <motion.h1
            variants={reduceMotion ? undefined : item}
            className="mt-6 font-cinzel text-4xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            CA Fashion
            <span className="block gold-shimmer">&amp; Academy</span>
          </motion.h1>

          <motion.ul
            variants={reduceMotion ? undefined : item}
            className="mt-7 flex flex-col items-center gap-2.5 lg:items-start"
          >
            {offerings.map((offering) => (
              <li
                key={offering}
                className="flex items-center gap-3 text-base text-white/78 sm:text-lg"
              >
                <span className="h-1 w-1 rounded-full bg-[#ffd700] shadow-[0_0_8px_rgba(255,215,0,0.9)]" />
                {offering}
              </li>
            ))}
          </motion.ul>

          <motion.p
            variants={reduceMotion ? undefined : item}
            className="mt-7 max-w-xl text-base leading-7 text-white/55 sm:text-lg"
          >
            Step into a world of couture — curated luxury costumes for
            life&apos;s grandest moments, and professional beauty education
            taught with elegance, craft, and uncompromising detail.
          </motion.p>

          <motion.div
            variants={reduceMotion ? undefined : item}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
          >
            <Link
              href="/collection"
              className="group inline-flex min-w-[13rem] items-center justify-center gap-3 rounded-full btn-gold px-8 py-4 font-semibold text-black shadow-[0_0_38px_rgba(255,215,0,0.32)] transition duration-300 hover:-translate-y-1 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Collection
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>

            <Link
              href="/services"
              className="inline-flex min-w-[13rem] items-center justify-center rounded-full btn-gold-outline px-8 py-4 font-semibold backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
            >
              Enroll Now
            </Link>

            <Link
              href="#contact"
              className="inline-flex min-w-[13rem] items-center justify-center rounded-full border border-white/12 bg-transparent px-8 py-4 font-semibold text-white/85 transition duration-300 hover:-translate-y-1 hover:border-[#ffd700]/50 hover:text-[#ffd700] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
            >
              Contact Us
            </Link>
          </motion.div>

          <motion.div
            variants={reduceMotion ? undefined : item}
            className="mt-12 flex flex-col items-center gap-5 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:justify-center lg:justify-start"
          >
            <div className="text-center lg:text-left">
              <p className="text-xl font-semibold text-white">500+</p>
              <p className="text-xs uppercase tracking-[0.18em]">Curated looks</p>
            </div>
            <div className="hidden h-8 w-px bg-white/10 sm:block" />
            <div className="text-center lg:text-left">
              <p className="text-xl font-semibold text-white">4.9/5</p>
              <p className="text-xs uppercase tracking-[0.18em]">Client love</p>
            </div>
            <div className="hidden h-8 w-px bg-white/10 sm:block" />
            <div className="text-center lg:text-left">
              <p className="text-xl font-semibold text-white">Certified</p>
              <p className="text-xs uppercase tracking-[0.18em]">Trainers</p>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT — 3D Mannequin */}
        <motion.div
          className="relative z-10 mx-auto w-full max-w-xl lg:max-w-none"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.94, y: 16 }
          }
          animate={
            reduceMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: 1, scale: 1, y: [16, 0, 16] }
          }
          transition={{
            delay: 0.2,
            duration: 6,
            ease: [0.22, 1, 0.36, 1],
            repeat: Infinity,
          }}
        >
          {/* Glow backdrop */}
          <div className="absolute inset-[8%] rounded-full bg-[#ffd700]/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,215,0,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_30%)]" />

          {/* Light beam accents */}
          <div className="absolute left-8 top-12 h-28 w-2 bg-gradient-to-b from-[#ffd700]/55 via-transparent to-transparent blur-2xl opacity-70" />
          <div className="absolute right-8 top-8 h-24 w-1.5 bg-gradient-to-b from-white/50 via-transparent to-transparent blur-2xl opacity-60" />

          {/* Frame */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 p-1 shadow-[0_40px_120px_rgba(0,0,0,0.65)] glass-2">
            <div className="pointer-events-none absolute inset-0 z-10 rounded-[2rem] ring-1 ring-inset ring-[#ffd700]/10" />
            <HeroModel />
            {/* smoke overlay for soft cinematic effect */}
            <div className="smoke-layer" aria-hidden="true" />
          </div>

          {/* Floating badge */}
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

      {/* Bottom fade into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
    </section>
  );
}
