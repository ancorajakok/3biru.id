"use client";

import React from "react";
import {
  Globe,
  ShoppingBag,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function ServicesOverview() {
  const services = [
    {
      id: "website-bisnis",
      number: "01",
      title: "Website Profil Usaha & Korporat",
      target: "Cocok untuk: UMKM, Jasa Profesional, Kontraktor & B2B",
      description:
        "Tingkatkan rasa percaya calon klien baru saat mencari nama bisnis Anda di Google. Tampil profesional dengan navigasi ringkas, cepat dibuka di HP, serta terhubung langsung ke Google Maps dan WhatsApp.",
      icon: Globe,
      features: [
        "Desain eksklusif disesuaikan dengan warna dan karakter brand",
        "Terdaftar resmi di Google Search Console & Google Bisnisku",
        "Email bisnis profesional dengan domain sendiri (info@usaha.com)",
        "Skor kecepatan tinggi sehingga calon pembeli tidak menunggu lama",
      ],
      whatsappMsg:
        "Halo 3Biru Digital Studio, saya ingin konsultasi pembuatan Website Profil Usaha",
    },
    {
      id: "katalog-online",
      number: "02",
      title: "Katalog Produk & Menu Interaktif",
      target: "Cocok untuk: Toko Oleh-Oleh, F&B, Fashion, Retail & Kerajinan",
      description:
        "Etalase jualan mandiri 24 jam tanpa potongan komisi pihak ketiga. Pajang foto produk dengan rapi, sertakan harga jelas, dan biarkan pelanggan memilih item belanjaan dengan hitungan total otomatis.",
      icon: ShoppingBag,
      features: [
        "Etalase produk rapi dengan filter kategori yang praktis",
        "Keranjang belanja ringkas tanpa perlu registrasi akun berbelit",
        "Kalkulasi total belanjaan otomatis langsung di website",
        "Optimasi foto produk agar tetap jernih namun hemat kuota",
      ],
      whatsappMsg:
        "Halo 3Biru Digital Studio, saya ingin konsultasi pembuatan Katalog Produk Online",
    },
    {
      id: "booking-whatsapp",
      number: "03",
      title: "Sistem Reservasi & Pesanan WhatsApp",
      target: "Cocok untuk: Klinik Dokter, Bengkel Mobil, Hotel & Salon",
      description:
        "Ubah kunjungan website menjadi reservasi pasti. Pengunjung memilih tanggal, jenis layanan atau tipe kamar, dan sistem otomatis merangkum pesan rapi yang siap dikirim langsung ke WhatsApp admin Anda.",
      icon: MessageCircle,
      features: [
        "Format teks pesanan/jadwal booking tersusun otomatis",
        "Pemilih kalender tanggal, sesi konsultasi, dan jenis layanan",
        "Dapat diarahkan ke rotasi beberapa admin customer service",
        "Konfirmasi cepat tanpa perantara sistem yang membingungkan",
      ],
      whatsappMsg:
        "Halo 3Biru Digital Studio, saya ingin konsultasi Sistem Reservasi & Pesanan WhatsApp",
    },
  ];

  return (
    <section id="layanan" className="py-20 lg:py-28 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-[#070F1E] font-mono text-xs font-bold tracking-wider uppercase rounded-full">
            <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
            <span>LAYANAN SPESIALIS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#070F1E] tracking-tight leading-[1.15]">
            Solusi Website yang Disesuaikan dengan Cara Kerja Bisnis Anda
          </h2>

          <p className="text-base text-slate-700 leading-relaxed font-normal">
            Bukan sekadar mendesain halaman web biasa. Kami membangun sarana penjualan digital yang membantu bisnis Anda melayani pelanggan dengan cepat, rapi, dan efisien.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                className="bg-[#F8FAFC] border border-slate-200 hover:border-[#0047FF] rounded-xl flex flex-col justify-between p-6 sm:p-8 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div>
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-5">
                    <span className="text-xl font-black font-mono text-[#0047FF]">
                      {srv.number}
                    </span>
                    <div className="w-10 h-10 bg-[#070F1E] text-white flex items-center justify-center rounded-lg">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                  </div>

                  <div className="text-xs font-semibold text-[#0047FF] mb-2 font-mono">
                    {srv.target}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-[#070F1E] mb-3 leading-snug">
                    {srv.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                    {srv.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-200">
                    {srv.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0047FF] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="mt-8 pt-4 border-t border-slate-200">
                  <a
                    href={`https://wa.me/6288276784058?text=${encodeURIComponent(
                      srv.whatsappMsg
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#070F1E] hover:bg-[#0047FF] text-white py-3 px-4 rounded-lg text-xs font-bold transition-colors font-mono"
                  >
                    <span>KONSULTASI LAYANAN INI</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
