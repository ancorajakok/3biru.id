"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Eye,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Globe,
  Check,
  ShoppingBag,
  Calendar,
  UtensilsCrossed,
  Sparkles,
} from "lucide-react";

export default function Hero({
  onOpenOrderModal,
}: {
  onOpenOrderModal?: (type: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<"resto" | "kuliner" | "klinik">("resto");
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  const handleTestOrder = () => {
    setCopiedSuccess(true);
    setTimeout(() => {
      setCopiedSuccess(false);
    }, 3500);
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Value Proposition on Left, Natural Live Preview on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Natural Copywriting & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Friendly, human trust badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#0052FF] text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Studio Pembuatan Website & Katalog WhatsApp Resmi • 3Biru.id</span>
            </div>

            {/* Headline - Natural, grounded, punchy */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-extrabold tracking-tight text-slate-900 leading-[1.18]">
              Website Bisnis yang Cepat, Rapi di HP, dan{" "}
              <span className="text-[#0052FF] inline-block">
                Langsung Nyambung ke WhatsApp
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal">
              Bantu pelanggan Anda memesan produk, mengecek stok bahan, atau booking jadwal periksa dalam hitungan detik. Tanpa potongan komisi aplikasi pihak ketiga, tanpa ribet daftar akun, dan siap online dalam 7–14 hari kerja.
            </p>

            {/* Practical Key Benefits Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 pb-1 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">Domain .com & Server All-In</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">Pengerjaan 7–14 Hari Kerja</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">0% Potongan Komisi</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="https://wa.me/6288276784058?text=Halo%203Biru%20Digital%20Studio%2C%20saya%20ingin%20konsultasi%20pembuatan%20website%20bisnis"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#0052FF] hover:bg-[#0042D1] text-white px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-sm transition-all"
              >
                <MessageCircle className="w-5 h-5 text-white" />
                <span>Konsultasi Gratis via WhatsApp</span>
              </a>

              <Link
                href="/portofolio"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base border border-slate-300 hover:border-slate-400 shadow-xs transition-all"
              >
                <Eye className="w-5 h-5 text-slate-500" />
                <span>Coba 10 Live Demo</span>
              </Link>
            </div>

            {/* Proof Metric Row */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-3 gap-4 text-left">
              <div className="border-r border-slate-200 pr-2">
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">100%</div>
                <div className="text-xs text-slate-500 font-medium">Terima Beres</div>
              </div>
              <div className="border-r border-slate-200 pr-2">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0052FF]">99+</div>
                <div className="text-xs text-slate-500 font-medium">Skor Kecepatan Google</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">0%</div>
                <div className="text-xs text-slate-500 font-medium">Biaya Potongan Komisi</div>
              </div>
            </div>
          </div>

          {/* Right Column: Natural, human interactive preview card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
              
              {/* Browser-like window header */}
              <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="ml-2 font-mono text-[11px] text-slate-300">
                    {activeTab === "resto"
                      ? "restoooooo.netlify.app"
                      : activeTab === "kuliner"
                      ? "rotikacang.netlify.app"
                      : "klinikkesehatann.netlify.app"}
                  </span>
                </div>
                <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Sistem Siap Pakai</span>
                </span>
              </div>

              {/* Natural Category Tabs */}
              <div className="grid grid-cols-3 bg-slate-100 border-b border-slate-200 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab("resto")}
                  className={`py-2.5 px-2 flex items-center justify-center gap-1.5 transition-colors border-r border-slate-200 ${
                    activeTab === "resto"
                      ? "bg-white text-[#0052FF] font-bold shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  <span>Resto & Meja</span>
                </button>
                <button
                  onClick={() => setActiveTab("kuliner")}
                  className={`py-2.5 px-2 flex items-center justify-center gap-1.5 transition-colors border-r border-slate-200 ${
                    activeTab === "kuliner"
                      ? "bg-white text-[#0052FF] font-bold shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Toko Kuliner</span>
                </button>
                <button
                  onClick={() => setActiveTab("klinik")}
                  className={`py-2.5 px-2 flex items-center justify-center gap-1.5 transition-colors ${
                    activeTab === "klinik"
                      ? "bg-white text-[#0052FF] font-bold shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Klinik Dokter</span>
                </button>
              </div>

              {/* Realistic Customer Order & WhatsApp Preview */}
              <div className="p-5 space-y-4 bg-white text-xs">
                {activeTab === "resto" && (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                        <span>Contoh: Teras Senja Cafe & Resto</span>
                        <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Pre-Order Meja</span>
                      </div>
                      <div className="font-bold text-sm text-slate-900">
                        Paket Steamboat & Grill Keluarga (4–5 Orang)
                      </div>
                      <div className="text-slate-600 mt-1 font-semibold">
                        Rp 285.000 <span className="text-xs text-slate-400 font-normal">• Meja Acara Indoor VIP</span>
                      </div>
                    </div>

                    {/* Chat Bubble simulation */}
                    <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                      <div className="text-[11px] font-semibold text-emerald-900 flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Format Chat Otomatis Masuk ke WhatsApp Pengelola:</span>
                      </div>
                      <div className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-emerald-100 font-sans shadow-2xs">
                        "Halo Teras Senja, saya ingin reservasi meja & pre-order menu:<br />
                        • <strong>1x Paket Steamboat & Grill Keluarga</strong> (Rp 285.000)<br />
                        • Jadwal: Sabtu malam, Pukul 19.30 WIB<br />
                        • Nama Tamu: Bapak Hendra (0812-xxxx)<br />
                        Mohon konfirmasi ketersediaan meja, terima kasih."
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "kuliner" && (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                        <span>Contoh: Roti Kacang Sari Rasa</span>
                        <span className="font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">Katalog WhatsApp</span>
                      </div>
                      <div className="font-bold text-sm text-slate-900">
                        Paket Oleh-Oleh Komplit (Isi 3 Kotak)
                      </div>
                      <div className="text-slate-600 mt-1 font-semibold">
                        Rp 105.000 <span className="text-xs text-slate-400 font-normal">• Rasa Cokelat, Original & Durian</span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                      <div className="text-[11px] font-semibold text-emerald-900 flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Format Chat Otomatis Masuk ke WhatsApp CS Toko:</span>
                      </div>
                      <div className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-emerald-100 font-sans shadow-2xs">
                        "Halo Admin Sari Rasa, saya mau pesan via web:<br />
                        • <strong>2x Paket Oleh-Oleh Komplit</strong> (Rp 210.000)<br />
                        • Nama: Ibu Maya<br />
                        • Alamat Kirim: Jl. Gatot Subroto No. 12, Medan<br />
                        Mohon info total ongkir ekspedisi & nomor rekening."
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "klinik" && (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                        <span>Contoh: Klinik Pratama Sehat Sentosa</span>
                        <span className="font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">Antrean Pasien</span>
                      </div>
                      <div className="font-bold text-sm text-slate-900">
                        Pemeriksaan Dokter Umum & Konsultasi Anak
                      </div>
                      <div className="text-slate-600 mt-1 font-semibold">
                        Jadwal: Besok, Sesi Pagi 09:30 WIB <span className="text-xs text-slate-400 font-normal">• dr. Rahmat</span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                      <div className="text-[11px] font-semibold text-emerald-900 flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Format Pendaftaran Otomatis ke WhatsApp Klinik:</span>
                      </div>
                      <div className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-emerald-100 font-sans shadow-2xs">
                        "Halo Klinik Sehat Sentosa, saya ingin daftar antrean periksa:<br />
                        • Poli: Poli Umum (dr. Rahmat)<br />
                        • Pasien: Ananda Rizky (Usia 6 tahun)<br />
                        • Waktu: Besok Pagi, 09.30 WIB<br />
                        Mohon konfirmasi nomor antrean periksa kami."
                      </div>
                    </div>
                  </div>
                )}

                {/* Test button */}
                <button
                  onClick={handleTestOrder}
                  className="w-full py-3 bg-[#0052FF] hover:bg-[#0042D1] text-white font-semibold rounded-xl text-xs transition-colors shadow-xs flex items-center justify-center gap-2"
                >
                  {copiedSuccess ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      <span>Format Chat Berhasil Dicontohkan!</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4" />
                      <span>Uji Coba Alur Pemesanan WhatsApp</span>
                    </>
                  )}
                </button>
              </div>

              {/* Card Footer Bar */}
              <div className="bg-slate-50 px-4 py-2.5 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                <span>Langsung ke WhatsApp Bisnis Anda</span>
                <span className="font-medium text-[#0052FF]">Tanpa Biaya Komisi Perantara</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
