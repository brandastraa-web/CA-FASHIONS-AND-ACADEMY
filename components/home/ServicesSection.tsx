"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    title: "Costume Rental",
    icon: "▣",
    description:
      "Curated luxury costumes for every occasion — bridal, reception, traditional, party wear, and more — perfectly maintained and tailored to you.",
    href: "/collection",
    image: "/images/category-editorial.png",
    position: "center",
  },
  {
    title: "Makeup Academy",
    icon: "✦",
    description:
      "Professional bridal, HD, airbrush, and party makeup courses taught by experienced artists in a luxury studio.",
    href: "/services/makeup-classes",
    image: "/images/category-editorial.png",
    position: "25% center",
  },
  {
    title: "Nail Art Academy",
    icon: "◈",
    description:
      "Master gel polish, acrylic extensions, manicure, pedicure, and advanced nail art with hands-on professional training.",
    href: "/services/nail-art-classes",
    image: "/images/category-editorial.png",
    position: "50% center",
  },
  {
    title: "Fashion Designing",
    icon: "✧",
    description:
      "Learn garment construction, styling, and design principles — from concept to couture — with career-ready guidance.",
    href: "/services",
    image: "/images/category-editorial.png",
    position: "75% center",
  },
  {
    title: "Bridal Makeover",
    icon: "❖",
    description:
      "Complete bridal transformations — makeup, costume, and styling — for a flawless, unforgettable entrance.",
    href: "/services",
    image: "/costumes/costume1.jpg.jpg",
    position: "center",
  },
  {
    title: "Salon Training",
    icon: "✦",
    description:
      "Professional salon skills, client handling, hygiene, and product knowledge to build a confident beauty career.",
    href: "/services",
    image: "/images/category-editorial.png",
    position: "100% center",
  },
];

export default function ServicesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#070707] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
      aria-labelledby="services-heading"
    >
      <div className="pointer-events-none absolute left-[-10rem] top-20 h-96 w-96 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-20 right-[-10rem] h-96 w-96 rounded-full bg-amber-600/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
            The CA Fashion &amp; Academy atelier
          </p>

          <h2
            id="services-heading"
            className="mt-4 font-cinzel text-4xl leading-tight sm:text-5xl"
          >
            Signature services,
            <span className="block bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#bc8421] bg-clip-text text-transparent">
              curated for you.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-white/55">
            From couture rentals to career-ready beauty education, every service
            is delivered with the CA Fashion &amp; Academy standard of craft and care.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm transition-colors duration-500 hover:border-[#ffd700]/55"
              initial={reduceMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -9 }}
            >
{/* Glow border overlay */}
              <div className="pointer-events-none absolute inset-0 z-10 rounded-[1.75rem] border border-transparent transition duration-500 group-hover:border-[#ffd700]/55 group-hover:shadow-[inset_0_0_45px_rgba(255,215,0,0.09)]" />

              {/* Luxury image */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-zinc-900">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  style={{ objectPosition: service.position }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,215,0,0.16),transparent_50%)] opacity-0 transition duration-500 group-hover:opacity-100" />

                <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#ffd700]/30 bg-black/40 text-xl text-[#ffd700] shadow-[0_0_26px_rgba(255,215,0,0.15)] backdrop-blur-md">
                  {service.icon}
                </div>
              </div>

              <div className="relative z-20 mt-6">
                <h3 className="font-cinzel text-2xl leading-snug text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/55">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#ffe477] transition group-hover:gap-3 group-hover:text-[#ffd700] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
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
