"use client";

import { motion, useReducedMotion } from "framer-motion";

const contactMethods = [
  {
    label: "Call Us",
    value: "+91 96323 17342",
    href: "tel:+919632317342",
    icon: "📞",
  },
  {
    label: "WhatsApp",
    value: "Chat with us",
    href: "https://wa.me/919632317342",
    icon: "💬",
  },
  {
    label: "Email",
    value: "info@cafashionacademy.com",
    href: "mailto:info@cafashionacademy.com",
    icon: "✉️",
  },
];

const businessHours = [
  { day: "Monday – Friday", hours: "10:00 AM – 8:00 PM" },
  { day: "Saturday", hours: "10:00 AM – 9:00 PM" },
  { day: "Sunday", hours: "11:00 AM – 6:00 PM" },
];

export default function ContactSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-12 lg:py-32"
      aria-labelledby="contact-heading"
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
            Visit the atelier
          </p>

          <h2
            id="contact-heading"
            className="mt-4 font-cinzel text-4xl leading-tight sm:text-5xl"
          >
            Let&apos;s create
            <span className="block bg-gradient-to-r from-[#fff6bf] via-[#ffd700] to-[#bc8421] bg-clip-text text-transparent">
              something unforgettable.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-white/55">
            Reach out for costume bookings, course enrollment, or any question —
            we&apos;re here to help.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* LEFT — Map */}
          <motion.div
            className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-2 backdrop-blur-sm"
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative h-[24rem] w-full overflow-hidden rounded-[1.25rem] bg-zinc-900">
              <iframe
                title="CA Fashion & Academy location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.910958254925!2d77.56600019999999!3d12.913444199999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15d43e7110eb%3A0xba9fe463b73bf0ee!2sCA%20Fashions%20%26%20Academy!5e0!3m2!1sen!2sin!4v1785771007426!5m2!1sen!2sin"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-inset ring-[#ffd700]/20" />
            </div>

            <div className="relative flex items-center justify-between gap-4 p-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffd700]">
                  The Atelier
                </p>
                <p className="mt-1 text-sm text-white/70">
                  📍 CA Fashions &amp; Academy, Kadarenahalli, Banashankari, Bengaluru
                </p>
              </div>
              <a
                href="https://share.google/BhtT6hXlOFOD8Xobx"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#ffd700]/40 bg-[#ffd700]/[0.06] px-4 py-2.5 text-xs font-semibold text-[#ffe477] transition hover:border-[#ffd700] hover:bg-[#ffd700]/[0.14]"
              >
                View on Maps
              </a>
            </div>
          </motion.div>

          {/* RIGHT — Contact methods + Hours */}
          <motion.div
            className="flex flex-col gap-5"
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="grid gap-4 sm:grid-cols-3">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-6 text-center backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#ffd700]/50"
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ffd700]/25 bg-[#ffd700]/[0.07] text-xl shadow-[0_0_22px_rgba(255,215,0,0.12)]">
                    {method.icon}
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#ffd700]">
                      {method.label}
                    </span>
                    <span className="mt-1 block text-sm text-white/70">
                      {method.value}
                    </span>
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Business Hours */}
            <motion.div
              className="rounded-2xl border border-white/10 bg-[#0a0907] p-6"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffd700]">
                Business Hours
              </p>

              <ul className="mt-4 divide-y divide-white/10">
                {businessHours.map((item) => (
                  <li
                    key={item.day}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <span className="text-white/60">{item.day}</span>
                    <span className="font-medium text-white">{item.hours}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
