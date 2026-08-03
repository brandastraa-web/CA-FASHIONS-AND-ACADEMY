"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Professional Makeup & Makeover Classes",
    shortDescription:
      "Learn professional bridal makeup, party makeup, HD makeup, airbrush makeup, salon techniques, skin preparation, client handling, product knowledge, and advanced makeover techniques from experienced trainers.",
    description:
      "From bridal brilliance to editorial glamour, master the artistry of makeup in our luxury atelier.",
    href: "/services/makeup-classes",
    image: "/images/category-editorial.png",
    position: "0% center",
    stats: [
      { label: "Duration", value: "4 Weeks" },
      { label: "Levels", value: "Beginner → Advanced" },
    ],
  },
  {
    number: "02",
    title: "Professional Nail Art Classes",
    shortDescription:
      "Master modern nail art, gel polish, acrylic extensions, nail extensions, manicure, pedicure, nail care, salon hygiene, and advanced nail designs.",
    description:
      "Sculpt, paint, and perfect — build expert-level nail artistry with hands-on training.",
    href: "/services/nail-art-classes",
    image: "/images/category-editorial.png",
    position: "50% center",
    stats: [
      { label: "Duration", value: "3 Weeks" },
      { label: "Levels", value: "Beginner → Advanced" },
    ],
  },
];

export default function ServicesShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#050505] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-12 lg:pb-32 lg:pt-44"
      aria-labelledby="services-heading"
    >
      <div className="pointer-events-none absolute left-[-10rem] top-20 h-96 w-96 rounded-full bg-[#ffd700]/[0.07] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-20 right-[-10rem] h-96 w-96 rounded-full bg-amber-600/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
          The CA Fashion & Academy atelier
          </p>

          <h1
            id="services-heading"
            className="mt-4 font-serif text-4xl leading-tight sm:text-5xl"
          >
            Signature beauty
            <span className="block bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#bc8421] bg-clip-text text-transparent">
              education.
            </span>
          </h1>

          <p className="mt-5 leading-7 text-white/55">
            Hands-on, professional training in makeup and nail artistry — taught
          in a luxury studio with the CA Fashion & Academy standard of craft and care.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {services.map((service, index) => (
            <motion.article
              key={service.href}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-colors duration-500 hover:border-[#ffd700]/55"
              initial={reduceMotion ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              whileHover={reduceMotion ? undefined : { y: -9 }}
            >
              <div className="absolute inset-0 z-10 rounded-[1.75rem] border border-transparent transition duration-500 group-hover:border-[#ffd700]/55 group-hover:shadow-[inset_0_0_45px_rgba(255,215,0,0.09)]" />

              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                <div
                  className="absolute inset-0 scale-105 transition duration-700 group-hover:scale-112"
                  style={{
                    backgroundImage: `url('${service.image}')`,
                    backgroundPosition: service.position,
                    backgroundSize: "cover",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,215,0,0.16),transparent_50%)] opacity-0 transition duration-500 group-hover:opacity-100" />

                <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffe477] backdrop-blur-md">
                  Service {service.number}
                </span>
              </div>

              <div className="relative z-20 p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#ffd700]">
                    {service.number}
                  </p>
                  <div className="h-px w-10 bg-[#ffd700]/30" />
                </div>

                <h2 className="mt-3 font-serif text-3xl leading-snug text-white">
                  {service.title}
                </h2>

                <p className="mt-4 text-sm leading-6 text-white/55">
                  {service.shortDescription}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {service.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-white/10 bg-black/25 px-4 py-3"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffd700]/80">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  href={service.href}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#ffd700]/40 bg-[#ffd700]/[0.05] px-6 py-3.5 text-sm font-semibold text-[#ffe477] transition duration-300 hover:border-[#ffd700] hover:bg-[#ffd700] hover:text-black hover:shadow-[0_0_36px_rgba(255,215,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700] sm:w-auto"
                >
                  Learn More <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
