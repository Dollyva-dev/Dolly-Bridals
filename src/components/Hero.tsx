"use client";

import EditorialImage from "./EditorialImage";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "./MotionPrimitives";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-24 lg:pb-24 bg-[#FAF7F2] overflow-hidden"
    >
      {/* Mobile Full-Bleed Background Layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 lg:hidden pointer-events-none select-none"
      >
        <EditorialImage
          src="/images/hero-kandyan.webp"
          alt="Sri Lankan Kandyan bride in ivory and gold Osariya with radiant natural makeup"
          fallbackLabel="Kandyan Bridal Portrait"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* Top Navbar Clearance Fade */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#FAF7F2]/85 via-[#FAF7F2]/35 to-transparent" />
        {/* Bottom Editorial Silk Veil */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/92 via-45% to-transparent" />
      </div>

      {/* Subtle Ambient Editorial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 w-[420px] h-[420px] lg:w-[580px] lg:h-[580px] rounded-full bg-[#E5DACB]/45 blur-3xl translate-x-1/4"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col pt-64 sm:pt-80 lg:pt-0">
            {/* Mobile Availability Pill */}
            <FadeUp className="lg:hidden mb-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#FFFDF9]/90 backdrop-blur-md border border-[#E5DACB] text-[10px] tracking-[0.16em] uppercase text-[#2A211D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B68D4C] animate-pulse" />
                <span>2026 / 2027 Bookings Open</span>
              </div>
            </FadeUp>

            <FadeUp>
              <p className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#B68D4C] font-medium mb-6">
                Kandy &amp; Colombo &bull; Bridal Atelier
              </p>
            </FadeUp>

            <FadeUp delay={0.08}>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] leading-[1.03] tracking-[-0.015em] text-[#2A211D] font-normal">
                Timeless{" "}
                <em className="italic font-normal text-[#8F4A4A] block sm:inline">
                  Bridal
                </em>{" "}
                <span className="block">Artistry</span>
              </h1>
            </FadeUp>

            <FadeUp delay={0.16}>
              <p className="mt-6 text-base sm:text-lg leading-[1.7] text-[#6E5E56] max-w-md font-light">
                Luminous HD &amp; Airbrush finishes for Kandyan{" "}
                <em className="italic font-serif text-[#2A211D]">Osariya</em>,
                Western, and Homecoming brides.
              </p>
            </FadeUp>

            <FadeUp delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
                <a
                  href="#booking"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 px-8 py-4 min-h-[48px] bg-[#8F4A4A] hover:bg-[#733939] text-[#FAF7F2] text-xs tracking-[0.16em] uppercase font-medium shadow-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68D4C]"
                >
                  <span>Reserve Your Date</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center sm:justify-start min-h-[44px] text-sm tracking-[0.06em] text-[#2A211D] hover:text-[#8F4A4A] border-b border-[#B68D4C]/80 hover:border-[#8F4A4A] pb-1 transition-colors duration-200 mx-auto sm:mx-0"
                >
                  View Services
                </a>
              </div>
            </FadeUp>

            {/* Minimal Metrics Strip */}
            <FadeUp delay={0.32}>
              <div className="mt-10 sm:mt-14 pt-6 border-t border-[#E5DACB] grid grid-cols-3 gap-3 sm:gap-6 max-w-lg">
                <div>
                  <p className="font-serif text-xl sm:text-2xl text-[#2A211D]">
                    500+
                  </p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#6E5E56] mt-1">
                    Brides Dressed
                  </p>
                </div>
                <div className="pl-3 sm:pl-4 border-l border-[#E5DACB]">
                  <p className="font-serif text-xl sm:text-2xl text-[#2A211D]">
                    HD &amp; Air
                  </p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#6E5E56] mt-1">
                    Skin-Matched
                  </p>
                </div>
                <div className="pl-3 sm:pl-4 border-l border-[#E5DACB]">
                  <p className="font-serif text-xl sm:text-2xl text-[#2A211D]">
                    2 Studios
                  </p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#6E5E56] mt-1">
                    Kandy &amp; Colombo
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right Editorial Imagery Column (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-6 relative">
            <FadeUp delay={0.18} className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Frosted Availability Pill */}
              <div className="hidden lg:inline-flex items-center gap-2.5 px-4 py-2 bg-[#FFFDF9]/90 backdrop-blur-md border border-[#E5DACB] shadow-sm text-[11px] tracking-[0.16em] uppercase text-[#2A211D] mb-4 lg:absolute lg:-top-4 lg:right-4 lg:z-20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B68D4C] animate-pulse" />
                <span>2026 / 2027 Bookings Open</span>
              </div>

              <div className="relative lg:pl-8">
                {/* Main Arched Portrait Frame */}
                <div
                  data-hero-reveal
                  className="group relative aspect-[3/4] w-full max-w-[440px] ml-auto rounded-t-[220px] overflow-hidden border border-[#E5DACB] bg-[#EAE0D2] p-2 shadow-[0_24px_60px_-15px_rgba(42,33,29,0.14)]"
                >
                  <div className="relative w-full h-full rounded-t-[212px] overflow-hidden bg-[#EAE0D2]">
                    <EditorialImage
                      src="/images/hero-kandyan.webp"
                      alt="Sri Lankan Kandyan bride in ivory and gold Osariya with radiant natural makeup"
                      fallbackLabel="Kandyan Bridal Portrait"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Overlapping Offset Inset Photo */}
                <div className="hidden sm:block absolute -bottom-6 left-0 lg:left-4 w-44 md:w-48 aspect-[4/5] bg-[#FFFDF9] p-1.5 border border-[#E5DACB] shadow-[0_18px_40px_-12px_rgba(42,33,29,0.18)] z-10">
                  <div className="relative w-full h-full overflow-hidden bg-[#EAE0D2]">
                    <EditorialImage
                      src="/images/hero-detail.webp"
                      alt="Close-up of traditional Sri Lankan bridal gold jewelry and silk saree pleating"
                      fallbackLabel="Bridal Craftsmanship"
                      fill
                      sizes="200px"
                    />
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}