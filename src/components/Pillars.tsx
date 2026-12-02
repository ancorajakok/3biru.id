"use client";

import React from "react";
import {
  Zap,
  Tag,
  TrendingUp,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";

export default function Pillars() {
  const pillars = [
    {
      id: "cepat",
      number: "01",
      title: "Pengerjaan Cepat & Tepat Waktu",
      badge: "Timeline 7–14 Hari",
      icon: Zap,
      description:
        "Kami paham waktu adalah omset. Dengan alur kerja terstruktur dan komponen siap pakai, website Anda selesai sesuai jadwal tanpa drama molor berbulan-bulan.",
      features: [
        "Jadwal rilis transparan sejak hari pertama",
        "Pengumpulan materi dipandu langkah demi langkah",
        "Langsung aktif di domain pilihan dan siap menerima pengunjung",
        "Setup analitik dan tombol WhatsApp langsung siap digunakan",
      ],
      metric: "7–14 HARI",
      metricLabel: "Standar website siap tayang",
    },
    {
      id: "terjangkau",
      number: "02",
      title: "Harga Transparan, Bebas Biaya Kaget",
      badge: "Paket All-In",
      icon: Tag,
      description:
        "Semua kebutuhan esensial sudah termasuk dalam satu harga. Domain resmi, hosting cloud berkecepatan tinggi, sertifikat keamanan SSL, hingga pendampingan awal tanpa langganan bulanan.",
      features: [
        "Gratis nama domain resmi (.com / .id) untuk 1 tahun",
        "Cloud hosting NVMe ultra-cepat bebas biaya langganan bulanan",
        "Bebas potongan komisi transaksi penjualan (0% fee)",
        "Kepemilikan aset dan akses website 100% milik usaha Anda",
      ],
      metric: "100% ALL-IN",
      metricLabel: "Domain, cloud & setup beres",
    },
    {
      id: "konversi",
      number: "03",
      title: "Dirancang untuk Menghasilkan Penjualan",
      badge: "Fokus Penjualan",
      icon: TrendingUp,
      description:
        "Bukan sekadar halaman pajangan yang sepi. Struktur halaman, tata letak katalog, hingga penempatan tombol WhatsApp dirancang agar pengunjung mudah memutuskan untuk menghubungi Anda.",
      features: [
        "Tombol WhatsApp interaktif dengan format pesan otomatis",
        "Navigasi mobile yang ringan, rapi, dan nyaman dibuka dari HP",
        "Struktur ramah Google SEO agar mudah ditemukan di pencarian",
        "Alur ringkas tanpa proses checkout rumit yang bikin pembeli kabur",
      ],
      metric: "+240%",
      metricLabel: "Rata-rata kenaikan chat pesanan",
    },
  ];

  return (
    <section id="keunggulan" className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-300 text-[#070F1E] font-mono text-xs font-bold tracking-wider uppercase rounded-full">
            <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
            <span>PRINSIP KERJA 3BIRU</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#070F1E] tracking-tight leading-[1.15]">
            Tiga Hal Nyata yang Kami Pegang Teguh di Setiap Proyek
          </h2>

          <p className="text-base text-slate-700 leading-relaxed font-normal">
            Kami tidak menjual janji berlebihan. Ini standar kerja nyata yang kami terapkan untuk setiap klien UMKM dan brand lokal di seluruh Indonesia.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-[#0047FF] flex flex-col justify-between p-6 sm:p-8 rounded-xl transition-all duration-200"
              >
                <div>
                  {/* Top Bar with Number & Badge */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6 font-mono">
                    <span className="text-2xl font-black text-[#0047FF]">
                      {pillar.number}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-800 rounded-full">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-[#070F1E] mb-3 leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                    {pillar.description}
                  </p>

                  {/* Checklist */}
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    {pillar.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0047FF] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Metric Stamp */}
                <div className="mt-8 pt-4 border-t border-slate-100 bg-slate-50 -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 p-4 px-6 sm:px-8 rounded-b-xl flex items-center justify-between font-mono">
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-[#070F1E]">
                      {pillar.metric}
                    </div>
                    <div className="text-[11px] text-slate-500 font-sans font-medium">
                      {pillar.metricLabel}
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-[#070F1E] text-white flex items-center justify-center rounded-lg">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
