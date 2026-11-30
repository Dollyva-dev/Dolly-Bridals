"use client";

import { useEffect } from "react";
import { X, Sparkles, ArrowRight } from "lucide-react";
import { PREP_TIPS } from "@/data/salonData";

interface BridalTipsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BridalTipsModal({
  isOpen,
  onClose,
}: BridalTipsModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBookConsultation = () => {
    onClose();
    const bookingEl = document.querySelector("#booking");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="prep-tips-title"
      className="fixed inset-0 z-50 bg-[#2A211D]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FAF7F2] border border-[#E5DACB] p-6 sm:p-10 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preparation guide"
          className="absolute top-5 right-5 p-2 border border-[#E5DACB] text-[#6E5E56] hover:text-[#2A211D] hover:border-[#B68D4C] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        {/* Modal Header */}
        <div className="pr-10 pb-6 border-b border-[#E5DACB]">
          <p className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#B68D4C] font-medium">
            <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>ATELIER GUIDE</span>
          </p>
          <h2
            id="prep-tips-title"
            className="font-serif text-2xl sm:text-3xl text-[#2A211D] mt-2"
          >
            The Sri Lankan Bride&rsquo;s Preparation Guide
          </h2>
          <p className="text-xs sm:text-sm text-[#6E5E56] font-light mt-1.5">
            A calm, proven timeline for radiant skin and effortless Poruwa or
            Western wedding-day dressing.
          </p>
        </div>

        {/* 4 Timeline Cards */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PREP_TIPS.map((tip) => (
            <div
              key={tip.id}
              className="bg-[#FFFDF9] border border-[#E5DACB] p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#B68D4C] font-medium">
                  {tip.timeframe}
                </p>
                <h3 className="font-serif text-xl text-[#2A211D] mt-1">
                  {tip.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#6E5E56] font-light mt-2">
                  {tip.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-7 pt-6 border-t border-[#E5DACB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#6E5E56]">
            Questions about sensitive skin or custom draping?
          </p>
          <button
            type="button"
            onClick={handleBookConsultation}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#8F4A4A] hover:bg-[#733939] text-[#FAF7F2] text-xs tracking-[0.14em] uppercase font-medium transition-colors cursor-pointer"
          >
            <span>Book Your Pre-Bridal Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
