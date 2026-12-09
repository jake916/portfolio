import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about-intro" className="py-24 sm:py-32 relative border-t border-[#1c1c1c]">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f0e9f0] mb-6">
          A bit about me
        </h2>

        <div className="space-y-5 text-base sm:text-lg md:text-xl text-[#deddd9]/85 leading-relaxed max-w-3xl mb-10">
          <p>
            I’m a fullstack developer who started in design and grew into engineering. After nearly a decade in tech, I’ve built websites, designed interfaces, led an IT team, and shipped web applications with payments, authentication, and AI features.
          </p>
          <p>
            I studied physics education at the University of Lagos, which taught me to break big problems into simple parts. I bring that same thinking to every product I build.
          </p>
        </div>

        <Link
          href="/about"
          className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium bg-[#171518] hover:bg-[#f0e9f0] text-[#f0e9f0] hover:text-[#0b0b0b] border border-[#2a272c] hover:border-[#f0e9f0] transition-all duration-300"
        >
          <span>More about me</span>
          <ArrowRight className="w-4 h-4 text-[#a09f9c] group-hover:text-[#0b0b0b] transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}

