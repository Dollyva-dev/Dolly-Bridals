import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import BridalPreloader from "@/components/BridalPreloader";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dolly Bridals | Kandy & Colombo Bridal & Beauty Atelier",
  description:
    "Timeless Sri Lankan bridal artistry, Kandyan Osariya & Western gown dressing, HD & Airbrush makeup, and luxury pre-bridal beauty care in Kandy and Colombo.",
  openGraph: {
    title: "Dolly Bridals | Kandy & Colombo Bridal & Beauty Atelier",
    description:
      "Timeless Sri Lankan bridal artistry, Kandyan Osariya & Western gown dressing, HD & Airbrush makeup, and luxury pre-bridal beauty care in Kandy and Colombo.",
    siteName: "Dolly Bridals",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/images/hero-kandyan.webp",
        width: 1200,
        height: 1600,
        alt: "Dolly Bridals Sri Lankan Kandyan Bridal Artistry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dolly Bridals | Kandy & Colombo Bridal & Beauty Atelier",
    description:
      "Timeless Sri Lankan bridal artistry, Kandyan Osariya & Western gown dressing, HD & Airbrush makeup, and luxury pre-bridal beauty care in Kandy and Colombo.",
    images: ["/images/hero-kandyan.webp"],
  },
  icons: {
    icon: `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#2A211D"/><text x="32" y="43" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#B68D4C">D</text></svg>'
    )}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="font-sans bg-[#FAF7F2] text-[#2A211D] antialiased selection:bg-[#B68D4C] selection:text-[#FAF7F2]">
        <BridalPreloader />
        {children}
      </body>
    </html>
  );
}
