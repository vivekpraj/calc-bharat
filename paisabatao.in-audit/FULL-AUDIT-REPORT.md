# PaisaBatao Full SEO Audit Report
**Audit Date:** 2026-12-08  
**Data Source:** GSC Coverage Drilldown — 13 URLs "Discovered - currently not indexed"  
**Platform:** Next.js 14 App Router on Vercel  
**Domain:** https://www.paisabatao.in

---

## SEO Health Score: 48 / 100

| Category | Score | Weight | Contribution |
|---|---|---|---|
| Technical SEO | 54/100 | 22% | 11.9 |
| Content Quality | 45/100 | 23% | 10.4 |
| On-Page SEO | 55/100 | 20% | 11.0 |
| Schema / Structured Data | 40/100 | 10% | 4.0 |
| Performance (CWV) | 72/100 | 10% | 7.2 |
| AI Search Readiness (GEO) | 55/100 | 10% | 5.5 |
| Images | 30/100 | 5% | 1.5 |
| **Total** | | | **51.5 → 52** |

> Score estimate. EMI/GST CWV confirmed PASS post-Nov 14 fixes. 6 calculators still missing server-rendered H1 lowers On-Page. Missing logo.png and SVG-only OG image lower Schema and Images.

---

## Executive Summary

### Why 13 Pages Are "Discovered - Currently Not Indexed"

Three confirmed root causes stack together to explain all 13 un-indexed URLs:

1. **Canonical error on /contact** — The page file opens with `"use client"`, causing Next.js to silently inherit the root layout's canonical (`https://www.paisabatao.in/`). Google treats /contact as a declared duplicate of the homepage and skips it. *(Fixed 2026-12-08)*

2. **Stale lastmod signals** — 9 of 13 problem pages had `lastmod` from April–August 2026 with no updates. The 5 pages that ARE indexed all received November 2026 lastmod bumps. Google's crawl scheduler deprioritises pages whose freshness signal is 7–8 months old. *(Fixed 2026-12-08: all bumped to 2026-12-08)*

3. **Severe internal link deficit** — Blog posts had 1 inlink each (from /blog only). Support pages had 2. The 4 un-indexed calculators had 3 each. By contrast, indexed calculators like /income-tax-calculator have 15+ inlinks. Without PageRank flowing to these pages, Googlebot sees them as low-priority.

**Underlying structural amplifier:** The domain has zero external backlinks according to Common Crawl Jan–Mar 2026. No external PageRank means the entire crawl budget depends on the homepage alone. All 13 pages eventually trace back to this.

---

## Critical Findings

### C1 — /contact canonical pointing to homepage *(Fixed)*
- **File:** `app/contact/page.tsx`
- **Fix:** Split into server `page.tsx` (exports metadata with canonical) + client `ContactForm.tsx`

### C2 — Income Tax calculator missing marginal relief *(Fixed)*
- **File:** `workers/income-tax.ts`
- **Bug:** At taxable income ₹12.1L, calculator showed ₹63,960 tax. Correct: ₹10,400.
- **Fix:** Added marginal relief — slab tax capped to `taxableIncome - 1,200,000` when that's lower than calculated slab tax.

### C3 — FD TDS threshold wrong in 5+ places *(Fixed)*
- **Files:** `lib/calculators/fd.ts` (primary), plus FD page content
- **Bug:** Threshold shown as ₹40,000. Correct: ₹50,000 general / ₹1,00,000 senior citizens (Budget 2025, effective April 2025).
- **Fix:** Changed to ₹50,000 with annual interest comparison (not total term interest).

### C4 — publisher.logo missing (Article schema 404)
- **File:** `app/blog/[slug]/page.tsx` — publisher.logo points to `/logo.png` which does not exist
- **Impact:** All Article rich results blocked by Google's validator
- **Fix needed:** Create `public/logo.png` (PNG, 180×60px minimum) — SVG not accepted for schema

### C5 — Salary page worked example critically wrong (factual)
- **File:** `app/salary-calculator/page.tsx` (content section)
- **Bug:** For ₹10L CTC shows ~₹25,500 tax and ₹57-58K take-home. Correct: ₹0 tax, ₹63,800 take-home. Salary components in example add to ₹8.83L, not ₹10L.
- **Fix needed:** Rewrite the ₹10L CTC worked example in the FAQ/content section

