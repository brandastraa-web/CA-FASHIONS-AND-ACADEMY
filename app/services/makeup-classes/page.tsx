"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import ServiceNavbar from "@/components/home/ServiceNavbar";
import ServiceFooter from "@/components/home/ServiceFooter";

const courseOverview = [
  {
    title: "Hands-on artist training",
    description:
      "Practice on live models with professional-grade products under the guidance of experienced trainers.",
    symbol: "✦",
  },
  {
    title: "Industry-ready techniques",
    description:
      "From bridal to editorial, learn the techniques professional artists use in salons and on set.",
    symbol: "◈",
  },
  {
    title: "Luxury atelier experience",
    description:
      "Train in a premium studio environment designed around the CA Fashion & Academy standard of craft.",
    symbol: "→",
  },
];

const curriculum = [
  {
    week: "Week 1",
    title: "Foundations & Skin Preparation",
    topics: [
      "Skin types, undertones & analysis",
      "Skincare routines & preparation",
      "Product knowledge & tool handling",
      "Sanitisation & salon hygiene",
    ],
  },
  {
    week: "Week 2",
    title: "Base Artistry & Bridal Makeup",
    topics: [
      "Foundation matching & contouring",
      "Bridal makeup for Indian skin tones",
      "HD makeup & camera-ready finish",
      "Draping, jewellery & saree styling",
    ],
  },
  {
    week: "Week 3",
    title: "Advanced Looks & Makeover Techniques",
    topics: [
      "Party makeup & evening glam",
      "Airbrush makeup mastery",
      "Advanced makeover techniques",
      "Creative, editorial & festive looks",
    ],
  },
  {
    week: "Week 4",
    title: "Client Handling & Professional Practice",
    topics: [
      "Client handling & consultation",
      "Building your portfolio",
      "Salon techniques & workflow",
      "Final assessment & certification",
    ],
  },
];

const benefits = [
  { title: "Certified training", description: "Earn a recognised CA Fashion & Academy certificate on completion." },
  { title: "Live model practice", description: "Work on real brides, clients and models throughout the course." },
  { title: "Professional kit guidance", description: "Expert advice on building your professional makeup kit." },
  { title: "Portfolio building", description: "Leave with a professional portfolio to launch your career." },
  { title: "Placement support", description: "Guidance and referrals to salons, studios and bridal clients." },
  { title: "Small batch batches", description: "Intimate class sizes for personal attention and feedback." },
];

const galleryItems = [
  { title: "Bridal radiance", image: "/images/category-editorial.png", position: "0% center" },
  { title: "HD glam", image: "/images/category-editorial.png", position: "20% center" },
  { title: "Airbrush finish", image: "/images/category-editorial.png", position: "40% center" },
  { title: "Party makeup", image: "/images/category-editorial.png", position: "60% center" },
  { title: "Editorial look", image: "/images/category-editorial.png", position: "80% center" },
  { title: "Makeover magic", image: "/costumes/costume1.jpg.jpg", position: "center" },
];

const faqs = [
  {
    question: "Who can join these makeup classes?",
    answer:
      "Anyone with a passion for makeup — from complete beginners to working professionals — can join. The course is designed for Beginner to Advanced levels with personalised guidance.",
  },
  {
    question: "Do I need my own makeup kit?",
    answer:
      "No. We provide professional-grade products and tools during training. We also offer expert guidance on building your own professional kit as you progress.",
  },
  {
    question: "Will I receive a certificate?",
    answer:
      "Yes. Upon successful completion and final assessment, you will receive a recognised CA Fashion & Academy certification for professional makeup & makeover artistry.",
  },
  {
    question: "Is live practice included?",
    answer:
      "Absolutely. You will practice on live models, including bridal looks, HD makeup and airbrush sessions, ensuring you are confident and portfolio-ready.",
  },
  {
    question: "How long is the course?",
    answer:
      "The full course runs for 4 weeks with flexible batches, including weekend options. Advanced modules are available for those who wish to specialise further.",
  },
];

