"use client";

import React, { useState } from "react";
import {
  Calculator,
  Check,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export default function CostEstimator() {
  const [businessType, setBusinessType] = useState<string>("kuliner");
  const [addons, setAddons] = useState<string[]>([
    "domain_hosting",
    "wa_checkout",
    "google_seo",
  ]);

  const businessOptions = [
    { id: "kuliner", label: "Toko Oleh-Oleh & Kuliner", icon: "🍱" },
    { id: "bangunan", label: "Toko Bangunan & Perkakas", icon: "🧱" },
    { id: "hotel", label: "Hotel & Penginapan", icon: "🏨" },
    { id: "klinik", label: "Klinik Pratama & Dokter", icon: "🏥" },
    { id: "otomotif", label: "Bengkel & Otomotif", icon: "🚗" },
    { id: "retail", label: "Toko Elektronik & Retail", icon: "⚡" },
  ];

  const addonOptions = [
    {
      id: "domain_hosting",
      label: "Domain Resmi (.com / .id) + Cloud SSD NVMe Fast Server",
      price: 0,
      note: "Sudah Termasuk Gratis di Semua Paket",
    },
    {
      id: "wa_checkout",
      label: "Sistem Order Otomatis Format Rapi ke WhatsApp",
      price: 350000,
      note: "Langsung kirim detail item belanja, jumlah & alamat ke admin",
    },
    {
      id: "booking_system",
      label: "Sistem Reservasi & Jadwal Booking Online",
      price: 450000,
      note: "Pemilih jam periksa dokter, sewa kamar, atau jadwal servis",
    },
    {
      id: "google_seo",
      label: "Setup Google Maps + Google Bisnisku & Local SEO",
      price: 250000,
      note: "Membantu toko mudah ditemukan calon pembeli di sekitar lokasi",
    },
    {
      id: "custom_email",
      label: "Email Bisnis Resmi (contoh: info@namabisnis.com)",
      price: 200000,
      note: "Meningkatkan kredibilitas & rasa percaya calon pembeli",
    },
    {
      id: "multi_admin",
      label: "Rotasi Multi-Admin WhatsApp (Bagi Chat ke Banyak CS)",
      price: 300000,
      note: "Sangat cocok untuk usaha dengan 2 atau lebih admin customer service",
    },
  ];

  const toggleAddon = (id: string) => {
    if (addons.includes(id)) {
      setAddons(addons.filter((item) => item !== id));
    } else {
      setAddons([...addons, id]);
    }
  };

  // Base price calculation
  const basePrice = 799000;
  const calculatedTotal =
    basePrice +
    addons.reduce((sum, item) => {
      const found = addonOptions.find((a) => a.id === item);
      return sum + (found ? found.price : 0);
    }, 0);

  // Recommendation engine
  const recommendedPackage =
    calculatedTotal > 2000000
      ? "Paket Pro Corporate & Booking (Rp 2.999.000 Promo)"
      : calculatedTotal > 1100000
        ? "Paket Bisnis Katalog WhatsApp (Rp 1.499.000 Promo)"
        : "Paket Starter Landing Page (Rp 799.000 Promo)";

  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-slate-200 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-300 text-[#070F1E] font-mono text-xs font-bold tracking-wider uppercase rounded-full">
            <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
            <span>SIMULASI BIAYA & FITUR</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#070F1E] tracking-tight leading-[1.15]">
            Hitung Estimasi Kebutuhan Website Anda
          </h2>

          <p className="text-base text-slate-700 leading-relaxed font-normal">
            Pilih jenis usaha Anda dan centang modul fitur yang dibutuhkan untuk melihat rekomendasi paket terbaik secara transparan.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Form Controls */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-7 shadow-sm">

            {/* 1. Pilih Kategori Bisnis */}
            <div>
              <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 font-mono">
                1. Pilih Bidang Bisnis Anda:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {businessOptions.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBusinessType(b.id)}
                    className={`p-3.5 text-left rounded-xl border transition-all flex flex-col justify-between ${
                      businessType === b.id
                        ? "bg-[#070F1E] text-white border-[#070F1E] shadow-sm"
                        : "bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <span className="text-2xl mb-1.5">{b.icon}</span>
                    <span className="text-xs font-semibold leading-snug">
                      {b.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Modul Fitur Tambahan */}
            <div>
              <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 font-mono">
                2. Pilih Fitur & Integrasi yang Diinginkan:
              </label>
              <div className="space-y-2.5">
                {addonOptions.map((opt) => {
                  const isChecked = addons.includes(opt.id);
                  const isFree = opt.price === 0;

                  return (
                    <div
                      key={opt.id}
                      onClick={() => !isFree && toggleAddon(opt.id)}
                      className={`p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                        isChecked
                          ? "bg-blue-50/70 border-[#0047FF]"
                          : "bg-white border-slate-200 hover:border-slate-300"
                      } ${isFree ? "cursor-default" : ""}`}
                    >
                      <div
                        className={`w-5 h-5 shrink-0 mt-0.5 rounded flex items-center justify-center border ${
                          isChecked
                            ? "bg-[#0047FF] text-white border-[#0047FF]"
                            : "bg-white text-transparent border-slate-300"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                            {opt.label}
                          </span>
                          <span className="font-mono text-xs font-bold shrink-0 text-[#070F1E]">
                            {isFree ? "GRATIS" : `+Rp ${opt.price.toLocaleString("id-ID")}`}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          {opt.note}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Price Summary Box */}
          <div className="lg:col-span-5 bg-[#070F1E] text-white border border-[#070F1E] rounded-2xl p-6 sm:p-8 space-y-6 shadow-md">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs text-blue-400 font-bold uppercase tracking-wider font-mono">
                RINGKASAN ESTIMASI
              </span>
              <h3 className="text-xl font-black mt-1 text-white">
                Rekomendasi Paket Investasi
              </h3>
            </div>

            {/* Recommended Box */}
            <div className="p-4 bg-slate-900/90 border border-slate-700 rounded-xl space-y-2">
              <div className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider font-mono">
                Paket Paling Efisien:
              </div>
              <div className="text-base font-bold text-white">
                {recommendedPackage}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Sudah mencakup semua modul yang Anda pilih dengan harga bundling yang jauh lebih hemat.
              </p>
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-2 text-xs border-t border-slate-800 pt-4 font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Platform Dasar (Starter):</span>
                <span>Rp {basePrice.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Modul Tambahan ({addons.length - 1} item):</span>
                <span>
                  Rp{" "}
                  {(
                    calculatedTotal - basePrice
                  ).toLocaleString("id-ID")}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base text-white pt-2 border-t border-slate-800">
                <span>Estimasi Total:</span>
                <span className="text-emerald-400">
                  Rp {calculatedTotal.toLocaleString("id-ID")}
                </span>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-2">
              <a
                href={`https://wa.me/6288276784058?text=${encodeURIComponent(
                  `Halo 3Biru Digital Studio, saya sudah mencoba kalkulator estimasi di web. Saya butuh website untuk bisnis ${businessType} dengan rekomendasi ${recommendedPackage}. Mohon info konsultasinya.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0047FF] hover:bg-[#0038D1] text-white py-3.5 px-4 font-bold text-xs rounded-lg transition-all font-mono"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>KONSULTASIKAN ESTIMASI INI VIA WA</span>
              </a>
              <p className="text-[11px] text-slate-400 text-center mt-2 font-sans">
                * Diskusi kebutuhan bebas biaya konsultasi 100%
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
