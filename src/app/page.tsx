import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pillars from "@/components/Pillars";
import ServicesOverview from "@/components/ServicesOverview";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import CostEstimator from "@/components/CostEstimator";
import Comparison from "@/components/Comparison";
import CtaBanner from "@/components/CtaBanner";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { getAllBlogArticles } from "@/lib/blog";
import {
  BookOpen,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  const latestArticles = getAllBlogArticles().slice(0, 3);

  return (
    <main className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#070F1E]">
      {/* Sticky Header with Navigation & Promo Banner */}
      <Navbar />

      {/* 1. Hero Section: Headline tegas, CTA WhatsApp & Portofolio, Terminal Dual Mockup */}
      <Hero />

      {/* 2. Filosofi 3 Pilar 3Biru: Pengerjaan Cepat, Harga Terjangkau UMKM, Fokus Konversi */}
      <Pillars />

      {/* Layanan Inti: Website Bisnis, Katalog Produk Online, Sistem Booking WhatsApp */}
      <ServicesOverview />

      {/* 3. Portofolio Karya: 10 Proyek Fungsional Siap Uji Coba */}
      <div className="relative">
        <Portfolio />
        {/* Banner Link to Full Portfolio Page */}
        <div className="pb-16 bg-white text-center font-mono">
          <Link
            href="/portofolio"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#070F1E] hover:bg-[#0047FF] text-white rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm group"
          >
            <span>BUKA HALAMAN PORTOFOLIO LENGKAP (10 DEMO)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* 4. Paket Layanan Terima Beres: Promo Harga Lengkap Domain, Hosting, Google */}
      <div className="relative">
        <Pricing />
        {/* Banner Link to Full Paket Page */}
        <div className="pb-16 bg-[#F8FAFC] text-center font-mono border-b border-slate-200">
          <Link
            href="/paket"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0047FF] hover:bg-[#0038D1] text-white rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm group"
          >
            <span>BUKA RINCIAN SPESIFIKASI PAKET LENGKAP</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Fitur Tambahan: Kalkulator Estimasi Kebutuhan & WhatsApp Generator */}
      <CostEstimator />

      {/* Tabel Komparasi: Mengapa 3Biru vs Jasa Lainnya */}
      <Comparison />

      {/* Section Khusus Cuplikan Blog / Artikel Bisnis Terbaru */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF] border-b-2 border-[#070F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#070F1E] text-white font-mono text-xs font-bold tracking-widest uppercase">
                <BookOpen className="w-3.5 h-3.5 text-[#0047FF]" />
                <span>EDUKASI & RISET DIGITAL UMKM</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#070F1E] tracking-tight leading-[1.1]">
                Artikel & Strategi Digitalisasi Terbaru
              </h2>
              <p className="text-base text-slate-700 font-normal">
                Panduan praktis seputar SEO Google, sistem order WhatsApp, dan proteksi omset usaha.
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-[#0047FF] hover:underline transition-colors group shrink-0"
            >
              <span>SEMUA ARTIKEL BLOG →</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestArticles.map((art) => (
              <article
                key={art.slug}
                className="bg-[#F8FAFC] p-6 border-2 border-[#070F1E] shadow-hard flex flex-col justify-between transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#0047FF] group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-[#070F1E] text-white tracking-wider">
                      {art.category}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {art.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${art.slug}`}>
                    <h3 className="font-bold text-base sm:text-lg text-[#070F1E] group-hover:text-[#0047FF] transition-colors leading-snug">
                      {art.title}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-300 flex items-center justify-between font-mono text-xs">
                  <span className="text-slate-500 text-[11px]">{art.date}</span>
                  <Link
                    href={`/blog/${art.slug}`}
                    className="font-bold text-[#0047FF] flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>BACA</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Tanya Jawab FAQ */}
      <FAQ />

      {/* 6. CTA Banner Penutup */}
      <CtaBanner />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Widget */}
      <FloatingWhatsApp />
    </main>
  );
}
