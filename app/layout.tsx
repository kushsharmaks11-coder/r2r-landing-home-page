import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { siteConfig } from "@/content/site";
import { AnalyticsProvider } from "@/components/shared/AnalyticsProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.siteUrl),
  title: "R2R (Road to Recommendation) — Personalised SSB Preparation in New Delhi & Online",
  description:
    "Small offline SSB batches (max 15 students) in Patel Nagar, New Delhi, and live online preparation with one-on-one mentor interaction and feedback on your own responses across Screening, Psychology, GTO, and Interview.",
  keywords: [
    "SSB preparation in Delhi",
    "SSB coaching in New Delhi",
    "SSB mentoring Patel Nagar Delhi",
    "small batch SSB coaching Delhi",
    "Road to Recommendation",
    "R2R SSB",
    "NDA CDS AFCAT SSB preparation",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.brand.siteUrl,
    siteName: siteConfig.brand.name,
    title: "R2R (Road to Recommendation) — Where Every Student Matters",
    description:
      "Small offline batches, one-on-one mentor interaction, and honest feedback on your own SSB responses across Screening, Psychology, GTO, and Interview.",
    images: [
      {
        url: "/images/hero-classroom.webp",
        width: 1600,
        height: 1067,
        alt: siteConfig.hero.image.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "R2R (Road to Recommendation) — SSB Preparation",
    description:
      "Your SSB journey is personal. Your preparation should be too. Capped offline batches in Delhi and live online mentoring.",
    images: ["/images/hero-classroom.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--ink-navy)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <AnalyticsProvider>{children}</AnalyticsProvider>
      </body>
    </html>
  );
}
