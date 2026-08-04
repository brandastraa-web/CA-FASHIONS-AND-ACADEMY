"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const categories = [
  {
    name: "Bridal",
    description: "Heirloom moments, beautifully worn.",
    position: "0% center",
  },
  {
    name: "Reception",
    description: "After-dark elegance with a modern edge.",
    position: "20% center",
  },
  {
    name: "Traditional",
    description: "Craft, colour, and timeless ceremony.",
    position: "40% center",
  },
  {
    name: "Party Wear",
    description: "Made for the room to remember.",
    position: "60% center",
  },
  {
    name: "Kids",
    description: "Little looks with grand character.",
    position: "80% center",
  },
  {
    name: "Premium",
    description: "The rare, dramatic, unforgettable.",
    position: "100% center",
  },
  {
    name: "Blazers",
    description: "Sharp, tailored, and unmistakably powerful.",
    position: "17% center",
  },
  {
    name: "Sherwani",
    description: "Regal groom-wear with timeless grandeur.",
    position: "33% center",
  },
];

export default function CategoryShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[#070707] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
      aria-labelledby="categories-heading"
    >
      <div className="pointer-events-none absolute right-[-10rem] top-20 h-96 w-96 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
            Curated by occasion
          </p>

          <h2
            id="categories-heading"
            className="mt-4 font-serif text-4xl leading-tight sm:text-5xl"
          >
            Find the look that finds you.
          </h2>

          <p className="mt-5 leading-7 text-white/55">
            Every chapter calls for a different kind of presence. Explore
            collections selected for the moment in front of you.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              className="group [perspective:1200px]"
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
            >
              <Link
                href="/collection"
                className="block rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700] focus-visible:ring-offset-4 focus-visible:ring-offset-[#070707]"
              >
                <motion.article
                  className="relative min-h-80 overflow-hidden rounded-[1.5rem] border border-white/10 bg-zinc-950 p-6 shadow-[0_20px_65px_rgba(0,0,0,0.35)]"
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -9,
                          rotateX: 3,
                          rotateY: -3,
                        }
                  }
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <div
                    className="absolute inset-0 scale-105 transition duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage:
                        "url('/images/category-editorial.png')",
                      backgroundPosition: category.position,
                      backgroundSize: "600% 100%",
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/5" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,215,0,0.18),transparent_48%)] opacity-0 transition duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-0 rounded-[1.5rem] border border-transparent transition duration-500 group-hover:border-[#ffd700]/55" />

                  <div className="relative z-10 flex h-full min-h-68 flex-col justify-end">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffe477]">
                      Explore
                    </p>

                    <h3 className="mt-2 font-serif text-4xl text-white">
                      {category.name}
                    </h3>

                    <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">
                      {category.description}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-[#ffd700]">
                      View collection <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </motion.article>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
