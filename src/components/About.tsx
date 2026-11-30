"use client";

import EditorialImage from "./EditorialImage";
import { FadeUp } from "./MotionPrimitives";
import { ABOUT_PILLARS } from "@/data/salonData";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#F2EAE0] border-y border-[#E5DACB] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Framed Editorial Image */}
          <div className="lg:col-span-5">
            <FadeUp>
              <div className="relative group">
                {/* Subtle offset decorative border */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -inset-2.5 translate-x-2 translate-y-2 border border-[#B68D4C]/35 pointer-events-none transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5"
                />

                <div className="relative bg-[#FFFDF9] p-2.5 border border-[#E5DACB] shadow-[0_24px_60px_-24px_rgba(42,33,29,0.18)]">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAE0D2]">
                    <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <EditorialImage
                        src="/images/about-atelier.webp"
                        alt="Dolly Bridals private Kandy and Colombo dressing atelier"
                        fallbackLabel="Dolly Bridals Atelier"
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                    </div>

                    {/* Frosted editorial pill */}
                    <div className="absolute bottom-3 left-3 bg-[#FFFDF9]/85 backdrop-blur-md border border-[#E5DACB]/80 px-3.5 py-1.5 text-[10px] tracking-[0.18em] uppercase text-[#2A211D]">
                      Est. Kandy &bull; Colombo
                    </div>
                  </div>

                  <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#6E5E56]">
                    <span>Dolly Bridals Atelier</span>
                    <span className="text-[#B68D4C]">Private Bridal Studio</span>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right Artistry Philosophy */}
          <div className="lg:col-span-7">
            <FadeUp delay={0.08}>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-[#B68D4C]" />
                <p className="text-xs tracking-[0.22em] uppercase text-[#B68D4C] font-medium">
                  The Artistry Philosophy
                </p>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] leading-[1.12] text-[#2A211D] font-normal">
                Sri Lankan Radiance,{" "}
                <em className="italic text-[#8F4A4A]">Never Masked.</em>
              </h2>
            </FadeUp>

            <FadeUp delay={0.16}>
              <p className="mt-6 max-w-xl text-[15px] sm:text-[17px] leading-[1.75] text-[#6E5E56] font-light">
                We trade heavy, cakey layers for breathable, skin-matched HD and
                Airbrush artistry built for 12-hour tropical celebrations. From
                misty Kandy{" "}
                <em className="italic font-serif text-[#2A211D]">Poruwa</em>{" "}
                mornings to Colombo receptions—paired with authentic{" "}
                <em className="italic font-serif text-[#2A211D]">Osariya</em>{" "}
                draping, clinical facials, and bridal nail care.
              </p>
            </FadeUp>

            {/* Quick Atelier Highlights */}
            <FadeUp delay={0.24}>
              <div className="mt-8 pt-7 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-[#FFFDF9]/75 border border-[#E5DACB] px-4 py-3.5">
                  <p className="font-serif text-lg text-[#2A211D]">4:00 AM</p>
                  <p className="mt-0.5 text-[11px] tracking-[0.12em] uppercase text-[#6E5E56]">
                    Private Suites
                  </p>
                </div>

                <div className="bg-[#FFFDF9]/75 border border-[#E5DACB] px-4 py-3.5">
                  <p className="font-serif text-lg text-[#2A211D]">12+ Hours</p>
                  <p className="mt-0.5 text-[11px] tracking-[0.12em] uppercase text-[#6E5E56]">
                    Humidity-Proof Finish
                  </p>
                </div>

                <div className="bg-[#FFFDF9]/75 border border-[#E5DACB] px-4 py-3.5">
                  <p className="font-serif text-lg text-[#2A211D]">Islandwide</p>
                  <p className="mt-0.5 text-[11px] tracking-[0.12em] uppercase text-[#6E5E56]">
                    Hotel Coverage
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* 4-Pillar Horizontal Strip */}
        <FadeUp delay={0.2}>
          <div className="mt-16 pt-12 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="group relative bg-[#FFFDF9]/55 hover:bg-[#FFFDF9] border border-[#E5DACB] hover:border-[#B68D4C]/60 p-6 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-serif text-lg text-[#B68D4C] italic">
                    {pillar.number}
                  </span>
                  <span className="h-px w-6 bg-[#E5DACB] group-hover:w-10 group-hover:bg-[#B68D4C] transition-all duration-300" />
                </div>
                <h3 className="font-serif text-lg text-[#2A211D] leading-snug mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#6E5E56] font-light">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}