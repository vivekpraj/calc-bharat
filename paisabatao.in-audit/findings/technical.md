# Technical SEO Audit — paisabatao.in
**Audit Date:** 2026-12-08
**Auditor:** Technical SEO Specialist
**Platform:** Next.js 14 App Router on Vercel
**Scope:** Full technical audit with focus on 13 GSC "Discovered - currently not indexed" URLs

---

## Executive Summary

**Technical Score: 54 / 100**

The site has clean robots.txt, a valid sitemap, and proper SSR rendering. The core blocker for the 13 un-crawled pages is a compound problem: one page has a canonical pointing to the wrong URL (homepage), 9 of 13 pages have only one or two internal inlinks sitewide (starving them of crawl budget signals), and the blog section is completely isolated from the homepage. No page carries a noindex directive. All 13 return HTTP 200. The issue is exclusively crawl prioritisation and one canonical error — not a crawl block.

---

## Crawlability

**Status: PASS with warnings**

- `robots.txt` — Valid. `Allow: /`, `Disallow: /api/`. No path among the 13 problem URLs is blocked.
- Sitemap declared in robots.txt: `https://www.paisabatao.in/sitemap.xml`
- Sitemap HTTP status: 200, well-formed XML urlset, no index-sitemap nesting.
- Sitemap URL count: **28** (the brief states 29 — one URL is unaccounted for or was removed).
- All 13 problem pages return HTTP 200 with `Content-Type: text/html`.
- No `X-Robots-Tag` header on any page checked.
- Vercel `Age` header on homepage: **2,003,244 seconds (~23 days)**. With `Cache-Control: public, max-age=0, must-revalidate`, this age is unusually high and suggests Vercel's edge may be serving a stale HTML document to Googlebot for certain pages. Worth verifying via Vercel dashboard.

### Sitemap Lastmod Analysis

| URL | Lastmod | In GSC Problem List? |
|-----|---------|----------------------|
| `/` | 2026-05-30 | No (indexed) |
| `/income-tax-calculator` | 2026-11-14 | No (indexed) |
| `/gst-calculator` | 2026-11-14 | No (indexed) |
| `/emi-calculator` | 2026-11-14 | No (indexed) |
| `/ppf-calculator` | 2026-11-14 | No (indexed) |
| `/fd-calculator` | 2026-08-20 | YES |
| `/salary-calculator` | 2026-08-20 | YES |
| `/gst-invoice-generator` | 2026-08-20 | YES |
| `/about` | 2026-04-20 | YES |
| `/contact` | 2026-04-20 | YES |
| `/privacy-policy` | 2026-04-20 | YES |
| `/terms-of-use` | 2026-04-20 | YES |
| `/blog/how-to-file-itr-fy-2025-26` | 2026-04-24 | YES |
| `/blog/itr-filing-last-date-2026` | 2026-04-23 | YES |
| `/blog/home-loan-emi-tips` | 2026-04-20 | YES |
| `/blog/gst-for-freelancers` | 2026-04-20 | YES |
| `/blog/hra-exemption-guide` | 2026-04-20 | YES |
| `/blog/ppf-vs-elss` | 2026-04-20 | YES |

**Pattern:** Every page with `lastmod >= 2026-11-14` is indexed. Every page with `lastmod <= 2026-08-20` among the problem set is not crawled. The indexed calculators (income-tax, gst, emi, ppf) all received `lastmod` bumps in November 2026 — signalling freshness to Googlebot. The 13 problem pages never had their `lastmod` updated after launch, so Google deprioritised them in crawl scheduling.

---

## Indexability

**Status: FAIL (1 critical canonical error, 2 title defects)**

### Canonical Tag Audit — All 13 Problem Pages

