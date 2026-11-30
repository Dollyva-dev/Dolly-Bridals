"use client";

import { Star, Quote } from "lucide-react";
import { REVIEWS } from "@/data/salonData";
import { FadeUp } from "./MotionPrimitives";

function FiveStars() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-3.5 h-3.5 text-[#B68D4C] fill-[#B68D4C]"
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const featured = REVIEWS.find((r) => r.featured) ?? REVIEWS[0];
  const secondary = REVIEWS.filter((r) => r.id !== featured.id);

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-[#F2EAE0] border-y border-[#E5DACB]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <FadeUp className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs tracking-[0.22em] uppercase text-[#B68D4C] font-medium mb-3">
            CLIENT STORIES &amp; BRIDE REVIEWS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2A211D] font-normal">
            Words From Our <em className="italic text-[#8F4A4A]">Brides</em>
          </h2>
        </FadeUp>

        {/* Featured Editorial Pull-Quote */}
        <FadeUp delay={0.08}>
          <div className="bg-[#FFFDF9] border border-[#E5DACB] p-8 sm:p-12 lg:p-14 max-w-5xl mx-auto mb-10 text-center relative">
            <Quote
              className="w-7 h-7 text-[#B68D4C]/60 mx-auto mb-5"
              strokeWidth={1.25}
            />
            <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-[1.75rem] leading-[1.55] text-[#2A211D] max-w-3xl mx-auto">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
            <div className="mt-7 flex flex-col items-center gap-2">
              <FiveStars />
              <p className="font-serif text-xl text-[#2A211D] mt-1">
                {featured.couple}
              </p>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E5E56]">
                {featured.context}
              </p>
            </div>
          </div>
        </FadeUp>

        {/* 3 Secondary Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondary.map((review, index) => (
            <FadeUp key={review.id} delay={0.1 + index * 0.08}>
              <div className="h-full bg-[#FFFDF9] border border-[#E5DACB] p-7 flex flex-col justify-between">
                <div>
                  <FiveStars />
                  <p className="mt-5 text-sm leading-[1.8] text-[#6E5E56] font-light">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-7 pt-5 border-t border-[#E5DACB]">
                  <p className="font-serif text-lg text-[#2A211D]">
                    {review.couple}
                  </p>
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#B68D4C] mt-0.5">
                    {review.context}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
