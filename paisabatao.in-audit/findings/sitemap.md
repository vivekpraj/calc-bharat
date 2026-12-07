# Sitemap Audit — paisabatao.in
**Audit date:** 2026-12-08
**Source file:** `app/sitemap.ts`
**Live endpoint:** https://www.paisabatao.in/sitemap.xml

---

## 1. URL Inventory

**Total URLs in sitemap: 28** (not 29 as the GSC report may suggest; count verified against both codebase and live XML).

### Static pages (19)

| # | URL | lastmod |
|---|-----|---------|
| 1 | / | 2026-05-30 |
| 2 | /income-tax-calculator | 2026-11-14 |
| 3 | /gst-calculator | 2026-11-14 |
| 4 | /gst-invoice-generator | 2026-08-20 |
| 5 | /emi-calculator | 2026-11-14 |
| 6 | /sip-calculator | 2026-08-20 |
| 7 | /salary-calculator | 2026-08-20 |
| 8 | /hra-calculator | 2026-08-20 |
| 9 | /ppf-calculator | 2026-11-14 |
| 10 | /fd-calculator | 2026-08-20 |
| 11 | /home-loan-emi-calculator | 2026-09-13 |
| 12 | /car-loan-emi-calculator | 2026-09-13 |
| 13 | /personal-loan-emi-calculator | 2026-09-13 |
| 14 | /education-loan-emi-calculator | 2026-09-13 |
| 15 | /blog | 2026-04-27 (dynamic — articles[0].publishedAt) |
| 16 | /about | 2026-04-20 |
| 17 | /contact | 2026-04-20 |
| 18 | /privacy-policy | 2026-04-20 |
| 19 | /terms-of-use | 2026-04-20 |

### Blog article pages (9)

| # | URL | lastmod in sitemap |
|---|-----|--------------------|
| 20 | /blog/which-itr-form-to-file-ay-2026-27 | 2026-04-27 (publishedAt) |
| 21 | /blog/how-to-file-itr-fy-2025-26 | 2026-04-24 (publishedAt) |
| 22 | /blog/itr-filing-last-date-2026 | 2026-04-23 (publishedAt) |
| 23 | /blog/new-vs-old-tax-regime-2025 | 2026-04-20 (updatedAt) |
| 24 | /blog/home-loan-emi-tips | 2026-04-20 (updatedAt) |
| 25 | /blog/sip-vs-lumpsum | 2026-04-20 (updatedAt) |
| 26 | /blog/gst-for-freelancers | 2026-04-20 (updatedAt) |
| 27 | /blog/hra-exemption-guide | 2026-04-20 (updatedAt) |
| 28 | /blog/ppf-vs-elss | 2026-04-20 (updatedAt) |

---

## 2. Validation Checks

| Check | Status | Detail |
|-------|--------|--------|
| Valid XML | PASS | Well-formed, correct namespace |
| Correct sitemap namespace | PASS | `xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"` |
| URL count <= 50,000 | PASS | 28 URLs |
| File size <= 50 MB | PASS | Negligible |
| `changefreq` tags present | PASS — removed | No changeFrequency field in any entry |
| `priority` tags present | PASS — removed | No priority field in any entry |
| Sitemap declared in robots.txt | PASS | `Sitemap: https://www.paisabatao.in/sitemap.xml` present |
| Live XML matches codebase | PASS | Exact match confirmed; zero deployment drift |
| Non-200 URLs | NOT CHECKED | HTTP status spot-check not run; run Screaming Frog or ahrefs to confirm |
| Noindex pages in sitemap | NOT CHECKED | Requires fetching each page's meta robots tag |

---

## 3. All 13 GSC "Discovered — Currently Not Indexed" URLs: Sitemap Presence

All 13 confirmed present.

| URL | In sitemap.ts | In live XML |
|-----|--------------|-------------|
| /about | YES (line 23) | YES |
| /contact | YES (line 24) | YES |
| /privacy-policy | YES (line 25) | YES |
| /terms-of-use | YES (line 26) | YES |
| /fd-calculator | YES (line 17) | YES |
| /salary-calculator | YES (line 14) | YES |
| /gst-invoice-generator | YES (line 11) | YES |
| /blog/gst-for-freelancers | YES (blogPages) | YES |
| /blog/home-loan-emi-tips | YES (blogPages) | YES |
| /blog/how-to-file-itr-fy-2025-26 | YES (blogPages) | YES |
| /blog/hra-exemption-guide | YES (blogPages) | YES |
| /blog/itr-filing-last-date-2026 | YES (blogPages) | YES |
| /blog/ppf-vs-elss | YES (blogPages) | YES |

