"use client";

import { useState } from "react";
import { Mail, MapPin, Sparkles, ChevronDown, Check, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { portfolioData } from "@/data/portfolioData";

export default function ContactPage() {
  const [selectedTypes, setSelectedTypes] = useState(["UI/UX"]);
  const [formData, setFormData] = useState({ name: "", email: "", timeline: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const projectTypes = [
    "UI/UX",
    "Graphics Design",
    "Branding",
    "Software",
    "Websites",
    "Landing Page",
    "Social Media Campaign Design",
  ];

  const toggleType = (type) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", timeline: "", message: "" });
    }, 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f0e9f0]">
      <Navbar />

      <main className="flex-1 pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          {/* Header */}
          <div className="max-w-3xl mb-16">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af]">
                Inquiry
              </span>
              <span className="text-[#383838]">·</span>
              <span className="text-xs font-mono-code text-[#a09f9c]">
                Open for Q1/Q2 2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#f0e9f0] mb-6">
              Let’s talk
            </h1>

            <p className="text-base sm:text-lg text-[#a09f9c] leading-relaxed font-normal">
              Have a project in mind, a question, or just want to say hi? Reach out directly. I usually reply within 2 business days.
            </p>
          </div>

          {/* Form and Contact Meta Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-28">
            {/* Left Inquiry Form (7 Cols) */}
            <div className="lg:col-span-7 bg-[#141414] rounded-3xl p-6 sm:p-10 border border-[#222222]">
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                {/* Project Types Selection */}
                <div>
                  <label className="block text-xs font-mono-code uppercase tracking-wider text-[#deddd9] mb-3">
                    Project Type (Select all that apply)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {projectTypes.map((type) => {
                      const isSelected = selectedTypes.includes(type);
                      return (
                        <button
                          type="button"
                          key={type}
                          onClick={() => toggleType(type)}
                          className={`px-4 py-2 rounded-full text-xs font-mono-code transition-all duration-300 ${
                            isSelected
                              ? "bg-[#f0e9f0] text-[#0b0b0b] font-semibold"
                              : "bg-[#1a1a1a] text-[#a09f9c] border border-[#282828] hover:border-[#3d3d3d] hover:text-[#f0e9f0]"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Email inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono-code uppercase tracking-wider text-[#deddd9] mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Camille Laurent"
                      className="w-full bg-[#1a1a1a] border border-[#2b2b2b] rounded-xl px-4 py-3 text-sm text-[#f0e9f0] placeholder-[#666666] focus:outline-none focus:border-[#e5a4af] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code uppercase tracking-wider text-[#deddd9] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. camille@kaia.com"
                      className="w-full bg-[#1a1a1a] border border-[#2b2b2b] rounded-xl px-4 py-3 text-sm text-[#f0e9f0] placeholder-[#666666] focus:outline-none focus:border-[#e5a4af] transition-colors"
                    />
                  </div>
                </div>

                {/* Timeline input */}
                <div>
                  <label className="block text-xs font-mono-code uppercase tracking-wider text-[#deddd9] mb-2">
                    Ideal Timeline / Launch Date
                  </label>
                  <input
                    type="text"
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    placeholder="e.g. 4-6 weeks / Launching Q2"
                    className="w-full bg-[#1a1a1a] border border-[#2b2b2b] rounded-xl px-4 py-3 text-sm text-[#f0e9f0] placeholder-[#666666] focus:outline-none focus:border-[#e5a4af] transition-colors"
                  />
                </div>

                {/* Message input */}
                <div>
                  <label className="block text-xs font-mono-code uppercase tracking-wider text-[#deddd9] mb-2">
                    Project Details & Goals
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me a bit about what you're building, key milestones, and references..."
                    className="w-full bg-[#1a1a1a] border border-[#2b2b2b] rounded-xl p-4 text-sm text-[#f0e9f0] placeholder-[#666666] focus:outline-none focus:border-[#e5a4af] transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full py-4 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#f0e9f0] hover:bg-white text-[#0b0b0b] transition-all flex items-center justify-center gap-2 shadow-xl"
                >
                  {submitted ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Message received! Thank you.</span>
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Meta Column (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-[#141414] rounded-3xl p-6 sm:p-8 border border-[#222222]">
                <span className="text-xs font-mono-code text-[#e5a4af] uppercase tracking-wider block mb-2">
                  Direct Email
                </span>
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  className="text-lg font-semibold text-[#f0e9f0] hover:underline"
                >
                  {portfolioData.profile.email}
                </a>
              </div>

              <div className="bg-[#141414] rounded-3xl p-6 sm:p-8 border border-[#222222]">
                <span className="text-xs font-mono-code text-[#e5a4af] uppercase tracking-wider block mb-2">
                  Phone
                </span>
                <a
                  href={`tel:${portfolioData.profile.phone.replace(/\s+/g, "")}`}
                  className="text-lg font-semibold text-[#f0e9f0] hover:underline"
                >
                  {portfolioData.profile.phone}
                </a>
              </div>

              <div className="bg-[#141414] rounded-3xl p-6 sm:p-8 border border-[#222222]">
                <span className="text-xs font-mono-code text-[#e5a4af] uppercase tracking-wider block mb-2">
                  Location
                </span>
                <p className="text-lg font-semibold text-[#f0e9f0]">
                  {portfolioData.profile.location}
                </p>
                <p className="text-xs text-[#a09f9c] mt-1">
                  Central Africa Time (CAT)
                </p>
              </div>

              <div className="bg-[#141414] rounded-3xl p-6 sm:p-8 border border-[#222222]">
                <span className="text-xs font-mono-code text-[#e5a4af] uppercase tracking-wider block mb-2">
                  Current Status
                </span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-base font-semibold text-[#f0e9f0]">
                    {portfolioData.profile.availability}
                  </span>
                </div>
                <p className="text-xs text-[#a09f9c] mt-2 leading-relaxed">
                  Booking new partnerships for Q1/Q2 2026. Accepting selected product design sprints and branding commissions.
                </p>
              </div>
            </div>
          </div>

          {/* FAQs Accordion */}
          <section className="pt-16 border-t border-[#1c1c1c]">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] block mb-2">
                Questions
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#f0e9f0] mb-3">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-[#a09f9c]">
                The questions I hear most often. Still curious? Drop me a line above.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-[#1f1f1f] max-w-4xl">
              {portfolioData.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="py-6">
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-left text-lg sm:text-xl font-medium text-[#f0e9f0] hover:text-white transition-colors focus:outline-none"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#a09f9c] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#e5a4af]" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <p className="mt-4 text-sm sm:text-base text-[#a09f9c] leading-relaxed animate-fadeIn">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