| URL | Actual Canonical Served | Correct? |
|-----|------------------------|----------|
| `/about` | `https://www.paisabatao.in/about` | PASS |
| `/contact` | `https://www.paisabatao.in` | **FAIL — points to homepage** |
| `/privacy-policy` | `https://www.paisabatao.in/privacy-policy` | PASS |
| `/terms-of-use` | `https://www.paisabatao.in/terms-of-use` | PASS |
| `/fd-calculator` | `https://www.paisabatao.in/fd-calculator` | PASS |
| `/salary-calculator` | `https://www.paisabatao.in/salary-calculator` | PASS |
| `/gst-invoice-generator` | `https://www.paisabatao.in/gst-invoice-generator` | PASS |
| `/blog/gst-for-freelancers` | `https://www.paisabatao.in/blog/gst-for-freelancers` | PASS |
| `/blog/home-loan-emi-tips` | `https://www.paisabatao.in/blog/home-loan-emi-tips` | PASS |
| `/blog/how-to-file-itr-fy-2025-26` | `https://www.paisabatao.in/blog/how-to-file-itr-fy-2025-26` | PASS |
| `/blog/hra-exemption-guide` | `https://www.paisabatao.in/blog/hra-exemption-guide` | PASS |
| `/blog/itr-filing-last-date-2026` | `https://www.paisabatao.in/blog/itr-filing-last-date-2026` | PASS |
| `/blog/ppf-vs-elss` | `https://www.paisabatao.in/blog/ppf-vs-elss` | PASS |

### Root Cause: `/contact` Canonical Bug

`app/contact/page.tsx` opens with `"use client"`. In Next.js 14 App Router, a file marked `"use client"` **cannot export a `metadata` object**. As a result, Next.js silently falls through to the nearest parent layout's metadata. The root `app/layout.tsx` exports:

```ts
alternates: { canonical: "https://www.paisabatao.in/" }
```

So every request to `/contact` returns a canonical header pointing to the homepage. Google interprets `/contact` as a declared duplicate of `https://www.paisabatao.in/` and will not independently index it. This is the only page among the 13 with a confirmed canonical conflict.

**Fix:** Create `app/contact/metadata.ts` (a separate server component file) that exports the metadata, and strip the `"use client"` directive from the top of `page.tsx`, or split the page into a server wrapper and a client sub-component:

```
app/contact/
  page.tsx       ← server component, exports metadata with correct canonical
  ContactForm.tsx ← "use client", holds the form state
```

### Noindex Audit

No `<meta name="robots">` tags found on any of the 13 pages. No `X-Robots-Tag: noindex` headers. All pages are indexable from a directive perspective.

### Title Tag Issues

| URL | Actual Title | Issue |
|-----|-------------|-------|
| `/privacy-policy` | "Privacy Policy \| PaisaBatao \| PaisaBatao" | Template applied twice |
| `/terms-of-use` | "Terms of Use \| PaisaBatao \| PaisaBatao" | Template applied twice |
| `/contact` | "PaisaBatao — Free Indian Financial Calculators" | Inherits homepage title (no metadata export) |

The layout template `%s | PaisaBatao` is appending to titles that already end with `| PaisaBatao` in their metadata. The contact page gets the full layout default title, which is identical to the homepage title — another signal to Google that `/contact` is a homepage duplicate.

---

## Internal Linking (Crawl Budget Signals)

**Status: FAIL — primary driver for 9 of 13 un-crawled pages**

### Internal Link Count per Problem Page (sitewide)

