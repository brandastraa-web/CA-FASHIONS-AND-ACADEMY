"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export type FeaturedCostume = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
};

type Props = {
  costumes: FeaturedCostume[];
};

function CostumeImage({ costume }: { costume: FeaturedCostume }) {
  const [imageSource, setImageSource] = useState(costume.image);

  return (
    <img
      src={imageSource}
      alt={costume.name}
      loading="lazy"
      onError={() => setImageSource("/costumes/costume1.jpg.jpg")}
      className="h-full w-full object-cover transition-transform duration-700 will-change-transform group-hover:scale-110"
    />
  );
}

export default function FeaturedCollection({ costumes }: Props) {
  const reduceMotion = useReducedMotion();

  if (costumes.length === 0) {
    return null;
  }

  return (
    <section
      id="featured"
      className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
      aria-labelledby="featured-heading"
    >
      {/* Subtle gold backdrop */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-[#ffd700]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
              The signature edit
            </p>

            <h2 id="featured-heading" className="mt-4 font-cinzel text-4xl leading-tight sm:text-5xl">
              Made to make an entrance.
            </h2>

            <p className="mt-5 leading-7 text-white/55">
              A considered edit of remarkable pieces, selected for their
              craftsmanship, presence, and unforgettable detail.
            </p>
          </div>

          <Link
            href="/collection"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#ffd700]/40 bg-[#ffd700]/[0.04] px-5 py-3 text-sm font-semibold text-[#ffe477] transition hover:border-[#ffd700] hover:bg-[#ffd700]/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
          >
            View all costumes <span aria-hidden="true">→</span>
          </Link>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {costumes.map((costume, index) => (
            <motion.article
              key={costume.id}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.02] shadow-[0_26px_60px_rgba(0,0,0,0.45)] transition-transform duration-400 hover:scale-[1.01]"
              initial={reduceMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -8 }}
            >
              {/* gold shimmer overlay + inner glow effect */}
              <div className="absolute inset-0 z-10 rounded-[1.75rem] border border-transparent transition duration-500 group-hover:border-[#ffd700]/55" />

              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
                <CostumeImage costume={costume} />

                {/* top-left category pill */}
                <span className="absolute left-5 top-5 z-20 rounded-full border border-white/12 bg-black/45 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffe477] backdrop-blur-md">
                  {costume.category}
                </span>

                {/* action buttons (wishlist + book) */}
                <div className="absolute right-4 top-4 z-20 flex items-center gap-3 opacity-0 transition-all duration-350 group-hover:opacity-100">
                  <WishlistButton costumeId={costume.id} />
                  <Link
                    href={`/booking?costumeId=${costume.id}`}
                    aria-label={`Book ${costume.name}`}
                    className="rounded-full bg-[#ffd700]/95 px-3 py-2 text-sm font-semibold text-black shadow-[0_14px_30px_rgba(255,215,0,0.22)] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
                  >
                    Book Now
                  </Link>
                </div>

                {/* soft vignette and gold shimmer */}
                <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute left-0 top-0 h-full w-full bg-[linear-gradient(90deg,rgba(255,215,0,0.02)_0%,rgba(255,215,0,0.06)_20%,rgba(255,255,255,0.0)_40%)] opacity-0 transition-opacity duration-700 group-hover:opacity-60" />
              </div>

              <div className="relative z-20 -mt-24 p-6 pt-0">
                <p className="text-sm text-white/55">From</p>
                <p className="mt-1 text-xl font-semibold text-[#ffd700]">
                  ₹{costume.price.toLocaleString("en-IN")} <span className="text-sm font-normal text-white/50">/ day</span>
                </p>

                <h3 className="mt-4 font-serif text-3xl text-white">{costume.name}</h3>

                <div className="mt-6 flex items-center gap-4">
                  <Link
                    href={`/costumes/${costume.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#ffd700] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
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
      </div>
    </section>
  );
}

function WishlistButton({ costumeId }: { costumeId: number }) {
  const [liked, setLiked] = useState(false);

  return (
    <button
      aria-pressed={liked}
      onClick={() => setLiked((s) => !s)}
      title={liked ? "Remove from wishlist" : "Add to wishlist"}
      className={`rounded-full p-2 transition-all duration-200 ${liked ? "bg-[#ffd700] text-black shadow-[0_10px_30px_rgba(255,215,0,0.22)]" : "bg-black/45 text-white/90 border border-white/6"}`}
    >
      {liked ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-.9.9-.9-.9a5.5 5.5 0 1 0-7.8 7.8L12 20.9l8.7-8.5a5.5 5.5 0 0 0 0-7.8z" fill="currentColor" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-.9.9-.9-.9a5.5 5.5 0 1 0-7.8 7.8L12 20.9l8.7-8.5a5.5 5.5 0 0 0 0-7.8z" stroke="currentColor" fill="none" />
        </svg>
      )}
    </button>
  );
}
