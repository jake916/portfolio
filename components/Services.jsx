"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Services() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const services = portfolioData.services;

  return (
    <section id="skills" className="py-24 sm:py-32 relative border-t border-[#1c1c1c] bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af]">
                Capabilities
              </span>
              <span className="text-[#383838]">·</span>
              <span className="text-xs font-mono-code text-[#a09f9c]">
                03 Core Skills
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f0e9f0]">
              Skills
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#a09f9c] leading-relaxed font-normal">
            Combining fullstack engineering, AI product development, and thoughtful interface design to ship complete digital products.
          </p>
        </div>

        {/* Desktop Split View / Interactive List + Live Image Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Skills Selector List (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-[#1f1f1f]">
            {services.map((service, index) => {
              const isActive = activeServiceIndex === index;
              return (
                <div
                  key={service.number}
                  onMouseEnter={() => setActiveServiceIndex(index)}
                  onClick={() => setActiveServiceIndex(index)}
                  className={`group cursor-pointer py-7 px-4 sm:px-6 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? "bg-[#141414] border border-[#2b2b2b]"
                      : "hover:bg-[#121212] border border-transparent"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span className="text-xs font-mono-code text-[#a09f9c] pt-1.5 shrink-0">
                        {service.number}
                      </span>
                      <div className="flex flex-col">
                        <h3
                          className={`text-2xl sm:text-3xl font-medium tracking-tight transition-colors ${
                            isActive
                              ? "text-white"
                              : "text-[#a09f9c] group-hover:text-[#f0e9f0]"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p
                          className={`mt-2 text-sm sm:text-base leading-relaxed transition-all duration-300 ${
                            isActive
                              ? "text-[#deddd9] opacity-100"
                              : "text-[#6e6d6a] opacity-80"
                          }`}
                        >
                          {service.description}
                        </p>

                        {/* Deliverables tags visible when active */}
                        {isActive && (
                          <div className="mt-4 flex flex-wrap gap-2 animate-fadeIn">
                            {service.deliverables.map((item, dIdx) => (
                              <span
                                key={dIdx}
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-code bg-[#1a1a1a] text-[#a09f9c] border border-[#272727]"
                              >
                                <Check className="w-3 h-3 text-[#e5a4af]" />
                                {item}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                        isActive
                          ? "bg-[#f0e9f0] text-[#0b0b0b] border-[#f0e9f0]"
                          : "bg-transparent text-[#787876] border-[#222222] group-hover:border-[#383838] group-hover:text-[#f0e9f0]"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Live Visual Showcase (5 Cols) */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden border border-[#2a2a2a] bg-[#141414] shadow-2xl p-3">
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <Image
                    key={activeServiceIndex}
                    src={services[activeServiceIndex].image}
                    alt={services[activeServiceIndex].alt}
                    fill
                    sizes="400px"
                    className="object-cover transition-all duration-700 ease-out animate-fadeIn"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>

                  {/* Corner indicator overlay */}
                  <div className="absolute bottom-5 inset-x-5 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#e5a4af]">
                        Skill {services[activeServiceIndex].number}
                      </span>
                      <h4 className="text-lg font-semibold text-white">
                        {services[activeServiceIndex].title}
                      </h4>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono-code text-[#f0e9f0]">
                      Core Discipline
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* View My Skill Set CTA Button */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/skills"
            className="group inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-medium bg-[#171518] hover:bg-[#f0e9f0] text-[#f0e9f0] hover:text-[#0b0b0b] border border-[#2a272c] hover:border-[#f0e9f0] transition-all duration-300"
          >
            <span>View my skill set</span>
            <ArrowRight className="w-4 h-4 text-[#a09f9c] group-hover:text-[#0b0b0b] transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
