import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BlogListClient from "@/components/BlogListClient";
import { getAllBlogArticles, getBlogCategories } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog & Wawasan Digital Marketing, SEO & Website UMKM | 3Biru Digital Studio",
  description:
    "Kumpulan panduan praktis digital marketing, SEO Google, strategi WhatsApp bisnis, dan edukasi IT untuk membantu UMKM dan brand lokal Indonesia tumbuh secara online.",
};

export default function BlogPage() {
  const articles = getAllBlogArticles();
  const categories = getBlogCategories(articles);

  return (
    <main className="min-h-screen flex flex-col bg-white text-[#070F1E]">
      {/* Sticky Header */}
      <Navbar />

      {/* Interactive Blog Listing (Server-fed from Markdown + Legacy data) */}
      <BlogListClient articles={articles} categories={categories} />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />
    </main>
  );
}
