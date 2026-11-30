"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Reviews from "@/components/Reviews";
import Booking from "@/components/Booking";
import Contact from "@/components/Contact";
import BridalTipsModal from "@/components/BridalTipsModal";
import BackToTopButton from "@/components/BackToTopButton";

export default function HomePage() {
  const [selectedService, setSelectedService] = useState("Bridal Makeup & Hair");
  const [prepTipsOpen, setPrepTipsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A211D]">
      <Navbar onOpenPrepTips={() => setPrepTipsOpen(true)} />

      <main>
        <Hero />
        <About />
        <Services
          onSelectService={(serviceName) => setSelectedService(serviceName)}
          onOpenPrepTips={() => setPrepTipsOpen(true)}
        />
        <Portfolio />
        <Reviews />
        <Booking
          selectedService={selectedService}
          onServiceChange={(serviceName) => setSelectedService(serviceName)}
        />
      </main>

      <Contact />

      <BridalTipsModal
        isOpen={prepTipsOpen}
        onClose={() => setPrepTipsOpen(false)}
      />

      <BackToTopButton />
    </div>
  );
}
