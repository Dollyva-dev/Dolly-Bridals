"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Star, Info, Sparkles } from "lucide-react";
import {
  BRIDAL_PACKAGES,
  BEAUTY_FACIAL_RATES,
  NAIL_WAXING_RATES,
  BODY_TREATMENT_RATES,
  type RateItem,
} from "@/data/salonData";
import { FadeUp } from "./MotionPrimitives";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
  onOpenPrepTips: () => void;
}

type TabKey = "bridal" | "beauty" | "nails";

const TABS: { key: TabKey; label: string }[] = [
  { key: "bridal", label: "Bridal & Wedding Packages" },
  { key: "beauty", label: "Beauty & Facial Treatments" },
  { key: "nails", label: "Nails, Waxing & Body Care" },
];

function RateRow({ item }: { item: RateItem }) {
  if (item.isSignature) {
    return (
      <div className="flex items-baseline justify-between gap-3 px-4 py-3 bg-[#FFFDF9] border border-[#B68D4C]/55">
        <div className="flex items-center gap-2 min-w-0">
          <Star
            className="w-3.5 h-3.5 text-[#B68D4C] shrink-0 fill-[#B68D4C]/20"
            strokeWidth={1.5}
          />
          <span className="text-sm font-medium text-[#2A211D] truncate">
            {item.name}
          </span>
          <span className="hidden sm:inline-block text-[10px] tracking-[0.14em] uppercase text-[#B68D4C] border border-[#B68D4C]/40 px-1.5 py-0.5 shrink-0">
            Signature
          </span>
        </div>
        <div className="flex-1 border-b border-dotted border-[#D8CBB8] mx-2 hidden sm:block" />
        <span className="text-sm font-medium text-[#2A211D] whitespace-nowrap">
          {item.price}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-baseline justify-between gap-3 py-2.5 border-b border-[#E5DACB]/70">
      <span className="text-sm text-[#2A211D] font-normal">{item.name}</span>
      <div className="flex-1 border-b border-dotted border-[#D8CBB8] mx-2" />
      <span className="text-sm text-[#6E5E56] font-medium whitespace-nowrap">
        {item.price}
      </span>
    </div>
  );
}

export default function Services({
  onSelectService,
  onOpenPrepTips,
}: ServicesProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("bridal");

  const handleBookPackage = (packageName: string) => {
    onSelectService(packageName);
    const bookingEl = document.querySelector("#booking");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <FadeUp className="max-w-2xl mx-auto text-center">
          <p className="text-xs tracking-[0.22em] uppercase text-[#B68D4C] font-medium mb-3">
            ATELIER MENU &amp; RATES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2A211D] font-normal">
            Curated Services &amp; Packages
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#6E5E56] font-light leading-relaxed">
            Bespoke bridal retainers and transparent LKR salon rates—crafted
            with international formulations for lasting elegance.
          </p>
        </FadeUp>

        {/* Interactive 3-Tab Switcher */}
        <div className="mt-12 border-b border-[#E5DACB] flex flex-wrap justify-center gap-4 sm:gap-10">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`relative pb-4 text-xs sm:text-sm tracking-[0.1em] uppercase transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B68D4C] ${
                  isActive
                    ? "text-[#2A211D] font-medium"
                    : "text-[#6E5E56] hover:text-[#2A211D]"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="servicesActiveTab"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#8F4A4A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-12">
          {activeTab === "bridal" && (
            <motion.div
              key="bridal"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {BRIDAL_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between bg-[#FFFDF9] border border-[#E5DACB] p-7 sm:p-8 hover:border-[#B68D4C] transition-colors duration-300"
                >
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#B68D4C] mb-2">
                      {pkg.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl text-[#2A211D] font-normal pb-4 border-b border-[#E5DACB]">
                      {pkg.title}
                    </h3>

                    <ul className="mt-5 space-y-3">
                      {pkg.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#6E5E56] font-light leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[#B68D4C] shrink-0 mt-0.5"
                            strokeWidth={1.5}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#E5DACB]/70">
                    <button
                      type="button"
                      onClick={() => handleBookPackage(pkg.title)}
                      className={`w-full py-3 px-5 text-xs tracking-[0.14em] uppercase font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68D4C] ${
                        pkg.isCustom
                          ? "border border-[#8F4A4A] text-[#8F4A4A] hover:bg-[#8F4A4A] hover:text-[#FAF7F2]"
                          : "bg-[#8F4A4A] hover:bg-[#733939] text-[#FAF7F2]"
                      }`}
                    >
                      {pkg.ctaLabel}
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "beauty" && (
            <motion.div
              key="beauty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FFFDF9] border border-[#E5DACB] p-6 sm:p-10 lg:p-12"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E5DACB]">
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#B68D4C]">
                    FACIAL &amp; SKIN MENU
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#2A211D] mt-1">
                    Beauty &amp; Facial Treatments
                  </h3>
                </div>
                <p className="text-xs text-[#6E5E56] flex items-center gap-1.5">
                  <Star
                    className="w-3.5 h-3.5 text-[#B68D4C] fill-[#B68D4C]/20"
                    strokeWidth={1.5}
                  />
                  <span>Denotes Signature Pre-Bridal Treatment</span>
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-4">
                <div className="space-y-3">
                  {BEAUTY_FACIAL_RATES.slice(0, 8).map((item) => (
                    <RateRow key={item.id} item={item} />
                  ))}
                </div>
                <div className="space-y-3">
                  {BEAUTY_FACIAL_RATES.slice(8).map((item) => (
                    <RateRow key={item.id} item={item} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "nails" && (
            <motion.div
              key="nails"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Nail & Waxing Packages */}
              <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#E5DACB] p-6 sm:p-10">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#B68D4C]">
                  HANDS, FEET &amp; SMOOTHING
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#2A211D] mt-1 pb-5 mb-6 border-b border-[#E5DACB]">
                  Nail &amp; Waxing Packages
                </h3>
                <div className="space-y-3">
                  {NAIL_WAXING_RATES.map((item) => (
                    <RateRow key={item.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Special Body Treatments */}
              <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#E5DACB] p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#B68D4C]">
                    RESTORATIVE RITUALS
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#2A211D] mt-1 pb-5 mb-6 border-b border-[#E5DACB]">
                    Special Body Treatments
                  </h3>
                  <div className="space-y-4">
                    {BODY_TREATMENT_RATES.map((item) => (
                      <RateRow key={item.id} item={item} />
                    ))}
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-[#E5DACB]">
                  <p className="text-xs text-[#6E5E56] leading-relaxed mb-4">
                    All body polishing and back treatments use gentle botanical
                    brightening packs tailored for sensitive South Asian skin.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleBookPackage("Body Polish (with body pack) (15,000 LKR)")
                    }
                    className="w-full py-3 px-5 bg-[#8F4A4A] hover:bg-[#733939] text-[#FAF7F2] text-xs tracking-[0.14em] uppercase font-medium transition-colors cursor-pointer"
                  >
                    Book a Spa Session
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Important Information Callout */}
        <FadeUp delay={0.12}>
          <div className="mt-12 bg-[#F2EAE0] border border-[#E5DACB] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Info
                className="w-5 h-5 text-[#B68D4C] shrink-0 mt-0.5"
                strokeWidth={1.5}
              />
              <div className="space-y-1.5 text-xs sm:text-[13px] text-[#6E5E56] leading-relaxed">
                <p className="font-medium text-[#2A211D] tracking-[0.06em] uppercase text-[11px]">
                  Important Atelier Information
                </p>
                <p>
                  Advance booking is recommended <strong className="font-medium text-[#2A211D]">3–6 months prior</strong> for
                  auspicious bridal dates. A complimentary pre-bridal
                  consultation is included with all full bridal packages.
                  On-location hotel dressing is available islandwide, and
                  complimentary patch tests are offered for sensitive skin
                  before facials.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenPrepTips}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FFFDF9] border border-[#B68D4C]/60 hover:border-[#8F4A4A] text-xs tracking-[0.12em] uppercase text-[#2A211D] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B68D4C]" strokeWidth={1.5} />
              <span>Read Bridal Prep Tips</span>
            </button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
