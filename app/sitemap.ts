import { MetadataRoute } from "next";
import { articles } from "@/lib/blog/articles";

const BASE_URL = "https://www.paisabatao.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: "2026-05-30" },
    { url: `${BASE_URL}/income-tax-calculator`, lastModified: "2026-11-14" },
    { url: `${BASE_URL}/gst-calculator`, lastModified: "2026-11-14" },
    { url: `${BASE_URL}/gst-invoice-generator`, lastModified: "2026-08-20" },
    { url: `${BASE_URL}/emi-calculator`, lastModified: "2026-11-14" },
    { url: `${BASE_URL}/sip-calculator`, lastModified: "2026-08-20" },
    { url: `${BASE_URL}/salary-calculator`, lastModified: "2026-08-20" },
    { url: `${BASE_URL}/hra-calculator`, lastModified: "2026-08-20" },
    { url: `${BASE_URL}/ppf-calculator`, lastModified: "2026-11-14" },
    { url: `${BASE_URL}/fd-calculator`, lastModified: "2026-08-20" },
    { url: `${BASE_URL}/home-loan-emi-calculator`, lastModified: "2026-09-13" },
    { url: `${BASE_URL}/car-loan-emi-calculator`, lastModified: "2026-09-13" },
    { url: `${BASE_URL}/personal-loan-emi-calculator`, lastModified: "2026-09-13" },
    { url: `${BASE_URL}/education-loan-emi-calculator`, lastModified: "2026-09-13" },
    { url: `${BASE_URL}/blog`, lastModified: articles[0]?.publishedAt ?? "2026-04-20" },
    { url: `${BASE_URL}/about`, lastModified: "2026-04-20" },
    { url: `${BASE_URL}/contact`, lastModified: "2026-04-20" },
    { url: `${BASE_URL}/privacy-policy`, lastModified: "2026-04-20" },
    { url: `${BASE_URL}/terms-of-use`, lastModified: "2026-04-20" },
  ];

  const blogPages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${BASE_URL}/blog/${article.slug}`,
    lastModified: article.updatedAt ?? article.publishedAt,
  }));

  return [...staticPages, ...blogPages];
}
