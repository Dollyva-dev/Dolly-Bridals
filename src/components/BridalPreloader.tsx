"use client";

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function BridalPreloader() {
  const [isVisible, setIsVisible] = useState(true);

  const rootRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const crestGroupRef = useRef<HTMLDivElement>(null);
  const archPathRef = useRef<SVGPathElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const sublabelRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    // Pitch Mode: plays on every full page reload.
    // To enable "once per browser session" in production, uncomment the 3 lines below:
    // if (sessionStorage.getItem("dolly_bridals_seen")) {
    //   setIsVisible(false);
    //   return;
    // }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      document.body.style.overflow = "";
      setIsVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const archPath = archPathRef.current;
      const totalLength = archPath ? archPath.getTotalLength() : 600;

      if (archPath) {
        gsap.set(archPath, {
          strokeDasharray: totalLength,
          strokeDashoffset: totalLength,
        });
      }

      gsap.set(wordmarkRef.current, { yPercent: 110 });
      gsap.set(sublabelRef.current, { opacity: 0, y: 10 });
      gsap.set(progressBarRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      const heroRevealEl = document.querySelector("[data-hero-reveal]");
      if (heroRevealEl) {
        gsap.set(heroRevealEl, { scale: 1.05 });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          // sessionStorage.setItem("dolly_bridals_seen", "1");
          setIsVisible(false);
        },
      });

      // Phase 1 — Crest Draw & Typography Reveal (0.0s – 1.0s)
      if (archPath) {
        tl.to(
          archPath,
          {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: "power2.inOut",
          },
          0
        );
      }

      tl.to(
        progressBarRef.current,
        {
          scaleX: 1,
          duration: 0.95,
          ease: "power2.inOut",
        },
        0.05
      );

      tl.to(
        wordmarkRef.current,
        {
          yPercent: 0,
          duration: 0.75,
          ease: "power3.out",
        },
        0.15
      );

      tl.to(
        sublabelRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        },
        0.45
      );

      // Phase 2 — Crest Dissolve (1.05s – 1.35s)
      tl.to(
        crestGroupRef.current,
        {
          y: -18,
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
        },
        1.05
      );

      // Phase 3 — Silk Veil Parting (1.25s – 2.1s)
      tl.to(
        leftCurtainRef.current,
        {
          xPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
        },
        1.25
      );

      tl.to(
        rightCurtainRef.current,
        {
          xPercent: 100,
          duration: 0.85,
          ease: "power4.inOut",
        },
        1.25
      );

      if (heroRevealEl) {
        tl.to(
          heroRevealEl,
          {
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
          },
          1.35
        );
      }
    }, rootRef);

    return () => {
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex overflow-hidden"
    >
      {/* Left Silk Veil Curtain */}
      <div
        ref={leftCurtainRef}
        className="w-1/2 h-full bg-[#2A211D] border-r border-[#B68D4C]/30"
      />

      {/* Right Silk Veil Curtain */}
      <div
        ref={rightCurtainRef}
        className="w-1/2 h-full bg-[#2A211D]"
      />

      {/* Centered Atelier Crest */}
      <div
        ref={crestGroupRef}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6"
      >
        <div className="relative flex items-center justify-center w-[180px] h-[230px]">
          {/* Minimalist Antique Gold Arch Frame */}
          <svg
            width="180"
            height="230"
            viewBox="0 0 180 230"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full"
          >
            <path
              ref={archPathRef}
              d="M 1 229 L 1 90 A 89 89 0 0 1 179 90 L 179 229 Z"
              stroke="#B68D4C"
              strokeWidth="1"
            />
          </svg>

          {/* Masked Brand Typography */}
          <div className="relative z-10 flex flex-col items-center text-center px-3 pt-4">
            <div className="overflow-hidden">
              <span
                ref={wordmarkRef}
                className="block font-serif text-lg tracking-[0.2em] uppercase font-medium text-[#FAF7F2] leading-tight whitespace-nowrap"
              >
                DOLLY BRIDALS
              </span>
            </div>
            <span
              ref={sublabelRef}
              className="mt-2.5 block font-sans text-[9px] tracking-[0.28em] uppercase text-[#B68D4C]"
            >
              KANDY &bull; COLOMBO
            </span>
          </div>
        </div>

        {/* Thin Horizontal Gold Progress Track */}
        <div className="mt-6 w-36 h-[1px] bg-[#FAF7F2]/15 overflow-hidden">
          <div
            ref={progressBarRef}
            className="w-full h-full bg-[#B68D4C]"
          />
        </div>
      </div>
    </div>
  );
}
