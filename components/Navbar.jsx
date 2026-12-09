"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ArrowUp } from "lucide-react";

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
          <div className="hidden md:flex items-center justify-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[15px] font-normal bg-[#171518] hover:bg-[#201d22] text-[#f0e9f0] border border-[#2a272c] hover:border-[#3d3840] transition-all duration-300"
            >
              <span>Let’s talk</span>
              <ArrowRight className="w-4 h-4 text-[#a09f9c] group-hover:text-[#f0e9f0] transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center justify-end">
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
