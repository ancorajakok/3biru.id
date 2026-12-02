import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllBlogArticles, getBlogArticleBySlug } from "@/lib/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  MessageCircle,
  ArrowRight,
  Lightbulb,
} from "lucide-react";
import type { Metadata } from "next";

export const instant = false;

export function generateStaticParams() {
  return getAllBlogArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return {
      title: "Artikel Tidak Ditemukan | 3Biru Digital Studio",
    };
  }

  return {
    title: `${article.title} | 3Biru Digital Studio`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allArticles = getAllBlogArticles();
  const article = allArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = allArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const shareText = encodeURIComponent(
    `Baca artikel menarik ini: "${article.title}" oleh 3Biru Digital Studio`
  );

  const isMarkdownArticle = Boolean(article.markdownContent);

  return (
    <main className="min-h-screen flex flex-col bg-white text-[#070F1E]">
      {/* Sticky Header */}
      <Navbar />

      {/* Article Header Hero */}
      <article className="flex-1">
        <header className="pt-10 pb-12 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            {/* Breadcrumb & Back */}
            <div className="flex items-center justify-between gap-4 font-mono text-xs">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#0047FF] font-semibold transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>← Kembali ke Semua Artikel</span>
              </Link>

              <span
                className={`px-2.5 py-1 rounded font-semibold text-xs ${
                  article.categoryColor || "bg-slate-100 text-slate-800"
                }`}
              >
                {article.category}
              </span>
            </div>

            {/* Article Headline */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-black text-[#070F1E] tracking-tight leading-[1.2]">
              {article.title}
            </h1>

            {/* Optional Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 text-xs font-mono bg-white border border-slate-200 text-slate-600 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Author & Meta Row */}
            <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 font-mono text-xs text-slate-600">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#0047FF] text-white font-bold flex items-center justify-center text-xs">
                  3B
                </div>
                <div>
                  <span className="font-bold text-[#070F1E] block font-sans">
                    {article.author}
                  </span>
                  <span className="text-[11px] text-slate-500 font-sans">
                    {article.authorRole}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-600">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{article.date}</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{article.readTime}</span>
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Article Body Container */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {isMarkdownArticle ? (
            <>
              {/* Excerpt summary box */}
              {article.excerpt && (
                <div className="p-6 sm:p-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl text-slate-800 text-sm sm:text-base leading-relaxed font-medium mb-10 shadow-sm">
                  {article.excerpt}
                </div>
              )}

              {/* Markdown Body */}
              <div className="space-y-5 text-slate-800">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => (
                      <h2 className="text-2xl sm:text-3xl font-black text-[#070F1E] tracking-tight pt-6 pb-1">
                        {children}
                      </h2>
                    ),
                    h2: ({ children }) => (
                      <h2 className="text-xl sm:text-2xl font-black text-[#070F1E] tracking-tight pt-6 pb-1 border-b border-slate-100">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-lg sm:text-xl font-bold text-[#070F1E] pt-4">
                        {children}
                      </h3>
                    ),
                    p: ({ children }) => (
                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                        {children}
                      </p>
                    ),
                    ul: ({ children }) => (
                      <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="list-decimal pl-6 space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => <li className="pl-1">{children}</li>,
                    blockquote: ({ children }) => (
                      <blockquote className="p-4 sm:p-5 bg-amber-50 border border-amber-300 rounded-xl text-amber-950 text-xs sm:text-sm leading-relaxed my-4 [&>p]:text-amber-950 [&>p]:m-0">
                        {children}
                      </blockquote>
                    ),
                    a: ({ href, children }) => (
                      <a
                        href={href}
                        target={href?.startsWith("http") ? "_blank" : undefined}
                        rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-[#0047FF] font-medium underline underline-offset-2 hover:text-[#0038D1]"
                      >
                        {children}
                      </a>
                    ),
                    strong: ({ children }) => (
                      <strong className="font-bold text-[#070F1E]">{children}</strong>
                    ),
                    hr: () => <hr className="my-8 border-slate-200" />,
                    code: ({ className, children }) => {
                      const isBlock = Boolean(className);
                      if (isBlock) {
                        return (
                          <code className="block bg-[#070F1E] text-slate-100 p-4 rounded-xl text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
                            {children}
                          </code>
                        );
                      }
                      return (
                        <code className="px-1.5 py-0.5 bg-slate-100 text-[#070F1E] rounded text-xs sm:text-sm font-mono">
                          {children}
                        </code>
                      );
                    },
                    pre: ({ children }) => <pre className="my-4 overflow-x-auto">{children}</pre>,
                    table: ({ children }) => (
                      <div className="my-6 overflow-x-auto border border-slate-200 rounded-xl">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          {children}
                        </table>
                      </div>
                    ),
                    thead: ({ children }) => (
                      <thead className="bg-slate-50 border-b border-slate-200 font-semibold text-[#070F1E]">
                        {children}
                      </thead>
                    ),
                    th: ({ children }) => <th className="p-3 border-r last:border-r-0 border-slate-200">{children}</th>,
                    td: ({ children }) => (
                      <td className="p-3 border-t border-r last:border-r-0 border-slate-200 text-slate-700">
                        {children}
                      </td>
                    ),
                    img: ({ src, alt }) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={src}
                        alt={alt || article.title}
                        className="w-full rounded-xl border border-slate-200 my-6"
                      />
                    ),
                  }}
                >
                  {article.markdownContent}
                </ReactMarkdown>
              </div>
            </>
          ) : (
            <>
              {/* Intro Box (Legacy Structured Article) */}
              <div className="p-6 sm:p-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl text-slate-800 text-sm sm:text-base leading-relaxed font-medium mb-12 shadow-sm">
                {article.content.intro}
              </div>

              {/* Sections */}
              <div className="space-y-12 text-slate-800">
                {article.content.sections.map((sec, idx) => (
                  <section key={idx} className="space-y-4">
                    <h2 className="text-xl sm:text-2xl font-black text-[#070F1E] tracking-tight flex items-start gap-2.5">
                      <span className="text-[#0047FF] font-mono text-lg shrink-0">
                        #{idx + 1}
                      </span>
                      <span>{sec.heading}</span>
                    </h2>

                    <div className="space-y-3.5 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                      {sec.body.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {sec.tip && (
                      <div className="p-4 sm:p-5 bg-amber-50 border border-amber-300 rounded-xl text-amber-950 text-xs sm:text-sm flex items-start gap-3 mt-4">
                        <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-bold block text-amber-950 uppercase tracking-wide mb-0.5 text-xs">
                            Tips Praktis 3Biru:
                          </strong>
                          <span className="leading-relaxed">{sec.tip}</span>
                        </div>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Conclusion */}
              {article.content.conclusion && (
                <div className="mt-14 pt-8 border-t border-slate-200">
                  <h3 className="text-xl font-black text-[#070F1E] mb-3">
                    Kesimpulan
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                    {article.content.conclusion}
                  </p>
                </div>
              )}
            </>
          )}

          {/* Share & Direct Consultation Action Box */}
          <div className="mt-12 p-6 sm:p-8 bg-[#070F1E] text-white rounded-2xl shadow-md flex flex-col sm:flex-row items-center justify-between gap-5 font-mono">
            <div>
              <h4 className="font-bold text-sm text-white font-sans">
                Bagikan artikel ini ke rekan usaha Anda
              </h4>
              <p className="font-sans text-xs text-slate-400 mt-0.5 font-normal">
                Bantu rekan sesama pengusaha agar bisnisnya ikut berkembang secara digital.
              </p>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <a
                href={`https://api.whatsapp.com/send?text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 rounded-lg transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>SHARE WA</span>
              </a>

              <a
                href="https://wa.me/6288276784058?text=Halo%203Biru%2C%20saya%20tertarik%20dengan%20artikel%20website%20dan%20ingin%20konsultasi%20langsung"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-4 py-2.5 bg-[#0047FF] hover:bg-[#0038D1] text-white text-xs font-bold flex items-center justify-center gap-1.5 rounded-lg transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>KONSULTASI WA</span>
              </a>
            </div>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-16 pt-10 border-t border-slate-200 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#070F1E] uppercase tracking-wider font-mono">
                  Artikel Terkait Lainnya
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="p-5 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-[#0047FF] transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <span className="text-xs font-mono font-semibold text-[#0047FF]">
                        {rel.category}
                      </span>
                      <h4 className="font-bold text-sm text-[#070F1E] group-hover:text-[#0047FF] transition-colors mt-1.5 leading-snug">
                        {rel.title}
                      </h4>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-400">
                      <span>{rel.readTime}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0047FF] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />
    </main>
  );
}
