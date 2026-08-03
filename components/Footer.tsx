import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-black text-white border-t border-yellow-500/20">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="CA Fashion & Academy" className="brand-logo" />
              <span className="font-bold text-lg tracking-widest">
                CA Fashion <span className="text-yellow-400">&amp; Academy</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm text-gray-400">
              The couture rental house and beauty atelier — where luxury is how
              it feels.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-yellow-400">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition hover:text-yellow-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-yellow-400">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              <li>Costume Rental</li>
              <li>Makeup Academy</li>
              <li>Nail Art Academy</li>
              <li>Fashion Designing</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-yellow-400">
              Contact
            </h3>
<ul className="mt-5 space-y-3 text-sm text-gray-400">
              <li>
                <a
                  href="https://share.google/BhtT6hXlOFOD8Xobx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-yellow-400"
                >
📍 CA Fashions &amp; Academy, Kadarenahalli, Banashankari, Bengaluru
                </a>
              </li>
<li>📞 +91 96323 17342</li>
              <li>✉️ info@cafashionacademy.com</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-yellow-500/20 py-6 text-center">
        <p className="text-sm text-gray-500">
          © {year} CA Fashion &amp; Academy. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
