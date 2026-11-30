"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, Mail, Instagram, Facebook, MessageCircle } from "lucide-react";
import { STUDIO_LOCATIONS, NAV_LINKS } from "@/data/salonData";
import { FadeUp } from "./MotionPrimitives";

export default function Contact() {
  const [activeStudio, setActiveStudio] = useState<"kandy" | "colombo">("kandy");
  const studio = STUDIO_LOCATIONS[activeStudio];

  return (
    <footer
      id="contact"
      className="bg-[#2A211D] text-[#FAF7F2] pt-20 pb-10 sm:pt-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-[#FAF7F2]/15">
          {/* Left Column: Studio Switcher & Details */}
          <div className="lg:col-span-6">
            <FadeUp>
              <p className="text-xs tracking-[0.22em] uppercase text-[#B68D4C] font-medium mb-3">
                DUAL ATELIER LOCATIONS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#FAF7F2] font-normal">
                Visit Our{" "}
                <em className="italic text-[#B68D4C]">Kandy &amp; Colombo</em>{" "}
                Studios
              </h2>
            </FadeUp>

            {/* Interactive Studio Switcher Toggle */}
            <div className="mt-8 inline-flex border border-[#FAF7F2]/20 p-1 bg-[#FAF7F2]/5">
              {(["kandy", "colombo"] as const).map((key) => {
                const isActive = activeStudio === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveStudio(key)}
                    className={`px-5 py-2.5 text-xs tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B68D4C] ${
                      isActive
                        ? "bg-[#B68D4C] text-[#2A211D] font-medium"
                        : "text-[#E5DACB] hover:text-[#FAF7F2]"
                    }`}
                  >
                    {STUDIO_LOCATIONS[key].label}
                  </button>
                );
              })}
            </div>

            {/* Active Studio Details */}
            <div className="mt-8 space-y-5 border-t border-[#FAF7F2]/15 pt-7">
              <h3 className="font-serif text-2xl text-[#FAF7F2]">
                {studio.name}
              </h3>

              <div className="space-y-4 text-sm text-[#E5DACB]/90 font-light">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-[#B68D4C] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <span>{studio.address}</span>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-4 h-4 text-[#B68D4C] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <a
                    href={`tel:${studio.phone.replace(/\s+/g, "")}`}
                    className="hover:text-[#B68D4C] transition-colors"
                  >
                    {studio.phone}
                  </a>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-4 h-4 text-[#B68D4C] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <span>{studio.hours}</span>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-4 h-4 text-[#B68D4C] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <a
                    href="mailto:hello@dollybridals.lk"
                    className="hover:text-[#B68D4C] transition-colors"
                  >
                    hello@dollybridals.lk
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#FAF7F2]/20 hover:border-[#B68D4C] text-xs tracking-[0.1em] uppercase text-[#FAF7F2] hover:text-[#B68D4C] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#FAF7F2]/20 hover:border-[#B68D4C] text-xs tracking-[0.1em] uppercase text-[#FAF7F2] hover:text-[#B68D4C] transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Facebook</span>
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#FAF7F2]/20 hover:border-[#B68D4C] text-xs tracking-[0.1em] uppercase text-[#FAF7F2] hover:text-[#B68D4C] transition-colors"
                >
                  <span>TikTok</span>
                </a>
                <a
                  href="https://wa.me/94770000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#FAF7F2]/20 hover:border-[#B68D4C] text-xs tracking-[0.1em] uppercase text-[#FAF7F2] hover:text-[#B68D4C] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="lg:col-span-6">
            <FadeUp delay={0.12}>
              <div className="border border-[#FAF7F2]/20 p-1.5 bg-[#FAF7F2]/5">
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-[#3B2F2A]">
                  <iframe
                    key={studio.id}
                    title={`${studio.name} Location Map`}
                    src={studio.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0 grayscale-[30%] sepia-[15%] contrast-[95%]"
                  />
                </div>
                <div className="px-3 py-2.5 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#E5DACB]/80">
                  <span>{studio.name}</span>
                  <span className="text-[#B68D4C]">Sri Lanka</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Minimal Footer Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#E5DACB]/70">
          <p>&copy; 2026 Dolly Bridals. All rights reserved.</p>

          <nav aria-label="Footer Quick Links" className="flex flex-wrap justify-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#B68D4C] transition-colors tracking-[0.06em] uppercase text-[11px]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-[11px] tracking-wide text-[#E5DACB]/60">
            Crafted with care by {"Dollyva"}
          </p>
        </div>
      </div>
    </footer>
  );
}