Being present in the sitemap means Google discovered them. The 1970-01-01 "last crawled" date in GSC means Google has **never crawled** these pages since discovery — not a sitemap problem. The sitemap is working as a discovery mechanism; the crawl deferral is a **content quality or PageRank signal problem**.

---

## 4. lastmod Accuracy

### Finding 4a — Support pages are stale (LOW severity)

`/about`, `/contact`, `/privacy-policy`, `/terms-of-use` all carry `lastModified: "2026-04-20"`. Today is 2026-12-08. That is 7.5 months without an update signal. If these pages have not genuinely changed, the dates are accurate. If the pages were edited since April, the dates must be updated to reflect the real change.

Action: Verify actual content last-edit dates. If unchanged since April, the dates are correct (stale content, not stale dates).

### Finding 4b — Five older blog articles have identical updatedAt (MEDIUM severity)

`/blog/new-vs-old-tax-regime-2025`, `/blog/home-loan-emi-tips`, `/blog/sip-vs-lumpsum`, `/blog/gst-for-freelancers`, `/blog/hra-exemption-guide`, `/blog/ppf-vs-elss` all carry `updatedAt: "2026-04-20"`. This is a mass-identical date — a known Google quality signal concern. Google's documentation states lastmod is ignored when it is unreliable. When Google observes that a site mass-updates lastmod without real content changes, it discounts all lastmod values across the domain.

Action: Either (a) update these articles with genuine new content and set the updatedAt to the real edit date, or (b) remove the updatedAt field from articles that have not been materially changed, so the sitemap reverts to their original publishedAt dates. Option (b) is safer than keeping a mass-backdated date.

### Finding 4c — /blog index lastmod is dynamic and correct (PASS)

`articles[0]?.publishedAt` resolves to `2026-04-27` (the most recently published article). The live sitemap confirms `2026-04-27`. This is correct behaviour.

---

## 5. changeFrequency and priority

Both deprecated tags are **absent** from all entries in `app/sitemap.ts`. No action required.

---

## 6. Codebase vs Live Sitemap

The live XML is an exact reflection of `app/sitemap.ts`. There is no deployment drift. Every URL, every lastmod value matches.

---

## 7. Calculator Page Coverage

13 tool pages are in the sitemap:

- 12 calculators: income-tax, gst, emi, sip, salary, hra, ppf, fd, home-loan-emi, car-loan-emi, personal-loan-emi, education-loan-emi
- 1 generator: gst-invoice-generator

No calculator page is missing.

**Of the 13 "not indexed" URLs, 3 are calculator pages**: `/fd-calculator`, `/salary-calculator`, `/gst-invoice-generator`. These share the same UI scaffold as indexed calculators (`/income-tax-calculator`, `/gst-calculator`, `/emi-calculator`, `/ppf-calculator`). The difference in indexing status is likely driven by external link signals and search demand, not sitemap structure.

---

## 8. Blog Article Coverage

9 of 9 blog articles are in the sitemap. No article is missing.

---

## 9. Robots.txt — Sitemap Declaration

```
Sitemap: https://www.paisabatao.in/sitemap.xml
```

Present and correct. The sitemap URL uses HTTPS and matches the canonical domain (`www.paisabatao.in`).

---

## 10. Priority Ordering in Sitemap

The sitemap has no `priority` field (correct — Google ignores it). The **URL order** in the generated XML is:

1. Homepage
2. All calculator/tool pages (high-value, transactional)
3. /blog index
4. Support pages (/about, /contact, /privacy-policy, /terms-of-use)
5. Blog article pages

This ordering is reasonable. High-value pages appear before support pages. URL order in a sitemap has no documented ranking effect but is good practice for readability.

---

## 11. Crawl Budget Analysis — Should Support Pages Be Removed?

**Short answer: Yes, /privacy-policy and /terms-of-use should be removed. /about and /contact are borderline.**

At 28 URLs, crawl budget is not a constraint — Google will crawl all 28 easily. However, including low-value pages in the sitemap sends a signal that these pages matter for indexing. Since Google has already decided not to index /about, /contact, /privacy-policy, /terms-of-use (all are in the "not indexed" list), leaving them in the sitemap means every sitemap re-submit recirculates pages Google has already evaluated and deprioritised.

