"use client";

import { motion, useReducedMotion } from "framer-motion";

const reasons = [
  {
    title: "Certified Trainers",
    icon: "✦",
    description:
      "Learn from experienced, certified professionals who have mastered the art of beauty and fashion.",
  },
  {
    title: "Premium Costumes",
    icon: "◈",
    description:
      "A curated collection of luxury couture, meticulously maintained and ready for your grandest moments.",
  },
  {
    title: "Affordable Pricing",
    icon: "❖",
    description:
      "World-class luxury and career-ready education at prices designed to be accessible to everyone.",
  },
  {
    title: "Professional Certification",
    icon: "▣",
    description:
      "Earn recognised certifications that open doors to salons, studios, and freelance careers.",
  },
  {
    title: "100% Practical Classes",
    icon: "✧",
    description:
      "Hands-on, real-world training from day one — you build confidence through practice, not just theory.",
  },
];

export default function WhyChooseUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-[#070707] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
      aria-labelledby="why-choose-heading"
    >
      <div className="pointer-events-none absolute right-[-10rem] top-20 h-96 w-96 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-8rem] left-[-8rem] h-96 w-96 rounded-full bg-amber-600/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
            The CA Fashion &amp; Academy difference
          </p>

          <h2
            id="why-choose-heading"
            className="mt-4 font-cinzel text-4xl leading-tight sm:text-5xl"
          >
            Why choose
            <span className="block bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#bc8421] bg-clip-text text-transparent">
              us.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-white/55">
            Every detail considered — from the couture we curate to the careers
            we build.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <motion.article
              key={reason.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm transition-colors duration-500 hover:border-[#ffd700]/50"
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -7 }}
            >
              <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full bg-[#ffd700]/[0.08] blur-3xl transition group-hover:bg-[#ffd700]/[0.16]" />
              <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition duration-500 group-hover:border-[#ffd700]/50 group-hover:shadow-[inset_0_0_40px_rgba(255,215,0,0.08)]" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#ffd700]/25 bg-gradient-to-br from-[#ffd700]/[0.14] to-[#ffd700]/[0.03] text-2xl text-[#ffd700] shadow-[0_0_26px_rgba(255,215,0,0.12)]">
                  {reason.icon}
                </div>

                <h3 className="mt-6 font-cinzel text-2xl leading-snug text-white">
                  {reason.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/55">
                  {reason.description}
                </p>
              </div>
            </motion.article>
          ))}

          {/* CTA card to fill the grid (6th slot) */}
          <motion.div
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ffd700]/30 bg-gradient-to-br from-[#ffd700]/[0.12] via-[#ffd700]/[0.04] to-transparent p-7 backdrop-blur-sm transition-colors duration-500 hover:border-[#ffd700]/60"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            whileHover={reduceMotion ? undefined : { y: -7 }}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#ffd700]/[0.15] blur-3xl" />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffd700]">
                Your journey
              </p>
              <h3 className="mt-4 font-cinzel text-3xl leading-tight text-white">
                Begin your
                <span className="block">luxury story.</span>
              </h3>
              <p className="mt-4 text-sm leading-6 text-white/60">
                Book a costume or enroll in a course today — and experience the
                CA Fashion &amp; Academy standard.
              </p>
            </div>

            <div className="relative mt-6 flex gap-3">
              <a
                href="/collection"
                className="rounded-xl bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#d4af37] px-5 py-3 text-sm font-semibold text-black transition hover:brightness-105"
              >
                Browse
              </a>
              <a
                href="/services"
                className="rounded-xl border border-[#ffd700]/40 bg-[#ffd700]/[0.06] px-5 py-3 text-sm font-semibold text-[#ffe477] transition hover:border-[#ffd700] hover:bg-[#ffd700]/[0.14]"
              >
                Enroll
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
