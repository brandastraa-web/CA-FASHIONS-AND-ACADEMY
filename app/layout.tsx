import type { Metadata, Viewport } from "next";
import { Cinzel, Inter } from "next/font/google";
import ChatBot from "@/components/ChatBot";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CA Fashion & Academy — Luxury Costume Rental & Beauty Academy",
    template: "%s | CA Fashion & Academy",
  },
  description:
    "CA Fashion & Academy — Luxury Costume Rental & Professional Makeup, Nail Art & Fashion Courses. Explore curated couture, book premium rentals, and master professional beauty skills.",
  keywords: [
    "CA Fashion & Academy",
    "costume rental",
    "luxury costume rental",
    "bridal costume",
    "party wear",
    "makeup classes",
    "nail art classes",
    "fashion academy",
    "makeup academy",
    "professional makeup course",
  ],
  authors: [{ name: "CA Fashion & Academy" }],
  openGraph: {
    title: "CA Fashion & Academy — Luxury Costume Rental & Beauty Academy",
    description:
      "Luxury costume rental & professional makeup, nail art and fashion courses. Book premium couture and learn from expert trainers.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "CA Fashion & Academy — Luxury Costume Rental & Beauty Academy",
    description:
      "Luxury costume rental & professional makeup, nail art and fashion courses.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable}`}>
      <body className="bg-black text-white antialiased">
        {children}
        <ChatBot />
      </body>
    </html>
  );
}
