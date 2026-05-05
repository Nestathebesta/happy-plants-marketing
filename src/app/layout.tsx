import type { Metadata } from "next";
import { Instrument_Serif, DM_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy Plants — Find, Trust & Buy from the Vegan World",
  description:
    "The only place to discover, vet, and buy from verified vegan restaurants, beauty brands, clothing, and more. One app. Every category. No greenwashing.",
  keywords: [
    "vegan restaurants",
    "plant-based",
    "vegan discovery",
    "vegan marketplace",
    "cruelty-free beauty",
    "vegan food near me",
    "plant-based lifestyle",
  ],
  openGraph: {
    title: "Happy Plants — Find, Trust & Buy from the Vegan World",
    description:
      "The only place to discover, vet, and buy from verified vegan restaurants, beauty brands, clothing, and more.",
    type: "website",
    locale: "en_US",
    siteName: "Happy Plants",
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Plants",
    description: "One destination for the entire vegan world.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${dmMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
