"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import LuxuryNavbar from "@/components/home/LuxuryNavbar";
import LuxuryFooter from "@/components/home/LuxuryFooter";

type Costume = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

export default function CollectionPage() {
  const [costumes, setCostumes] = useState<Costume[]>([]);
  const [loading, setLoading] = useState(true);
  const reduceMotion = useReducedMotion();

async function loadCostumes() {
    try {
      const res = await fetch("/api/costumes");
      const data = await res.json();
      setCostumes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCostumes();
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">
      <LuxuryNavbar />

      <section className="relative overflow-hidden bg-[#050505] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-12 lg:pb-32 lg:pt-44">
        <div className="pointer-events-none absolute left-1/2 top-10 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-[#ffd700]/[0.07] blur-[130px]" />
        <div className="pointer-events-none absolute bottom-20 right-[-10rem] h-96 w-96 rounded-full bg-amber-600/[0.05] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            className="mx-auto max-w-2xl text-center"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
              The full edit
            </p>
            <h1 className="mt-4 font-cinzel text-4xl leading-tight sm:text-6xl">
              The Costume
              <span className="block bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#bc8421] bg-clip-text text-transparent">
                Collection
              </span>
            </h1>
            <p className="mt-5 leading-7 text-white/55">
              A curated wardrobe of luxury couture — every piece selected for its
              craftsmanship, presence, and unforgettable detail.
            </p>
          </motion.div>

          {loading ? (
            <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[4/5] animate-pulse rounded-[1.75rem] border border-white/10 bg-white/[0.03]"
                />
              ))}
            </div>
          ) : costumes.length === 0 ? (
            <div className="mt-16 text-center">
              <h2 className="font-cinzel text-3xl font-semibold text-[#ffd700]">
                No Costumes Added Yet
              </h2>
              <p className="mt-4 text-white/50">
                Login as Admin and add your first costume.
              </p>
            </div>
          ) : (
            <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {costumes.map((costume, index) => (
                <motion.article
                  key={costume.id}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.02] shadow-[0_26px_60px_rgba(0,0,0,0.45)] transition-all duration-500 hover:scale-[1.01] hover:border-[#ffd700]/55"
                  initial={reduceMotion ? false : { opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
                  whileHover={reduceMotion ? undefined : { y: -8 }}
                >
                  <div className="pointer-events-none absolute inset-0 z-10 rounded-[1.75rem] border border-transparent transition duration-500 group-hover:border-[#ffd700]/55 group-hover:shadow-[inset_0_0_45px_rgba(255,215,0,0.09)]" />

                  <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
                    <img
                      src={costume.image}
                      alt={costume.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <span className="absolute left-5 top-5 z-20 rounded-full border border-white/12 bg-black/45 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffe477] backdrop-blur-md">
                      {costume.category}
                    </span>

                    <Link
                      href={`/booking?costumeId=${costume.id}`}
                      aria-label={`Book ${costume.name}`}
                      className="absolute right-4 top-4 z-20 rounded-full bg-[#ffd700]/95 px-4 py-2 text-sm font-semibold text-black opacity-0 shadow-[0_14px_30px_rgba(255,215,0,0.22)] transition-all duration-300 group-hover:opacity-100 hover:scale-105"
                    >
                      Book Now
                    </Link>

                    <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute left-0 top-0 h-full w-full bg-[linear-gradient(90deg,rgba(255,215,0,0.02)_0%,rgba(255,215,0,0.06)_20%,rgba(255,255,255,0.0)_40%)] opacity-0 transition-opacity duration-700 group-hover:opacity-60" />
                  </div>

                  <div className="relative z-20 -mt-24 p-6 pt-0">
                    <p className="text-sm text-white/55">From</p>
                    <p className="mt-1 text-xl font-semibold text-[#ffd700]">
                      ₹{costume.price.toLocaleString("en-IN")}{" "}
                      <span className="text-sm font-normal text-white/50">/ day</span>
                    </p>

                    <h2 className="mt-4 font-cinzel text-2xl text-white">
                      {costume.name}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/55">
                      {costume.description}
                    </p>

                    <div className="mt-6 flex items-center gap-4">
                      <Link
                        href={`/costumes/${costume.id}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#ffd700]"
                      >
                        Discover this look <span aria-hidden="true">↗</span>
                      </Link>
                      <Link
                        href={`/booking?costumeId=${costume.id}`}
                        className="hidden rounded-full border border-[#ffd700]/25 bg-transparent px-4 py-2 text-sm font-semibold text-[#ffd700] transition-colors duration-200 hover:bg-[#ffd700]/[0.06] sm:inline-flex"
                      >
                        Reserve
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      <LuxuryFooter />
    </main>
  );
}
