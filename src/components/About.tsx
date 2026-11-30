"use client";

import EditorialImage from "./EditorialImage";
import { FadeUp } from "./MotionPrimitives";
import { ABOUT_PILLARS } from "@/data/salonData";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F2EAE0] border-y border-[#E5DACB]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Framed Editorial Image */}
          <div className="lg:col-span-5">
            <FadeUp>
              <div className="bg-[#FFFDF9] p-2.5 border border-[#E5DACB]">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAE0D2]">
                  <EditorialImage
                    src="/images/about-atelier.webp"
                    alt="Dolly Bridals private Kandy and Colombo dressing atelier"
                    fallbackLabel="Dolly Bridals Atelier"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
                <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#6E5E56]">
                  <span>Dolly Bridals Atelier</span>
                  <span className="text-[#B68D4C]">Kandy &bull; Colombo</span>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right Artistry Philosophy */}
          <div className="lg:col-span-7">
            <FadeUp delay={0.08}>
              <p className="text-xs tracking-[0.22em] uppercase text-[#B68D4C] font-medium mb-4">
                THE ARTISTRY PHILOSOPHY
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.15] text-[#2A211D] font-normal">
                Authentic Sri Lankan Radiance,{" "}
                <em className="italic text-[#8F4A4A]">Never Masked</em>
              </h2>
            </FadeUp>

            <FadeUp delay={0.16}>
              <div className="mt-6 space-y-5 text-[15px] sm:text-base leading-[1.8] text-[#6E5E56] font-light">
                <p>
                  At Dolly Bridals, we believe a bride should look unmistakably
                  like herself—elevated, luminous, and serene. For years, Sri
                  Lankan brides were offered heavy, cakey layers that flattened
                  natural warmth. Our signature approach replaces heavy masking
                  with skin-tone-matched HD and Airbrush formulations that move
                  like second skin.
                </p>
                <p>
                  From sunlit morning <em className="italic font-serif text-[#2A211D]">Poruwa</em>{" "}
                  ceremonies in the misty hills of Kandy to grand coastal
                  hotel receptions in Colombo, every look is engineered for
                  tropical humidity, emotional moments, and twelve-hour
                  celebrations. Alongside authentic Kandyan{" "}
                  <em className="italic font-serif text-[#2A211D]">Osariya</em>{" "}
                  and saree draping, our studios offer year-round clinical
                  facials, bridal nail artistry, and restorative body care.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.24}>
              <div className="mt-8 pt-6 border-t border-[#E5DACB] flex flex-wrap items-center gap-8 text-xs tracking-[0.14em] uppercase text-[#2A211D]">
                <span>Private 4:00 AM Dressing Suites</span>
                <span className="text-[#B68D4C]">&bull;</span>
                <span>Islandwide Hotel Coverage</span>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* 4-Pillar Horizontal Strip */}
        <FadeUp delay={0.2}>
          <div className="mt-16 pt-12 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col border-l border-[#E5DACB] pl-5"
              >
                <span className="font-serif text-lg text-[#B68D4C] italic mb-2">
                  {pillar.number}
                </span>
                <h3 className="font-serif text-xl text-[#2A211D] leading-snug mb-2">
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
