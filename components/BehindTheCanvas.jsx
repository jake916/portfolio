"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function BehindTheCanvas() {
  const { title, description, gallery } = portfolioData.behindTheCanvas;

  return (
    <section className="py-24 sm:py-32 relative border-t border-[#1c1c1c] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-[#242424] mb-4">
            <Camera className="w-3.5 h-3.5 text-[#e5a4af]" />
            <span className="text-xs font-mono-code text-[#a09f9c] uppercase tracking-wider">
              Personal Journal
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f0e9f0] mb-5">
            {title}
          </h2>

          <p className="text-base sm:text-lg text-[#a09f9c] leading-relaxed font-normal">
            {description}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14">
          {gallery.map((photo, index) => (
            <div
              key={index}
              className="group relative flex flex-col bg-[#141414] rounded-3xl p-2.5 sm:p-3 border border-[#222222] hover:border-[#383838] transition-all duration-500 hover:-translate-y-1.5"
            >
              {/* Rounded Arch Image Frame */}
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#181818]">
                <Image
                  src={photo.url}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Tag pill */}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono-code text-[#f0e9f0] border border-white/10">
                  {photo.tag}
                </div>

                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
              </div>

              {/* Caption */}
              <div className="p-2.5 text-center">
                <p className="text-xs font-mono-code text-[#a09f9c] group-hover:text-[#deddd9] transition-colors truncate">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="text-center">
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#141414] hover:bg-[#1f1f1f] text-[#f0e9f0] border border-[#2b2b2b] hover:border-[#444444] transition-all duration-300"
          >
            <span>More about me</span>
            <ArrowUpRight className="w-4 h-4 text-[#a09f9c] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
}