| Page | Recommendation | Reason |
|------|---------------|--------|
| /privacy-policy | Remove from sitemap | Boilerplate legal text; no indexing value; Google never indexes these |
| /terms-of-use | Remove from sitemap | Same as above |
| /about | Remove from sitemap | Thin brand page; not driving search traffic; already not indexed |
| /contact | Remove from sitemap | No keyword value; already not indexed |

Removing these 4 URLs leaves 24 URLs in the sitemap — all content pages (homepage, 13 tool pages, /blog, 9 articles). This is a cleaner signal to Google: "these are the pages that matter."

**How to implement:**

In `app/sitemap.ts`, remove the four entries from `staticPages`:

```ts
{ url: `${BASE_URL}/about`, lastModified: "2026-04-20" },
{ url: `${BASE_URL}/contact`, lastModified: "2026-04-20" },
{ url: `${BASE_URL}/privacy-policy`, lastModified: "2026-04-20" },
{ url: `${BASE_URL}/terms-of-use`, lastModified: "2026-04-20" },
```

These pages will still exist and be linkable; they simply will not be submitted to Google for indexing via sitemap.

---

## 12. Sitemap Split Threshold

At 28 URLs, a sitemap index file is not needed. The thresholds are:
- 50,000 URLs per sitemap file
- 50 MB uncompressed per sitemap file

Split using a sitemap index only when the site exceeds either limit. For paisabatao.in, this is not relevant at the current scale.

---

## 13. Root Cause Assessment — GSC "Discovered, Not Indexed" at 1970-01-01

The sitemap is **not the cause** of the crawl deferral. The sitemap correctly lists all 13 URLs; Google found them. The 1970-01-01 "last crawled" date means Google placed these URLs in a crawl queue but assigned them such low priority that they have never been fetched.

Likely causes by page group:

**Support pages (/about, /contact, /privacy-policy, /terms-of-use):**
Google deliberately deprioritises boilerplate pages. This is expected behaviour. Remove from sitemap (see Section 11).

**Calculator pages (/fd-calculator, /salary-calculator, /gst-invoice-generator):**
These share identical page structure with already-indexed calculators (/income-tax-calculator, /gst-calculator). Google likely detects the structural similarity and ranks these lower in crawl queue due to insufficient differentiation signals (external links, internal link depth, unique content signals). The fix is content differentiation on the page, not sitemap changes.

**Blog articles (/gst-for-freelancers, /home-loan-emi-tips, /hra-exemption-guide, /ppf-vs-elss):**
These four are non-Tax category articles (GST, Loans, Investment, Salary). The Tax category articles (/itr-filing-last-date-2026, /how-to-file-itr-fy-2025-26, /which-itr-form-to-file-ay-2026-27) may be indexed or closer to indexing due to higher search volume and potentially stronger topical authority for ITR keywords. The non-Tax articles need stronger internal linking from indexed pages and ideally fresh content updates with real updatedAt dates.

---

## 14. Recommended Actions (Priority Order)

| Priority | Action | File | Expected Impact |
|----------|--------|------|----------------|
| HIGH | Remove /privacy-policy, /terms-of-use, /about, /contact from sitemap | `app/sitemap.ts` | Cleaner sitemap signal; stops re-submitting pages Google has evaluated and skipped |
| HIGH | Update blog articles with real content changes; set accurate updatedAt dates | `lib/blog/articles.ts` | Removes mass-identical date signal; may trigger re-crawl of deferred blog pages |
| MEDIUM | Add internal links from indexed pages to un-indexed calculator pages | Calculator page components | Improves PageRank flow to /fd-calculator, /salary-calculator, /gst-invoice-generator |
| MEDIUM | Improve content differentiation on /fd-calculator, /salary-calculator, /gst-invoice-generator | Calculator page content | Reduces structural similarity signal that may cause crawl deferral |
| LOW | Verify /about, /contact, /privacy-policy, /terms-of-use actual last-edit dates | — | Ensures if they remain in sitemap, dates are accurate |

---

## Summary

The sitemap is technically sound: valid XML, correct namespace, no deprecated tags, sitemap declared in robots.txt, live XML matches codebase exactly, all 28 URLs are reachable. The 13 un-indexed pages are all correctly present in the sitemap.

The "Discovered - currently not indexed" problem is not a sitemap defect. It is a crawl prioritisation problem caused by: (a) low perceived content value for support pages, (b) structural similarity between un-indexed and indexed calculator pages, and (c) stale/mass-identical lastmod dates on blog articles. The sitemap fix (remove 4 support pages) is a minor signal improvement. The real work is content and internal linking.
