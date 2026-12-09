"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.88 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowBackToTop(window.scrollY > 300);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Works", href: "/works" },
    { name: "Skills", href: "/skills" },
    { name: "About", href: "/about" },
    { name: "CV", href: "/cv" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0b0b0b] border-b border-[#1c1c1c] py-4 shadow-lg shadow-black/50"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-2 md:grid-cols-3 items-center">
          {/* Brand Logo */}
          <div className="flex items-center justify-start">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-[#f0e9f0] hover:text-white transition-colors focus:outline-none"
            >
              Eniibukun.
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center justify-center gap-9">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[15px] font-normal transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#e2dce2] hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center justify-end gap-2.5">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[15px] font-normal bg-[#171518] hover:bg-[#201d22] text-[#f0e9f0] border border-[#2a272c] hover:border-[#3d3840] transition-all duration-300"
            >
              <span>Let’s talk</span>
              <ArrowRight className="w-4 h-4 text-[#a09f9c] group-hover:text-[#f0e9f0] transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={portfolioData.profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#171518] hover:bg-[#25D366]/15 text-[#25D366] border border-[#2a272c] hover:border-[#25D366]/50 transition-all duration-300"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center justify-end gap-2">
            <a
              href={portfolioData.profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
              className="inline-flex items-center justify-center p-2 rounded-lg bg-[#171518] border border-[#2a272c] text-[#25D366] hover:border-[#25D366]/50 transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-lg bg-[#171518] border border-[#2a272c] text-[#f0e9f0] hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#242424] bg-[#0b0b0b] px-6 py-6 mt-4 transition-all">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-normal text-[#e2dce2] hover:text-white py-1 transition-colors"
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 border-t border-[#202020]">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 w-full rounded-full py-2.5 text-sm font-normal bg-[#171518] text-[#f0e9f0] border border-[#2a272c] transition-all"
                >
                  <span>Let’s talk</span>
                  <ArrowRight className="w-4 h-4 text-[#a09f9c]" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Floating Back to Top Button */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 w-12 h-12 rounded-full bg-[#141414] hover:bg-[#f0e9f0] text-[#f0e9f0] hover:text-[#0b0b0b] border border-[#2a2a2a] hover:border-[#f0e9f0] flex items-center justify-center shadow-2xl transition-all duration-300 cursor-pointer ${
          showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}
