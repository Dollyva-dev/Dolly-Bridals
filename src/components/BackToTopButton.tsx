"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 450);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToHome = () => {
    const homeEl = document.getElementById("home");
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          type="button"
          aria-label="Back to top"
          onClick={scrollToHome}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="group fixed bottom-5 left-5 sm:bottom-7 sm:left-7 z-40 flex items-center justify-center h-11 w-11 rounded-full bg-[#FFFDF9]/90 backdrop-blur-md border border-[#E5DACB] hover:border-[#B68D4C] shadow-[0_12px_28px_-8px_rgba(42,33,29,0.22)] transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68D4C]"
        >
          <ArrowUp
            size={18}
            strokeWidth={1.5}
            className="text-[#2A211D] group-hover:text-[#B68D4C] group-hover:-translate-y-0.5 transition-all duration-300"
          />

          <span
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute left-full ml-3 bg-[#2A211D] text-[#FAF7F2] px-2.5 py-1 rounded-full font-sans text-[10px] tracking-[0.16em] uppercase whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
          >
            Home
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
