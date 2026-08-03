"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import ServiceNavbar from "@/components/home/ServiceNavbar";
import ServiceFooter from "@/components/home/ServiceFooter";

const courseOverview = [
  {
    title: "Hands-on nail artistry",
    description:
      "Train on professional tools and products with live practice on a variety of nail shapes and techniques.",
    symbol: "✦",
  },
  {
    title: "Modern salon techniques",
    description:
      "From gel polish to acrylic extensions, master the techniques modern salons demand.",
    symbol: "◈",
  },
  {
    title: "Hygiene-first training",
    description:
      "Learn rigorous salon hygiene and nail care standards that build client trust.",
    symbol: "→",
  },
];

const modules = [
  {
    module: "Module 1",
    title: "Nail Anatomy & Care",
    topics: [
      "Nail anatomy & health",
      "Nail care & cuticle work",
      "Manicure & pedicure fundamentals",
      "Sanitisation & salon hygiene",
    ],
  },
  {
    module: "Module 2",
    title: "Gel Polish & Color Artistry",
    topics: [
      "Gel polish application",
      "Curing & finish techniques",
      "Color theory & design",
      "Modern nail art designs",
    ],
  },
  {
    module: "Module 3",
    title: "Extensions & Enhancements",
    topics: [
      "Acrylic extensions",
      "Nail extensions & shaping",
      "Sculpting & tips",
      "Repair & maintenance",
    ],
  },
  {
    module: "Module 4",
    title: "Advanced Designs & Practice",
    topics: [
      "Advanced nail designs",
      "Client handling & consultation",
      "Portfolio & pricing",
      "Mock assessment & certification",
    ],
  },
];

const projects = [
  { title: "Classic French manicure", image: "/images/category-editorial.png", position: "0% center" },
  { title: "Gel polish chrome", image: "/images/category-editorial.png", position: "20% center" },
  { title: "Acrylic extension set", image: "/images/category-editorial.png", position: "40% center" },
  { title: "Nail art design", image: "/images/category-editorial.png", position: "60% center" },
  { title: "Bridal nail styling", image: "/images/category-editorial.png", position: "80% center" },
  { title: "Pedagogy & finish", image: "/costumes/costume1.jpg.jpg", position: "center" },
];

const pricing = [
  {
    name: "Core Course",
    price: "₹12,999",
    duration: "3 weeks",
    features: [
      "Gel polish & nail art",
      "Manicure & pedicure",
      "Nail care & hygiene",
      "Certificate of completion",
    ],
    featured: false,
  },
  {
    name: "Pro Course",
    price: "₹18,999",
    duration: "4 weeks",
    features: [
      "Everything in Core",
      "Acrylic & nail extensions",
      "Advanced nail designs",
      "Live client practice",
      "Portfolio & pricing guidance",
    ],
    featured: true,
  },
  {
    name: "Master Course",
    price: "₹24,999",
    duration: "6 weeks",
    features: [
      "Everything in Pro",
      "1-on-1 mentorship",
      "Business & salon setup",
      "Placement support",
      "Advanced certification",
    ],
    featured: false,
  },
];

const faqs = [
  {
    question: "Do I need prior experience to join?",
    answer:
      "No. Our nail art classes are designed to take you from beginner to advanced, with hands-on guidance at every step — from basic nail care to acrylic extensions and advanced designs.",
  },
  {
    question: "What tools and products are provided?",
    answer:
      "We provide professional-grade gel polish, acrylics, curing lamps, tools and training materials during the course. You'll also receive guidance on building your own professional kit.",
  },
  {
    question: "Will I get a certificate?",
    answer:
      "Yes. Upon completing the course and passing the final assessment, you will receive a recognised CA Fashion & Academy certification for professional nail artistry.",
  },
  {
    question: "Is live practice included?",
    answer:
      "Absolutely. You will practice on live models and real clients, covering manicures, pedicures, gel polish, acrylic extensions and advanced designs.",
  },
  {
    question: "What is the course duration?",
    answer:
      "The Core course runs for 3 weeks, with Pro and Master options extending to 4 and 6 weeks respectively. Flexible batches including weekends are available.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mx-auto max-w-2xl text-center"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65 }}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 leading-7 text-white/55">{description}</p>
      ) : null}
    </motion.div>
  );
}

