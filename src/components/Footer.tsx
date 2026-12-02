"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import {
  MessageCircle,
  MapPin,
  Mail,
  ShieldCheck,
  ArrowUp,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#070F1E] text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800">

          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <Logo size="lg" variant="light" />
            </Link>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              <strong className="text-white">3Biru Digital Studio</strong> (3biru.id) adalah studio digital terpercaya yang berfokus membantu UMKM dan bisnis di seluruh Indonesia memiliki website modern, e-katalog produk interaktif, dan sistem pemesanan otomatis via WhatsApp.
            </p>

            {/* Pill Highlights */}
            <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-slate-300">
              <span className="bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-full">
                Pengerjaan 7–14 Hari
              </span>
              <span className="bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-full">
                All-In Terima Beres
              </span>
              <span className="bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-full">
                Fokus Penjualan
              </span>
            </div>
          </div>

          {/* Col 2: Navigation & Services */}
          <div className="lg:col-span-3 space-y-3 font-mono">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider pb-1 border-b border-slate-800">
              NAVIGASI UTAMA
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-[#0047FF]">›</span>
                  <span>Beranda</span>
                </Link>
              </li>
              <li>
                <Link href="/paket" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-[#0047FF]">›</span>
                  <span>Paket Terima Beres</span>
                </Link>
              </li>
              <li>
                <Link href="/portofolio" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-[#0047FF]">›</span>
                  <span>Portofolio & Live Demo (10 Proyek)</span>
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-[#0047FF]">›</span>
                  <span>Blog & Wawasan Digital</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Contact & Social */}
          <div className="lg:col-span-4 space-y-4 font-mono">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider pb-1 border-b border-slate-800">
              KANAL RESMI 3BIRU
            </h4>

            <div className="space-y-2.5 text-xs">
              {/* WhatsApp direct */}
              <a
                href="https://wa.me/6288276784058?text=Halo%203Biru%20Digital%20Studio%2C%20saya%20ingin%20konsultasi%20website"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-slate-900 border border-slate-800 hover:border-[#0047FF] rounded-lg transition-colors group"
              >
                <div className="w-8 h-8 bg-emerald-500/20 text-emerald-400 flex items-center justify-center rounded shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-sans">
                    WhatsApp Konsultasi Cepat
                  </div>
                  <div className="font-bold text-emerald-400 group-hover:text-emerald-300">
                    0882-7678-4058
                  </div>
                </div>
              </a>

              {/* Instagram direct */}
              <a
                href="https://instagram.com/_3biru.id"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-slate-900 border border-slate-800 hover:border-[#0047FF] rounded-lg transition-colors group"
              >
                <div className="w-8 h-8 bg-pink-500/20 text-pink-400 flex items-center justify-center rounded shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-sans">
                    Instagram Resmi
                  </div>
                  <div className="font-bold text-white group-hover:text-blue-400">
                    @_3biru.id
                  </div>
                </div>
              </a>

              {/* TikTok direct */}
              <a
                href="https://tiktok.com/@3biru.id"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-slate-900 border border-slate-800 hover:border-[#0047FF] rounded-lg transition-colors group"
              >
                <div className="w-8 h-8 bg-cyan-500/20 text-cyan-400 flex items-center justify-center rounded shrink-0">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.67a6.34 6.34 0 0 0 6.33 6.33 6.33 6.33 0 0 0 6.33-6.33V8.87a8.21 8.21 0 0 0 3.93 1.25V6.69z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-sans">
                    TikTok Edukasi
                  </div>
                  <div className="font-bold text-white group-hover:text-blue-400">
                    @3biru.id
                  </div>
                </div>
              </a>

              {/* Email direct */}
              <a
                href="mailto:3birudigital@gmail.com"
                className="flex items-center gap-3 p-3 bg-slate-900 border border-slate-800 hover:border-[#0047FF] rounded-lg transition-colors group"
              >
                <div className="w-8 h-8 bg-blue-500/20 text-blue-400 flex items-center justify-center rounded shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-sans">
                    Email Korespondensi
                  </div>
                  <div className="font-bold text-slate-200 group-hover:text-white">
                    3birudigital@gmail.com
                  </div>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <span>© 2026 3Biru Digital Studio. Seluruh hak cipta dilindungi.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-500 font-sans">
              Website Cepat & Terjangkau untuk Bisnis Indonesia
            </span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded border border-slate-800 transition-colors"
              aria-label="Kembali ke atas"
            >
              <span>KE ATAS</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
