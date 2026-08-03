"use client";

import { motion, useReducedMotion } from "framer-motion";

const promises = [
  {
    number: "01",
    title: "Curated with intention",
    description:
      "Every piece is selected for exceptional presence, quality, and unforgettable detail.",
    symbol: "✦",
  },
  {
    number: "02",
    title: "Luxury you can trust",
    description:
      "Thoughtfully maintained costumes, transparent booking, and a refined experience from discovery to return.",
    symbol: "◈",
  },
  {
    number: "03",
    title: "Effortless from start to finish",
    description:
      "Find your look, reserve your dates, and step into your moment with complete confidence.",
    symbol: "→",
  },
];

export default function WhyAstra() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
      aria-labelledby="why-astra-heading"
    >
      <div className="pointer-events-none absolute left-[-10rem] top-1/3 h-96 w-96 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
              The CA Fashion & Academy standard
            </p>

            <h2
              id="why-astra-heading"
              className="mt-4 max-w-md font-serif text-4xl leading-tight sm:text-5xl"
            >
              Luxury is how it feels.
            </h2>

            <p className="mt-6 max-w-md leading-7 text-white/55">
              Beyond an exceptional wardrobe, we make every part of getting
              dressed for something special feel considered and calm.
            </p>
          </motion.div>

          <div className="grid gap-4">
            {promises.map((promise, index) => (
              <motion.article
                key={promise.number}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-sm transition hover:border-[#ffd700]/40 sm:p-7"
                initial={reduceMotion ? false : { opacity: 0, x: 26 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                whileHover={reduceMotion ? undefined : { x: 7 }}
              >
                <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-[#ffd700]/[0.08] blur-3xl transition group-hover:bg-[#ffd700]/[0.15]" />

                <div className="relative flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#ffd700]/25 bg-[#ffd700]/[0.07] text-xl text-[#ffd700]">
                    {promise.symbol}
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <p className="text-xs font-semibold tracking-[0.18em] text-[#ffd700]">
                        {promise.number}
                      </p>
                      <div className="h-px w-8 bg-[#ffd700]/30" />
                    </div>

                    <h3 className="mt-2 text-xl font-semibold text-white">
                      {promise.title}
                    </h3>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-white/55">
                      {promise.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
