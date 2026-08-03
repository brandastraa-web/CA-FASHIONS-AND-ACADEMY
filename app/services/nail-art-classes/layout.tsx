import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Nail Art Classes | CA Fashion & Academy",
  description:
    "Master modern nail art, gel polish, acrylic extensions, nail extensions, manicure, pedicure, nail care, salon hygiene, and advanced nail designs at CA Fashion & Academy.",
  keywords: [
    "Professional nail art classes",
    "gel polish course",
    "acrylic extensions training",
    "nail extension course",
    "manicure pedicure training",
    "nail care",
    "salon hygiene",
    "advanced nail designs",
    "CA Fashion & Academy nail art classes",
  ],
  openGraph: {
    title: "Professional Nail Art Classes | CA Fashion & Academy",
    description:
      "Master modern nail art, gel polish, acrylic extensions, manicure, pedicure and advanced nail designs at CA Fashion & Academy.",
    type: "website",
  },
};

export default function NailArtClassesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

