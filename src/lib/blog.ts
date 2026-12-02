import fs from "fs";
import path from "path";
import matter from "gray-matter";
import {
  blogArticles as legacyBlogArticles,
  type BlogArticle,
  type KnownBlogCategory,
} from "@/data/blogArticles";

const CONTENT_BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

const DEFAULT_CATEGORIES: KnownBlogCategory[] = [
  "Digital Marketing",
  "Edukasi IT",
  "Strategi Digital",
  "WhatsApp & Penjualan",
  "Klinik & Medis",
  "Google SEO",
];

const CATEGORY_COLOR_MAP: Record<string, string> = {
  "Digital Marketing": "bg-blue-100 text-blue-800",
  "Edukasi IT": "bg-indigo-100 text-indigo-800",
  "Strategi Digital": "bg-sky-100 text-sky-800",
  "WhatsApp & Penjualan": "bg-emerald-100 text-emerald-800",
  "Klinik & Medis": "bg-teal-100 text-teal-800",
  "Google SEO": "bg-amber-100 text-amber-800",
};

const INDONESIAN_MONTHS: Record<string, number> = {
  januari: 0,
  jan: 0,
  februari: 1,
  feb: 1,
  maret: 2,
  mar: 2,
  april: 3,
  apr: 3,
  mei: 4,
  juni: 5,
  jun: 5,
  juli: 6,
  jul: 6,
  agustus: 7,
  agu: 7,
  ags: 7,
  september: 8,
  sep: 8,
  oktober: 9,
  okt: 9,
  november: 10,
  nov: 10,
  desember: 11,
  des: 11,
};

function normalizeTags(rawTags: unknown): string[] {
  if (Array.isArray(rawTags)) {
    return rawTags
      .map((tag) => String(tag).trim())
      .filter((tag) => tag.length > 0);
  }
  if (typeof rawTags === "string" && rawTags.trim().length > 0) {
    return rawTags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
  }
  return [];
}

function inferCategory(rawCategory: unknown, tags: string[]): string {
  if (typeof rawCategory === "string" && rawCategory.trim().length > 0) {
    return rawCategory.trim();
  }

  for (const tag of tags) {
    const exactMatch = DEFAULT_CATEGORIES.find(
      (cat) => cat.toLowerCase() === tag.toLowerCase()
    );
    if (exactMatch) return exactMatch;
  }

  const combinedTags = tags.join(" ").toLowerCase();
  if (/(seo|google|maps|search)/i.test(combinedTags)) return "Google SEO";
  if (/(whatsapp|wa|penjualan|sales|closing|katalog)/i.test(combinedTags)) {
    return "WhatsApp & Penjualan";
  }
  if (/(klinik|medis|kesehatan|dokter|pasien)/i.test(combinedTags)) {
    return "Klinik & Medis";
  }
  if (/(it|tech|tekno|hosting|domain|ssl|cyber|keamanan|nextjs|web)/i.test(combinedTags)) {
    return "Edukasi IT";
  }
  if (/(marketing|iklan|ads|konten|sosmed|branding|promo)/i.test(combinedTags)) {
    return "Digital Marketing";
  }

  if (tags.length > 0) {
    return tags[0];
  }

  return "Strategi Digital";
}

function getCategoryColor(rawColor: unknown, category: string): string {
  if (typeof rawColor === "string" && rawColor.trim().length > 0) {
    return rawColor.trim();
  }
  return CATEGORY_COLOR_MAP[category] || "bg-slate-100 text-slate-800";
}

function formatDateIndonesian(rawDate: unknown): { display: string; timestamp: number } {
  if (rawDate instanceof Date && !Number.isNaN(rawDate.getTime())) {
    return {
      display: new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(rawDate),
      timestamp: rawDate.getTime(),
    };
  }

  if (typeof rawDate === "string" && rawDate.trim().length > 0) {
    const trimmed = rawDate.trim();
    const parsedTimestamp = parseDateTimestamp(trimmed);

    // Format ISO-like strings (e.g. "2026-12-02" or "2026-12-02T10:00:00Z") into Indonesian display format
    if (/^\d{4}-\d{2}-\d{2}/.test(trimmed) && parsedTimestamp > 0) {
      return {
        display: new Intl.DateTimeFormat("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(new Date(parsedTimestamp)),
        timestamp: parsedTimestamp,
      };
    }

    return {
      display: trimmed,
      timestamp: parsedTimestamp,
    };
  }

  const now = new Date();
  return {
    display: new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now),
    timestamp: now.getTime(),
  };
}

function parseDateTimestamp(dateStr: string): number {
  const trimmed = dateStr.trim();

  // Check Indonesian date format: "29 November 2026"
  const idMatch = trimmed.match(/^(\d{1,2})\s+([a-zA-Z]+)\s+(\d{4})$/);
  if (idMatch) {
    const day = Number.parseInt(idMatch[1], 10);
    const monthIndex = INDONESIAN_MONTHS[idMatch[2].toLowerCase()];
    const year = Number.parseInt(idMatch[3], 10);
    if (monthIndex !== undefined && !Number.isNaN(day) && !Number.isNaN(year)) {
      return new Date(year, monthIndex, day).getTime();
    }
  }

  // Standard ISO or JS-parseable date
  const parsed = Date.parse(trimmed);
  if (!Number.isNaN(parsed)) {
    return parsed;
  }

  return 0;
}

