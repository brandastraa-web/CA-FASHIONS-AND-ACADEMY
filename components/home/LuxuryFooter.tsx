"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "Categories", href: "/#categories" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const services = [
  { label: "Costume Rental", href: "/collection" },
  { label: "Makeup Classes", href: "/services/makeup-classes" },
  { label: "Nail Art Classes", href: "/services/nail-art-classes" },
  { label: "Fashion Designing", href: "/services" },
];

const socials = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
    ),
  },
{
    label: "WhatsApp",
    href: "https://wa.me/919632317342",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
    ),
  },
];

export default function LuxuryFooter() {
  const reduceMotion = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden bg-[#040404] text-white"
      aria-labelledby="footer-heading"
    >
      {/* Gold top hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ffd700]/60 to-transparent" />
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-[-12rem] h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-10rem] right-[-8rem] h-96 w-96 rounded-full bg-amber-600/[0.05] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20 sm:px-10 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1fr]">
          {/* Brand */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/"
              className="group flex w-fit items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
              aria-label="CA Fashion & Academy home"
            >
              <img
                src="/logo.png"
                alt="CA Fashion & Academy"
                className="h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <span className="font-cinzel text-xl font-semibold tracking-[0.12em] text-white">
                CA Fashion <span className="text-[#ffd700]">&amp; Academy</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-white/55">
              The couture rental house and beauty atelier — where luxury is how
              it feels. Curated costumes, professional beauty education, and
              unforgettable moments.
            </p>

            <div className="mt-6 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition duration-300 hover:-translate-y-1 hover:border-[#ffd700]/60 hover:text-[#ffd700] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.nav
            aria-label="Footer quick links"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3
              id="footer-heading"
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffd700]"
            >
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 transition hover:text-[#ffd700] focus-visible:outline-none focus-visible:text-[#ffd700]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Services */}
          <motion.nav
            aria-label="Footer services"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffd700]">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 transition hover:text-[#ffd700] focus-visible:outline-none focus-visible:text-[#ffd700]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Contact */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffd700]">
              Contact
            </h3>
<ul className="mt-5 space-y-3 text-sm text-white/65">
              <li className="flex items-start gap-2">
                <span aria-hidden="true">📍</span>
                <a
                  href="https://share.google/BhtT6hXlOFOD8Xobx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#ffd700]"
                >
CA Fashions &amp; Academy, Kadarenahalli, Banashankari, Bengaluru
                </a>
              </li>
<li className="flex items-start gap-2">
                <span aria-hidden="true">📞</span>
                <a href="tel:+919632317342" className="transition hover:text-[#ffd700]">
                  +91 96323 17342
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true">✉️</span>
                <a href="mailto:info@cafashionacademy.com" className="transition hover:text-[#ffd700]">
                  info@cafashionacademy.com
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              <Link
                href="/collection"
                className="rounded-xl bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#d4af37] px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-105"
              >
                Book Now
              </Link>
              <Link
                href="/services"
                className="rounded-xl border border-[#ffd700]/40 bg-[#ffd700]/[0.06] px-5 py-2.5 text-sm font-semibold text-[#ffe477] transition hover:border-[#ffd700] hover:bg-[#ffd700]/[0.14]"
              >
                Enroll
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ffd700]/40 to-transparent" />
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-xs text-white/40 sm:flex-row sm:px-10 sm:text-left lg:px-12">
          <p>© {year} CA Fashion &amp; Academy. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted with <span className="text-[#ffd700]">✦</span> luxury
          </p>
        </div>
      </div>
    </footer>
  );
}
