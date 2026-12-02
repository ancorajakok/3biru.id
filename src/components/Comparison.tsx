"use client";

import React from "react";
import { Check, X, Shield } from "lucide-react";

export default function Comparison() {
  const comparisons = [
    {
      feature: "Sistem Order Otomatis Format Rapi ke WhatsApp",
      threeBiru: true,
      cheapWeb: false,
      diy: "Perlu coding dan webhook rumit",
    },
    {
      feature: "Jadwal Selesai Pasti (7–14 Hari Bergaransi)",
      threeBiru: true,
      cheapWeb: "Sering molor berminggu-minggu",
      diy: "Menghabiskan waktu & tenaga pemilik",
    },
    {
      feature: "Gratis Domain (.com/.id) & Cloud Server NVMe 1 Tahun",
      threeBiru: true,
      cheapWeb: "Banyak biaya tersembunyi belakangan",
      diy: "Harus sewa & setting DNS sendiri",
    },
    {
      feature: "Optimasi Google Bisnisku & Terdaftar di Search Console",
      threeBiru: true,
      cheapWeb: false,
      diy: false,
    },
    {
      feature: "Bebas Biaya Potongan Komisi Penjualan (0% Fee)",
      threeBiru: true,
      cheapWeb: true,
      diy: true,
    },
    {
      feature: "Dukungan Teknis & Konsultasi Langsung via WhatsApp",
      threeBiru: true,
      cheapWeb: "Sering sulit dihubungi setelah lunas",
      diy: "Harus cari tutorial sendiri di internet",
    },
    {
      feature: "Teknologi Modern Next.js (Bukan CMS Template Berat)",
      threeBiru: true,
      cheapWeb: false,
      diy: false,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-slate-200 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-[#070F1E] font-mono text-xs font-bold tracking-wider uppercase rounded-full">
            <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
            <span>PERBANDINGAN LAYANAN</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#070F1E] tracking-tight leading-[1.15]">
            Perbandingan Nyata: 3Biru vs Opsi Lainnya
          </h2>

          <p className="text-base text-slate-700 leading-relaxed font-normal">
            Banyak pemilik usaha kecewa setelah memesan website yang lambat, mangkrak, atau sulit dipakai. Lihat perbandingan standar kerja kami dibanding opsi lainnya.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-mono">
                  <th className="p-4 sm:p-5 font-bold text-slate-800 bg-slate-50 w-2/5 border-r border-slate-200">
                    STANDAR FITUR & LAYANAN
                  </th>
                  <th className="p-4 sm:p-5 font-black text-white bg-[#070F1E] w-1/5 text-center border-r border-[#070F1E]">
                    <span className="text-[#0047FF] bg-white px-2 py-0.5 rounded text-xs mr-1">3BIRU</span> STUDIO
                    <span className="block text-[11px] font-normal text-slate-300 mt-1 font-sans">
                      Terima Beres
                    </span>
                  </th>
                  <th className="p-4 sm:p-5 font-semibold text-slate-700 bg-slate-50 w-1/5 text-center border-r border-slate-200 font-sans text-xs">
                    Jasa Freelance Lepas
                  </th>
                  <th className="p-4 sm:p-5 font-semibold text-slate-700 bg-slate-50 w-1/5 text-center font-sans text-xs">
                    Mencoba Buat Sendiri
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {comparisons.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`transition-colors ${
                      idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                    } hover:bg-blue-50/30`}
                  >
                    <td className="p-4 sm:p-5 font-medium text-slate-900 border-r border-slate-200">
                      {row.feature}
                    </td>

                    {/* 3Biru */}
                    <td className="p-4 sm:p-5 bg-blue-50/40 text-center border-r border-slate-200">
                      <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#0047FF] text-white">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    </td>

                    {/* Cheap Freelance */}
                    <td className="p-4 sm:p-5 text-center border-r border-slate-200 text-xs text-slate-500 font-sans">
                      {typeof row.cheapWeb === "boolean" ? (
                        row.cheapWeb ? (
                          <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-700">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-100 text-rose-500">
                            <X className="w-3.5 h-3.5" />
                          </div>
                        )
                      ) : (
                        <span className="text-slate-500">{row.cheapWeb}</span>
                      )}
                    </td>

                    {/* DIY */}
                    <td className="p-4 sm:p-5 text-center text-xs text-slate-500 font-sans">
                      {typeof row.diy === "boolean" ? (
                        row.diy ? (
                          <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-700">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-100 text-rose-500">
                            <X className="w-3.5 h-3.5" />
                          </div>
                        )
                      ) : (
                        <span className="text-slate-500">{row.diy}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
