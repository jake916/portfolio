import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolkitMarquee from "@/components/ToolkitMarquee";
import { portfolioData } from "@/data/portfolioData";

export const metadata = {
  title: "About · Keji-Ayodeji Eniibukun",
  description:
    "A fullstack developer and designer helping teams turn complex ideas into reliable, human products.",
};

export default function AboutPage() {
  const { profile, philosophy, workflow } = portfolioData;

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f0e9f0]">
      <Navbar />

      <main className="flex-1 pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          {/* Header */}
          <div className="max-w-4xl mb-20">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af]">
                Profile
              </span>
              <span className="text-[#383838]">·</span>
              <span className="text-xs font-mono-code text-[#a09f9c]">
                {profile.location} · 2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#f0e9f0] mb-8">
              Hello, I’m Keji-Ayodeji Eniibukun
            </h1>

            <p className="text-xl sm:text-2xl text-[#deddd9] leading-relaxed font-medium mb-6">
              {profile.bio}
            </p>

            <div className="space-y-5 text-base sm:text-lg text-[#a09f9c] leading-relaxed max-w-3xl">
              {profile.story.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-24">
            {profile.stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#141414] rounded-3xl p-6 sm:p-8 border border-[#222222] flex flex-col justify-between"
              >
                <span className="text-4xl sm:text-5xl font-mono-code font-bold text-[#f0e9f0] mb-3">
                  {stat.value}
                </span>
                <span className="text-xs font-mono-code uppercase tracking-wider text-[#a09f9c]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* How I Build (replaces Design Philosophy) */}
          <section className="mb-16 pt-16 border-t border-[#1c1c1c]">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] block mb-2">
                Guiding Principles
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#f0e9f0]">
                How I Build
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {philosophy.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#141414] rounded-3xl p-6 sm:p-8 border border-[#222222] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 rounded-full bg-[#1b1b1b] border border-[#262626] flex items-center justify-center text-[#e5a4af] mb-6 font-mono-code text-xs">
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#f0e9f0] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#a09f9c] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Career History / CV Prompt (replaces Experience timeline) */}
          <div className="mb-24 py-8 px-6 sm:px-8 rounded-3xl bg-[#141414] border border-[#222222] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-base sm:text-lg text-[#deddd9] font-medium">
              Want the full career history?
            </p>
            <Link
              href="/cv"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium bg-[#1c1c1c] hover:bg-[#f0e9f0] text-[#f0e9f0] hover:text-[#0b0b0b] border border-[#2c2c2c] hover:border-[#f0e9f0] transition-all duration-300"
            >
              <span>View my CV</span>
              <ArrowRight className="w-4 h-4 text-[#a09f9c] group-hover:text-[#0b0b0b] transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Process / Workflow */}
          <section className="mb-24 pt-16 border-t border-[#1c1c1c]">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] block mb-2">
                Methodology
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#f0e9f0]">
                Workflow
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {workflow.map((step) => (
                <div
                  key={step.step}
                  className="bg-[#141414] rounded-3xl p-6 sm:p-7 border border-[#222222] flex flex-col justify-between"
                >
                  <span className="text-xs font-mono-code text-[#e5a4af] mb-8 block">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-[#f0e9f0] mb-2">
                      {step.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#a09f9c] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Toolkit */}
          <section className="mb-16 pt-16 border-t border-[#1c1c1c]">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] block mb-2">
                Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#f0e9f0]">
                Toolkit & Software
              </h2>
            </div>

            <ToolkitMarquee />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
