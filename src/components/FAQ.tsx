"use client";

import React, { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Berapa lama proses pembuatan website sampai siap digunakan?",
      a: "Waktu pengerjaan rata-rata adalah 7–14 hari kerja. Untuk Paket Starter Landing Page bisa selesai dalam 3–5 hari kerja. Paket Bisnis Katalog WhatsApp sekitar 7–10 hari kerja, dan Paket Pro Corporate berkisar 10–14 hari kerja setelah materi usaha kami terima.",
    },
    {
      q: "Apakah saya harus paham teknis atau coding untuk mengelolanya?",
      a: "Sama sekali tidak perlu. Layanan kami menganut prinsip 'Terima Beres'. Mulai dari pembelian nama domain, konfigurasi server hosting cepat, pemasangan sertifikat SSL gembok hijau, desain antarmuka, hingga pengaturan tombol pesanan WhatsApp, seluruhnya ditangani lengkap oleh tim 3Biru.",
    },
    {
      q: "Data apa saja yang perlu saya siapkan untuk memulai?",
      a: "Cukup siapkan nama bisnis yang diinginkan (misal: www.usahasaya.com), logo (jika belum ada, kami bantu susunkan teks logo yang rapi), foto produk/layanan, daftar harga, dan nomor WhatsApp yang akan menerima pesan pelanggan. Tim kami akan membimbing Anda secara bertahap.",
    },
    {
      q: "Bagaimana cara kerja sistem order dan booking otomatis ke WhatsApp?",
      a: "Saat pengunjung memilih barang di katalog produk atau memilih jadwal kunjungan klinik/servis, sistem di website otomatis merangkum data tersebut menjadi pesan yang tersusun rapi (nama pelanggan, daftar item, jumlah, alamat, dan total biaya). Saat pengunjung menekan tombol pesan, chat WhatsApp langsung terkirim ke admin Anda tanpa potongan biaya sepeserpun.",
    },
    {
      q: "Apakah website saya otomatis muncul di Google dan Google Maps?",
      a: "Ya. Setiap halaman kami optimasi dengan struktur Google SEO ramah pencarian, didaftarkan ke Google Search Console, dan dibantu integrasinya dengan Google Maps lokasi usaha agar calon pelanggan di sekitar Anda lebih mudah menemukan bisnis Anda.",
    },
    {
      q: "Apakah ada biaya bulanan atau iuran tersembunyi?",
      a: "Tidak ada biaya bulanan. Pembayaran di awal sudah mencakup jasa pembuatan website, gratis domain resmi (.com / .id) selama 1 tahun penuh, dan sewa cloud server berkecepatan tinggi selama 1 tahun. Anda hanya perlu memperpanjang biaya sewa domain dan server standar di tahun kedua.",
    },
    {
      q: "Apakah saya mendapatkan email resmi perusahaan seperti info@usaha.com?",
      a: "Ya, untuk Paket Bisnis dan Paket Pro Corporate kami menyediakan fasilitas pembuatan email bisnis profesional menggunakan domain Anda sendiri (misal: order@namatoko.com atau admin@klinikmedika.com) guna memperkuat kredibilitas bisnis Anda di mata konsumen.",
    },
    {
      q: "Bagaimana jika ada kendala teknis setelah website selesai dibuat?",
      a: "Semua pembuatan website di 3Biru mendapatkan garansi teknis dan pemeliharaan purna jual. Jika terjadi kendala seperti link tidak berfungsi atau kendala akses server, tim teknis kami siap membantu Anda dengan cepat via WhatsApp resmi di 0882-7678-4058.",
    },
  ];

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white border-b border-slate-200 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-[#070F1E] font-mono text-xs font-bold tracking-wider uppercase rounded-full">
            <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
            <span>PERTANYAAN UMUM</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#070F1E] tracking-tight leading-[1.15]">
            Hal yang Sering Ditanyakan Pemilik Bisnis
          </h2>

          <p className="text-base text-slate-700 leading-relaxed font-normal">
            Jawaban transparan seputar alur kerja, biaya pengerjaan, dan dukungan teknis dari tim 3Biru Digital Studio.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-slate-200 rounded-xl bg-white transition-all overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#070F1E] hover:bg-slate-50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="leading-snug">{faq.q}</span>
                  <div className="w-8 h-8 shrink-0 bg-slate-100 rounded-full text-slate-700 flex items-center justify-center font-mono">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Contact Help */}
        <div className="mt-12 p-6 sm:p-7 bg-[#070F1E] text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-bold text-base text-white">
              Punya pertanyaan khusus seputar usaha Anda?
            </div>
            <div className="text-slate-400 text-xs sm:text-sm mt-0.5">
              Konsultasikan ide atau kendala website bisnis Anda langsung dengan tim kami.
            </div>
          </div>

          <a
            href="https://wa.me/6288276784058?text=Halo%203Biru%20Digital%20Studio%2C%20saya%20ingin%20tanya-tanya%20seputar%20pembuatan%20website"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0047FF] hover:bg-[#0038D1] text-white px-5 py-3 rounded-lg text-xs font-bold font-mono transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-emerald-300" />
            <span>TANYA TIM KAMI VIA WA</span>
          </a>
        </div>

      </div>
    </section>
  );
}
