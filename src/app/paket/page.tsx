"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import CostEstimator from "@/components/CostEstimator";
import Comparison from "@/components/Comparison";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import {
  Globe,
  Server,
  Lock,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function PaketPage() {
  return (
    <main className="min-h-screen flex flex-col bg-white text-[#070F1E]">
      {/* Sticky Header */}
      <Navbar />

      {/* Page Header / Breadcrumb Hero */}
      <section className="pt-10 pb-14 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-600 font-bold">
            <Link href="/" className="hover:text-[#0047FF] transition-colors">
              BERANDA
            </Link>
            <span>/</span>
            <span className="text-[#0047FF]">PAKET LAYANAN</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-300 text-[#070F1E] font-mono text-xs font-bold uppercase tracking-wider rounded-full">
            <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
            <span>PILIHAN PAKET ALL-IN</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#070F1E] tracking-tight max-w-4xl leading-[1.15]">
            Paket Pembuatan Website Bisnis <br />
            <span className="text-[#0047FF]">Transparan & Siap Pakai</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-700 max-w-3xl leading-relaxed font-normal">
            Dapatkan website bisnis berkecepatan tinggi dengan sistem order & booking WhatsApp otomatis. Sudah mencakup pembelian domain resmi 1 tahun, cloud SSD NVMe ultra-cepat, dan sertifikat SSL keamanan resmi.
          </p>

          {/* Quick value badges */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs font-mono font-semibold text-[#070F1E]">
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
              <Globe className="w-3.5 h-3.5 text-[#0047FF]" /> FREE DOMAIN .COM / .ID
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
              <Server className="w-3.5 h-3.5 text-[#0047FF]" /> CLOUD SERVER NVME
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
              <Lock className="w-3.5 h-3.5 text-[#0047FF]" /> SSL HTTPS RESMI
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 0% KOMISI TRANSAKSI
            </span>
          </div>
        </div>
      </section>

      {/* 1. Main Pricing Tiers */}
      <Pricing />

      {/* 2. Interactive Cost Estimator & WhatsApp Calculator */}
      <CostEstimator />

      {/* 3. Objective Comparison Table */}
      <Comparison />

      {/* 4. Frequently Asked Questions */}
      <FAQ />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />
    </main>
  );
}
