"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      // Set final value via requestAnimationFrame to avoid sync setState in effect
      const raf = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(raf);
    }
    const duration = 1400;
    const startedAt = performance.now();
    let frameId = 0;
    const animate = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(Math.round(value * eased));
      if (progress < 1) frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [inView, reduceMotion, value]);

  return (
    <p ref={ref} className="font-cinzel text-4xl font-semibold text-[#ffd700] sm:text-5xl">
      {displayValue.toLocaleString("en-IN")}
      {suffix}
    </p>
  );
}

const pillars = [
  {
    title: "Our Mission",
    icon: "✦",
    description:
      "To make luxury couture and professional beauty education accessible, empowering every client to feel extraordinary and every student to master a craft that lasts a lifetime.",
  },
  {
    title: "Our Vision",
    icon: "◈",
    description:
      "To be India's most trusted fashion house and beauty academy — where world-class costume rental meets hands-on, career-ready professional training.",
  },
];

const counters = [
  { label: "Years of craft", value: 8, suffix: "+" },
  { label: "Students trained", value: 1200, suffix: "+" },
  { label: "Curated costumes", value: 500, suffix: "+" },
  { label: "Happy clients", value: 2500, suffix: "+" },
];

export default function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
      aria-labelledby="about-heading"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-6rem] right-[-8rem] h-96 w-96 rounded-full bg-amber-600/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* LEFT — Story */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
              The house of CA Fashion &amp; Academy
            </p>

            <h2
              id="about-heading"
              className="mt-4 font-cinzel text-4xl leading-tight sm:text-5xl"
            >
              Crafted for the
              <span className="block bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#bc8421] bg-clip-text text-transparent">
                extraordinary.
              </span>
            </h2>

            <div className="mt-6 space-y-5 leading-7 text-white/60">
              <p>
                Founded on a simple belief that every important moment deserves
                an unforgettable entrance, CA Fashion &amp; Academy was born from
                a passion for couture and a commitment to education.
              </p>
              <p>
                What began as a private costume atelier has grown into a complete
                luxury house — curating remarkable rental pieces while training
                the next generation of makeup artists, nail stylists, and fashion
                designers in a studio built on craft and care.
              </p>
            </div>

            {/* Founder quote */}
            <motion.blockquote
              className="relative mt-8 rounded-2xl border border-[#ffd700]/20 bg-gradient-to-br from-[#ffd700]/[0.08] to-transparent p-6"
              initial={reduceMotion ? false : { opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <span className="absolute -top-3 left-6 font-cinzel text-6xl text-[#ffd700]/30">
                “
              </span>
              <p className="relative font-cinzel text-lg leading-relaxed text-white/85">
                Luxury is not a price — it is a feeling of being truly cared for
                in every detail.
              </p>
              <footer className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#ffd700]">
                — Founder, CA Fashion &amp; Academy
              </footer>
            </motion.blockquote>
          </motion.div>

          {/* RIGHT — Mission / Vision + Counters */}
          <div className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              {pillars.map((pillar, index) => (
                <motion.article
                  key={pillar.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-sm transition hover:border-[#ffd700]/45"
                  initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                >
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#ffd700]/[0.08] blur-3xl transition group-hover:bg-[#ffd700]/[0.16]" />

                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#ffd700]/25 bg-[#ffd700]/[0.07] text-xl text-[#ffd700]">
                    {pillar.icon}
                  </div>

                  <h3 className="relative mt-4 font-cinzel text-2xl text-white">
                    {pillar.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-6 text-white/55">
                    {pillar.description}
                  </p>
                </motion.article>
              ))}
            </div>

            {/* Animated counters */}
            <motion.div
              className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-[#0a0907] p-6 sm:grid-cols-4"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {counters.map((counter) => (
                <div key={counter.label} className="text-center">
                  <Counter value={counter.value} suffix={counter.suffix} />
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                    {counter.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
