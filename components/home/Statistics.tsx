"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

type Props = {
  stats: Stat[];
};

function Counter({ value, suffix = "" }: Omit<Stat, "label">) {
  const [displayValue, setDisplayValue] = useState(0);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const inView = useInView(counterRef, { once: true, amount: 0.7 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) {
      return;
    }

    if (reduceMotion) {
      setDisplayValue(value);
      return;
    }

    const duration = 1300;
    const startedAt = performance.now();
    let frameId = 0;

    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setDisplayValue(Math.round(value * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [inView, reduceMotion, value]);

  return (
    <p
      ref={counterRef}
      className="font-serif text-5xl leading-none text-[#ffd700] sm:text-6xl"
    >
      {displayValue.toLocaleString("en-IN")}
      {suffix}
    </p>
  );
}

export default function Statistics({ stats }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-y border-white/10 bg-[#0a0907] px-6 py-20 text-white sm:px-10 lg:px-12"
      aria-label="CA Fashion & Academy statistics"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd700]/[0.07] blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/50">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