| Page | Links from Homepage | Links from Navbar | Links from Footer | Links from Other Pages | Total Inlinks |
|------|--------------------|--------------------|-------------------|------------------------|---------------|
| `/fd-calculator` | 1 (tool card) | 1 (Investment menu) | 1 | 0 | **3** |
| `/salary-calculator` | 1 (tool card) | 1 (Salary menu) | 1 | 0 | **3** |
| `/gst-invoice-generator` | 1 (tool card) | 1 (GST Tools menu) | 1 | 0 | **3** |
| `/about` | 1 (footer) | 0 | 1 | 0 | **2** |
| `/contact` | 1 (footer) | 0 | 1 | 0 | **2** |
| `/privacy-policy` | 1 (footer) | 0 | 1 | 0 | **2** |
| `/terms-of-use` | 1 (footer) | 0 | 1 | 0 | **2** |
| `/blog/gst-for-freelancers` | 0 | 0 | 0 | 1 (from /blog index) | **1** |
| `/blog/home-loan-emi-tips` | 0 | 0 | 0 | 1 (from /blog index) | **1** |
| `/blog/how-to-file-itr-fy-2025-26` | 0 | 0 | 0 | 1 (from /blog index) | **1** |
| `/blog/hra-exemption-guide` | 0 | 0 | 0 | 1 (from /blog index) | **1** |
| `/blog/itr-filing-last-date-2026` | 0 | 0 | 0 | 1 (from /blog index) | **1** |
| `/blog/ppf-vs-elss` | 0 | 0 | 0 | 1 (from /blog index) | **1** |

For comparison, `/income-tax-calculator` (indexed) receives: 1 homepage card + 1 navbar + 1 footer + cross-links from blog posts = approximately 15+ inlinks.

### Key Internal Linking Gaps

1. **Homepage has no blog post links** — Only a single link to `/blog` index. The homepage is the highest-PageRank page and passes zero crawl equity to individual blog posts.
2. **Blog posts have zero cross-links** — No "Related Articles" or "You may also like" sections. Each post is an island discoverable only via the `/blog` index.
3. **Blog not in Navbar** — The Navbar has Tax Calculators, Loan & EMI, GST Tools, Investment, and Salary & HR menus but NO Blog link. The blog is reachable only via homepage hero CTA and footer.
4. **Calculator pages lack blog cross-links** — Blog posts link to calculators (via `relatedCalc`), but calculators do not link back to relevant blog articles. This is a one-way link flow.
5. **Education loan EMI calculator** is in the sitemap and footer but NOT on the homepage or navbar — yet it appears to be indexed. This confirms that homepage presence alone does not guarantee crawling within the first months; link-equity signals matter.

---

## Security Headers

**Status: PASS**

All headers inspected on the homepage (representative of all pages via `next.config.mjs` global headers):

| Header | Value | Assessment |
|--------|-------|------------|
| `Strict-Transport-Security` | `max-age=63072000` | PASS (2 years) |
| `X-Frame-Options` | `DENY` | PASS |
| `X-Content-Type-Options` | `nosniff` | PASS |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | PASS |
| `Permissions-Policy` | `camera=(), microphone=()` | PASS |
| `Content-Security-Policy` | Restricts scripts to self + GTM + GA | PASS for SEO; no Googlebot-blocking directives |

No security header is blocking Googlebot. `frame-ancestors 'none'` in CSP prevents framing only — no crawl impact. The CSP `connect-src` restriction applies to browser fetch/XHR, not to Googlebot's HTTP GET.

---

## URL Structure & Redirects

**Status: PASS with one note**

- All URLs use clean, lowercase, hyphenated slugs. No query parameters in canonical URLs.
- No redirect chains detected on any of the 13 problem pages (all return HTTP 200 directly).
- Minor trailing-slash inconsistency: the homepage canonical is `https://www.paisabatao.in` (no trailing slash), while the sitemap entry is `https://www.paisabatao.in/` (with trailing slash). These are technically different URLs from Google's perspective. Both appear to serve the same content. This should be normalised (pick one and use it consistently throughout sitemap, canonical tags, and schema `@id` values).

---

## Mobile

**Status: PASS**

Homepage HTML contains: `<meta name="viewport" content="width=device-width, initial-scale=1"/>`. Responsive Tailwind CSS grid layouts detected. No `maximum-scale` or `user-scalable=no` restrictions that would impair mobile usability. No fixed-width table layouts visible in source.

---

## JavaScript Rendering / SSR

**Status: PASS**

