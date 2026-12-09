"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { portfolioData } from "@/data/portfolioData";

export default function WorksPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Softwares", "Website", "Designs", "Interfaces", "Videos"];

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.tag === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f0e9f0]">
      <Navbar />

      <main className="flex-1 pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          {/* Page Header */}
          <div className="max-w-3xl mb-14">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af]">
                Archive
              </span>
              <span className="text-[#383838]">·</span>
              <span className="text-xs font-mono-code text-[#a09f9c]">
                Case Studies ({portfolioData.projects.length})
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#f0e9f0] mb-6">
              Works
            </h1>

            <p className="text-base sm:text-lg text-[#a09f9c] leading-relaxed font-normal">
              Production software systems, full-stack web applications, and digital products built across finance, legal ops, education, gaming, and social platforms.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-mono-code tracking-wide whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-[#f0e9f0] text-[#0b0b0b] font-semibold shadow-md"
                    : "bg-[#141414] text-[#a09f9c] border border-[#262626] hover:border-[#383838] hover:text-[#f0e9f0]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/works/${project.id}`}
                className="group cursor-pointer flex flex-col bg-[#141414] rounded-3xl p-4 border border-[#222222] hover:border-[#383838] transition-all duration-500 hover:shadow-2xl hover:shadow-black/60"
              >
                {/* Image Frame */}
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#181818] mb-5">
                  <Image
                    src={project.image}
                    alt={project.alt || project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={`object-cover ${project.imagePosition || "object-center"} transition-transform duration-700 ease-out group-hover:scale-105`}
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono-code bg-black/60 backdrop-blur-md text-[#f0e9f0] border border-white/10">
                      {project.client}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.videoUrl && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-mono-code bg-black/70 backdrop-blur-md text-[#e5a4af] border border-[#e5a4af]/30">
                          <Play className="w-2.5 h-2.5 fill-[#e5a4af]" />
                          Demo
                        </span>
                      )}
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono-code bg-black/60 backdrop-blur-md text-[#deddd9] border border-white/10">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex flex-col flex-1 justify-between gap-3 px-1">
                  <div>
                    <span className="text-xs font-mono-code text-[#e5a4af] uppercase tracking-wider block mb-1">
                      {project.category}
                    </span>
                    <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#f0e9f0] group-hover:text-white transition-colors leading-snug">
                      {project.title}
                    </h2>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#1f1f1f] text-xs text-[#a09f9c]">
                    <span>{project.tag}</span>
                    <div className="w-7 h-7 rounded-full bg-[#1b1b1b] border border-[#2a2a2a] flex items-center justify-center text-[#f0e9f0] group-hover:bg-[#f0e9f0] group-hover:text-[#0b0b0b] transition-all duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
