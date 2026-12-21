"use client";

import React, { useState } from "react";
import LiveDemoModal, { ProjectData } from "./LiveDemoModal";
import {
  ExternalLink,
  Eye,
  CheckCircle2,
  TrendingUp,
  MapPin,
  Globe,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const projects: ProjectData[] = [
    {
      id: "qibla-safar-travel",
      title: "Qibla Safar Travel (Umroh & Wisata Halal)",
      category: "travel",
      categoryLabel: "Travel Umroh, Haji Khusus & Wisata Halal",
      tagline: "Penyelenggara Resmi PPIU Kemenag — Cek Seat & Biaya Jamaah",
      description:
        "Website resmi penyelenggara perjalanan ibadah Qibla Safar Travel untuk paket Umroh Reguler, VIP, Plus Turki, Haji Khusus, dan Wisata Halal berizin resmi PPIU Kemenag RI. Dilengkapi jadwal keberangkatan transparan (maskapai direct flight, jarak hotel 50m–200m ke Masjidil Haram), kalkulator biaya kamar sekeluarga, panduan 5 Pasti Umroh, serta kunci seat langsung via WhatsApp.",
      badge: "Kalkulator Jamaah & Kunci Seat",
      url: "travelumrohhajikhususwisatahalal.netlify.app",
      liveUrl: "https://travelumrohhajikhususwisatahalal.netlify.app",
      stats: "Hitung biaya jamaah sekeluarga & kunci kursi keberangkatan via WA",
      client: "Qibla Safar Travel",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website travel umroh, haji khusus & wisata halal seperti demo Qibla Safar Travel (travelumrohhajikhususwisatahalal.netlify.app)",
      features: [
        "Katalog Paket Umroh VIP ★5, Reguler ★4, Plus Turki & Haji Khusus",
        "Kalkulator Simulasi Biaya Jamaah & Pilihan Tipe Kamar Sekeluarga",
        "Transparansi Legalitas PPIU Kemenag, Maskapai & Jarak Hotel",
        "Booking Seat Keberangkatan & Konsultasi Manasik Langsung via WA",
      ],
    },
    {
      id: "klinsole-lab",
      title: "KlinSole Lab (Shoe, Bag & Leather Care)",
      category: "jasa",
      categoryLabel: "Shoe & Bag Spa, Cuci Sepatu & Repaint",
      tagline: "Deep Clean Sneakers, Unyellowing, Repaint & Perawatan Tas Kulit",
      description:
        "Website layanan perawatan sepatu dan tas KlinSole Lab dengan formula cleaner khusus non-deterjen pH-netral. Menyediakan Deep Clean sneakers, Unyellowing sol menguning, Repaint warna pudar, hingga spa tas kulit branded. Dilengkapi kalkulator order otomatis dengan diskon bundling ≥3 item, pratinjau sebelum-sesudah, panduan bahan, serta penjadwalan kurir jemput gratis via WhatsApp.",
      badge: "Kalkulator Spa & Jemput Kurir",
      url: "shoebagspacucisepaturepaintperawatan.netlify.app",
      liveUrl: "https://shoebagspacucisepaturepaintperawatan.netlify.app",
      stats: "Hitung estimasi treatment, diskon bundling & panggil kurir via WA",
      client: "KlinSole Lab",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website shoe & bag spa cuci sepatu seperti demo KlinSole Lab (shoebagspacucisepaturepaintperawatan.netlify.app)",
      features: [
        "Daftar Treatment Lengkap (Deep Clean, Unyellowing, Repaint & Tas Kulit)",
        "Kalkulator Biaya Otomatis + Diskon Bundling s/d 15% (≥3 Item)",
        "Pratinjau Hasil Sebelum–Sesudah & Panduan Perawatan Bahan",
        "Penjadwalan Kurir Gratis Antar-Jemput Langsung ke WhatsApp",
      ],
    },
    {
      id: "pranata-legal-tax",
      title: "Pranata Legal & Tax (Pendirian PT, CV & HAKI)",
      category: "legal",
      categoryLabel: "Biro Legalitas Usaha (PT, CV, HAKI) & Pajak",
      tagline: "Pendirian PT/CV, Daftar Merek HAKI & Konsultan Pajak All-In",
      description:
        "Website resmi biro legalitas dan konsultan pajak Pranata Legal & Tax yang terintegrasi sistem AHU, OSS-RBA, DJKI, dan DJP. Melayani pendirian PT, PT Perorangan, CV, pendaftaran merek HAKI, hingga pelaporan pajak dengan estimasi terbit 3–7 hari kerja. Dilengkapi simulator biaya & syarat dokumen, komparasi PT Perorangan vs CV vs PT, serta konsultasi langsung ke WhatsApp tim legal.",
      badge: "Simulator Legalitas & Beda PT/CV",
      url: "birolegalitasusahaptcvhakikonsultanpa.netlify.app",
      liveUrl: "https://birolegalitasusahaptcvhakikonsultanpa.netlify.app",
      stats: "Cek simulasi biaya pendirian PT/CV/HAKI & syarat dokumen via WA",
      client: "Pranata Legal & Tax",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website biro legalitas usaha PT/CV/HAKI & konsultan pajak seperti demo Pranata Legal & Tax (birolegalitasusahaptcvhakikonsultanpa.netlify.app)",
      features: [
        "Simulator Biaya & Cek Syarat Dokumen (PT, CV, HAKI & Pajak)",
        "Tabel Perbandingan Lengkap PT Perorangan vs CV vs PT",
        "Transparansi Biaya All-In (Akta Notaris, SK AHU, NIB OSS-RBA & NPWP)",
        "Alur Kerja Terpantau 3–7 Hari Kerja & Konsultasi WhatsApp",
      ],
    },
    {
      id: "swarna-wedding-atelier",
      title: "Swarna Wedding Atelier (WO & Dekorasi)",
      category: "event",
      categoryLabel: "Wedding Organizer, Dekorasi & All-In",
      tagline: "Simulasi Paket Pernikahan, Dekorasi Pelaminan & Cek Tanggal WO",
      description:
        "Website resmi Swarna Wedding Atelier untuk layanan Wedding Organizer, dekorasi pelaminan, hingga paket pernikahan All-In (dari Intimate Akad sampai Resepsi Gedung). Dilengkapi kalkulator simulasi biaya pernikahan berdasarkan skala tamu & konsep dekorasi, alur persiapan H-180, skema termin DP 30%, serta pengiriman proposal rencana nikah langsung ke WhatsApp tim WO.",
      badge: "Simulasi Biaya & Cek Tanggal WO",
      url: "weddingorganizerdekorasi.netlify.app",
      liveUrl: "https://weddingorganizerdekorasi.netlify.app",
      stats: "Simulasi biaya paket wedding, konsep dekorasi & cek tanggal via WA",
      client: "Swarna Wedding Atelier",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website wedding organizer & dekorasi seperti demo Swarna Wedding Atelier (weddingorganizerdekorasi.netlify.app)",
      features: [
        "Kalkulator Simulasi Biaya Wedding (Skala Tamu, Konsep & Vendor)",
        "Katalog Paket Intimate Akad hingga Resepsi Gedung All-In",
        "Alur Pendampingan H-180 & Transparansi Termin DP 30%",
        "Kirim Proposal Rencana Pernikahan & Cek Tanggal ke WhatsApp",
      ],
    },
    {
      id: "aksara-smart-academy",
      title: "Aksara Smart Academy (Bimbel & Kursus)",
      category: "edukasi",
      categoryLabel: "Bimbel, Les Privat & Lembaga Kursus",
      tagline: "Bimbel SD–SMA/UTBK, Bahasa Inggris & CPNS dengan Free Trial 1×",
      description:
        "Website pendaftaran dan informasi program Aksara Smart Academy untuk bimbel kelas tatap muka (maks. 8 siswa/kelas), les privat ke rumah, dan kelas online jenjang SD, SMP, SMA/UTBK, Bahasa Inggris, hingga CPNS/BUMN. Dilengkapi simulator biaya belajar, profil metode & tentor terseleksi, laporan evaluasi berkala, serta formulir daftar Free Trial 1× via WhatsApp.",
      badge: "Simulator Biaya & Daftar Free Trial",
      url: "bimbelll.netlify.app",
      liveUrl: "https://bimbelll.netlify.app",
      stats: "Hitung estimasi biaya belajar & jadwalkan Free Trial 1× via WA",
      client: "Aksara Smart Academy",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website bimbel, les privat & kursus seperti demo Aksara Smart Academy (bimbelll.netlify.app)",
      features: [
        "Simulator Biaya Program Belajar (Tatap Muka, Privat & Online)",
        "Daftar Program SD, SMP, SMA/UTBK, Bahasa Inggris & CPNS/BUMN",
        "Transparansi Laporan Evaluasi & Jaminan Bebas Ganti Tentor",
        "Formulir Pendaftaran Sesi Coba Gratis (Free Trial 1×) via WhatsApp",
      ],
    },
    {
      id: "karsa-living-interior",
      title: "Karsa Living Interior (Kitchen Set & Wardrobe)",
      category: "interior",
      categoryLabel: "Custom Kitchen Set, Wardrobe & Interior",
      tagline: "Workshop Produksi Langsung — Estimasi Meter Lari dalam 10 Detik",
      description:
        "Website workshop jasa interior Karsa Living Interior untuk pembuatan custom kitchen set, lemari wardrobe, dan backdrop TV dengan produksi workshop sendiri tanpa sub-kontraktor. Dilengkapi kalkulator estimasi harga per meter lari otomatis, perbandingan material Plywood HPL Taco vs PVC Anti-Rayap 18mm, portofolio ruang, garansi konstruksi 1 tahun, dan jadwal survei ukur gratis via WhatsApp.",
      badge: "Kalkulator Meter Lari & Survei Gratis",
      url: "customkitchensetwardrobejasainterior.netlify.app",
      liveUrl: "https://customkitchensetwardrobejasainterior.netlify.app",
      stats: "Hitung estimasi interior per meter lari & jadwal survei gratis via WA",
      client: "Karsa Living Interior",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website custom kitchen set & jasa interior seperti demo Karsa Living Interior (customkitchensetwardrobejasainterior.netlify.app)",
      features: [
        "Kalkulator Estimasi Harga per Meter Lari Otomatis dalam 10 Detik",
        "Komparasi Material Plywood HPL Taco vs PVC Anti-Rayap 18mm",
        "Portofolio Ruang Kitchen Set, Wardrobe, Backdrop TV & Alur Kerja",
        "Form Jadwal Survei Ukur Lokasi & Desain 3D Langsung ke WhatsApp",
      ],
    },
    {
      id: "rasa-berkah-catering",
      title: "Rasa Berkah Catering & Aqiqah",
      category: "kuliner",
      categoryLabel: "Catering, Nasi Box & Paket Aqiqah",
      tagline: "Nasi Box Kantor, Prasmanan, Tumpeng & Paket Aqiqah Halal",
      description:
        "Website pemesanan Rasa Berkah Catering & Aqiqah untuk nasi box kantor/acara, snack box rapat & pengajian, prasmanan, tumpeng, hingga paket aqiqah siap saji lengkap dokumentasi penyembelihan. Dilengkapi katalog paket transparan, pilihan menu lauk & nasi, serta simulasi order cepat langsung via WhatsApp.",
      badge: "Paket Aqiqah & Nasi Box WA",
      url: "cateringgg.netlify.app",
      liveUrl: "https://cateringgg.netlify.app",
      stats: "Pilih paket nasi box, prasmanan & aqiqah terima beres via WA",
      client: "Rasa Berkah Catering & Aqiqah",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website catering & paket aqiqah seperti demo Rasa Berkah Catering (cateringgg.netlify.app)",
      features: [
        "Katalog Nasi Box Kantor, Snack Box, Tumpeng & Prasmanan",
        "Paket Aqiqah Halal Lengkap Foto/Video Sembelih & Kartu Ucapan",
        "Pilihan Varian Menu & Kalkulasi Jumlah Porsi Transparan",
        "Format Order Acara & Tanggal Kirim Langsung ke WhatsApp",
      ],
    },
    {
      id: "kala-lensa-studio",
      title: "Kala Lensa Photo Studio",
      category: "kreatif",
      categoryLabel: "Studio Foto, Self-Photo & Foto Produk",
      tagline: "Studio Foto Editorial, Wisuda, Prewedding & Katalog Produk",
      description:
        "Website profil dan booking jadwal Kala Lensa Photo Studio. Menyediakan paket foto wisuda editorial, potret keluarga, prewedding casual, self-photo, hingga foto katalog produk high-res plus klip vertikal untuk Reels & TikTok. Dilengkapi pemilih paket & slot jam studio, fasilitas full AC, gratis pengarah pose, dan booking instan via WhatsApp.",
      badge: "Booking Slot Studio & Paket Foto",
      url: "studiofotoo.netlify.app",
      liveUrl: "https://studiofotoo.netlify.app",
      stats: "Pilih paket foto & kunci slot jam studio tanpa antre via WA",
      client: "Kala Lensa Photo Studio",
      location: "Jakarta Selatan, Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website studio foto & booking slot jam seperti demo Kala Lensa Photo Studio (studiofotoo.netlify.app)",
      features: [
        "Katalog Paket Wisuda, Keluarga, Prewedding & Foto Produk",
        "Sistem Pilih Slot Jam Studio & Kunci Jadwal via WhatsApp",
        "Showcase Hasil Foto Editorial & Info Fasilitas Studio",
        "Pengiriman File Cepat Google Drive & Transparansi Tarif",
      ],
    },
    {
      id: "jahit-karya-konveksi",
      title: "Jahit Karya Konveksi & Sablon",
      category: "produksi",
      categoryLabel: "Konveksi, Sablon & Bordir Custom",
      tagline: "Vendor Kaos, Kemeja PDH/PDL, Jaket & Bordir Harga Pabrik",
      description:
        "Website vendor B2B & komunitas Jahit Karya Konveksi & Sablon. Menyediakan produksi kaos combed 30s, kemeja PDH/PDL, jaket organisasi, totebag, dan bordir komputer 12 kepala di workshop sendiri tanpa perantara. Dilengkapi estimasi order minimal 12 pcs, gratis mockup desain sebelum cetak, dan konsultasi penawaran langsung via WhatsApp.",
      badge: "Estimasi Order & Mockup Gratis",
      url: "konveksiii.netlify.app",
      liveUrl: "https://konveksiii.netlify.app",
      stats: "Hitung estimasi produksi kaos/PDH & minta mockup gratis via WA",
      client: "Jahit Karya Konveksi & Sablon",
      location: "Bandung, Jawa Barat",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website vendor konveksi & sablon seperti demo Jahit Karya Konveksi (konveksiii.netlify.app)",
      features: [
        "Katalog Produksi Kaos Event, Kemeja PDH/PDL, Jaket & Bordir",
        "Estimasi Harga Pabrik & Minimal Order Transparan (Mulai 12 Pcs)",
        "Layanan Gratis Mockup Desain & Standar Quality Control",
        "Form Konsultasi Spesifikasi Bahan & Deadline ke WhatsApp",
      ],
    },
    {
      id: "kromatik-printlab",
      title: "Kromatik PrintLab (Percetakan & Kemasan)",
      category: "produksi",
      categoryLabel: "Digital Printing, Spanduk & Kemasan",
      tagline: "Cetak Spanduk, Stiker Kemasan & Brosur — Hitung Harga 10 Detik",
      description:
        "Website digital printing Kromatik PrintLab untuk cetak spanduk meteran, stiker label kemasan UMKM, brosur, dan materi promosi satuan maupun partai besar dengan layanan same-day/ditunggu. Dilengkapi kalkulator harga cetak otomatis berdasarkan ukuran, bahan, dan finishing, panduan kirim file desain CMYK 300 DPI, serta order cepat via WhatsApp.",
      badge: "Kalkulator Cetak & Same-Day WA",
      url: "percetakann.netlify.app",
      liveUrl: "https://percetakann.netlify.app",
      stats: "Hitung harga cetak meteran/lembaran otomatis dalam 10 detik via WA",
      client: "Kromatik PrintLab",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website percetakan & kalkulator harga cetak seperti demo Kromatik PrintLab (percetakann.netlify.app)",
      features: [
        "Kalkulator Harga Cetak Otomatis (Ukuran, Bahan & Finishing)",
        "Layanan Cetak Spanduk, Stiker Kemasan UMKM & Brosur Same-Day",
        "Panduan Teknis File Cetak (Bleed 3mm, CMYK 300 DPI)",
        "Kirim Rincian Order & Link Desain Langsung ke WhatsApp Admin",
      ],
    },
    {
      id: "kumapet-care-hotel",
      title: "KumaPet Care & Hotel (Pet Shop & Grooming)",
      category: "petshop",
      categoryLabel: "Pet Grooming Steril, Pet Hotel & Shop",
      tagline: "Grooming Steril UV, Pet Hotel Full AC & Antar-Jemput Pet Taxi",
      description:
        "Website layanan hewan peliharaan KumaPet Care & Hotel. Menyediakan grooming mandi sehat & anti-kutu/jamur, penginapan Pet Hotel full AC dengan kandang privat steril UV dan update foto/video 2x sehari, layanan antar-jemput Pet Taxi ke rumah, serta katalog kebutuhan pet shop lengkap kalkulator estimasi dan booking 1 menit via WhatsApp.",
      badge: "Kalkulator Grooming & Pet Hotel",
      url: "petshoppppp.netlify.app",
      liveUrl: "https://petshoppppp.netlify.app",
      stats: "Cek estimasi grooming/hotel anabul & booking Pet Taxi via WA",
      client: "KumaPet Care & Hotel",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website pet shop, grooming & pet hotel seperti demo KumaPet Care & Hotel (petshoppppp.netlify.app)",
      features: [
        "Kalkulator Estimasi Biaya Grooming & Penginapan Pet Hotel",
        "SOP Keamanan Steril UV, Kandang Privat & Update Video 2x Sehari",
        "Katalog Kebutuhan Pet Shop & Layanan Jemput Pet Taxi",
        "Booking Jadwal Grooming & Check-in Anabul via WhatsApp",
      ],
    },
    {
      id: "apexcourt-sport-arena",
      title: "ApexCourt Sport Arena (Booking Lapangan)",
      category: "olahraga",
      categoryLabel: "Booking Lapangan Olahraga & Sport Venue",
      tagline: "Booking Lapangan Badminton, Mini Soccer, Futsal & Padel",
      description:
        "Website reservasi venue olahraga ApexCourt Sport Arena dengan 4 cabang olahraga (Badminton, Mini Soccer, Futsal, Padel) dan 9 lapangan standar turnamen. Pengunjung bisa mengecek slot jam kosong, memilih lapangan, menambahkan sewa perlengkapan, melihat total biaya & skema DP 50% otomatis, lalu mengunci jadwal main dalam 30 detik via WhatsApp.",
      badge: "Cek Slot Kosong & Booking Court",
      url: "bookinglapanganolahraga.netlify.app",
      liveUrl: "https://bookinglapanganolahraga.netlify.app",
      stats: "Cek slot jam lapangan, sewa alat & kunci jadwal DP 50% via WA",
      client: "ApexCourt Sport Arena",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website booking lapangan olahraga seperti demo ApexCourt Sport Arena (bookinglapanganolahraga.netlify.app)",
      features: [
        "Pemilih Cabang Olahraga (Badminton, Mini Soccer, Futsal, Padel)",
        "Cek Ketersediaan Slot Jam Kosong & Total Biaya Otomatis",
        "Tambahan Sewa Perlengkapan & Diskon Paket Member",
        "Kunci Jadwal Lapangan & Konfirmasi DP 50% Langsung via WhatsApp",
      ],
    },
    {
      id: "bening-express-laundry",
      title: "Bening Express Laundry",
      category: "jasa",
      categoryLabel: "Laundry Express & Antar-Jemput",
      tagline: "Cuci Higienis, Wangi Tahan Lama & Gratis Antar-Jemput",
      description:
        "Website layanan Bening Express Laundry untuk cuci kiloan reguler/express, cuci satuan (bedcover, boneka, sepatu fast & deep clean), dan setrika uap. Dilengkapi kalkulator estimasi biaya otomatis, pilihan aroma parfum, jadwal kurir jemput bertimbangan digital, garansi cuci ulang 24 jam, serta order langsung via WhatsApp.",
      badge: "Kalkulator Laundry & Jemput WA",
      url: "laundryyyyy.netlify.app",
      liveUrl: "https://laundryyyyy.netlify.app",
      stats: "Hitung estimasi kiloan/satuan & jadwalkan kurir jemput via WA",
      client: "Bening Express Laundry",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website laundry express & antar-jemput seperti demo Bening Express Laundry (laundryyyyy.netlify.app)",
      features: [
        "Kalkulator Estimasi Biaya Cuci Kiloan, Satuan & Sepatu",
        "Formulir Jadwal Kurir Antar-Jemput & Pilihan Aroma Parfum",
        "Standar Transparan Timbangan Digital & Garansi Cuci Ulang 24 Jam",
        "Order Otomatis Format Rapi Langsung ke WhatsApp Admin",
      ],
    },
    {
      id: "rupa-barber-salon",
      title: "Rupa Barber & Beauty Studio",
      category: "beauty",
      categoryLabel: "Barbershop & Beauty Salon",
      tagline: "Booking Jadwal & Stylist Pilihan Tanpa Antre Panjang",
      description:
        "Website profil dan reservasi Rupa Barber & Beauty Studio untuk layanan grooming pria (signature haircut, hot towel, hair perm) serta hair salon wanita (layer cut, balayage coloring, keratin, hair spa). Dilengkapi katalog layanan beserta estimasi durasi dan tarif transparan, pemilih kapster/stylist favorit, serta booking kursi 24 jam via WhatsApp.",
      badge: "Booking Kursi & Pilih Stylist",
      url: "barbersalonnn.netlify.app",
      liveUrl: "https://barbersalonnn.netlify.app",
      stats: "Kunci jadwal kapster/stylist & cek durasi perawatan via WA",
      client: "Rupa Barber & Beauty Studio",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website barbershop & salon dengan booking stylist seperti demo Rupa Barber & Beauty Studio (barbersalonnn.netlify.app)",
      features: [
        "Katalog Layanan Barbershop Pria & Hair Salon Wanita",
        "Pemilih Kapster / Stylist Favorit & Estimasi Durasi",
        "Transparansi Daftar Harga Sebelum Datang ke Studio",
        "Booking Jadwal Kursi Online 24 Jam via WhatsApp",
      ],
    },
    {
      id: "sora-florist-gift",
      title: "Sora Florist & Gift Studio",
      category: "florist",
      categoryLabel: "Florist, Buket Bunga & Hampers",
      tagline: "Rangkaian Buket, Hampers & Kado Spesial Same-Day Delivery",
      description:
        "Website e-katalog Sora Florist & Gift Studio untuk pemesanan buket bunga segar & artificial, buket wisuda, snack & money bouquet, bloom box, hingga hampers & papan ucapan. Dilengkapi opsi custom warna wrapping, tulis kartu ucapan cetak gratis, konfirmasi foto hasil jadi sebelum kirim, dan checkout cepat via WhatsApp.",
      badge: "Custom Buket & Same-Day WA",
      url: "floristtt.netlify.app",
      liveUrl: "https://floristtt.netlify.app",
      stats: "Custom rangkaian buket, kartu ucapan & konfirmasi foto via WA",
      client: "Sora Florist & Gift Studio",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website florist, buket & hampers seperti demo Sora Florist & Gift Studio (floristtt.netlify.app)",
      features: [
        "Katalog Buket Bunga Segar, Wisuda, Money Bouquet & Hampers",
        "Formulir Custom Warna Wrapping & Kartu Ucapan Cetak Gratis",
        "Layanan Same-Day Delivery & Konfirmasi Foto Sebelum Kirim",
        "Format Order Lengkap Alamat Penerima Langsung ke WhatsApp",
      ],
    },
    {
      id: "sejukprima-teknik",
      title: "SejukPrima Teknik (Service AC & Home Service)",
      category: "jasa",
      categoryLabel: "Jasa Service AC & Home Service",
      tagline: "Spesialis Cuci AC, Isi Freon & Perbaikan Bergaransi 30 Hari",
      description:
        "Website layanan jasa SejukPrima Teknik untuk cuci AC, tambah & isi ulang freon R32/R410A, bongkar pasang, dan perbaikan AC rumah maupun kantor. Dilengkapi kalkulator estimasi harga transparan, indikator ketersediaan slot teknisi harian (Pagi/Siang/Sore), garansi 30 hari, serta order cepat ke WhatsApp.",
      badge: "Kalkulator Harga & Slot Teknisi",
      url: "serviceacdanhomeservice.netlify.app",
      liveUrl: "https://serviceacdanhomeservice.netlify.app/",
      stats: "Booking jadwal teknisi harian & kalkulator estimasi biaya via WA",
      client: "SejukPrima Teknik",
      location: "Medan, Sumatera Utara",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website jasa service AC & home service seperti demo SejukPrima Teknik (serviceacdanhomeservice.netlify.app)",
      features: [
        "Kalkulator Estimasi Biaya Cuci & Servis AC Transparan",
        "Pemilih Slot Jadwal Teknisi Real-Time (Pagi/Siang/Sore)",
        "Informasi Garansi 30 Hari & Cakupan Area Layanan",
        "Formulir Panggil Teknisi Otomatis ke WhatsApp",
      ],
    },
    {
      id: "lajuprima-rent-travel",
      title: "LajuPrima Rent & Travel",
      category: "travel",
      categoryLabel: "Rental Mobil & Antar-Jemput Bandara",
      tagline: "Sewa Mobil Lepas Kunci, +Sopir & Antar-Jemput Bandara 24 Jam",
      description:
        "Website resmi LajuPrima Rent & Travel untuk sewa mobil harian (lepas kunci, mobil + sopir, atau all-in + BBM), antar-jemput Bandara Kualanamu (KNO), hingga wisata Danau Toba & Berastagi. Dilengkapi kalkulator durasi & tarif sewa cepat, katalog 42+ unit armada tahun muda, serta booking instan lewat WhatsApp.",
      badge: "Kalkulator Sewa & Cek Armada",
      url: "rentalmobildantravel.netlify.app",
      liveUrl: "https://rentalmobildantravel.netlify.app/",
      stats: "Hitung tarif sewa otomatis & booking antar-jemput bandara via WA",
      client: "LajuPrima Rent & Travel",
      location: "Medan & Bandara Kualanamu (KNO)",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website rental mobil & travel seperti demo LajuPrima Rent & Travel (rentalmobildantravel.netlify.app)",
      features: [
        "Kalkulator Tarif Sewa (Lepas Kunci / +Sopir / All-In BBM)",
        "Katalog Armada Tahun Muda & Cek Ketersediaan Unit",
        "Panduan Rute & Estimasi Waktu Bandara hingga Wisata",
        "Dukungan Invoice Dinas Resmi & Booking Cepat WhatsApp",
      ],
    },
    {
      id: "graha-cendana-residence",
      title: "Graha Cendana Residence (Properti & KPR)",
      category: "properti",
      categoryLabel: "Properti, Perumahan & Simulasi KPR",
      tagline: "Hunian Modern Tropis SHM Pecah & Simulasi Cicilan KPR",
      description:
        "Website pemasaran properti & perumahan Graha Cendana Residence. Menampilkan katalog tipe hunian 1 & 2 lantai beserta denah arsitektural, status legalitas SHM & PBG/IMB, kalkulator simulasi cicilan KPR (Konvensional & Syariah), unduh e-brosur, serta formulir jadwalkan survei lokasi langsung ke WhatsApp marketing.",
      badge: "Simulasi KPR & Jadwal Survei",
      url: "propertiataukpr.netlify.app",
      liveUrl: "https://propertiataukpr.netlify.app/",
      stats: "Simulasi cicilan KPR interaktif, e-brosur & jadwal survei via WA",
      client: "Graha Cendana Residence",
      location: "Medan Johor – Ringroad, Sumatera Utara",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website properti & simulasi KPR seperti demo Graha Cendana Residence (propertiataukpr.netlify.app)",
      features: [
        "Katalog Tipe Unit 1 & 2 Lantai Lengkap Denah & Spek",
        "Kalkulator Simulasi Cicilan KPR Konvensional & Syariah",
        "Verifikasi Legalitas SHM Pecah, PBG/IMB & Info Fasilitas",
        "Unduh E-Brosur & Jadwalkan Survei Lokasi via WhatsApp",
      ],
    },
    {
      id: "teras-senja",
      title: "Teras Senja Cafe & Resto",
      category: "fnb",
      categoryLabel: "Restoran Keluarga & Kafe",
      tagline: "Sajian Kuliner Hangat, Ruang Acara Nyaman & Pre-Order WhatsApp",
      description:
        "Website demo representatif Teras Senja Cafe & Resto. Menghadirkan buku menu digital komplit (Steamboat & Grill, Bancakan Nusantara, Seafood), galeri ruang acara keluarga/meeting privat, alur pre-order hidangan sebelum tiba di lokasi, dan sistem reservasi meja langsung lewat WhatsApp tanpa potongan komisi aplikasi.",
      badge: "Pre-Order Menu & Reservasi",
      url: "restoooooo.netlify.app",
      liveUrl: "https://restoooooo.netlify.app",
      stats: "Pre-order buku menu hidangan & reservasi meja acara keluarga via WhatsApp",
      client: "Teras Senja Cafe & Resto",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website restoran & reservasi meja seperti demo Teras Senja Cafe & Resto (restoooooo.netlify.app)",
      features: [
        "Buku Menu Digital Lengkap & Pre-Order Hidangan",
        "Formulir Reservasi Meja & Ruang Acara Keluarga",
        "Kalkulator Belanja Menu Bebas Komisi Aplikasi",
        "Panduan Lokasi Google Maps & Info Jam Buka",
      ],
    },
    {
      id: "klinik-sehat-sentosa",
      title: "Klinik Pratama Sehat Sentosa",
      category: "klinik",
      categoryLabel: "Kesehatan & Klinik Pratama",
      tagline: "Pelayanan Medis Keluarga & Layanan Siaga 24 Jam",
      description:
        "Website profil dan registrasi pasien Klinik Pratama Sehat Sentosa. Dilengkapi direktori dokter jaga, informasi poli umum, gigi & kebidanan, transparansi tarif tindakan medis, serta sistem booking antrean periksa via WhatsApp tanpa antre panjang di ruang tunggu.",
      badge: "Jadwal Dokter & Antrean WA",
      url: "klinikkesehatann.netlify.app",
      liveUrl: "https://klinikkesehatann.netlify.app",
      stats: "Reservasi jadwal dokter & info layanan poli periksa via WhatsApp",
      client: "Klinik Pratama Sehat Sentosa",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website klinik kesehatan & antrean dokter seperti demo Sehat Sentosa (klinikkesehatann.netlify.app)",
      features: [
        "Direktori Dokter Jaga & Jadwal Praktik Harian",
        "Booking Antrean Periksa Online via WhatsApp",
        "Informasi Layanan Poli & Transparansi Biaya",
        "Petunjuk Rute Darurat & Integrasi Google Maps",
      ],
    },
    {
      id: "garasi-prima",
      title: "Garasi Prima Autocare",
      category: "otomotif",
      categoryLabel: "Otomotif & Bengkel Mobil",
      tagline: "Servis Mobil Profesional & Panggilan Darurat Jalan Raya",
      description:
        "Website representasi resmi bengkel mobil Garasi Prima Autocare. Menampilkan katalog paket servis berkala (tune up, ganti oli, AC, overhaul), transparansi estimasi biaya suku cadang, dan tombol darurat panggil mekanik mogok jalan raya langsung via WhatsApp.",
      badge: "Booking Servis & Mekanik Darurat",
      url: "bengkelmobill.netlify.app",
      liveUrl: "https://bengkelmobill.netlify.app",
      stats: "Booking slot servis bengkel & panggil mekanik darurat via WhatsApp",
      client: "Garasi Prima Autocare",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya ingin membuat website bengkel mobil & booking servis seperti demo Garasi Prima Autocare (bengkelmobill.netlify.app)",
      features: [
        "Katalog Paket Servis Berkala & Transparansi Biaya",
        "Tombol Darurat Panggil Mekanik Siaga ke Lokasi",
        "Booking Jam Servis Bengkel Tanpa Antre Lama",
        "Konsultasi Keluhan Mesin & Rekomendasi Suku Cadang",
      ],
    },
    {
      id: "nusantara-elektronik",
      title: "Nusantara Elektronik & Perabot",
      category: "retail",
      categoryLabel: "Retail & Elektronik Rumah Tangga",
      tagline: "Pusat Kebutuhan Elektronik Bergaransi Resmi & Perabot Rumah",
      description:
        "Website e-katalog Nusantara Elektronik & Perabot. Menampilkan etalase produk elektronik rumah tangga (kulkas, mesin cuci, smart TV, AC) bergaransi resmi, paket perabot isi rumah hemat, dan sistem direct checkout pesanan ke WhatsApp toko tanpa ribet login akun.",
      badge: "E-Katalog & Cek Promo WA",
      url: "tokoelektronikk.netlify.app",
      liveUrl: "https://tokoelektronikk.netlify.app",
      stats: "Katalog elektronik bergaransi & tanya promo cicilan via WhatsApp",
      client: "Nusantara Elektronik & Perabot",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya ingin membuat website e-katalog toko elektronik & perabot seperti demo Nusantara Elektronik (tokoelektronikk.netlify.app)",
      features: [
        "Katalog Elektronik Bergaransi Resmi & Perabot",
        "Paket Hemat Isi Rumah Lengkap & Pilihan Varian",
        "Direct Checkout Format WhatsApp CS Toko",
        "Pengecekan Area Kirim & Ongkir Armada Toko",
      ],
    },
    {
      id: "roti-kacang",
      title: "Roti Kacang Sari Rasa (UD. Sari Rasa)",
      category: "kuliner",
      categoryLabel: "Kuliner & Oleh-Oleh Khas",
      tagline: "Oleh-Oleh Legendaris Khas Nusantara • Resep Otentik",
      description:
        "Website demo Roti Kacang Sari Rasa Tebing Tinggi (UD. Sari Rasa). Dilengkapi katalog varian & paket oleh-oleh, kalkulator estimasi order cepat, rute lokasi toko Google Maps, dan tombol pemesanan WhatsApp otomatis siap kirim se-Indonesia.",
      badge: "Katalog & Order WA",
      url: "rotikacang.netlify.app",
      liveUrl: "https://rotikacang.netlify.app",
      stats: "Katalog interaktif & format checkout WhatsApp langsung",
      client: "UD. Sari Rasa",
      location: "Tebing Tinggi, Sumatera Utara",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website katalog & order WhatsApp seperti demo Roti Kacang Sari Rasa (rotikacang.netlify.app)",
      features: [
        "Katalog Varian Rasa & Paket Dus Spesial",
        "Kalkulator Order Cepat Jumlah & Harga",
        "Direct Checkout Otomatis ke WhatsApp CS",
        "Peta Lokasi Google Maps Toko Terintegrasi",
      ],
    },
    {
      id: "toko-oleh-oleh",
      title: "Sentra Oleh-Oleh Khas Nusantara",
      category: "kuliner",
      categoryLabel: "Retail & Sentra Oleh-Oleh",
      tagline: "Pusat Jajanan, Keripik & Oleh-Oleh Khas Daerah Nusantara",
      description:
        "Website e-katalog pusat oleh-oleh khas nusantara. Menampilkan etalase aneka camilan, kue tradisional, keripik khas, paket hampers oleh-oleh, integrasi estimasi kurir ekspedisi, dan pemesanan cepat via WhatsApp.",
      badge: "E-Katalog & Ekspedisi WA",
      url: "tokooleholeh.netlify.app",
      liveUrl: "https://tokooleholeh.netlify.app/",
      stats: "Pemesanan paket bingkisan & kirim antarkota lewat WhatsApp",
      client: "Sentra Oleh-Oleh Nusantara",
      location: "Nusantara, Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya tertarik ingin membuat website e-katalog oleh-oleh seperti demo Sentra Oleh-Oleh (tokooleholeh.netlify.app)",
      features: [
        "Kategori Camilan, Keripik & Oleh-Oleh Lengkap",
        "Pilihan Paket Dus & Bingkisan Hemat",
        "Order WhatsApp dengan Rincian Alamat Kirim",
        "Integrasi Ekspedisi Pengiriman Luar Kota",
      ],
    },
    {
      id: "toko-bangunan",
      title: "TB. Mitra Bangunan Sejahtera",
      category: "bangunan",
      categoryLabel: "Material & Toko Bangunan",
      tagline: "Distributor Semen, Besi, Cat, Keramik & Bahan Konstruksi",
      description:
        "Website profil & katalog toko bahan bangunan serta alat teknik konstruksi. Menampilkan katalog material terstruktur (semen, baja ringan, keramik, cat), fitur tanya stok & konsultasi volume proyek (RAB), serta permintaan antar armada truk ke lokasi.",
      badge: "Katalog Material & Armada",
      url: "tokobangunann.netlify.app",
      liveUrl: "https://tokobangunann.netlify.app",
      stats: "Katalog bahan bangunan terstruktur & order armada via WA",
      client: "TB. Mitra Bangunan Sejahtera",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya ingin membuat website toko bangunan & bahan material seperti demo TB. Mitra Bangunan (tokobangunann.netlify.app)",
      features: [
        "Katalog Material Konstruksi & Finishing",
        "Fitur Cek Ketersediaan Stok & Estimasi RAB",
        "Form Permintaan Armada Truk Antar ke Proyek",
        "Tombol Order Cepat WhatsApp Kontraktor & Tukang",
      ],
    },
    {
      id: "hotel-penginapan",
      title: "Grand Cendana Hotel & Resort",
      category: "perhotelan",
      categoryLabel: "Hotel, Villa & Penginapan",
      tagline: "Boutique Hotel & Staycation Nyaman Bebas Komisi OTA",
      description:
        "Website representatif hotel & penginapan keluarga. Menghadirkan showcase tipe kamar (Superior, Deluxe, Suite), galeri fasilitas (kolam renang, resto sarapan, ruang meeting), cek tanggal reservasi, dan sistem booking kamar langsung ke WhatsApp tanpa potongan komisi OTA.",
      badge: "Reservasi Kamar Bebas Komisi",
      url: "hotelpenginapann.netlify.app",
      liveUrl: "https://hotelpenginapann.netlify.app",
      stats: "Reservasi tanggal kamar langsung via WA (Hemat komisi OTA)",
      client: "Grand Cendana Hospitality",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya ingin membuat website hotel & penginapan dengan reservasi WhatsApp langsung seperti demo Grand Cendana (hotelpenginapann.netlify.app)",
      features: [
        "Galeri Tipe Kamar, Fasilitas & Tarif Menginap",
        "Sistem Reservasi Tanggal Check-in/Out via WA",
        "Bebas Potongan Biaya Komisi Aplikasi Booking",
        "Panduan Rute Google Maps & Wisata Terdekat",
      ],
    },
    {
      id: "lumina-dental",
      title: "Lumina Dental Care",
      category: "klinik",
      categoryLabel: "Klinik Dokter Gigi Spesialis",
      tagline: "Klinik Dokter Gigi Modern, Terpercaya & Nyaman",
      description:
        "Website profil praktek dokter gigi Lumina Dental Care. Menampilkan daftar layanan lengkap (Scaling, Behel, Tambal Gigi, Bleaching), transparansi tarif perawatan medis, jadwal praktek harian, serta sistem booking janji temu dokter via WhatsApp tanpa antre.",
      badge: "Booking Jadwal Dokter",
      url: "klinikkk.netlify.app",
      liveUrl: "https://klinikkk.netlify.app",
      stats: "Sistem reservasi janji temu dokter gigi instan via WhatsApp",
      client: "Lumina Dental Care",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya ingin membuat website klinik medis & booking dokter seperti demo Lumina Dental Care (klinikkk.netlify.app)",
      features: [
        "Sistem Booking Jadwal Praktek via WhatsApp",
        "Estimasi Biaya Perawatan Transparan",
        "Jadwal Dokter & Jam Operasional Harian",
        "Petunjuk Arah Rute Google Maps Lokasi",
      ],
    },
    {
      id: "arkana-coffee",
      title: "Arkana Coffee & Kitchen",
      category: "fnb",
      categoryLabel: "Kafe & Ruang Kreatif",
      tagline: "Modern Industrial Cafe & Creative Space",
      description:
        "Website representasi Arkana Coffee & Kitchen. Menghadirkan visual atmosfer ruang ngopi industrial, daftar menu kuliner & racikan kopi pilihan, galeri fasilitas (Wi-Fi kencang, spot colokan), dan formulir reservasi meja langsung lewat WhatsApp.",
      badge: "Kafe & Reservasi Meja",
      url: "cafeeeeeeeeeeeeee.netlify.app",
      liveUrl: "https://cafeeeeeeeeeeeeee.netlify.app",
      stats: "Reservasi meja acara dan menu tanpa komisi aplikasi pihak ketiga",
      client: "Arkana Coffee & Kitchen",
      location: "Indonesia",
      whatsappMessage:
        "Halo 3Biru, saya ingin membuat website kafe & reservasi meja seperti demo Arkana Coffee & Kitchen (cafeeeeeeeeeeeeee.netlify.app)",
      features: [
        "Daftar Menu Kopi & Kuliner Pilihan",
        "Formulir Reservasi Meja via WhatsApp",
        "Galeri Suasana & Fasilitas Kafe",
        "Integrasi Jam Buka & Google Maps Lokasi",
      ],
    },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const categories = [
    { id: "all", label: "Semua Portofolio (28)" },
    { id: "travel", label: "Travel, Umroh & Rental (2)" },
    { id: "jasa", label: "Jasa & Home Service (3)" },
    { id: "legal", label: "Legalitas & Konsultan (1)" },
    { id: "event", label: "Wedding & Event (1)" },
    { id: "edukasi", label: "Bimbel & Pendidikan (1)" },
    { id: "interior", label: "Interior & Kitchen Set (1)" },
    { id: "kuliner", label: "Kuliner, Catering & Oleh-Oleh (3)" },
    { id: "kreatif", label: "Studio Foto & Kreatif (1)" },
    { id: "produksi", label: "Konveksi & Percetakan (2)" },
    { id: "petshop", label: "Pet Shop & Grooming (1)" },
    { id: "olahraga", label: "Booking Lapangan Olahraga (1)" },
    { id: "beauty", label: "Barber & Salon (1)" },
    { id: "florist", label: "Florist & Gift (1)" },
    { id: "properti", label: "Properti & KPR (1)" },
    { id: "fnb", label: "Restoran & Kafe (2)" },
    { id: "klinik", label: "Klinik & Kesehatan (2)" },
    { id: "bangunan", label: "Toko Bangunan (1)" },
    { id: "otomotif", label: "Bengkel Mobil (1)" },
    { id: "retail", label: "Toko Elektronik (1)" },
    { id: "perhotelan", label: "Hotel & Stay (1)" },
  ];

  return (
    <section id="portofolio" className="py-20 lg:py-24 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header - Clean, Human Editorial Style */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0052FF] text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#0052FF]" />
            <span>Koleksi Proyek Fungsional & Live Demo</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            28 Contoh Website yang Sudah Aktif & Siap Anda Uji Coba
          </h2>

          <p className="text-base text-slate-600 leading-relaxed font-normal">
            Bukan sekadar gambar mockup grafis. Anda bisa mengklik tombol <strong>'Lihat Demo'</strong> pada proyek di bawah untuk langsung mencoba alur pemesanan produk, katalog interaktif, dan format chat WhatsApp layaknya pembeli sungguhan.
          </p>

          {/* Filter Categories - Natural, clean pills */}
          <div className="pt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-lg border transition-all ${
                  activeCategory === cat.id
                    ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid: 28 Real Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-slate-200/90 hover:border-slate-400 shadow-xs hover:shadow-md flex flex-col justify-between transition-all duration-200 group overflow-hidden"
            >
              {/* Card Top Preview Header */}
              <div className="p-5 bg-slate-50/70 border-b border-slate-200/80">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-[#0052FF]">
                    {project.categoryLabel}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded">
                    #{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug mb-1 group-hover:text-[#0052FF] transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs text-slate-500 line-clamp-1 flex items-center gap-1.5 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span>{project.location}</span>
                </p>

                {/* Badge & External URL chip */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 text-xs">
                  <span className="px-2.5 py-0.5 bg-blue-50 text-[#0052FF] border border-blue-200 font-semibold text-[11px] rounded-md">
                    {project.badge}
                  </span>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-mono text-slate-600 hover:text-[#0052FF] flex items-center gap-1"
                    title="Buka Website"
                  >
                    <span>{project.url}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>
              </div>

              {/* Card Body: Description & Features */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  {/* Highlight Stat Pill */}
                  <div className="mb-4 bg-emerald-50 border border-emerald-200/80 rounded-lg p-2.5 flex items-center gap-2 text-xs text-emerald-900">
                    <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs font-medium leading-snug">{project.stats}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-800 uppercase tracking-wide mb-1.5">
                      Fitur Utama:
                    </div>
                    {project.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-[#0052FF] text-white px-4 py-2.5 rounded-lg font-semibold text-xs transition-colors shadow-xs"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Lihat Live Demo</span>
                  </button>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2.5 rounded-lg font-semibold text-xs border border-slate-200 transition-colors"
                    title="Buka Website di Tab Baru"
                  >
                    <Globe className="w-3.5 h-3.5 text-slate-500" />
                    <span>Buka Web</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner - Natural, honest tone */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="space-y-1 text-center md:text-left">
            <div className="font-bold text-slate-900 text-sm">
              Punya konsep atau bidang usaha yang berbeda dari daftar di atas?
            </div>
            <div className="text-slate-600">
              Tim 3Biru siap merancang alur katalog atau pemesanan kustom yang disesuaikan dengan kebiasaan pelanggan Anda.
            </div>
          </div>

          <a
            href="https://wa.me/6288276784058?text=Halo%203Biru%2C%20saya%20ingin%20konsultasi%20pembuatan%20website%20untuk%20bidang%20usaha%20saya"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0052FF] hover:bg-[#0042D1] text-white px-5 py-2.5 rounded-lg font-semibold transition-colors shrink-0 shadow-xs"
          >
            <span>Konsultasi Ide Bisnis Anda</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* Render Live Demo Modal */}
      <LiveDemoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