function estimateReadTime(markdownBody: string, rawReadTime: unknown): string {
  if (typeof rawReadTime === "string" && rawReadTime.trim().length > 0) {
    return rawReadTime.trim();
  }
  const plainText = markdownBody
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`[\]()-]/g, " ")
    .trim();
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} menit baca`;
}

function generateExcerptFromMarkdown(markdownBody: string): string {
  const lines = markdownBody
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(
      (line) =>
        line.length > 0 &&
        !line.startsWith("#") &&
        !line.startsWith("```") &&
        !line.startsWith("---") &&
        !line.startsWith("![")
    );

  const rawText = (lines[0] || "")
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>]/g, "")
    .trim();

  if (!rawText) {
    return "Panduan praktis digitalisasi bisnis, pemasaran online, dan optimasi website dari tim 3Biru Digital Studio.";
  }

  return rawText.length > 180 ? `${rawText.slice(0, 177).trim()}...` : rawText;
}

function humanizeSlug(slug: string): string {
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim();
}

interface ArticleWithSortMeta {
  article: BlogArticle;
  timestamp: number;
  isMarkdown: boolean;
  originalIndex: number;
}

function loadMarkdownArticles(): ArticleWithSortMeta[] {
  if (!fs.existsSync(CONTENT_BLOG_DIR)) {
    return [];
  }

  const fileNames = fs
    .readdirSync(CONTENT_BLOG_DIR)
    .filter((fileName) => fileName.toLowerCase().endsWith(".md"));

  const items: ArticleWithSortMeta[] = [];

  fileNames.forEach((fileName, idx) => {
    const filePath = path.join(CONTENT_BLOG_DIR, fileName);
    const stat = fs.statSync(filePath);
    if (!stat.isFile()) return;

    const rawFile = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(rawFile);

    const fallbackSlug = fileName.replace(/\.md$/i, "");
    const slug =
      typeof data.slug === "string" && data.slug.trim().length > 0
        ? data.slug.trim()
        : fallbackSlug;

    const title =
      typeof data.title === "string" && data.title.trim().length > 0
        ? data.title.trim()
        : humanizeSlug(slug);

    const tags = normalizeTags(data.tags);
    const category = inferCategory(data.category, tags);
    const categoryColor = getCategoryColor(data.categoryColor, category);
    const { display: formattedDate, timestamp } = formatDateIndonesian(
      data.date ?? stat.mtime
    );
    const trimmedMarkdown = content.trim();
    const excerpt =
      typeof data.excerpt === "string" && data.excerpt.trim().length > 0
        ? data.excerpt.trim()
        : generateExcerptFromMarkdown(trimmedMarkdown);
    const readTime = estimateReadTime(trimmedMarkdown, data.readTime);

    const author =
      typeof data.author === "string" && data.author.trim().length > 0
        ? data.author.trim()
        : "Tim Editorial 3Biru";

    const authorRole =
      typeof data.authorRole === "string" && data.authorRole.trim().length > 0
        ? data.authorRole.trim()
        : "Digital Strategy & Content Team";

    const featured = Boolean(data.featured);

    const article: BlogArticle = {
      slug,
      title,
      excerpt,
      category,
      categoryColor,
      readTime,
      date: formattedDate,
      author,
      authorRole,
      featured,
      tags: tags.length > 0 ? tags : undefined,
      markdownContent: trimmedMarkdown,
      content: {
        intro: excerpt,
        sections: [],
        conclusion: "",
      },
    };

    items.push({
      article,
      timestamp,
      isMarkdown: true,
      originalIndex: idx,
    });
  });

  return items;
}

export function getAllBlogArticles(): BlogArticle[] {
  const markdownItems = loadMarkdownArticles();
  const markdownSlugs = new Set(markdownItems.map((item) => item.article.slug));

  const legacyItems: ArticleWithSortMeta[] = legacyBlogArticles
    .filter((article) => !markdownSlugs.has(article.slug))
    .map((article, idx) => ({
      article,
      timestamp: parseDateTimestamp(article.date),
      isMarkdown: false,
      originalIndex: idx,
    }));

  const combined = [...markdownItems, ...legacyItems];

  combined.sort((a, b) => {
    if (b.timestamp !== a.timestamp) {
      return b.timestamp - a.timestamp;
    }
    if (a.isMarkdown !== b.isMarkdown) {
      return a.isMarkdown ? -1 : 1;
    }
    return a.originalIndex - b.originalIndex;
  });

  return combined.map((item) => item.article);
}

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return getAllBlogArticles().find((article) => article.slug === slug);
}

export function getBlogCategories(articles: BlogArticle[]): string[] {
  const categorySet = new Set<string>(DEFAULT_CATEGORIES);
  for (const article of articles) {
    if (article.category && article.category.trim().length > 0) {
      categorySet.add(article.category.trim());
    }
  }
  return ["all", ...Array.from(categorySet)];
}