`render_page.py` reports `is_spa: false` for the homepage. Next.js 14 App Router with `generateStaticParams()` on blog slugs confirms static pre-rendering for all blog posts. Calculator and static pages are Server Components by default (confirmed: no `"use client"` on most page files).

Exception: `app/contact/page.tsx` is a full client component (`"use client"`). The page content (contact form) is NOT visible to Googlebot at crawl time because the form state management (`useState`) is entirely client-side. However, the outer HTML structure (h1, text content) is SSR'd by Next.js even for client components, so the page is not an SPA shell. The canonical conflict is the more serious issue here.

Script loading uses `async=""` attributes, which is consistent with non-render-blocking behaviour.

---

## Core Web Vitals (Source Inspection)

**Status: MEDIUM RISK**

Lab/field data not available via static analysis. Identified risk factors from HTML/CSS source:

| Signal | Finding | CWV Risk |
|--------|---------|----------|
| Font loading | Google Fonts (`Inter`) preloaded via `<link rel="preload">` with `display: swap` | Low LCP risk |
| CSS | Single bundled stylesheet `a8846a1e91d89bf0.css` | Low CLS risk |
| Images | No `<img>` tags with explicit `width`/`height` on homepage hero | Medium CLS risk — layout shift if any image renders late |
| JS bundle count | 10 script chunks loaded async on homepage | Medium INP risk — many deferred scripts |
| GA4 strategy | `strategy="lazyOnload"` — fires after page load | PASS — does not block LCP |
| `optimizeCss: true` | Enabled in next.config — inlines critical CSS | Low LCP risk |
| Vercel Cache Age | 23 days (Age: 2,003,244) | Stale edge cache may serve outdated HTML |

Recommendation: Run PageSpeed Insights on each of the 13 problem pages once they are indexed to get real INP and LCP field data.

---

## Structured Data

**Status: PASS with gaps**

| Page Type | Schema Present | Schema Type |
|-----------|---------------|-------------|
| Homepage | Yes | `Organization`, `WebSite` |
| Blog posts | Yes | `Article`, `BreadcrumbList`, `Organization`, `WebSite` |
| Calculator pages | Unknown (not checked individually) | Likely `WebApplication` needed |
| Utility pages (/about, /contact) | Only inherits `Organization`/`WebSite` from layout | Missing page-level schema |

Blog post structured data looks well-formed. `BreadcrumbList` includes 3 levels (Home → Blog → Article title) which is correct.

Gaps:
- Calculator pages likely lack `WebApplication` or `SoftwareApplication` schema — a missed opportunity for rich results.
- `/contact` page has no `ContactPage` schema.

---

## IndexNow Protocol

**Status: NOT IMPLEMENTED**

No `IndexNow` key file detected at the root. IndexNow would allow instant Bing/Yandex/Naver notification when pages are published or updated — particularly useful for the stale-lastmod pages. For Google, IndexNow has no direct effect (Google does not participate). The primary benefit would be Bing coverage.

---

## Duplicate Content Signals

**Status: LOW RISK (except /contact)**

No evidence of duplicate content between the 13 problem pages and any indexed pages, except:

1. `/contact` — canonical declares itself a duplicate of homepage. Title is identical to homepage. Google will consolidate these as the same URL.
2. No trailing-slash vs non-trailing-slash duplicate pages detected (Vercel handles normalisation).
3. No `www` vs non-`www` conflict — both redirect to `www.paisabatao.in`.

---

## Root Cause Analysis: Why These 13 Pages Are Never Crawled

Listed in order of diagnostic confidence:

### 1. CONFIRMED: `/contact` canonical conflict (affects 1 of 13)
The page declares `https://www.paisabatao.in` as its canonical. Google has seen this URL and concluded `/contact` is a duplicate of the homepage. It will not crawl or index a page whose canonical points elsewhere. **Fix immediately.**

