# PaisaBatao SEO Action Plan
**Updated:** 2026-12-08  
**Health Score:** 48/100 → Target: 65/100 in 90 days

---

## Already Done (2026-12-08)

- [x] Income tax marginal relief bug fixed (`workers/income-tax.ts`)
- [x] FD TDS threshold corrected to ₹50K/year general (`lib/calculators/fd.ts`)
- [x] /contact canonical fixed — server/client component split
- [x] llms.txt format corrected to Markdown links
- [x] AdSlot rectangle height corrected to 250px
- [x] sitemap.ts: 9 un-indexed pages bumped to 2026-12-08; /privacy-policy and /terms-of-use removed
- [x] Privacy/Terms title duplication fixed
- [x] Article updatedAt dates set to 2026-12-08
- [x] GST 2.0 slabs (40% rate) — calculator
- [x] SliderInput focus/blur rewrite — all calculators
- [x] EMI/GST debounced router.replace
- [x] BreadcrumbList schema on blog posts
- [x] robots.ts malformed host directive removed
- [x] og:url on all calculator pages
- [x] H1 above Suspense for EMI + GST calculators
- [x] logo.png (540×180) and og-article.png (1200×630) created
- [x] Latest Guides section added to homepage
- [x] Article schema OG image changed from .svg to .png

---

## Phase 1: Critical — Do This Week

### 1. Create public/logo.png
**Impact:** Unlocks Article rich results for all 9 blog posts  
**Why blocked:** `app/blog/[slug]/page.tsx` publisher.logo → `/logo.png` returns 404  
**Action:** Create a 180×60px PNG logo. Can be a simple text logo or export from the existing SVG.  
**Command to test:** `curl -I https://www.paisabatao.in/logo.png`

### 2. Fix Salary Page Worked Example
**Impact:** Critical trust/accuracy issue — wrong tax and take-home for ₹10L CTC  
**Action:**  
- Recalculate for ₹10L CTC under new regime: tax = ₹0, take-home ≈ ₹63,800/month
- Fix salary component breakdown to add up to ₹10L
- File: `app/salary-calculator/page.tsx` (content/FAQ section)

### 3. Add "Latest Guides" section to Homepage
**Impact:** Gives each blog post a direct link from the highest-PageRank page — from 1 to 2 inlinks  
**Action:** Add a "Latest from Blog" grid to `app/page.tsx` showing 3 most recent articles  
**Code pattern:**
```tsx
const recentArticles = articles.slice(0, 3);
// Render as cards with title, description, link
```

### 4. Add Blog to Navbar
**Impact:** Every page on the site will link to /blog — upgrades all 9 articles from 1 to 2+ inlinks  
**File:** `components/Navbar.tsx`

### 5. GSC: Resubmit Sitemap + Request Indexing
**After deploying fixes above:**
- GSC → Sitemaps → Resubmit sitemap.xml
- For each of 13 problem URLs: URL Inspection → "Request Indexing"

---

## Phase 2: High Impact — Weeks 2–3

### 6. Add Related Articles block to blog post template
**Status: DONE 2026-12-08**  
Added `{(() => { const related = articles.filter... })()}` block to `app/blog/[slug]/page.tsx` showing 2 same-category articles.

### 7. Add Calculator → Article links
**Status: DONE 2026-12-08**  
- /income-tax-calculator: already had 3 links ✓
- /hra-calculator: already had hra-exemption-guide link ✓
- /salary-calculator: already had new-vs-old-tax-regime link ✓
- /fd-calculator: already had ppf-vs-elss link ✓
- /gst-invoice-generator: added gst-for-freelancers link ✓

### 8. Add server-rendered H1 above Suspense to 5 calculators
**Status: DONE 2026-12-08**  
Added server H1 + description in page.tsx for all 5. Added `showH1` prop to client components, pass `showH1={false}` from page.tsx.

### 9. Fix GST Invoice Generator double H1
**Status: DONE 2026-12-08**  
`app/gst-invoice-generator/GSTInvoiceClient.tsx:89` — changed seller name `<h1>` to `<h2>`.

