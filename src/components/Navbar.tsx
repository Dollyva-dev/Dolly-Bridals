"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { NAV_LINKS } from "@/data/salonData";

interface NavbarProps {
  onOpenPrepTips: () => void;
}

export default function Navbar({ onOpenPrepTips }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = NAV_LINKS.map((link) => ({
        href: link.href,
        el: document.querySelector(link.href),
      }));

      const scrollPosition = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const current = sections[i];
        if (current.el) {
          const top = (current.el as HTMLElement).offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(current.href);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E5DACB] py-3.5"
            : "bg-transparent border-b border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="group flex flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B68D4C]"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.14em] font-medium text-[#2A211D] leading-none">
              DOLLY BRIDALS
            </span>
            <span className="text-[9px] tracking-[0.28em] uppercase text-[#6E5E56] mt-1.5">
              KANDY &bull; COLOMBO
            </span>
          </a>

          {/* Center Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative py-1 text-[13px] tracking-[0.06em] uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B68D4C] ${
                    isActive
                      ? "text-[#2A211D] font-medium"
                      : "text-[#6E5E56] hover:text-[#2A211D]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#B68D4C] transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenPrepTips}
              className="inline-flex items-center gap-1.5 text-[13px] tracking-[0.04em] text-[#6E5E56] hover:text-[#2A211D] transition-colors border-b border-transparent hover:border-[#B68D4C] pb-0.5 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B68D4C]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B68D4C]" strokeWidth={1.5} />
              <span>Prep Tips</span>
            </button>
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#booking");
              }}
              className="px-5 py-2.5 bg-[#8F4A4A] hover:bg-[#733939] text-[#FAF7F2] text-xs tracking-[0.12em] uppercase font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68D4C]"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={onOpenPrepTips}
              className="text-xs tracking-[0.06em] uppercase text-[#6E5E56] hover:text-[#2A211D] px-2 py-1 cursor-pointer"
            >
              Prep Tips
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="p-2 border border-[#E5DACB] bg-[#FFFDF9]/80 text-[#2A211D] hover:border-[#B68D4C] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#2A211D]/45 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-[#FAF7F2] border-l border-[#E5DACB] flex flex-col justify-between p-7 transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#E5DACB]">
              <div>
                <p className="font-serif text-lg tracking-[0.14em] text-[#2A211D]">
                  DOLLY BRIDALS
                </p>
                <p className="text-[9px] tracking-[0.25em] uppercase text-[#6E5E56] mt-0.5">
                  KANDY &bull; COLOMBO
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 text-[#6E5E56] hover:text-[#2A211D] border border-[#E5DACB] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`font-serif text-2xl tracking-wide transition-colors ${
                      isActive
                        ? "text-[#8F4A4A] italic"
                        : "text-[#2A211D] hover:text-[#8F4A4A]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#E5DACB] flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPrepTips();
              }}
              className="w-full py-3 px-4 border border-[#E5DACB] bg-[#FFFDF9] text-[#2A211D] text-xs tracking-[0.12em] uppercase flex items-center justify-center gap-2 hover:border-[#B68D4C] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B68D4C]" strokeWidth={1.5} />
              <span>Bridal Prep Tips</span>
            </button>
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#booking");
              }}
              className="w-full py-3.5 px-4 bg-[#8F4A4A] hover:bg-[#733939] text-[#FAF7F2] text-xs tracking-[0.14em] uppercase text-center font-medium transition-colors"
            >
              Reserve Your Date
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