function ContactForm() {
  const reduceMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);

  const inputClasses =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#ffd700]/70 focus:ring-2 focus:ring-[#ffd700]/30";

  return (
    <motion.div
      className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm sm:p-9"
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65 }}
    >
      <div className="pointer-events-none absolute right-[-4rem] top-[-4rem] h-56 w-56 rounded-full bg-[#ffd700]/[0.09] blur-[100px]" />

      {submitted ? (
        <div className="relative py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#ffd700]/60 bg-[#ffd700]/10 text-3xl text-[#ffd700] shadow-[0_0_40px_rgba(255,215,0,0.25)]">
            ✓
          </div>
          <h3 className="mt-6 font-serif text-3xl text-white">Thank you!</h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/60">
            Your contact request has been received. The CA Fashion & Academy team will
            reach out shortly with course details, pricing and batch schedules.
          </p>
        </div>
      ) : (
        <form
          className="relative grid gap-4 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <h3 className="font-serif text-3xl text-white sm:col-span-2">
            Request course details
          </h3>
          <p className="text-sm leading-6 text-white/55 sm:col-span-2">
            Share your details and our trainers will guide you through
            schedules, fees and enrollment.
          </p>

          <input required aria-label="Full name" placeholder="Full name" className={inputClasses} />
          <input required type="tel" aria-label="Phone number" placeholder="Phone number" className={inputClasses} />
          <input required type="email" aria-label="Email address" placeholder="Email address" className={`${inputClasses} sm:col-span-2`} />
          <select required defaultValue="" aria-label="Select course" className={`${inputClasses} sm:col-span-2`}>
            <option value="" disabled className="bg-zinc-900">
              Select course
            </option>
            <option value="core" className="bg-zinc-900">Core Course (3 weeks)</option>
            <option value="pro" className="bg-zinc-900">Pro Course (4 weeks)</option>
            <option value="master" className="bg-zinc-900">Master Course (6 weeks)</option>
          </select>
          <textarea required rows={3} aria-label="Your message" placeholder="Tell us about your goals (optional)" className={`${inputClasses} sm:col-span-2`} />

          <button
            type="submit"
            className="sm:col-span-2 mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#ffd700] px-6 py-4 font-semibold text-black shadow-[0_0_36px_rgba(255,215,0,0.23)] transition hover:-translate-y-1 hover:bg-[#ffe66b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Send message <span aria-hidden="true">→</span>
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default function NailArtClassesPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <ServiceNavbar />

      {/* ============ HERO BANNER ============ */}
      <section className="relative isolate overflow-hidden bg-[#050505] text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-[-20%] top-[-15%] h-[34rem] w-[34rem] rounded-full bg-[#ffd700]/[0.1] blur-[130px]" />
          <div className="absolute right-[-16%] top-[20%] h-[30rem] w-[30rem] rounded-full bg-amber-600/[0.08] blur-[125px]" />
          <div className="absolute bottom-[-25%] left-[30%] h-[27rem] w-[27rem] rounded-full bg-purple-700/[0.07] blur-[125px]" />
        </div>

        <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pb-16 pt-40 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:pt-44">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#ffd700]/25 bg-[#ffd700]/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#ffe477]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffd700] shadow-[0_0_14px_3px_rgba(255,215,0,0.5)]" />
              Beauty education at CA Fashion & Academy
            </div>

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-white/45">
              Service 02 · 3 to 6 weeks
            </p>

            <h1 className="max-w-2xl font-serif text-5xl font-medium leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              Professional
              <span className="block bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#bc8421] bg-clip-text text-transparent">
                Nail Art Classes
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-white/60 sm:text-lg">
              Master modern nail art, gel polish, acrylic extensions, nail
              extensions, manicure, pedicure, nail care, salon hygiene, and
              advanced nail designs.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#ffd700] px-6 py-4 font-semibold text-black shadow-[0_0_36px_rgba(255,215,0,0.23)] transition hover:-translate-y-1 hover:bg-[#ffe66b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Call Now <span aria-hidden="true">✆</span>
              </a>

              <a
                href="https://wa.me/919876543210?text=Hi%20CA%20Fashion%20%26%20Academy%2C%20I%27m%20interested%20in%20the%20Nail%20Art%20Classes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/[0.03] px-6 py-4 font-semibold text-white backdrop-blur-sm transition hover:border-[#ffd700]/70 hover:bg-[#ffd700]/[0.06] hover:text-[#ffe477] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
              >
                WhatsApp <span aria-hidden="true">●</span>
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-7 border-t border-white/10 pt-6 text-sm text-white/50">
              <div>
                <p className="text-xl font-semibold text-white">3–6 Weeks</p>
                <p>Flexible duration</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <p className="text-xl font-semibold text-white">Beginner → Advanced</p>
                <p>All levels</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <p className="text-xl font-semibold text-white">Certified</p>
                <p>On completion</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-[10%] rounded-full bg-[#ffd700]/10 blur-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900 shadow-[0_30px_100px_rgba(0,0,0,0.55)]">
              <div
                className="absolute inset-0 scale-105 transition duration-700"
                style={{
                  backgroundImage: "url('/images/category-editorial.png')",
                  backgroundPosition: "50% center",
                  backgroundSize: "cover",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,215,0,0.22),transparent_48%)]" />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffd700]">
                  CA Fashion & Academy atelier
                </p>
                <p className="mt-1 font-serif text-2xl text-white">
                  The art of sculpted nails
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ COURSE OVERVIEW ============ */}
      <section
        id="overview"
        className="relative overflow-hidden bg-[#070707] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="overview-heading"
      >
        <div className="pointer-events-none absolute left-[-10rem] top-1/3 h-96 w-96 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <SectionHeading
              eyebrow="Course overview"
              title="Master the art of professional nails."
              description="A complete, hands-on journey through gel polish, acrylic extensions, nail care and advanced designs — from clean basics to show-stopping artistry."
            />

            <div className="grid gap-4">
              {courseOverview.map((item, index) => (
                <motion.article
                  key={item.title}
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
                      {item.symbol}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-white/55">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ DURATION ============ */}
      <section
        className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="duration-heading"
      >
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Duration"
            title="Choose your pace."
            description="Flexible course durations from beginner basics to advanced mastery — with weekday and weekend batches."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            {[
              { weeks: "3 Weeks", label: "Core", description: "Gel polish, nail art, manicure, pedicure & nail care." },
              { weeks: "4 Weeks", label: "Pro", description: "Adds acrylic & nail extensions and advanced designs." },
              { weeks: "6 Weeks", label: "Master", description: "Adds mentorship, business setup & placement support." },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-7 text-center backdrop-blur-sm transition hover:border-[#ffd700]/40"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffe477]">
                  {item.label}
                </p>
                <p className="mt-4 font-serif text-5xl text-white">{item.weeks}</p>
                <p className="mt-3 text-sm leading-6 text-white/55">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CERTIFICATION ============ */}
      <section
        className="relative overflow-hidden border-y border-white/10 bg-[#0a0907] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="certification-heading"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd700]/[0.08] blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
              Certification
            </p>
            <h2
              id="certification-heading"
              className="mt-4 font-serif text-4xl leading-tight sm:text-5xl"
            >
              A mark of professional nail artistry.
            </h2>
            <p className="mt-6 max-w-md leading-7 text-white/55">
              Complete the course and final assessment to receive a recognised
              CA Fashion & Academy certification — trusted by salons, spas and premium
              clients for professional nail artistry.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Recognised professional certification",
                "Portfolio of your student projects",
                "Trainer references & career guidance",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/75">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#ffd700]/50 bg-[#ffd700]/10 text-xs text-[#ffd700]">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-md"
            initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute inset-0 rounded-[1.75rem] bg-[#ffd700]/10 blur-3xl" />
            <div className="relative rounded-[1.75rem] border border-[#ffd700]/30 bg-gradient-to-b from-[#14110a] to-[#0b0a07] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#ffd700]/70 bg-[#ffd700]/10 text-lg font-semibold text-[#ffd700] shadow-[0_0_25px_rgba(255,215,0,0.2)]">
                  A
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffd700]/80">
                  Certificate of completion
                </p>
              </div>

              <div className="my-8 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#ffd700]/25" />
                <span className="text-[#ffd700]">✦</span>
                <div className="h-px flex-1 bg-[#ffd700]/25" />
              </div>

              <p className="text-center font-serif text-3xl leading-snug text-white">
                Professional Nail Artistry
              </p>

              <p className="mt-6 text-center text-sm text-white/55">
                This certifies that the holder has successfully completed the
                professional nail art program at the CA Fashion & Academy atelier.
              </p>

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="font-serif text-2xl text-[#ffd700]">CA Fashion & Academy</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/45">
                  Beauty Education · The couture rental house
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ COURSE MODULES ============ */}
      <section
        id="modules"
        className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="modules-heading"
      >
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Course modules"
            title="A structured path to mastery."
            description="Four progressive modules covering everything from nail care basics to advanced designs and extensions."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {modules.map((module, index) => (
              <motion.article
                key={module.module}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm transition hover:border-[#ffd700]/40"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffd700]">
                    {module.module}
                  </p>
                  <div className="h-px w-12 bg-[#ffd700]/30" />
                </div>

                <h3 className="mt-4 font-serif text-2xl text-white">
                  {module.title}
                </h3>

                <ul className="mt-5 space-y-3">
                  {module.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-3 text-sm text-white/65">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ffd700] shadow-[0_0_10px_2px_rgba(255,215,0,0.35)]" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ STUDENT PROJECTS ============ */}
      <section
        className="relative overflow-hidden bg-[#070707] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="projects-heading"
      >
        <div className="pointer-events-none absolute right-[-10rem] top-20 h-96 w-96 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Student projects"
            title="Work shaped by our students."
            description="A showcase of the manicure, pedicure, gel and extension projects crafted during training."
          />

          <div className="mt-14 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((item, index) => (
              <motion.div
                key={`${item.title}-${item.position}`}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 ${
                  index === 0 ? "sm:col-span-2" : ""
                }`}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
              >
                <div
                  className="absolute inset-0 scale-105 transition duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${item.image}')`,
                    backgroundPosition: item.position,
                    backgroundSize: "cover",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
                  <p className="font-serif text-xl text-white">{item.title}</p>
                  <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs text-[#ffe477] backdrop-blur">
                    Student work
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section
        className="bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="gallery-heading"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Gallery"
            title="A glimpse into the atelier."
            description="Explore the tools, textures and finishes that define our professional nail art training."
          />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Gel polish", image: "/images/category-editorial.png", position: "0% center" },
              { title: "Acrylic extension", image: "/images/category-editorial.png", position: "25% center" },
              { title: "Nail art design", image: "/images/category-editorial.png", position: "50% center" },
              { title: "Pedicure care", image: "/images/category-editorial.png", position: "75% center" },
            ].map((item, index) => (
              <motion.div
                key={`${item.title}-${item.position}`}
                className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-zinc-900"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
              >
                <div
                  className="absolute inset-0 scale-105 transition duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${item.image}')`,
                    backgroundPosition: item.position,
                    backgroundSize: "cover",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-serif text-lg text-white">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section
        className="relative overflow-hidden bg-[#0a0907] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="pricing-heading"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd700]/[0.08] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Pricing"
            title="Invest in your artistry."
            description="Transparent course pricing with flexible options for every stage of your nail career."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pricing.map((plan, index) => (
              <motion.div
                key={plan.name}
                className={`relative overflow-hidden rounded-[1.75rem] border p-8 backdrop-blur-sm ${
                  plan.featured
                    ? "border-[#ffd700]/60 bg-gradient-to-b from-[#ffd700]/[0.12] to-white/[0.02] shadow-[0_30px_80px_rgba(255,215,0,0.12)]"
                    : "border-white/10 bg-white/[0.035]"
                }`}
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={reduceMotion ? undefined : { y: -8 }}
              >
                {plan.featured ? (
                  <span className="absolute right-6 top-6 rounded-full border border-[#ffd700]/50 bg-[#ffd700]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffe477]">
                    Popular
                  </span>
                ) : null}

                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffe477]">
                  {plan.name}
                </p>
                <p className="mt-4 font-serif text-5xl text-white">{plan.price}</p>
                <p className="mt-2 text-sm text-white/50">{plan.duration}</p>

                <ul className="mt-7 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-white/70">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#ffd700]/50 bg-[#ffd700]/10 text-[10px] text-[#ffd700]">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="#contact"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    plan.featured
                      ? "bg-[#ffd700] text-black shadow-[0_0_36px_rgba(255,215,0,0.23)] hover:-translate-y-1 hover:bg-[#ffe66b]"
                      : "border border-[#ffd700]/40 bg-[#ffd700]/[0.05] text-[#ffe477] hover:border-[#ffd700] hover:bg-[#ffd700]/[0.12]"
                  }`}
                >
                  Enroll Now <span aria-hidden="true">→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQs ============ */}
      <section
        className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="faqs-heading"
      >
        <div className="relative mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="Everything you might want to know."
          />

          <div className="mt-12 space-y-4">
            {faqs.map((faq, index) => (
              <FaqItem key={faq.question} {...faq} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ CONTACT FORM ============ */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#070707] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="contact-heading"
      >
        <div className="relative mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Contact form"
            title="Request course details."
            description="Fill in your details and the CA Fashion & Academy team will guide you through schedules, fees and enrollment."
          />
          <div className="mt-12">
            <ContactForm />
          </div>
        </div>
      </section>

      <ServiceFooter />
    </main>
  );
}

function FaqItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      className={`overflow-hidden rounded-2xl border backdrop-blur-sm transition-colors duration-300 ${
        open ? "border-[#ffd700]/45 bg-[#ffd700]/[0.05]" : "border-white/10 bg-white/[0.035]"
      }`}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
        aria-expanded={open}
      >
        <span className="font-semibold text-white">{question}</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[#ffd700] transition duration-300 ${
            open
              ? "rotate-45 border-[#ffd700] bg-[#ffd700]/10"
              : "border-white/20 bg-white/5"
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      {open ? (
        <div className="px-6 pb-6">
          <div className="h-px w-full bg-gradient-to-r from-[#ffd700]/40 to-transparent" />
          <p className="mt-4 text-sm leading-7 text-white/65">{answer}</p>
        </div>
      ) : null}
    </motion.div>
  );
}