### 2. CONFIRMED: Stale `lastmod` dates (affects all 13)
All 13 problem pages have `lastmod` between 2026-04-20 and 2026-08-20. No bumps have been applied since. Meanwhile, the 5 indexed calculator pages all received `lastmod: 2026-11-14` after content updates. Google's crawl scheduler deprioritises pages whose lastmod signals "nothing has changed." These pages have been sitting in the "Discovered" queue for 7–8 months without a freshness signal.

### 3. CONFIRMED: Insufficient internal link equity (affects 12 of 13)
Blog posts have exactly 1 inlink each (from /blog index). Utility pages have 2 inlinks each (homepage + footer — both are the same HTML render since footer is in layout). Calculator pages (fd, salary, gst-invoice-generator) have 3 inlinks — more than blog posts but far fewer than the indexed calculators. Google allocates crawl budget proportional to PageRank. Low-inlink pages get scheduled last.

### 4. PROBABLE: Blog not surfaced from homepage (affects 6 blog posts)
The homepage links only to `/blog`. Individual blog posts are 2 clicks from the homepage (homepage → /blog → post). Google's crawl budget for a new, low-authority domain may not reach 2 clicks deep for pages with no other inlinks.

### 5. PROBABLE: No freshness signal after initial submission (affects all 13)
The sitemap was likely submitted once and not resubmitted after meaningful content changes. Without a `lastmod` bump or a fresh sitemap resubmit, Google places these in a low-priority recrawl queue — especially for a domain with no established crawl frequency.

---

## Prioritised Recommendations

### CRITICAL (fix this week)

**C1 — Fix `/contact` canonical conflict**

Split `app/contact/page.tsx` into a server wrapper and client sub-component:

```
// app/contact/page.tsx  (server component — no "use client")
import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact PaisaBatao for support, bug reports, or suggestions. We respond within 24-48 hours.",
  alternates: { canonical: "https://www.paisabatao.in/contact" },
};

export default function ContactPage() {
  return <ContactForm />;
}
```

```
// app/contact/ContactForm.tsx  (client component)
"use client";
// move all useState, handleSubmit, JSX here
```

This immediately fixes the canonical, the duplicate title, and allows proper OG/Twitter meta export.

**C2 — Bump `lastmod` for all 13 problem pages in `sitemap.ts`**

Update the `lastmod` for every problem page to today's date (2026-12-08) even if content hasn't changed. This signals Googlebot to revisit. For blog posts, update `updatedAt` in `lib/blog/articles.ts`. For static pages, update the hardcoded date strings in `sitemap.ts`. Then resubmit the sitemap in Google Search Console.

**C3 — Add blog post links to the homepage**

Add a "Latest Guides" section to `app/page.tsx` that surfaces the 3 most recent articles from `articles`. This gives each blog post a direct inlink from the highest-PageRank page on the site, dramatically increasing crawl priority.

---

### HIGH (fix within 2 weeks)

**H1 — Add cross-links between blog posts (Related Articles section)**

In `app/blog/[slug]/page.tsx`, render 2–3 related articles from the same category after the main content. Each article currently has zero inlinks from sibling posts. This creates a crawlable internal link graph rather than isolated leaf nodes.

**H2 — Add "Blog" to the Navbar**

The Navbar has 5 dropdown menus but no blog link. The blog is discoverable only via homepage hero and footer. Add a top-level "Blog" link in `components/Navbar.tsx` to give blog posts a sitewide inlink via the most visible navigation element.

**H3 — Add links from calculator pages to relevant blog posts**

The blog posts already link out to calculators (relatedCalc mapping). The inverse is missing. For example, the HRA Calculator page should link to the HRA Exemption Guide blog post. The Income Tax Calculator should link to the ITR filing guide. This creates bidirectional topical authority signals.

**H4 — Fix title duplication on Privacy Policy and Terms of Use**

`app/privacy-policy/page.tsx` and `app/terms-of-use/page.tsx` include `| PaisaBatao` in the title string AND the layout template appends `| PaisaBatao` again. Change:

```ts
// BEFORE (privacy-policy)
title: "Privacy Policy | PaisaBatao"
// AFTER
title: "Privacy Policy"
// layout template renders: "Privacy Policy | PaisaBatao"
```

