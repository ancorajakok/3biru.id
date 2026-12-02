"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { MessageCircle, Menu, X, ArrowRight, PhoneCall, Mail } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Paket & Harga", href: "/paket" },
    { name: "Portofolio (10 Demo)", href: "/portofolio" },
    { name: "Blog & Wawasan", href: "/blog" },
  ];

  return (
    <>
      {/* Top Banner Promo Bar */}
      <div className="bg-[#070F1E] text-white text-xs py-2 px-4 border-b border-slate-800 relative z-50 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#0047FF] text-white text-[10px] font-bold tracking-wider uppercase rounded">
              PROMO 2026
            </span>
            <span className="text-slate-300 font-sans text-xs">
              Gratis Domain .com + Cloud Server NVMe + Optimasi Google Bisnisku untuk UMKM
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-slate-300 text-[11px]">
            <a
              href="mailto:3birudigital@gmail.com"
              className="hover:text-white transition-colors hidden md:flex items-center gap-1.5"
            >
              <Mail className="w-3 h-3 text-blue-400" />
              <span>3birudigital@gmail.com</span>
            </a>
            <span className="hidden md:inline text-slate-700">|</span>
            <a
              href="https://instagram.com/_3biru.id"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1 font-semibold text-white bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 hover:border-[#0047FF]"
            >
              <span>IG: @_3biru.id</span>
            </a>
            <span className="hidden sm:inline text-slate-700">|</span>
            <a
              href="https://tiktok.com/@3biru.id"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors hidden sm:flex items-center gap-1"
            >
              <span>TikTok: @3biru.id</span>
            </a>
            <span className="hidden sm:inline text-slate-700">|</span>
            <a
              href="https://wa.me/6288276784058?text=Halo%203Biru%20Digital%20Studio%2C%20saya%20tertarik%20dengan%20promo%20pembuatan%20website"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300 transition-colors flex items-center gap-1 font-semibold text-emerald-400"
            >
              <PhoneCall className="w-3 h-3" />
              <span>0882-7678-4058</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 bg-white/95 backdrop-blur-sm border-b border-slate-200 ${
          scrolled ? "py-2.5 shadow-sm" : "py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Logo size="md" variant="dark" />
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-xs font-semibold">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg transition-colors ${
                    isActive
                      ? "bg-[#070F1E] text-white"
                      : "text-slate-700 hover:bg-slate-100 hover:text-[#070F1E]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="https://wa.me/6288276784058?text=Halo%203Biru%20Digital%20Studio%2C%20saya%20ingin%20konsultasi%20pembuatan%20website%20bisnis"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0047FF] hover:bg-[#0038D1] text-white text-xs font-bold font-mono px-4 py-2.5 rounded-lg transition-all shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-emerald-300" />
              <span>KONSULTASI VIA WA</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-slate-300 rounded-lg text-[#070F1E] hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white animate-in slide-in-from-top-2 duration-150">
            <div className="px-4 pt-3 pb-6 space-y-2 text-xs font-semibold">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(link.href);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg ${
                      isActive
                        ? "bg-[#070F1E] text-white"
                        : "text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <a
                href="https://wa.me/6288276784058?text=Halo%203Biru%20Digital%20Studio%2C%20saya%20ingin%20konsultasi%20pembuatan%20website%20bisnis"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#0047FF] text-white py-3 rounded-lg font-bold font-mono text-xs mt-3 shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>CHAT WHATSAPP SEKARANG</span>
              </a>

              <div className="text-center text-[11px] text-slate-500 pt-3 space-y-1">
                <div>
                  Email:{" "}
                  <a
                    href="mailto:3birudigital@gmail.com"
                    className="font-semibold text-slate-800"
                  >
                    3birudigital@gmail.com
                  </a>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span>IG: <a href="https://instagram.com/_3biru.id" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0047FF]">@_3biru.id</a></span>
                  <span>•</span>
                  <span>TikTok: <a href="https://tiktok.com/@3biru.id" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0047FF]">@3biru.id</a></span>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
