"use client";

import React from "react";
import { MessageCircle, ArrowRight, ShieldCheck } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="py-20 lg:py-24 bg-[#070F1E] text-white border-b border-slate-800 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-700 font-mono text-xs font-bold text-white uppercase tracking-wider rounded-full">
          <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
          <span>MULAI DIGITALISASI USAHA ANDA HARI INI</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight max-w-3xl mx-auto leading-tight">
          Siap Tampil Kredibel di Google & Menjangkau Lebih Banyak Pembeli?
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          Jangan biarkan calon pelanggan beralih ke kompetitor hanya karena usaha Anda belum punya website resmi. Dapatkan website modern terima beres berkecepatan tinggi dari <strong>3Biru Digital Studio</strong> sekarang juga.
        </p>

        {/* Action Buttons - Solid colors, Zero Gradients */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 font-mono">
          <a
            href="https://wa.me/6288276784058?text=Halo%203Biru%20Digital%20Studio%2C%20saya%20siap%20membuat%20website%20bisnis%20dan%20ingin%20konsultasi%20gratis"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#0047FF] hover:bg-[#0038D1] text-white px-7 py-4 font-bold text-sm sm:text-base rounded-xl transition-all shadow-md active:translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5 text-emerald-300" />
            <span>KONSULTASI VIA WHATSAPP (GRATIS)</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="https://instagram.com/_3biru.id"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-5 py-4 font-bold text-sm sm:text-base rounded-xl transition-colors"
          >
            <span>IG: @_3biru.id</span>
          </a>

          <a
            href="https://tiktok.com/@3biru.id"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-5 py-4 font-bold text-sm sm:text-base rounded-xl transition-colors"
          >
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.67a6.34 6.34 0 0 0 6.33 6.33 6.33 6.33 0 0 0 6.33-6.33V8.87a8.21 8.21 0 0 0 3.93 1.25V6.69z"/>
            </svg>
            <span>TikTok: @3biru.id</span>
          </a>
        </div>

        {/* Trust signals */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>KONSULTASI TEKNIS 100% GRATIS</span>
          </span>
          <span className="text-slate-600">•</span>
          <span>GARANSI TEPAT WAKTU 7–14 HARI</span>
          <span className="text-slate-600">•</span>
          <span>LAYANAN SELURUH INDONESIA</span>
        </div>

      </div>
    </section>
  );
}
