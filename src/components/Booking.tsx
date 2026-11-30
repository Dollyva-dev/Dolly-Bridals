"use client";

import { useState, useEffect, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Calendar, ArrowRight, RotateCcw } from "lucide-react";
import { ALL_BOOKABLE_OPTIONS } from "@/data/salonData";
import { FadeUp } from "./MotionPrimitives";

interface BookingProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

const STEPS = [
  {
    number: "01.",
    title: "Share Your Date & Style",
    description:
      "Tell us your ceremony date, preferred studio or hotel venue, and whether you envision Kandyan Osariya, Western, or Homecoming artistry.",
  },
  {
    number: "02.",
    title: "Private Consultation & Skin Plan",
    description:
      "Meet our lead stylist in Kandy or Colombo to align on undertones, jewelry placement, hair silhouettes, and a pre-bridal skin timeline.",
  },
  {
    number: "03.",
    title: "Seamless Wedding Day Artistry",
    description:
      "Arrive to a serene, unhurried 4:00 AM dressing suite or welcome our on-location team directly to your hotel suite.",
  },
];

const STUDIO_OPTIONS = [
  "Kandy Flagship Studio",
  "Colombo Boutique Studio",
  "On-Location Hotel / Home Dressing",
];

export default function Booking({
  selectedService,
  onServiceChange,
}: BookingProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [studio, setStudio] = useState(STUDIO_OPTIONS[0]);
  const [eventDate, setEventDate] = useState("");
  const [service, setService] = useState(selectedService || "Bridal Makeup & Hair");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Ayubowan Dolly Bridals! I would like to inquire about a booking.\n\n` +
      `• Name: ${fullName}\n` +
      `• Mobile: ${phone}\n` +
      `• Studio / Location: ${studio}\n` +
      `• Preferred Date: ${eventDate || "To be confirmed"}\n` +
      `• Package / Service: ${service}\n` +
      (notes.trim() ? `• Venue / Notes: ${notes.trim()}\n` : "")
  );

  const whatsappUrl = `https://wa.me/94770000000?text=${whatsappText}`;

  return (
    <section id="booking" className="py-20 sm:py-28 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Timeline Column */}
          <div className="lg:col-span-5">
            <FadeUp>
              <p className="text-xs tracking-[0.22em] uppercase text-[#B68D4C] font-medium mb-3">
                RESERVATIONS &amp; INQUIRIES
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2A211D] font-normal leading-[1.12]">
                Begin Your{" "}
                <em className="italic text-[#8F4A4A]">Bridal Journey</em>
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#6E5E56] font-light leading-relaxed">
                Every bridal date is reserved exclusively to ensure calm,
                unhurried attention. Request availability for our Kandy or
                Colombo studios, or book an on-location hotel team.
              </p>
            </FadeUp>

            {/* 3-Step Vertical Timeline */}
            <FadeUp delay={0.12}>
              <div className="mt-10 space-y-7 border-l border-[#E5DACB] pl-6">
                {STEPS.map((step) => (
                  <div key={step.number} className="relative">
                    <span className="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-[#B68D4C]" />
                    <p className="font-serif text-lg text-[#B68D4C] italic leading-none">
                      {step.number}
                    </p>
                    <h3 className="font-serif text-xl text-[#2A211D] mt-1">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#6E5E56] font-light leading-relaxed mt-1.5">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right Elevated Alabaster Booking Form */}
          <div className="lg:col-span-7">
            <FadeUp delay={0.1}>
              <div className="bg-[#FFFDF9] border border-[#E5DACB] p-7 sm:p-10 lg:p-12">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="pb-4 border-b border-[#E5DACB]">
                      <h3 className="font-serif text-2xl text-[#2A211D]">
                        Request Availability &amp; Custom Quote
                      </h3>
                      <p className="text-xs text-[#6E5E56] mt-1">
                        Our bridal concierge responds within 4 business hours.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-[11px] tracking-[0.14em] uppercase text-[#6E5E56] mb-2"
                        >
                          Full Name <span className="text-[#8F4A4A]">*</span>
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Dilini Wickramasinghe"
                          className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DACB] text-sm text-[#2A211D] placeholder:text-[#6E5E56]/55 focus:outline-none focus:border-[#B68D4C] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-[11px] tracking-[0.14em] uppercase text-[#6E5E56] mb-2"
                        >
                          Mobile / WhatsApp Number{" "}
                          <span className="text-[#8F4A4A]">*</span>
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+94 77 123 4567"
                          className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DACB] text-sm text-[#2A211D] placeholder:text-[#6E5E56]/55 focus:outline-none focus:border-[#B68D4C] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="booking-studio"
                          className="block text-[11px] tracking-[0.14em] uppercase text-[#6E5E56] mb-2"
                        >
                          Preferred Studio / Dressing Location
                        </label>
                        <select
                          id="booking-studio"
                          value={studio}
                          onChange={(e) => setStudio(e.target.value)}
                          className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DACB] text-sm text-[#2A211D] focus:outline-none focus:border-[#B68D4C] transition-colors"
                        >
                          {STUDIO_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-[11px] tracking-[0.14em] uppercase text-[#6E5E56] mb-2"
                        >
                          Event or Appointment Date
                        </label>
                        <div className="relative">
                          <input
                            id="booking-date"
                            type="date"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DACB] text-sm text-[#2A211D] focus:outline-none focus:border-[#B68D4C] transition-colors"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-[11px] tracking-[0.14em] uppercase text-[#6E5E56] mb-2"
                      >
                        Selected Package / Service
                      </label>
                      <select
                        id="booking-service"
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          onServiceChange(e.target.value);
                        }}
                        className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DACB] text-sm text-[#2A211D] focus:outline-none focus:border-[#B68D4C] transition-colors"
                      >
                        {ALL_BOOKABLE_OPTIONS.map((group) => (
                          <optgroup key={group.group} label={group.group}>
                            {group.items.map((item) => (
                              <option key={item} value={item}>
                                {item}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-[11px] tracking-[0.14em] uppercase text-[#6E5E56] mb-2"
                      >
                        Event Venue / Notes{" "}
                        <span className="normal-case tracking-normal text-[#6E5E56]/70">
                          (Optional)
                        </span>
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share your hotel/venue, dressing time, or number of bridesmaids..."
                        className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DACB] text-sm text-[#2A211D] placeholder:text-[#6E5E56]/55 focus:outline-none focus:border-[#B68D4C] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 px-6 bg-[#8F4A4A] hover:bg-[#733939] text-[#FAF7F2] text-xs tracking-[0.16em] uppercase font-medium flex items-center justify-center gap-2.5 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68D4C]"
                    >
                      <span>Request Booking &amp; Quote</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </form>
                ) : (
                  <div className="py-4 space-y-6">
                    <div className="flex items-start gap-4 pb-6 border-b border-[#E5DACB]">
                      <CheckCircle2
                        className="w-7 h-7 text-[#B68D4C] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <div>
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#B68D4C]">
                          INQUIRY PREPARED
                        </p>
                        <h3 className="font-serif text-2xl sm:text-3xl text-[#2A211D] mt-1">
                          Thank You, {fullName}
                        </h3>
                        <p className="text-sm text-[#6E5E56] mt-1.5 font-light">
                          Your bridal &amp; beauty request is ready. Send it
                          directly to our WhatsApp concierge for instant date
                          verification.
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF7F2] border border-[#E5DACB] p-5 text-sm">
                      <div>
                        <dt className="text-[10px] tracking-[0.16em] uppercase text-[#6E5E56]">
                          Studio / Location
                        </dt>
                        <dd className="text-[#2A211D] font-medium mt-0.5">
                          {studio}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] tracking-[0.16em] uppercase text-[#6E5E56]">
                          Preferred Date
                        </dt>
                        <dd className="text-[#2A211D] font-medium mt-0.5 flex items-center gap-1.5">
                          <Calendar
                            className="w-3.5 h-3.5 text-[#B68D4C]"
                            strokeWidth={1.5}
                          />
                          <span>{eventDate || "To be confirmed"}</span>
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[10px] tracking-[0.16em] uppercase text-[#6E5E56]">
                          Selected Package / Service
                        </dt>
                        <dd className="text-[#2A211D] font-medium mt-0.5">
                          {service}
                        </dd>
                      </div>
                      {notes.trim() && (
                        <div className="sm:col-span-2">
                          <dt className="text-[10px] tracking-[0.16em] uppercase text-[#6E5E56]">
                            Notes
                          </dt>
                          <dd className="text-[#6E5E56] mt-0.5">{notes}</dd>
                        </div>
                      )}
                    </dl>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-4 px-6 bg-[#8F4A4A] hover:bg-[#733939] text-[#FAF7F2] text-xs tracking-[0.14em] uppercase font-medium flex items-center justify-center gap-2.5 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                        <span>Send Inquiry Directly on WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="py-4 px-5 border border-[#E5DACB] hover:border-[#B68D4C] text-[#6E5E56] hover:text-[#2A211D] text-xs tracking-[0.12em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Edit</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
