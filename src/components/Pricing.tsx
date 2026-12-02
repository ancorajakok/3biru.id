"use client";

import React from "react";
import {
  Check,
  ShieldCheck,
  Zap,
  Globe,
  Server,
  Lock,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

export default function Pricing() {
  const packages = [
    {
      id: "starter",
      tag: "Pemula & Promosi",
      name: "Starter Landing Page",
      badge: "Cepat & Praktis",
      target: "Cocok untuk usaha rumahan, personal branding, jasa tunggal, atau promosi event",
      promoPrice: "799.000",
      normalPrice: "1.500.000",
      savePercent: "Hemat 47%",
      deliveryDays: "3–5 Hari Kerja",
      isPopular: false,
      whatsappText: "Halo 3Biru Digital Studio, saya ingin pesan Paket Starter Landing Page (Rp 799.000)",
      features: [
        { text: "1 Halaman Landing Page Fokus Penjualan", highlight: true },
        { text: "Gratis Domain (.com / .my.id) 1 Tahun", highlight: true },
        { text: "Cloud Server NVMe Kecepatan Tinggi (Included)", highlight: true },
        { text: "Sertifikat Keamanan SSL (HTTPS Resmi)", highlight: false },
        { text: "Tombol WhatsApp Order Mengambang (Floating)", highlight: false },
        { text: "Integrasi Google Maps & Alamat Usaha", highlight: false },
        { text: "Tampilan 100% Responsif HP & Komputer", highlight: false },
        { text: "Panduan Mudah Update Konten Mandiri", highlight: false },
        { text: "Garansi Teknis & Pendampingan 30 Hari", highlight: false },
      ],
    },
    {
      id: "bisnis",
      tag: "Paling Populer",
      name: "Bisnis Katalog & WhatsApp",
      badge: "Rekomendasi UMKM ⭐",
      target: "Pilihan utama toko oleh-oleh, kuliner, fashion, bengkel, klinik, dan toko retail",
      promoPrice: "1.499.000",
      normalPrice: "2.800.000",
      savePercent: "Hemat 46%",
      deliveryDays: "7–10 Hari Kerja",
      isPopular: true,
      whatsappText: "Halo 3Biru Digital Studio, saya ingin pesan Paket Bisnis Katalog WhatsApp (Rp 1.499.000)",
      features: [
        { text: "Website Multi-Halaman (Hingga 5–8 Halaman)", highlight: true },
        { text: "Sistem Katalog Produk & Keranjang Belanja WA", highlight: true },
        { text: "Format Pesanan Rapi Langsung Terkirim ke WA", highlight: true },
        { text: "Gratis Domain (.com / .id) Resmi 1 Tahun", highlight: true },
        { text: "Cloud Hosting NVMe Unlimited Bandwidth", highlight: false },
        { text: "Pendaftaran Google Search Console & Google Bisnisku", highlight: true },
        { text: "1 Alamat Email Bisnis Resmi (nama@usaha.com)", highlight: false },
        { text: "Optimasi SEO Lokal untuk Pembeli Terdekat", highlight: false },
        { text: "Garansi & Pemeliharaan Teknis 6 Bulan", highlight: false },
      ],
    },
    {
      id: "corporate",
      tag: "Solusi Lengkap",
      name: "Pro Corporate & Booking",
      badge: "Fitur Terlengkap",
      target: "Ideal untuk klinik medis, hotel/villa, kontraktor B2B, manufaktur & konsultan",
      promoPrice: "2.999.000",
      normalPrice: "5.500.000",
      savePercent: "Hemat 45%",
      deliveryDays: "10–14 Hari Kerja",
      isPopular: false,
      whatsappText: "Halo 3Biru Digital Studio, saya ingin pesan Paket Pro Corporate & Booking (Rp 2.999.000)",
      features: [
        { text: "Sistem Booking Jadwal / Reservasi Kamar WA", highlight: true },
        { text: "Bebas Halaman & Galeri Portofolio Proyek", highlight: true },
        { text: "Rotasi Multi-Admin WhatsApp Customer Service", highlight: true },
        { text: "Domain Pilihan Premium (.com / .co.id / .id)", highlight: true },
        { text: "Cloud VPS Server Prioritas Bandwidth", highlight: false },
        { text: "Setup Lengkap Google Analytics & Meta Pixel", highlight: false },
        { text: "Hingga 5 Alamat Email Bisnis (@perusahaan.com)", highlight: false },
        { text: "Fitur Unduh Brosur/Company Profile PDF", highlight: false },
        { text: "Garansi Teknis & Bantuan Prioritas 1 Tahun", highlight: true },
      ],
    },
  ];

  return (
    <section id="harga" className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-300 text-[#070F1E] font-mono text-xs font-bold tracking-wider uppercase rounded-full">
            <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
            <span>PILIHAN PAKET TERIMA BERES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#070F1E] tracking-tight leading-[1.15]">
            Biaya Transparan, Tanpa Iuran Bulanan Tersembunyi
          </h2>

          <p className="text-base text-slate-700 leading-relaxed font-normal">
            Semua paket sudah mencakup pembelian domain resmi 1 tahun, hosting cloud ultra-cepat NVMe, sertifikat keamanan SSL resmi, dan integrasi WhatsApp. Anda terima beres siap pakai.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-2xl flex flex-col justify-between transition-all duration-200 ${
                pkg.isPopular
                  ? "border-2 border-[#0047FF] shadow-lg relative -translate-y-2 lg:-translate-y-3"
                  : "border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300"
              }`}
            >
              {/* Package Header */}
              <div
                className={`p-6 sm:p-7 rounded-t-2xl ${
                  pkg.isPopular ? "bg-[#070F1E] text-white" : "bg-white text-[#070F1E] border-b border-slate-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      pkg.isPopular
                        ? "bg-[#0047FF] text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {pkg.tag}
                  </span>
                  <span
                    className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
                      pkg.isPopular
                        ? "bg-white/10 text-slate-200"
                        : "bg-blue-50 text-[#0047FF]"
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <h3 className="font-sans text-2xl font-black leading-tight mb-2">
                  {pkg.name}
                </h3>

                <p
                  className={`text-xs leading-relaxed ${
                    pkg.isPopular ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {pkg.target}
                </p>

                {/* Price Display */}
                <div className="pt-5 mt-5 border-t border-current/15">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-bold">Rp</span>
                    <span className="text-3xl sm:text-4xl font-black tracking-tight font-mono">
                      {pkg.promoPrice}
                    </span>
                    <span className="text-xs opacity-75">/ terima beres</span>
                  </div>

                  <div className="flex items-center gap-2 mt-1.5 text-xs">
                    <span className="line-through opacity-60">Rp {pkg.normalPrice}</span>
                    <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      {pkg.savePercent}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 text-xs tracking-wide opacity-80 border-t border-current/10 font-mono">
                  Waktu Pengerjaan: {pkg.deliveryDays}
                </div>
              </div>

              {/* Package Features List */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3 text-xs">
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 font-mono">
                    Fitur yang Anda Dapatkan:
                  </div>

                  {pkg.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5">
                      <div
                        className={`w-4 h-4 shrink-0 mt-0.5 rounded-full flex items-center justify-center ${
                          feat.highlight
                            ? "bg-[#0047FF] text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span
                        className={`leading-relaxed ${
                          feat.highlight
                            ? "font-bold text-[#070F1E]"
                            : "text-slate-600"
                        }`}
                      >
                        {feat.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Order Button */}
                <div className="pt-4 border-t border-slate-100 font-mono">
                  <a
                    href={`https://wa.me/6288276784058?text=${encodeURIComponent(
                      pkg.whatsappText
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-bold rounded-lg transition-all ${
                      pkg.isPopular
                        ? "bg-[#0047FF] hover:bg-[#0038D1] text-white shadow-sm"
                        : "bg-[#070F1E] hover:bg-[#0047FF] text-white"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>PESAN PAKET INI VIA WA</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
