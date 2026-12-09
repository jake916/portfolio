"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Testimonials() {
  const testimonials = portfolioData.testimonials;

  return (
    <section className="py-24 sm:py-32 relative border-t border-[#1c1c1c] bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af]">
                Endorsements
              </span>
              <span className="text-[#383838]">·</span>
              <span className="text-xs font-mono-code text-[#a09f9c]">
                Client Feedback
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f0e9f0]">
              What People Say
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#a09f9c] leading-relaxed font-normal">
            Founders, product teams and brands I’ve had the chance to work with, in their own words.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col justify-between bg-[#141414] rounded-3xl p-6 sm:p-8 border border-[#222222] hover:border-[#383838] transition-all duration-300 hover:shadow-2xl hover:shadow-black/60"
            >
              {/* Quote icon & text */}
              <div>
                <div className="w-10 h-10 rounded-full bg-[#1b1b1b] border border-[#282828] flex items-center justify-center text-[#e5a4af] mb-6">
                  <Quote className="w-4 h-4 fill-current opacity-80" />
                </div>

                <blockquote className="text-base sm:text-lg text-[#deddd9] leading-relaxed font-normal mb-8">
                  “{item.quote}”
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-[#202020]">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#333333] shrink-0 bg-[#1c1c1c]">
                  <Image
                    src={item.avatar}
                    alt={item.author}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col">
                  <cite className="not-italic text-sm font-semibold text-[#f0e9f0]">
                    {item.author}
                  </cite>
                  <span className="text-xs text-[#a09f9c]">
                    {item.role}, <span className="text-[#deddd9]">{item.company}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
