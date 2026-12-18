import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

function getMetadataBase(): URL {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL);
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: "Kedarnath HS | Organic Oils & Dry Fruits — Karimnagar, Telangana",
  description:
    "Kedarnath HS offers traditional cold-pressed oils, handpicked dry fruits, millets, and traditional pantry essentials from Karimnagar, Telangana.",
  keywords: [
    "Kedarnath HS",
    "organic oils",
    "cold-pressed oils",
    "groundnut oil",
    "traditional cold-pressed oil",
    "dry fruits",
    "organic pantry products",
    "Karimnagar",
    "Telangana",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Kedarnath HS | Organic Oils & Dry Fruits",
    description:
      "Discover traditional wooden cold-pressed oils and handpicked dry fruits from Karimnagar, Telangana.",
    type: "website",
    locale: "en_IN",
    siteName: "Kedarnath HS",
    images: [
      {
        url: "/images/kedarnath-hero-poster.jpg",
        width: 1280,
        height: 720,
        alt: "Kedarnath HS traditional cold-pressed oils and handpicked dry fruits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kedarnath HS | Organic Oils & Dry Fruits",
    description:
      "Traditional wooden cold-pressed oils and handpicked dry fruits from Karimnagar, Telangana.",
    images: ["/images/kedarnath-hero-poster.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/kedarnath-hero-poster.jpg"
        />
      </head>
      <body className="font-sans antialiased bg-forest-deep text-ivory">
        {children}
      </body>
    </html>
  );
}
