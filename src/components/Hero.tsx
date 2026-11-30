"use client";

import EditorialImage from "./EditorialImage";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "./MotionPrimitives";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-[#FAF7F2] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col">
            <FadeUp>
              <p className="text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#B68D4C] font-medium mb-5">
                KANDY &amp; COLOMBO &bull; BRIDAL &amp; BEAUTY ATELIER
              </p>
            </FadeUp>

            <FadeUp delay={0.08}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.55rem] xl:text-[4rem] leading-[1.08] tracking-[-0.01em] text-[#2A211D] font-normal">
                Timeless Sri Lankan{" "}
                <em className="italic font-normal text-[#8F4A4A]">
                  Bridal Artistry
                </em>{" "}
                &amp; Modern Beauty Care
              </h1>
            </FadeUp>

            <FadeUp delay={0.16}>
              <p className="mt-6 text-base sm:text-[17px] leading-[1.75] text-[#6E5E56] max-w-xl font-light">
                Skin-tone-matched HD &amp; Airbrush bridal finishes crafted for
                Kandyan <em className="italic font-serif text-[#2A211D]">Osariya</em>{" "}
                ceremonies, Western ivory gowns, Engagement &amp; Homecoming
                celebrations—paired with year-round luxury skin, nail, and
                beauty care.
              </p>
            </FadeUp>

            <FadeUp delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#8F4A4A] hover:bg-[#733939] text-[#FAF7F2] text-xs tracking-[0.14em] uppercase font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68D4C]"
                >
                  <span>Reserve Your Date</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </a>
                <a
                  href="#services"
                  className="text-sm tracking-[0.04em] text-[#2A211D] hover:text-[#8F4A4A] border-b border-[#B68D4C] pb-1 transition-colors duration-200"
                >
                  Explore Services &amp; Rates
                </a>
              </div>
            </FadeUp>

            {/* Bottom Metrics Bar */}
            <FadeUp delay={0.32}>
              <div className="mt-12 pt-7 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0">
                <div className="sm:pr-5">
                  <p className="font-serif text-lg sm:text-xl text-[#2A211D]">
                    500+ Brides Dressed
                  </p>
                  <p className="text-xs text-[#6E5E56] mt-0.5">
                    Islandwide Poruwa &amp; Hotel Receptions
                  </p>
                </div>
                <div className="sm:px-5 sm:border-l sm:border-[#E5DACB]">
                  <p className="font-serif text-lg sm:text-xl text-[#2A211D]">
                    HD &amp; Airbrush Specialists
                  </p>
                  <p className="text-xs text-[#6E5E56] mt-0.5">
                    Humidity-Proof Luminous Finishes
                  </p>
                </div>
                <div className="sm:pl-5 sm:border-l sm:border-[#E5DACB]">
                  <p className="font-serif text-lg sm:text-xl text-[#2A211D]">
                    Kandy &amp; Colombo Studios
                  </p>
                  <p className="text-xs text-[#6E5E56] mt-0.5">
                    Private Dressing &amp; Skin Care
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right Editorial Imagery Column */}
          <div className="lg:col-span-6 xl:col-span-6 relative">
            <FadeUp delay={0.18} className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Studio Availability Badge */}
              <div className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#FFFDF9] border border-[#E5DACB] text-[11px] tracking-[0.16em] uppercase text-[#2A211D] mb-4 lg:absolute lg:-top-5 lg:right-6 lg:z-20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B68D4C]" />
                <span>2026 / 2027 Bridal Bookings Open</span>
              </div>

              <div className="relative lg:pl-8">
                {/* Main Arched Portrait Frame */}
                <div
                  data-hero-reveal
                  className="relative aspect-[3/4] w-full max-w-[440px] ml-auto rounded-t-[220px] overflow-hidden border border-[#E5DACB] bg-[#EAE0D2] p-2"
                >
                  <div className="relative w-full h-full rounded-t-[212px] overflow-hidden bg-[#EAE0D2]">
                    <EditorialImage
                      src="/images/hero-kandyan.webp"
                      alt="Sri Lankan Kandyan bride in ivory and gold Osariya with radiant natural makeup"
                      fallbackLabel="Kandyan Bridal Portrait"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 440px"
                    />
                  </div>
                </div>

                {/* Overlapping Offset Inset Photo */}
                <div className="hidden sm:block absolute -bottom-6 left-0 lg:left-2 w-44 md:w-52 aspect-[4/5] bg-[#FFFDF9] p-1.5 border border-[#E5DACB] z-10">
                  <div className="relative w-full h-full overflow-hidden bg-[#EAE0D2]">
                    <EditorialImage
                      src="/images/hero-detail.webp"
                      alt="Close-up of traditional Sri Lankan bridal gold jewelry and silk saree pleating"
                      fallbackLabel="Bridal Craftsmanship"
                      fill
                      sizes="210px"
                    />
                  </div>
                </div>
              </div>

              {/* Mobile-only Studio Badge */}
              <div className="mt-4 sm:hidden inline-flex items-center gap-2 px-3.5 py-2 bg-[#FFFDF9] border border-[#E5DACB] text-[10px] tracking-[0.16em] uppercase text-[#2A211D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B68D4C]" />
                <span>2026 / 2027 Bridal Bookings Open</span>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
