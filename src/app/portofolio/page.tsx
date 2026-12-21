"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Portfolio from "@/components/Portfolio";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import {
  Sparkles,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers,
  Search,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export default function PortofolioPage() {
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
            <span className="text-[#0047FF]">PORTOFOLIO</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-300 text-[#070F1E] font-mono text-xs font-bold uppercase tracking-wider rounded-full">
            <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
            <span>KATALOG SHOWCASE • 28 LIVE DEMO AKTIF</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#070F1E] tracking-tight max-w-4xl leading-[1.15]">
            Portofolio Website Bisnis & <br />
            <span className="text-[#0047FF]">Sistem Order WhatsApp Siap Pakai</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-700 max-w-3xl leading-relaxed font-normal">
            Eksplorasi 28 contoh website fungsional untuk aneka sektor: travel umroh & wisata halal, shoe & bag spa, biro legalitas PT/CV/HAKI & pajak, wedding organizer, bimbel & kursus, custom kitchen set & interior, catering & aqiqah, studio foto, konveksi & percetakan, pet shop, booking lapangan olahraga, laundry, barbershop & salon, florist, service AC, rental mobil, properti & KPR, klinik, bengkel, toko elektronik, restoran, kafe, oleh-oleh, toko bangunan, hotel, dan dental care. Klik tombol <strong>'Lihat Live Demo'</strong> untuk mencoba langsung sistem pemesanan interaktif.
          </p>
        </div>
      </section>

      {/* Main Portfolio Showcase with 28 Live Demos */}
      <Portfolio />

      {/* 4-Step Process Section */}
      <section className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-300 text-[#070F1E] font-mono text-xs font-bold tracking-wider uppercase rounded-full">
              <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
              <span>ALUR PENGERJAAN</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-[#070F1E] tracking-tight leading-[1.15]">
              Bagaimana 3Biru Membangun Website Anda?
            </h2>

            <p className="text-sm sm:text-base text-slate-700 font-normal">
              4 langkah praktis terstruktur dari pengumpulan materi hingga website bisnis online siap menerima pesanan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono">
            {[
              {
                step: "01",
                title: "KONSULTASI & MATERI",
                desc: "Diskusi kebutuhan bisnis, pemilihan nama domain resmi, serta pengumpulan foto produk dan daftar harga yang dipandu langsung tim 3Biru.",
              },
              {
                step: "02",
                title: "DESAIN & STRUKTUR",
                desc: "Pembuatan antarmuka visual modern yang cepat, elegan, dan dirancang khusus mempermudah pengunjung menekan tombol checkout.",
              },
              {
                step: "03",
                title: "INTEGRASI SISTEM",
                desc: "Pemasangan generator chat otomatis ke nomor WhatsApp bisnis Anda serta pendaftaran sitemap ke Google Search & Maps lokasi.",
              },
              {
                step: "04",
                title: "RILIS & PENDAMPINGAN",
                desc: "Website resmi live di domain pilihan, video panduan dikirimkan ke Anda, dan garansi pemeliharaan teknis aktif.",
              },
            ].map((st, idx) => (
              <div
                key={idx}
                className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-[#0047FF] flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="text-2xl font-black text-[#0047FF] mb-3">
                    {st.step}
                  </div>
                  <h3 className="font-sans font-bold text-sm text-[#070F1E] mb-2 leading-tight">
                    {st.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-600 leading-relaxed font-normal">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CtaBanner />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />
    </main>
  );
}