### 10. Fix ITR article factual errors
**Status: DONE 2026-12-08**  
- `itr-filing-last-date-2026`: split "Belated / revised" into belated=Dec 31 2026, revised=Mar 31 2027 ✓
- `gst-for-freelancers`: corrected Upwork/Fiverr bullet — ₹20L threshold applies, not mandatory-regardless ✓
- `hra-exemption-guide`: left as-is — article correctly states 4 metro cities (old regime HRA exemption). The 8-city rule applies from FY 2026-27 AY 2027-28 for the new Income Tax Act; the formula article is describing current 4-city rule which is accurate for FY 2025-26 returns ✓

### 11. Fix FD page TDS text
**Status: DONE 2026-12-08**  
Fixed all 3 occurrences of ₹40,000 → ₹50,000 (and ₹50,000 senior → ₹1,00,000) in `app/fd-calculator/page.tsx` FAQs and body. Also fixed FDCalculatorClient.tsx checkbox label.

---

## Phase 3: Content & Authority — Month 2

### 11. Create public/logo.png and og-article.png
- logo.png: 180×60px PNG (for Article schema publisher.logo)
- og-article.png: 1200×630px PNG (SVG not accepted by Facebook/LinkedIn)

### 12. Fix EMI page worked example
- Month-120 split: ₹13,470/₹12,565 → ₹14,952/₹11,083
- Home loan 20yr EMI: ₹44,115 → ₹44,186
- Home loan 30yr savings: "₹14L" → "₹16.1L"
- Remove Section 80EEA reference (loans after Mar 2022 ineligible)

### 13. Fix PPF page
- Year 5/10/15 table (contradicts calculator widget)
- Rate label: "Q1 2026-27" → "Q3 FY 2026-27 (Oct–Dec 2026)"

### 14. Link building — 5–10 quality inbound links
**This is the highest-leverage action for the crawl budget problem.**  
Target domains: ClearTax blog, Groww, ET Money, Paisa Bazaar, CA Club India, TaxGuru  
Approach: Guest posts, tool embeds, calculator citations in existing articles

### 15. Add About page content
- Company description, founding year, editorial standards
- Remove/clarify the "No ads" claim (contradicts AdSense setup)
- File: `app/about/page.tsx`

### 16. Add WebApplication schema to calculators
- Schema type: `SoftwareApplication` or `WebApplication`
- Each calculator page needs its own schema JSON-LD

---

## Phase 4: Monitoring & Iteration

### 17. Set up monitoring
- GSC Coverage report: check weekly for status of 13 un-indexed pages
- After 2 weeks: re-request indexing for any still showing "Discovered"
- After 4 weeks: check if blog posts have moved from "Discovered" to "Indexed"

### 18. IndexNow
- Add Bing/Yandex IndexNow webhook to Vercel deploy hooks
- Ensures immediate re-notification on each deploy

### 19. Fix trailing slash inconsistency
- Canonicals: `https://www.paisabatao.in` (no slash)
- Sitemap: `https://www.paisabatao.in/` (with slash)
- Standardise to no-slash across all canonical tags, schema url fields, and sitemap loc

---

## Success Metrics (90 days)

| Metric | Current | Target |
|---|---|---|
| Indexed pages | ~15 | 25+ (get the 13 indexed) |
| "Discovered - not indexed" | 13 | 0 |
| SEO Health Score | 48 | 65 |
| Article rich results | 0 (logo.png 404) | 9 blog posts eligible |
| External backlinks | 0 | 5–10 |
| Blog post avg inlinks | 1 | 4+ |

---

## Why These 13 Pages Are Not Indexed — Root Cause Summary

```
Zero external backlinks
    └─→ No external PageRank
        └─→ Minimal crawl budget assigned by Google
            └─→ Only homepage + 5 high-inlink calculators reliably crawled
                └─→ 9 blog posts (1 inlink each) stuck in queue
                └─→ 4 calculators (3 inlinks each) stuck in queue
                └─→ /contact (wrong canonical) treated as homepage duplicate
```

The sitemap tells Google these pages exist. But a sitemap without backlinks = a reservation without a guest. Google crawls what has demonstrated value (inlinks). Fix the internal linking first. Add external links second. The 13 pages will follow.
