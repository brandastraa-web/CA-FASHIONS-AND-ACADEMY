import type { Metadata } from "next";
import ServiceNavbar from "@/components/home/ServiceNavbar";
import ServiceFooter from "@/components/home/ServiceFooter";
import ServicesShowcase from "@/components/home/ServicesShowcase";

export const metadata: Metadata = {
  title: "Services | CA Fashion & Academy — Makeup & Nail Art Classes",
  description:
    "Explore CA Fashion & Academy's professional beauty atelier services — professional makeup & makeover classes and professional nail art classes. Learn from experienced trainers in a luxury environment.",
  keywords: [
    "CA Fashion & Academy",
    "makeup classes",
    "makeover classes",
    "bridal makeup",
    "HD makeup training",
    "airbrush makeup course",
    "nail art classes",
    "gel polish course",
    "acrylic extensions training",
    "beauty academy",
  ],
  openGraph: {
    title: "Services | CA Fashion & Academy — Makeup & Nail Art Classes",
    description:
      "Professional makeup & makeover classes and professional nail art classes at CA Fashion & Academy.",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <ServiceNavbar />
      <ServicesShowcase />
      <ServiceFooter />
    </main>
  );
}
