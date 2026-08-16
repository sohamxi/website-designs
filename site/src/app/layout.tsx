import type { Metadata } from "next";
import { Cormorant_Garamond, Albert_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const albert = Albert_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-albert",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://slowwaves.in"),
  title: "Slow Waves, Goa",
  description:
    "Nine villas on Goa's quiet southern coast. No itineraries, no activity desk. The tide keeps the only schedule.",
  openGraph: {
    title: "Slow Waves · The sea is not in a hurry.",
    description:
      "Nine villas on Goa's quiet southern coast. No itineraries, no activity desk. The tide keeps the only schedule.",
    images: [{ url: "/images/resort-headland.jpg", width: 1680, height: 937 }],
  },
};

export const viewport = {
  themeColor: "#e9e4da",
};

/* Authored brand facts only; client-replaceable (NEEDS-CLIENT-INPUT). */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Resort",
  name: "Slow Waves",
  description:
    "Nine villas on Goa's quiet southern coast. No itineraries, no activity desk.",
  email: "hello@slowwaves.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cabo de Rama Road",
    addressLocality: "Canacona",
    addressRegion: "Goa",
    postalCode: "403702",
    addressCountry: "IN",
  },
  url: "https://slowwaves.in",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${albert.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
