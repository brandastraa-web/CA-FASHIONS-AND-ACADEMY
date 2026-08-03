"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const courses = [
  {
    title: "Professional Makeup",
    icon: "✨",
    description:
      "Master bridal, HD, airbrush, and party makeup with professional techniques, skin preparation, and client handling.",
    duration: "4 Weeks",
    level: "Beginner → Advanced",
    certification: "ISO Certified",
    href: "/services/makeup-classes",
    image: "/images/category-editorial.png",
    position: "0% center",
  },
  {
    title: "Nail Art",
    icon: "◈",
    description:
      "Learn gel polish, acrylic extensions, manicure, pedicure, and advanced nail artistry with hands-on training.",
    duration: "3 Weeks",
    level: "Beginner → Advanced",
    certification: "ISO Certified",
    href: "/services/nail-art-classes",
    image: "/images/category-editorial.png",
    position: "50% center",
  },
  {
    title: "Fashion Designing",
    icon: "✧",
    description:
      "From garment construction to styling and design principles — build a career-ready fashion portfolio.",
    duration: "6 Weeks",
    level: "Beginner → Advanced",
    certification: "Certified",
    href: "/services",
    image: "/images/category-editorial.png",
    position: "100% center",
  },
];

export default function CoursesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="courses"
      className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
      aria-labelledby="courses-heading"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
            The academy
          </p>

          <h2
            id="courses-heading"
            className="mt-4 font-cinzel text-4xl leading-tight sm:text-5xl"
          >
            Careers begin
            <span className="block bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#bc8421] bg-clip-text text-transparent">
              here.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-white/55">
            Hands-on, professional courses designed to turn passion into a
            thriving beauty and fashion career.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course, index) => (
            <motion.article
              key={course.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] backdrop-blur-sm transition-colors duration-500 hover:border-[#ffd700]/55"
              initial={reduceMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={reduceMotion ? undefined : { y: -9 }}
            >
              <div className="pointer-events-none absolute inset-0 z-10 rounded-[1.75rem] border border-transparent transition duration-500 group-hover:border-[#ffd700]/55 group-hover:shadow-[inset_0_0_45px_rgba(255,215,0,0.09)]" />

              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                <img
                  src={course.image}
                  alt={course.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  style={{ objectPosition: course.position }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,215,0,0.16),transparent_50%)] opacity-0 transition duration-500 group-hover:opacity-100" />

                <span className="absolute left-4 top-4 rounded-full border border-[#ffd700]/30 bg-black/45 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffe477] backdrop-blur-md">
                  {course.certification}
                </span>

                <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#ffd700]/30 bg-black/40 text-xl text-[#ffd700] shadow-[0_0_26px_rgba(255,215,0,0.15)] backdrop-blur-md">
                  {course.icon}
                </div>
              </div>

              {/* Content */}
              <div className="relative z-20 p-6 sm:p-7">
                <h3 className="font-cinzel text-2xl leading-snug text-white">
                  {course.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/55">
                  {course.description}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-black/25 px-4 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffd700]/80">
                      Duration
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {course.duration}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/25 px-4 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffd700]/80">
                      Level
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {course.level}
                    </p>
                  </div>
                </div>

                <Link
                  href={course.href}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#ffd700]/40 bg-[#ffd700]/[0.05] px-6 py-3.5 text-sm font-semibold text-[#ffe477] transition duration-300 hover:border-[#ffd700] hover:bg-[#ffd700] hover:text-black hover:shadow-[0_0_36px_rgba(255,215,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
                >
                  Enroll Now <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

