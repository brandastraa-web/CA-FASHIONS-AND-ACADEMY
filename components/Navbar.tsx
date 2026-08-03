import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-yellow-500/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="CA Fashion & Academy" className="brand-logo" />
          <span className="hidden sm:inline-block text-lg font-bold tracking-widest text-white">
            CA Fashion <span className="text-yellow-400">&amp; Academy</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-white">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-yellow-400 transition">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/collection"
          className="rounded-full bg-yellow-500 px-5 py-2 font-bold text-black hover:bg-yellow-400 transition"
        >
          Book Now
        </Link>
      </div>
    </nav>
  );
}
