import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug } from "@/lib/blog/articles";
import type { Article } from "@/lib/blog/articles";
import JsonLd from "@/components/JsonLd";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) {
    return { title: "Article Not Found | PaisaBatao" };
  }
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `https://www.paisabatao.in/blog/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://www.paisabatao.in/blog/${article.slug}`,
      type: "article",
      locale: "en_IN",
      siteName: "PaisaBatao",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
  };
}

const categoryStyles: Record<Article["category"], string> = {
  Tax: "bg-indigo-100 text-indigo-700",
  Loans: "bg-orange-100 text-orange-700",
  Investment: "bg-emerald-100 text-emerald-700",
  GST: "bg-blue-100 text-blue-700",
  Salary: "bg-purple-100 text-purple-700",
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const relatedCalc: Record<string, { label: string; href: string }> = {
  // ITR / income tax articles
  "which-itr-form-to-file-ay-2026-27": { label: "Income Tax Calculator", href: "/income-tax-calculator" },
  "how-to-file-itr-fy-2025-26":        { label: "Income Tax Calculator", href: "/income-tax-calculator" },
  "itr-filing-last-date-2026":         { label: "Income Tax Calculator", href: "/income-tax-calculator" },
  "new-vs-old-tax-regime-2025":        { label: "Income Tax Calculator", href: "/income-tax-calculator" },
  // Loan articles
  "home-loan-emi-tips": { label: "Home Loan EMI Calculator", href: "/home-loan-emi-calculator" },
  // Investment articles
  "sip-vs-lumpsum": { label: "SIP Calculator", href: "/sip-calculator" },
  "ppf-vs-elss":    { label: "PPF Calculator", href: "/ppf-calculator" },
  // GST / Salary articles
  "gst-for-freelancers": { label: "GST Calculator",  href: "/gst-calculator" },
  "hra-exemption-guide": { label: "HRA Calculator",  href: "/hra-calculator" },
};

export default function ArticlePage({ params }: PageProps) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const calc = relatedCalc[article.slug];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    image: { "@type": "ImageObject", url: "https://www.paisabatao.in/og-article.png", width: 1200, height: 630 },
    author: { "@id": "https://www.paisabatao.in/#org" },
    publisher: { "@type": "Organization", name: "PaisaBatao", url: "https://www.paisabatao.in", logo: { "@type": "ImageObject", url: "https://www.paisabatao.in/logo.png", width: 180, height: 60 } },
    mainEntityOfPage: `https://www.paisabatao.in/blog/${article.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.paisabatao.in/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.paisabatao.in/blog" },
      { "@type": "ListItem", position: 3, name: article.title, item: `https://www.paisabatao.in/blog/${article.slug}` },
    ],
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700 font-medium mb-6 transition-colors"
        >
          ← Back to Articles
        </Link>

        {/* Category badge */}
        <div className="mb-4">
          <span
            className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${categoryStyles[article.category]}`}
          >
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-4">
          {article.title}
        </h1>

        {/* Meta line */}
        <p className="text-sm text-gray-500 mb-8">
          {article.readTime}
          {" · "}
          Published: {formatDate(article.publishedAt)}
          {article.updatedAt && (
            <> · Updated: {formatDate(article.updatedAt)}</>
          )}
        </p>

        {/* Content sections */}
        <div>
          {article.content.map((section, idx) => (
            <div key={idx}>
              {section.heading && (
                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-2">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-gray-700 leading-relaxed mb-3"
                >
                  {para}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc list-inside mb-4 space-y-1">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-gray-600 leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="overflow-x-auto mb-4">
                  <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                    <thead className="bg-gray-50">
                      <tr>
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="text-left px-4 py-2 font-semibold text-gray-700">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={`px-4 py-2 ${cIdx === 0 ? "font-medium text-gray-700" : "text-gray-600"}`}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Related calculator card */}
        {calc && (
          <div className="mt-12 rounded-2xl border border-brand-100 bg-brand-50 p-6">
            <p className="text-sm font-semibold text-brand-700 uppercase tracking-wide mb-2">
              Related Tool
            </p>
            <Link
              href={calc.href}
              className="inline-flex items-center gap-2 text-brand-600 font-semibold text-lg hover:text-brand-700 transition-colors"
            >
              Try the {calc.label} →
            </Link>
          </div>
        )}

        {/* Related articles */}
        {(() => {
          const related = articles.filter((a) => a.category === article.category && a.slug !== article.slug).slice(0, 2);
          if (related.length === 0) return null;
          return (
            <div className="mt-10">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">More in {article.category}</h2>
              <div className="space-y-3">
                {related.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/blog/${a.slug}`}
                    className="block rounded-xl border border-gray-100 bg-white p-4 hover:border-brand-200 hover:shadow-sm transition-all group"
                  >
                    <p className="text-sm font-semibold text-gray-800 group-hover:text-brand-600 transition-colors line-clamp-2">{a.title}</p>
                    <p className="text-xs text-gray-400 mt-1">{a.readTime}</p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </main>
  );
}
