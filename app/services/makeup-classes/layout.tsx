import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Makeup & Makeover Classes | CA Fashion & Academy",
  description:
    "Learn professional bridal makeup, party makeup, HD makeup, airbrush makeup, salon techniques, skin preparation, client handling, product knowledge, and advanced makeover techniques from experienced trainers at CA Fashion & Academy.",
  keywords: [
    "Professional makeup classes",
    "makeover classes",
    "bridal makeup course",
    "HD makeup training",
    "airbrush makeup",
    "party makeup course",
    "salon techniques",
    "makeup academy",
    "CA Fashion & Academy makeup classes",
  ],
  openGraph: {
    title: "Professional Makeup & Makeover Classes | CA Fashion & Academy",
    description:
      "Master professional bridal, party, HD and airbrush makeup with advanced makeover techniques at CA Fashion & Academy.",
    type: "website",
  },
};

export default function MakeupClassesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