const levels = [
  { name: "Beginner", description: "No prior experience needed — build fundamentals from scratch.", symbol: "01" },
  { name: "Intermediate", description: "Refine techniques, master HD and airbrush, and speed up workflow.", symbol: "02" },
  { name: "Advanced", description: "Perfect bridal & editorial mastery, makeovers and client handling.", symbol: "03" },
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

function EnquiryForm() {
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
            Your enquiry has been received. The CA Fashion & Academy team will reach out
            to you shortly with course details and batch availability.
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
            Enquire about the course
          </h3>
          <p className="text-sm leading-6 text-white/55 sm:col-span-2">
            Share your details and our trainers will guide you through
            schedules, fees and enrollment.
          </p>

          <input required aria-label="Full name" placeholder="Full name" className={inputClasses} />
          <input required type="tel" aria-label="Phone number" placeholder="Phone number" className={inputClasses} />
          <input required type="email" aria-label="Email address" placeholder="Email address" className={`${inputClasses} sm:col-span-2`} />
          <select required defaultValue="" aria-label="Preferred batch" className={`${inputClasses} sm:col-span-2`}>
            <option value="" disabled className="bg-zinc-900">
              Preferred batch
            </option>
            <option value="weekday" className="bg-zinc-900">Weekday morning</option>
            <option value="weekday-eve" className="bg-zinc-900">Weekday evening</option>
            <option value="weekend" className="bg-zinc-900">Weekend</option>
          </select>
          <textarea required rows={3} aria-label="Your message" placeholder="Tell us about your goals (optional)" className={`${inputClasses} sm:col-span-2`} />

          <button
            type="submit"
            className="sm:col-span-2 mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#ffd700] px-6 py-4 font-semibold text-black shadow-[0_0_36px_rgba(255,215,0,0.23)] transition hover:-translate-y-1 hover:bg-[#ffe66b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Submit enquiry <span aria-hidden="true">→</span>
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default function MakeupClassesPage() {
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
              Service 01 · 4 weeks
            </p>

            <h1 className="max-w-2xl font-serif text-5xl font-medium leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              Professional Makeup &amp;
              <span className="block bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#bc8421] bg-clip-text text-transparent">
                Makeover Classes
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-white/60 sm:text-lg">
              Learn professional bridal makeup, party makeup, HD makeup,
              airbrush makeup, salon techniques, skin preparation, client
              handling, product knowledge, and advanced makeover techniques from
              experienced trainers.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#ffd700] px-6 py-4 font-semibold text-black shadow-[0_0_36px_rgba(255,215,0,0.23)] transition hover:-translate-y-1 hover:bg-[#ffe66b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Call Now <span aria-hidden="true">✆</span>
              </a>

              <a
                href="https://wa.me/919876543210?text=Hi%20CA%20Fashion%20%26%20Academy%2C%20I%27m%20interested%20in%20the%20Makeup%20%26%20Makeover%20Classes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/[0.03] px-6 py-4 font-semibold text-white backdrop-blur-sm transition hover:border-[#ffd700]/70 hover:bg-[#ffd700]/[0.06] hover:text-[#ffe477] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
              >
                WhatsApp <span aria-hidden="true">●</span>
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-7 border-t border-white/10 pt-6 text-sm text-white/50">
              <div>
                <p className="text-xl font-semibold text-white">4 Weeks</p>
                <p>Course duration</p>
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
                  backgroundPosition: "0% center",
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
                  The art of the makeover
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
              title="Master the craft of professional makeup."
              description="A complete, hands-on journey through the techniques, products, and artistry behind professional makeup — from bridal to editorial."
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

      {/* ============ DURATION & LEVELS ============ */}
      <section
        className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="duration-heading"
      >
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Duration & levels"
            title="Designed around your journey."
            description="Flexible batches from Beginner to Advanced, with a focused 4-week curriculum."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Duration card */}
            <motion.div
              className="group relative overflow-hidden rounded-[1.5rem] border border-[#ffd700]/30 bg-gradient-to-b from-[#ffd700]/[0.09] to-white/[0.02] p-7 backdrop-blur-sm"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffd700]">
                Duration
              </p>
              <p className="mt-4 font-serif text-5xl text-white">4 Weeks</p>
              <p className="mt-3 text-sm leading-6 text-white/55">
                Weekday & weekend batches available with flexible timings.
              </p>
            </motion.div>

            {levels.map((level, index) => (
              <motion.div
                key={level.name}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm transition hover:border-[#ffd700]/40"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08 * index }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
              >
                <div className="absolute right-5 top-4 font-serif text-5xl leading-none text-[#ffd700]/15">
                  {level.symbol}
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffe477]">
                  Level
                </p>
                <h3 className="mt-4 font-serif text-3xl text-white">
                  {level.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/55">
                  {level.description}
                </p>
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
              Earn a certificate that opens doors.
            </h2>
            <p className="mt-6 max-w-md leading-7 text-white/55">
              Successfully complete the course and final assessment to receive a
              recognised CA Fashion & Academy certification — a mark of professional
              makeup &amp; makeover artistry trusted by salons, studios and
              bridal clients.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Recognised professional certification",
                "Portfolio of your live-model work",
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
                Professional Makeup &amp; Makeover Artistry
              </p>

              <p className="mt-6 text-center text-sm text-white/55">
                This certifies that the holder has successfully completed the
                professional makeup &amp; makeover program at CA Fashion & Academy
                atelier.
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

      {/* ============ COURSE CURRICULUM ============ */}
      <section
        id="curriculum"
        className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="curriculum-heading"
      >
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Course curriculum"
            title="Four weeks. Everything you need."
            description="A structured, progressive curriculum built around professional technique and real-world practice."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {curriculum.map((module, index) => (
              <motion.article
                key={module.week}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm transition hover:border-[#ffd700]/40"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffd700]">
                    {module.week}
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

      {/* ============ BENEFITS ============ */}
      <section
        className="relative overflow-hidden bg-[#070707] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="benefits-heading"
      >
        <div className="pointer-events-none absolute right-[-10rem] top-20 h-96 w-96 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why train with us"
            title="Benefits that carry you forward."
            description="More than a course — a launchpad for your career in professional beauty."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm transition hover:border-[#ffd700]/40"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
              >
                <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#ffd700]/[0.07] blur-3xl transition group-hover:bg-[#ffd700]/[0.14]" />
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ffd700]/25 bg-[#ffd700]/[0.07] text-lg text-[#ffd700]">
                    ✦
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/55">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ STUDENT GALLERY ============ */}
      <section
        className="bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="gallery-heading"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Student gallery"
            title="Work that speaks for itself."
            description="A glimpse into the looks created by our students during their training."
          />

          <div className="mt-14 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, index) => (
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

      {/* ============ ENROLL CTA ============ */}
      <section className="relative overflow-hidden bg-[#0a0907] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd700]/[0.1] blur-[130px]" />

        <motion.div
          className="relative mx-auto max-w-3xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd700]">
            Limited batches
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
            Begin your makeover artistry journey.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/55">
            Reserve your seat in the next professional makeup &amp; makeover
            batch — or talk to our team to plan the perfect schedule for you.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#ffd700] px-7 py-4 font-semibold text-black shadow-[0_0_36px_rgba(255,215,0,0.23)] transition hover:-translate-y-1 hover:bg-[#ffe66b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Call Now <span aria-hidden="true">✆</span>
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/[0.03] px-7 py-4 font-semibold text-white backdrop-blur-sm transition hover:border-[#ffd700]/70 hover:bg-[#ffd700]/[0.06] hover:text-[#ffe477] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
            >
              WhatsApp <span aria-hidden="true">●</span>
            </a>
            <Link
              href="#enquiry"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#ffd700]/60 bg-[#ffd700]/[0.07] px-7 py-4 font-semibold text-[#ffe477] transition hover:border-[#ffd700] hover:bg-[#ffd700] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
            >
              Enroll Now <span aria-hidden="true">→</span>
            </Link>
          </div>
        </motion.div>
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

      {/* ============ ENQUIRY FORM ============ */}
      <section
        id="enquiry"
        className="relative overflow-hidden bg-[#070707] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
        aria-labelledby="enquiry-heading"
      >
        <div className="relative mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Enquiry form"
            title="Request course details."
            description="Fill in your details and the CA Fashion &amp; Academy team will guide you through schedules, fees and enrollment."
          />
          <div className="mt-12">
            <EnquiryForm />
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

