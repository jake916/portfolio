"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const SOFTWARE_AND_WEB_PROJECTS = portfolioData.projects.filter(
  (project) => project.tag === "Softwares" || project.tag === "Website"
);

const INITIAL_PROJECTS = [
  ...SOFTWARE_AND_WEB_PROJECTS.filter((p) => p.tag === "Softwares").slice(0, 3),
  ...SOFTWARE_AND_WEB_PROJECTS.filter((p) => p.tag === "Website").slice(0, 3),
];

function getRandomProjects(pool, count = 6) {
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

const emptySubscribe = () => () => {};
let cachedClientProjects = null;

function getClientProjects() {
  if (!cachedClientProjects) {
    cachedClientProjects = getRandomProjects(SOFTWARE_AND_WEB_PROJECTS, 6);
  }
  return cachedClientProjects;
}

function getServerProjects() {
  return INITIAL_PROJECTS;
}

export default function SelectedWorks() {
  const displayedProjects = useSyncExternalStore(
    emptySubscribe,
    getClientProjects,
    getServerProjects
  );

  return (
    <section id="works" className="py-24 sm:py-32 relative border-t border-[#1c1c1c]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af]">
                Portfolio
              </span>
              <span className="text-[#383838]">·</span>
              <span className="text-xs font-mono-code text-[#a09f9c]">
                Selected Works ({displayedProjects.length.toString().padStart(2, "0")})
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f0e9f0]">
              Selected Works
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#a09f9c] leading-relaxed font-normal">
            A curated mix of recent software and web projects, crafted from first idea to launch.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {displayedProjects.map((project) => (
            <Link
              key={project.id}
              href={`/works/${project.id}`}
              className="group cursor-pointer flex flex-col bg-[#141414] rounded-3xl p-4 border border-[#222222] hover:border-[#383838] transition-all duration-500 hover:shadow-2xl hover:shadow-black/60"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#1a1a1a] mb-5">
                <Image
                  src={project.image}
                  alt={project.alt || project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover ${project.imagePosition || "object-center"} transition-transform duration-700 ease-out group-hover:scale-105`}
                />

                {/* Top badges */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                  <span className="px-3 py-1 rounded-full text-xs font-mono-code bg-black/60 backdrop-blur-md text-[#f0e9f0] border border-white/10 shadow-sm">
                    {project.client}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.videoUrl && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono-code bg-black/70 backdrop-blur-md text-[#e5a4af] border border-[#e5a4af]/30 shadow-sm">
                        <Play className="w-2.5 h-2.5 fill-[#e5a4af]" />
                        Demo
                      </span>
                    )}
                    <span className="px-3 py-1 rounded-full text-xs font-mono-code bg-black/60 backdrop-blur-md text-[#deddd9] border border-white/10 shadow-sm">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Overlay hover prompt */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 shadow-xl transition-transform duration-300 scale-95 group-hover:scale-100">
                    {project.videoUrl ? (
                      <>
                        <Play className="w-3.5 h-3.5 fill-black" />
                        <span>Watch Walkthrough</span>
                      </>
                    ) : (
                      <>
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="px-1.5 pb-2 flex flex-col flex-1 justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono-code text-[#e5a4af] uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono-code text-[#787876]">
                      {project.tag}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-medium tracking-tight text-[#f0e9f0] group-hover:text-white transition-colors leading-snug">
                    {project.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#1f1f1f] text-xs text-[#a09f9c]">
                  <span className="truncate">{project.deliverables?.slice(0, 2).join(" · ")}</span>
                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#1b1b1b] border border-[#2a2a2a] flex items-center justify-center text-[#f0e9f0] group-hover:bg-[#f0e9f0] group-hover:text-[#0b0b0b] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Works CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/works"
            className="group inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#141414] hover:bg-[#1f1f1f] text-[#f0e9f0] border border-[#2b2b2b] hover:border-[#444444] transition-all duration-300"
          >
            <span>View all works</span>
            <span className="font-mono-code text-[#a09f9c] text-[11px]">
              ({portfolioData.projects.length})
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#a09f9c] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
}
