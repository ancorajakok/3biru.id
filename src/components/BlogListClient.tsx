"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { BlogArticle } from "@/data/blogArticles";
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Search,
  MessageCircle,
} from "lucide-react";

interface BlogListClientProps {
  articles: BlogArticle[];
  categories: string[];
}

export default function BlogListClient({
  articles,
  categories,
}: BlogListClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === "all" || article.category === selectedCategory;

    const matchesSearch =
      normalizedQuery === "" ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery) ||
      (article.tags?.some((tag) =>
        tag.toLowerCase().includes(normalizedQuery)
      ) ??
        false);

    return matchesCategory && matchesSearch;
  });

  const featuredArticle = articles.find((a) => a.featured) || articles[0];

  return (
    <>
      {/* Header Hero */}
      <section className="pt-10 pb-14 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-600 font-bold">
            <Link href="/" className="hover:text-[#0047FF] transition-colors">
              BERANDA
            </Link>
            <span>/</span>
            <span className="text-[#0047FF]">BLOG & WAWASAN</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-300 text-[#070F1E] font-mono text-xs font-bold uppercase tracking-wider rounded-full">
            <span className="w-2 h-2 bg-[#0047FF] rounded-full inline-block" />
            <span>PANDUAN & STRATEGI DIGITAL</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#070F1E] tracking-tight max-w-4xl leading-[1.15]">
            Digital Marketing, SEO Google & <br />
            <span className="text-[#0047FF]">Pertumbuhan Penjualan Bisnis</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-700 max-w-3xl leading-relaxed font-normal">
            Kumpulan panduan praktis seputar digital marketing, iklan berbayar vs jalur organik, optimasi Google Maps & SEO, formula pesan WhatsApp otomatis, serta tips teknologi web untuk pemilik bisnis di Indonesia.
          </p>

          {/* Search bar & filter pills */}
          <div className="pt-4 max-w-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Cari topik artikel (misal: Marketing, WhatsApp, SEO, Iklan)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm text-[#070F1E] placeholder-slate-400 focus:outline-none focus:border-[#0047FF] shadow-sm font-sans"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-medium">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full transition-all ${
                    selectedCategory === cat
                      ? "bg-[#070F1E] text-white shadow-sm font-semibold"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {cat === "all" ? "Semua Topik" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Blog Content Section */}
      <section className="py-16 bg-white flex-1 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Featured Article Card */}
          {selectedCategory === "all" && normalizedQuery === "" && featuredArticle && (
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 text-xs font-semibold bg-[#0047FF] text-white rounded-md">
                    Artikel Pilihan
                  </span>
                  <span
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md ${
                      featuredArticle.categoryColor || "bg-slate-200 text-slate-800"
                    }`}
                  >
                    {featuredArticle.category}
                  </span>
                </div>

                <Link href={`/blog/${featuredArticle.slug}`}>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#070F1E] hover:text-[#0047FF] transition-colors leading-snug">
                    {featuredArticle.title}
                  </h2>
                </Link>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {featuredArticle.excerpt}
                </p>

                <div className="flex items-center gap-4 text-xs font-mono text-slate-500 pt-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{featuredArticle.date}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{featuredArticle.readTime}</span>
                  </span>
                </div>

                <div className="pt-3 font-mono">
                  <Link
                    href={`/blog/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#070F1E] hover:bg-[#0047FF] text-white text-xs font-bold rounded-lg transition-all"
                  >
                    <span>BACA ARTIKEL LENGKAP</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Visual Box */}
              <div className="lg:col-span-5 bg-[#070F1E] text-white p-7 rounded-xl flex flex-col justify-between min-h-[220px]">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
                    Wawasan Bisnis 3Biru
                  </span>
                  <h3 className="font-sans font-black text-base sm:text-lg text-white">
                    Mengapa Website Menjadi Aset Abadi Bisnis Anda
                  </h3>
                  <p className="font-sans text-xs text-slate-300 leading-relaxed font-normal">
                    Algoritma media sosial bisa berubah sewaktu-waktu. Website dengan nama domain sendiri adalah kepemilikan mutlak bisnis Anda tanpa ketergantungan sepihak.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-700 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>{featuredArticle.author}</span>
                  <span className="font-semibold text-white">
                    {featuredArticle.authorRole}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Articles Grid */}
          <div className="space-y-6">
            <div className="flex items-center justify-between font-mono pb-3 border-b border-slate-200">
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                {selectedCategory === "all"
                  ? "Semua Artikel Terbaru"
                  : `Kategori: ${selectedCategory}`}
              </h2>
              <span className="text-xs text-slate-500 font-semibold">
                Total: {filteredArticles.length} Artikel
              </span>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="bg-slate-50 p-12 text-center rounded-xl border border-slate-200">
                <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <h3 className="font-bold text-sm text-slate-800">
                  Tidak ada artikel yang cocok dengan pencarian
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Coba kata kunci lain atau klik kategori Semua Topik.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
                  <article
                    key={article.slug}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#0047FF] transition-all group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 font-mono">
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded ${
                            article.categoryColor || "bg-slate-100 text-slate-800"
                          }`}
                        >
                          {article.category}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1 shrink-0">
                          <Clock className="w-3 h-3" />
                          <span>{article.readTime}</span>
                        </span>
                      </div>

                      <Link href={`/blog/${article.slug}`}>
                        <h3 className="font-bold text-base text-[#070F1E] group-hover:text-[#0047FF] transition-colors leading-snug">
                          {article.title}
                        </h3>
                      </Link>

                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-normal">
                        {article.excerpt}
                      </p>

                      {article.tags && article.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {article.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-[11px] font-mono px-2 py-0.5 bg-slate-50 border border-slate-200 text-slate-600 rounded"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <div className="text-slate-500">
                        <span className="block font-medium text-slate-800">
                          {article.author}
                        </span>
                        <span className="text-[11px] font-mono">{article.date}</span>
                      </div>

                      <Link
                        href={`/blog/${article.slug}`}
                        className="inline-flex items-center gap-1 font-bold font-mono text-[#0047FF] group-hover:translate-x-1 transition-transform"
                      >
                        <span>BACA</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Consultation Box */}
          <div className="bg-[#070F1E] p-8 text-white rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
                Konsultasi Strategi Gratis
              </span>
              <h3 className="font-sans font-black text-xl sm:text-2xl text-white">
                Ingin Menerapkan Strategi di Atas untuk Bisnis Anda?
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-300 max-w-xl font-normal leading-relaxed">
                Diskusikan langsung bersama tim konsultan 3Biru Digital Studio melalui WhatsApp resmi di{" "}
                <strong>0882-7678-4058</strong>. 100% bebas biaya diskusi.
              </p>
            </div>

            <a
              href="https://wa.me/6288276784058?text=Halo%203Biru%20Digital%20Studio%2C%20saya%20membaca%20artikel%20blog%20dan%20ingin%20konsultasi%20strategi%20website"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-6 py-3.5 bg-[#0047FF] hover:bg-[#0038D1] text-white font-bold text-xs sm:text-sm flex items-center gap-2 rounded-xl transition-all shadow-sm font-mono"
            >
              <MessageCircle className="w-4 h-4 text-emerald-300" />
              <span>CHAT WHATSAPP SEKARANG</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