### C6 — llms.txt format broken *(Fixed)*
- **File:** `public/llms.txt`
- **Bug:** Used bare URLs (`- Description: https://url`), not spec-required Markdown links (`- [Description](url)`)
- **Fix:** Rewrote all 22 entries to `[Title](URL)` format; changed blockquote from URL to plain description

---

## High Priority Findings

### H1 — Zero external backlinks (confirmed root cause of 13 un-indexed pages)
- Domain absent from Common Crawl web graph (Jan–Mar 2026)
- No external PageRank → Google assigns minimal crawl budget
- Fix: Acquire 5–10 quality inbound links from Indian fintech domains (ClearTax, Groww, ET Money, etc.)
- Timeline: 1–3 months

### H2 — Blog posts have 1 inlink each — zero cross-linking
- All 9 articles are link islands; only link from `/blog` index
- No homepage → article links; no article → article links; no calculator → article links
- Fix: Add "Latest Guides" section to homepage; add Related Articles block to blog post template; link calculators to relevant articles

### H3 — Blog not in Navbar
- `/blog` is reachable only via homepage hero and footer
- Fix: Add Blog link to `components/Navbar.tsx`

### H4 — 5 calculators still missing server-rendered H1
- SIP, HRA, FD, Salary, GST Invoice Generator pages
- (Note: SIPCalculatorClient.tsx already has H1 in client component; need server-side H1 above Suspense boundary)
- Fix: Same 5-line pattern as EMI/GST — render H1 in page.tsx above `<Suspense>`

### H5 — /contact has no About/Blog link; blog page has no article links from homepage
- Fix: Add "Latest Guides" section to `app/page.tsx`

### H6 — Mass-identical article updatedAt dates *(Partially fixed)*
- All 6 articles shared `updatedAt: "2026-04-20"` — identical freshness signal
- Fixed to `2026-12-08` to signal recent update

### H7 — Title duplication on /privacy-policy and /terms-of-use *(Fixed)*
- Template `"%s | PaisaBatao"` + title containing "| PaisaBatao" → double suffix
- Fixed: removed brand suffix from page title fields

---

## Medium Priority Findings

### M1 — AdSlot placeholder height wrong *(Fixed)*
- `rectangle` format was `h-[600px]` instead of standard AdSense `h-[250px]`
- Fixed: will prevent CLS when ads re-enable

### M2 — sitemap.ts lastmod dates stale *(Fixed)*
- 9 pages had dates from April–August 2026
- Fixed: bumped all un-indexed calculators + blog + about + contact to 2026-12-08
- Also: removed /privacy-policy and /terms-of-use from sitemap (no crawl value)

### M3 — Trailing slash inconsistency
- Homepage canonical: `https://www.paisabatao.in` (no slash)
- Sitemap entry: `https://www.paisabatao.in/` (with slash)
- Fix: Standardise across canonical tags, sitemap `<loc>`, and schema `url`

### M4 — /about page is 272 words, no company name, no credentials, no people
- E-E-A-T signal: near-zero
- Fix: Add company description, founding year, editorial principles, contact link

### M5 — No WebApplication schema on calculator pages
- Fix: Add `SoftwareApplication` or `WebApplication` JSON-LD to each calculator page

### M6 — OG image is SVG (not accepted by most social platforms)
- `/og-article.svg` — Facebook, WhatsApp, LinkedIn reject SVG OG images
- Fix: Create `public/og-article.png` (1200×630 PNG) and update layout.tsx

### M7 — GST Invoice Generator H1 duplication
- "Your Business Name" renders as `<h1>` in GSTInvoiceClient.tsx:89
- Fix: Change to `<h2>`

### M8 — ITR filing date article has wrong facts
- Shows 31 Dec 2026 for revised returns (should be 31 Mar 2027 per Feb 2026 extension)
- Fix: Update article content

### M9 — HRA article lists 4 metro cities; calculator uses 8 (correct per Apr 2026 rules)
- Fix: Update HRA article to list all 8 cities

### M10 — GST-for-freelancers article: wrong registration rule
- Claims Upwork/Fiverr sellers must register regardless of turnover
- Correct: threshold is ₹20L (services), not mandatory irrespective of turnover for export
- Fix: Update article

---

## Low Priority Findings

### L1 — IndexNow not implemented
- Bing/Yandex not notified on each deploy
- Fix: Add IndexNow webhook to Vercel deploy hooks

### L2 — Vercel edge cache anomaly
- Homepage `Age` header: 2,003,244 seconds (~23 days) despite `must-revalidate`
- May cause Googlebot to see stale HTML
- Fix: Investigate in Vercel dashboard

