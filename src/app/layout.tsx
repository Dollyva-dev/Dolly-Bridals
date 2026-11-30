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
  title: "Dolly Bridals | Luxury Sri Lankan Bridal & Beauty Atelier — Kandy & Colombo",
  description:
    "Bespoke Sri Lankan bridal artistry, Kandyan Osariya & Western bridal dressing, HD & Airbrush finishes, and luxury pre-bridal beauty care in Kandy and Colombo.",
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
