"use client";

import { motion, useReducedMotion } from "framer-motion";

const testimonials = [
  {
    quote:
      "The styling felt completely personal. My bridal look was extraordinary, and the entire process was effortless.",
    name: "Priya S.",
    occasion: "Bridal styling",
    initial: "P",
    rating: 5,
  },
  {
    quote:
      "Every detail felt considered—from finding the right piece to the final fitting. It made the evening feel even more special.",
    name: "Ananya R.",
    occasion: "Reception edit",
    initial: "A",
    rating: 5,
  },
  {
    quote:
      "A rare mix of exceptional pieces and genuinely seamless service. CA Fashion & Academy understands the importance of an entrance.",
    name: "Rohan M.",
    occasion: "Celebration styling",
    initial: "R",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 text-[#ffd700]" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-[#070707] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
      aria-labelledby="testimonials-heading"
    >
      <div className="pointer-events-none absolute bottom-[-8rem] right-[-8rem] h-96 w-96 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute left-[-8rem] top-20 h-96 w-96 rounded-full bg-amber-600/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
            Client stories
          </p>

          <h2
            id="testimonials-heading"
            className="mt-4 font-cinzel text-4xl leading-tight sm:text-5xl"
          >
            The feeling stays
            <span className="block bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#bc8421] bg-clip-text text-transparent">
              with you.
            </span>
          </h2>

          {/* Google rating badge */}
          <motion.div
            className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#ffd700]/25 bg-white/[0.03] px-5 py-2.5 backdrop-blur-sm"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-[#4285F4]">
              G
            </span>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <Stars count={5} />
                <span className="text-sm font-semibold text-white">4.9</span>
              </div>
              <p className="text-[11px] text-white/50">Google Reviews</p>
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.figure
              key={testimonial.name}
              className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm"
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={reduceMotion ? undefined : { y: -7 }}
            >
              <div className="absolute right-5 top-2 font-cinzel text-8xl leading-none text-[#ffd700]/15">
                “
              </div>

              <div className="relative">
                <Stars count={testimonial.rating} />
                <blockquote className="mt-4 text-lg leading-8 text-white/85">
                  {testimonial.quote}
                </blockquote>
              </div>

              <figcaption className="relative mt-8 flex items-center gap-4 border-t border-white/10 pt-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#fff6bf] via-[#ffd700] to-[#d4af37] font-cinzel text-lg font-bold text-black shadow-[0_0_22px_rgba(255,215,0,0.25)]">
                  {testimonial.initial}
                </span>
                <div>
                  <p className="font-semibold text-[#ffe477]">{testimonial.name}</p>
                  <p className="mt-0.5 text-sm text-white/45">{testimonial.occasion}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