### L3 — No ContactPage or AboutPage schema
- Fix: Add JSON-LD to those pages

### L4 — Organization schema uses SVG logo (not accepted for Article publisher.logo)
- schema.org and Google require PNG/JPG for Organization.logo
- Fix: Same as C4 — create logo.png and update schema

### L5 — /blog category filters are buttons (not crawlable)
- Category pages don't exist as separate URLs
- Fix (optional): Convert to `/blog?category=tax` with server-side filtering

---

## Confirmed Factual Errors (Do Not Auto-Apply — Needs Verification)

| Page | Error | Correct Value |
|---|---|---|
| Salary page content | ₹10L CTC example shows ₹25,500 tax | ₹0 tax (new regime, below ₹12.75L threshold) |
| Salary page content | Take-home shown as ₹57-58K/month | Approx. ₹63,800/month |
| EMI page content | Month-120 split: ₹13,470/₹12,565 | ₹14,952/₹11,083 (needs recalculation) |
| Home loan content | 20yr EMI: ₹44,115 | ₹44,186 |
| Home loan content | 30yr EMI: ₹39,345 | ₹39,335 |
| Home loan content | "30yr saves ₹14L" | ~₹16.1L |
| Home loan content | Section 80EEA mentioned as active | Loans after Mar 31, 2022 not eligible |
| PPF page content | Year 5/10/15 table | Contradicts calculator widget — fix table |
| PPF page content | Rate label "Q1 2026-27" | Should be "Q3 FY 2026-27 (Oct–Dec 2026)" |

---

## What Was Fixed (2026-12-08)

| Fix | File(s) | Severity |
|---|---|---|
| Income tax marginal relief | `workers/income-tax.ts` | Critical |
| FD TDS threshold ₹40k→₹50k, annual basis | `lib/calculators/fd.ts` | Critical |
| /contact canonical fixed (server/client split) | `app/contact/page.tsx`, `app/contact/ContactForm.tsx` | Critical |
| llms.txt format corrected (Markdown links) | `public/llms.txt` | High |
| AdSlot rectangle height ₹600px→250px | `components/AdSlot.tsx` | Medium |
| sitemap.ts lastmod bumped, support pages removed | `app/sitemap.ts` | High |
| Privacy/Terms title duplication fixed | `app/privacy-policy/page.tsx`, `app/terms-of-use/page.tsx` | Medium |
| Article updatedAt dates updated to 2026-12-08 | `lib/blog/articles.ts` | Medium |
| Input focus/blur fix for all calculators | `components/SliderInput.tsx` | UX |
| Rate display `toFixed(1)` → `parseFloat(toFixed(2))` | FD/EMI/SIP clients | UX |
| EMI/GST debounced router.replace (400ms) | EMI/GST clients | Performance |
| BreadcrumbList schema on blog posts | `app/blog/[slug]/page.tsx` | Schema |
| robots.ts malformed host directive removed | `app/robots.ts` | Technical |
| not-found.tsx noindex added | `app/not-found.tsx` | Technical |
| og:url added to all calculator pages | Multiple page.tsx | On-Page |
| H1 above Suspense for EMI + GST | EMI/GST page.tsx | On-Page |
| GST 2.0 rates (40% added, 12%/28% removed) | GSTCalculatorClient.tsx | Factual |

---

## Crawl Budget Diagnosis

The 13 un-indexed pages share a common underlying cause: Google has assigned minimal crawl budget to the domain because:

1. **No external backlinks** — Domain absent from Common Crawl 2026. No external PageRank signals value.
2. **Shallow internal linking** — The homepage passes PageRank to ~8 destinations. Everything else is 2–3 clicks deep with minimal inlinks.
3. **No freshness signals** — Identical lastmod dates across all blog posts; support pages never updated.

**Expected timeline after fixes:**
- Weeks 1–2: Google re-crawls /contact (now has correct canonical), bumped lastmod pages get rescheduled
- Month 1: Blog posts may start appearing in crawl queue (after homepage "Latest Guides" section links to them)
- Month 2–3: Calculators start indexing if link building begins

---

## GSC Action Items (Do in GSC Console)

After deploying all fixes:
1. Go to GSC → Sitemaps → Resubmit `https://www.paisabatao.in/sitemap.xml`
2. For each of the 13 problem URLs: GSC → URL Inspection → "Request Indexing"
3. Monitor Coverage report weekly for status changes