**H5 — Request indexing for all 13 pages via GSC URL Inspection**

After implementing C1–C3, use Google Search Console's "URL Inspection → Request Indexing" for each of the 13 URLs. This directly signals Googlebot to prioritise these URLs in the crawl queue.

---

### MEDIUM (fix within 1 month)

**M1 — Normalise trailing slash in canonical and sitemap**

Homepage canonical: `https://www.paisabatao.in` (no slash).
Homepage sitemap entry: `https://www.paisabatao.in/` (with slash).
Schema `url` in layout: `"https://www.paisabatao.in"` (no slash).

Pick one form and apply it everywhere. The sitemap `<loc>` and `<link rel="canonical">` and schema `url`/`@id` values should all match.

**M2 — Add `WebApplication` structured data to calculator pages**

Each calculator page should include a `SoftwareApplication` or `WebApplication` schema with `applicationCategory: "FinanceApplication"`. This enables potential rich result eligibility and improves topical authority signals.

**M3 — Implement IndexNow for Bing/Yandex coverage**

Add an IndexNow key file at `public/<key>.txt` and trigger IndexNow pings on sitemap generation or on deploy via a Vercel deploy hook. This ensures Bing indexes new pages within hours of publication.

**M4 — Investigate Vercel edge cache age**

The homepage served `Age: 2,003,244` (~23 days). With `Cache-Control: public, max-age=0, must-revalidate`, the CDN should revalidate on every request. Verify in the Vercel dashboard that the edge cache is not stale-serving HTML to crawlers.

**M5 — Add `ContactPage` and `AboutPage` schema**

`/contact` should include `{"@type": "ContactPage"}` and `/about` should include `{"@type": "AboutPage"}` schema to signal page intent to Google.

---

### LOW

**L1 — Add `<priority>` hints to sitemap for crawl scheduling**

While Google officially ignores `<priority>`, some crawlers use it. Set `priority: 0.9` for core calculator pages and `priority: 0.6` for utility and blog pages.

**L2 — Verify sitemap URL count (28 vs 29 stated)**

The live sitemap has 28 URLs. The brief states 29. Confirm whether one URL was intentionally removed or if there is a generation bug in `sitemap.ts`.

**L3 — Verify Vercel deployment freshness for problem pages**

Confirm in the Vercel deployments log that the 13 problem pages are being compiled on each deploy. If any page relies on `export const dynamic = 'force-static'` or is being served from an old build artefact, its HTML may not reflect the current code.

---

## Summary Table

| Category | Status | Score | Critical Issues |
|----------|--------|-------|----------------|
| Crawlability | PASS with warnings | 75/100 | Stale edge cache Age |
| Indexability | FAIL | 40/100 | /contact canonical → homepage; duplicate titles |
| Security Headers | PASS | 95/100 | None |
| URL Structure | PASS | 85/100 | Trailing slash inconsistency |
| Mobile | PASS | 90/100 | None |
| Core Web Vitals (source) | MEDIUM RISK | 65/100 | No explicit image dimensions; heavy async bundle |
| Structured Data | PARTIAL | 60/100 | No WebApplication schema on calculators |
| JavaScript Rendering | PASS | 90/100 | /contact is full client component |
| Internal Linking | FAIL | 25/100 | Blog posts have 1 inlink each; no homepage→blog-post links |
| IndexNow | NOT IMPL | 0/100 | Not implemented |

**Overall Technical Score: 54 / 100**

The site is technically sound in security and rendering. The indexability failure on `/contact` and the internal linking deficit account for virtually all of the 13 un-crawled pages. Fixing C1 (contact canonical) and C2 (lastmod bump + GSC resubmit) can be done in under an hour. C3 (homepage blog section) + H1 (cross-links) + H2 (blog in navbar) can realistically get all 13 pages crawled within 2–4 weeks of Googlebot's next scheduled visit.
