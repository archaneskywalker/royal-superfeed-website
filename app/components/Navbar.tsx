"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NAVIGATION, COMPANY } from "@/lib/constants";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-xl shadow-xl py-3"
          : "bg-transparent py-6"
      }`}
      suppressHydrationWarning
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-14 h-14 group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/images/logo.png"
                alt="Royal Superfeed Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <span className={`text-xl font-black tracking-tight transition-colors duration-500 ${
                isScrolled ? "text-[#2d2a26]" : "text-white"
              }`}>
                ROYAL SUPERFEED
              </span>
              <p className={`text-xs font-semibold tracking-wider uppercase transition-colors duration-500 ${
                isScrolled ? "text-[#e07a5f]" : "text-[#f2cc8f]"
              }`}>
                {COMPANY.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {NAVIGATION.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 relative group ${
                  isScrolled
                    ? "text-[#2d2a26] hover:text-[#e07a5f]"
                    : "text-white hover:text-[#f2cc8f]"
                }`}
              >
                {item.name}
                <span className={`absolute bottom-[-4px] left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${
                  isScrolled ? "bg-[#e07a5f]" : "bg-[#f2cc8f]"
                }`}></span>
              </Link>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="relative overflow-hidden bg-gradient-to-r from-[#e07a5f] to-[#f2cc8f] hover:from-[#e07a5f]/90 hover:to-[#f2cc8f]/90 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-[#e07a5f]/30 hover:shadow-xl hover:shadow-[#e07a5f]/40 transition-all duration-300 transform hover:scale-105"
            >
              <span className="relative z-10">Hubungi Kami</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 transition-colors ${
              isScrolled
                ? "text-[#2d2a26] hover:text-[#e07a5f]"
                : "text-white hover:text-[#f2cc8f]"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-6 mt-4 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-[#f2cc8f]/20">
            <div className="flex flex-col space-y-2 px-4">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-4 py-4 text-base font-semibold text-[#2d2a26] hover:text-[#e07a5f] hover:bg-[#e07a5f]/10 rounded-2xl transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mx-4 mt-4 bg-gradient-to-r from-[#e07a5f] to-[#f2cc8f] text-white px-6 py-4 rounded-2xl text-base font-bold text-center shadow-lg shadow-[#e07a5f]/30 transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Hubungi Kami
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
