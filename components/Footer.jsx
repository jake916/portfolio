"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, Heart } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Footer() {
  const email = "jakeayodeji@gmail.com";
  const whatsappUrl = "https://wa.me/2349061593966";

  return (
    <footer id="contact" className="relative border-t border-[#1c1c1c] bg-[#080808] pt-24 pb-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-b from-[#e5a4af]/10 to-transparent blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Giant CTA Banner */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-[#242424] mb-6">
            <span className="text-xs font-mono-code text-[#a09f9c] uppercase tracking-wider">
              Get in Touch
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#f0e9f0] leading-[1.05] mb-6">
            Let’s build something great
          </h2>

          <p className="text-base sm:text-lg text-[#a09f9c] leading-relaxed max-w-xl mb-10">
            Feel free to reach out anytime, I’m always up for new projects and a good chat about design and engineering.
          </p>

          {/* Email & WhatsApp Links */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="group relative inline-flex items-center gap-3 rounded-full px-6 py-3.5 bg-[#141414] hover:bg-[#1a1a1a] border border-[#2c2c2c] hover:border-[#444444] text-[#f0e9f0] transition-all duration-300 shadow-xl"
            >
              <Mail className="w-4 h-4 text-[#e5a4af]" />
              <span className="font-mono-code text-sm tracking-wide">{email}</span>
              <div className="w-6 h-6 rounded-full bg-[#202020] flex items-center justify-center text-[#a09f9c] group-hover:text-white transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#f0e9f0] hover:bg-white text-[#0b0b0b] shadow-xl transition-all duration-300"
            >
              <span>Inquire directly</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-16 border-t border-[#1c1c1c]">
          {/* Brand Col */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-3">
            <Link href="/" className="font-serif-display text-2xl text-[#f0e9f0]">
              Eniibukun.
            </Link>
            <p className="text-xs text-[#a09f9c] leading-relaxed max-w-xs">
              Fullstack Developer & Product Designer building complete web applications, AI-powered products, and clear digital interfaces.
            </p>
          </div>

          {/* Explore Col */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-mono-code uppercase tracking-wider text-[#deddd9]">
              Explore
            </span>
            <ul className="flex flex-col gap-2 text-sm text-[#a09f9c]">
              <li>
                <Link href="/works" className="hover:text-white transition-colors">
                  Works
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-white transition-colors">
                  Skills
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/cv" className="hover:text-white transition-colors">
                  CV
                </Link>
              </li>
            </ul>
          </div>

          {/* Info Col */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-mono-code uppercase tracking-wider text-[#deddd9]">
              Info
            </span>
            <ul className="flex flex-col gap-2 text-sm text-[#a09f9c]">
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  FAQs & Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials Col */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-mono-code uppercase tracking-wider text-[#deddd9]">
              Social
            </span>
            <ul className="flex flex-col gap-2 text-sm text-[#a09f9c]">
              {portfolioData.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 border-t border-[#181818] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#787876] font-mono-code">
          <p>© 2026 Keji-Ayodeji Eniibukun. All rights reserved.</p>

          
        </div>
      </div>
    </footer>
  );
}
