import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/#about" },
];

const serviceLinks = [
  {
    label: "Makeup & Makeover Classes",
    href: "/services/makeup-classes",
  },
  {
    label: "Nail Art Classes",
    href: "/services/nail-art-classes",
  },
];

export default function ServiceFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#050505] text-white">
      <div className="pointer-events-none absolute left-1/2 top-[-10rem] h-72 w-[40rem] -translate-x-1/2 rounded-full bg-[#ffd700]/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="group flex w-fit items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
              aria-label="CA Fashion & Academy home"
            >
              <img src="/logo.png" alt="CA Fashion & Academy" className="h-9 w-auto" />

              <span className="font-cinzel text-xl font-semibold tracking-[0.12em] text-white pl-1">
                CA Fashion <span className="text-[#ffd700]">&amp; Academy</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-6 text-white/55">
              The couture rental house and beauty atelier — where luxury is how
              it feels.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffd700]">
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
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffd700]">
              Services
            </h3>

            <ul className="mt-5 space-y-3">
              {serviceLinks.map((link) => (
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
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffd700]">
              Contact
            </h3>

<ul className="mt-5 space-y-3 text-sm text-white/65">
              <li>
                <a
                  href="https://share.google/BhtT6hXlOFOD8Xobx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#ffd700]"
                >
📍 CA Fashions &amp; Academy, Kadarenahalli, Banashankari, Bengaluru
                </a>
              </li>
<li>📞 +91 96323 17342</li>
              <li>✉️ info@cafashionacademy.com</li>
            </ul>

            <div className="mt-6 flex gap-3">
<Link
                href="tel:+919632317342"
                className="rounded-lg border border-[#ffd700]/40 bg-[#ffd700]/[0.06] px-4 py-2 text-xs font-semibold text-[#ffe477] transition hover:border-[#ffd700] hover:bg-[#ffd700]/[0.14]"
              >
                Call Now
              </Link>
              <Link
                href="https://wa.me/919632317342"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#ffd700]/40 bg-[#ffd700]/[0.06] px-4 py-2 text-xs font-semibold text-[#ffe477] transition hover:border-[#ffd700] hover:bg-[#ffd700]/[0.14]"
              >
                WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-6 text-center">
        <p className="text-xs text-white/40">
        © {new Date().getFullYear()} CA Fashion & Academy. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
