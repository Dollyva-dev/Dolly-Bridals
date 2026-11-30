"use client";

import { useState, useEffect, useCallback } from "react";
import EditorialImage from "./EditorialImage";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { PORTFOLIO_ITEMS, type PortfolioItem } from "@/data/salonData";
import { FadeUp } from "./MotionPrimitives";

const CATEGORIES: ("All" | PortfolioItem["category"])[] = [
  "All",
  "Kandyan Bridal",
  "Western Bridal",
  "Engagement & Homecoming",
  "Salon & Party Glam",
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | PortfolioItem["category"]
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-28 bg-[#FAF7F2] border-t border-[#E5DACB]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <FadeUp>
            <p className="text-xs tracking-[0.22em] uppercase text-[#B68D4C] font-medium mb-3">
              CURATED LOOKBOOK
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2A211D] font-normal">
              Bridal &amp; Editorial{" "}
              <em className="italic text-[#8F4A4A]">Portfolio</em>
            </h2>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 text-xs tracking-[0.08em] uppercase border transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B68D4C] ${
                      isActive
                        ? "bg-[#2A211D] text-[#FAF7F2] border-[#2A211D]"
                        : "bg-[#FFFDF9] text-[#6E5E56] border-[#E5DACB] hover:border-[#B68D4C] hover:text-[#2A211D]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </FadeUp>
        </div>

        {/* Editorial Masonry-Inspired Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, idx) => {
            const aspectClass =
              item.aspect === "tall"
                ? "aspect-[3/4]"
                : item.aspect === "wide"
                ? "aspect-[4/3] sm:aspect-[3/4] lg:aspect-[4/5]"
                : "aspect-square sm:aspect-[3/4]";

            return (
              <FadeUp key={item.id} delay={(idx % 4) * 0.06}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative w-full text-left bg-[#FFFDF9] p-1.5 border border-[#E5DACB] hover:border-[#B68D4C] transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68D4C]"
                >
                  <div
                    className={`relative w-full ${aspectClass} overflow-hidden bg-[#EAE0D2]`}
                  >
                    <EditorialImage
                      src={item.src}
                      alt={item.title}
                      fallbackLabel={item.title}
                      fill
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />

                    {/* Subtle Editorial Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2A211D]/80 via-[#2A211D]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                      <div className="flex justify-end">
                        <span className="p-2 bg-[#FAF7F2]/90 text-[#2A211D]">
                          <Expand className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </span>
                      </div>
                      <div>
                        <p className="text-[10px] tracking-[0.16em] uppercase text-[#E5DACB]">
                          {item.category}
                        </p>
                        <p className="font-serif text-lg text-[#FAF7F2] leading-snug mt-0.5">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#E5DACB]/90 mt-1">
                          {item.finish}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              </FadeUp>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#2A211D]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close gallery"
            className="absolute top-5 right-5 p-2.5 border border-[#FAF7F2]/25 text-[#FAF7F2] hover:border-[#B68D4C] hover:text-[#B68D4C] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 p-3 border border-[#FAF7F2]/25 text-[#FAF7F2] hover:border-[#B68D4C] hover:text-[#B68D4C] transition-colors cursor-pointer z-10"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 p-3 border border-[#FAF7F2]/25 text-[#FAF7F2] hover:border-[#B68D4C] hover:text-[#B68D4C] transition-colors cursor-pointer z-10"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </>
          )}

          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-h-[75vh] aspect-[4/5] sm:aspect-[4/3] bg-[#EAE0D2] border border-[#FAF7F2]/20 overflow-hidden">
              <EditorialImage
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                fallbackLabel={activeLightboxItem.title}
                fill
                sizes="90vw"
              />
            </div>

            <div className="mt-4 w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#FAF7F2] px-1">
              <div>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#B68D4C]">
                  {activeLightboxItem.category}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl mt-0.5">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <p className="text-xs text-[#E5DACB] tracking-wide">
                {activeLightboxItem.finish} &bull;{" "}
                {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
