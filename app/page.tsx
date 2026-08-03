import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import LuxuryNavbar from "@/components/home/LuxuryNavbar";
import HeroSection from "@/components/home/HeroSection";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import Statistics from "@/components/home/Statistics";
import Gallery from "@/components/home/Gallery";
import LuxuryFooter from "@/components/home/LuxuryFooter";

export const metadata: Metadata = {
  title: "CA Fashion & Academy — Luxury Costume Rental & Beauty Academy",
  description:
    "CA Fashion & Academy — Luxury Costume Rental & Professional Makeup, Nail Art & Fashion Courses. Explore curated couture, book premium rentals, and master professional beauty skills.",
};

const stats = [
  { label: "Costumes", value: 500, suffix: "+" },
  { label: "Happy Customers", value: 2500, suffix: "+" },
  { label: "Bookings", value: 1200, suffix: "+" },
  { label: "Years of Craft", value: 8, suffix: "+" },
];

export default async function HomePage() {
  // Fetch costumes for the featured collection (server-side)
  let costumes: {
    id: number;
    name: string;
    category: string;
    price: number;
    image: string;
  }[] = [];

  try {
    const fetched = await prisma.costume.findMany({
      orderBy: { id: "desc" },
      take: 9,
      select: {
        id: true,
        name: true,
        category: true,
        price: true,
        image: true,
      },
    });
    costumes = fetched;
  } catch (error) {
    console.error("Failed to fetch featured costumes:", error);
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <LuxuryNavbar />

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Featured Collection */}
      <FeaturedCollection costumes={costumes} />

      {/* 3. Categories */}
      <CategoryShowcase />

      {/* 4. Why Choose Us */}
      <WhyChooseUs />

      {/* 5. Statistics */}
      <Statistics stats={stats} />

      {/* 6. Testimonials */}
      <Testimonials />

      {/* 7. Gallery */}
      <Gallery />

      {/* 8. Footer */}
      <LuxuryFooter />
    </main>
  );
}
