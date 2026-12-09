import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import HeroSkills from "@/HeroSkills";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/Smiling Man in Plaid Shirt Portrait.png"
          alt="Hero background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* Subtle overlay & bottom fade into page background */}
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0b0b] to-transparent" />
      </div>

      <div className="max-w-5xl w-full mx-auto px-6 text-center flex flex-col items-center relative z-10">
        {/* Typing Headline & Synced Body Paragraph */}
        <div className="w-full mb-10">
          <HeroSkills />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            href="/#works"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#f0e9f0] hover:bg-white text-[#0b0b0b] shadow-xl hover:shadow-[#f0e9f0]/10 transition-all duration-300"
          >
            <span>View my work</span>
            <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </Link>

          <Link
            href="/about"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#141414]/80 hover:bg-[#1a1a1a] text-[#f0e9f0] border border-[#2c2c2c] hover:border-[#444444] transition-all duration-300"
          >
            <span>About me</span>
            <ArrowUpRight className="w-4 h-4 text-[#a09f9c] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
}
