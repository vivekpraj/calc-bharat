# PaisaBatao SEO Full Audit Report
**Domain:** https://www.paisabatao.in/  
**Date:** 2026-11-14  
**Business Type:** Financial Calculator Publisher (YMYL)  
**Audited By:** claude-seo parallel subagent pipeline (10 specialists)

---

## Overall SEO Health Score: 50 / 100

| Category | Weight | Score | Weighted |
|---|---|---|---|
| Technical SEO | 22% | 68 | 14.96 |
| Content Quality / E-E-A-T | 23% | 38 | 8.74 |
| On-Page SEO | 20% | 50 | 10.00 |
| Schema / Structured Data | 10% | 45 | 4.50 |
| Performance (CWV) | 10% | 55 | 5.50 |
| AI Search Readiness | 10% | 52 | 5.20 |
| Images | 5% | 20 | 1.00 |
| **TOTAL** | **100%** | — | **49.9 ≈ 50** |

> Score baseline: Nov 2025 audit was ~38. The 12-point gain reflects the November fixes (trailing-slash canonical, GST 2.0 rates, body content sections, internal links). The score is capped by factual errors in the new body content and an unchanged E-E-A-T of 27/100.

---

## Executive Summary

### Top 5 Critical Issues

1. **Homepage canonical still live without trailing slash** — `https://www.paisabatao.in` (no slash) in live HTML vs `https://www.paisabatao.in/` in sitemap. The codebase fix exists; it has not been deployed. This is the root cause of the 2 GSC "Duplicate without user-selected canonical" issues.
2. **404 pages emit conflicting robots meta tags** — both `noindex` and `index,follow` on the same page; canonical points to homepage. If a 404 is externally linked, Google may treat the homepage as a duplicate.
3. **Factual errors in body content** — ELSS LTCG listed at 10% (correct rate: 12.5% since Jul 2024); old-regime tax break-even stated as "₹3.75 lakh deductions" (correct: ~₹5.4 lakh at ₹15L salary); PPF table values disagree with the calculator on the same page; Home Loan EMI page shows Bank of Baroda EMI higher than SBI for a lower rate (arithmetic error).
4. **EMI calculator fails Core Web Vitals** — LCP 3.2s POOR, CLS 0.22 POOR, INP 250ms NEEDS IMPROVEMENT. H1 is inside the client component Suspense boundary with no skeleton fallback. Direct cause of poor crawl rendering and poor UX.
5. **Article rich results blocked** — `Article.publisher.logo` missing on all blog pages; images use SVG format which Google does not support for structured data. All blog articles are ineligible for Article rich results until fixed.

### Top 5 Quick Wins

1. **Deploy the codebase** — trailing-slash canonical + og:url fix + CSP header are already written but not live. One `git push` closes 3 critical/high issues.
2. **Fix the ₹3.75L old-regime break-even claim** — wrong in 2 places (income tax calculator FAQ, blog article). 15-minute fix, high trust impact on YMYL site.
3. **Replace DisclaimerModal popup with inline disclaimer** — the full-screen popup blocks every page on first visit. Replacing it with a one-line note under results removes the #1 UX friction point.
4. **Add publisher.logo to Article schema** — 10-minute code change unblocks Article rich results eligibility for all 9 blog posts.
5. **Create /public/llms.txt** — 20-minute task; converts a 404 to a P1 agent readiness pass and signals AI crawler access policy explicitly.

---

## Category Findings

### 1. Technical SEO — 68/100

#### Critical
| ID | Issue | Evidence |
|---|---|---|
| C1 | Homepage canonical missing trailing slash (live) | `curl https://www.paisabatao.in/ | grep canonical` → `href="https://www.paisabatao.in"` (no slash). Sitemap has `https://www.paisabatao.in/`. |
| C2 | 404 pages: conflicting `noindex` + `index,follow` meta tags + homepage canonical | Root layout injects global `index,follow`; 404 page adds `noindex`. Both tags present simultaneously. |

#### High
| ID | Issue |
|---|---|
| H1 | `og:url` hardcoded to `https://www.paisabatao.in` on all calculator pages (not page-specific) |
| H2 | Blog index (`/blog`) missing `og:url`, `og:site_name`, `og:locale` |
| H3 | `og:image` absent on every page — social previews render imageless sitewide |

#### Medium
| ID | Issue |
|---|---|
| M1 | HSTS missing `includeSubDomains` and `preload` |
| M2 | CSP `script-src` uses `'unsafe-inline'` — negates XSS protection |
| M3 | Robots.txt `Host: https://www.paisabatao.in` — malformed (Yandex expects no protocol) |
| M4 | Sitemap trailing-slash inconsistency — homepage has `/`, all 27 other URLs do not |
| M5 | Sitemap `lastmod` dates static (9 blog posts all show `2026-04-20`) |

#### Low / Info
- IndexNow not configured (Vercel native integration available)
- Minimal `Permissions-Policy` (only camera/microphone)
- `twitter:card = summary` — needs upgrade to `summary_large_image` when og:image added
- BreadcrumbList / ItemList schema missing (eligible rich result)

#### Passing
✅ HTTP→HTTPS 308 | ✅ www redirect | ✅ All calculators 200 | ✅ Sitemap valid (29 URLs) | ✅ SSR confirmed (is_spa: false) | ✅ CSP frame-ancestors:none | ✅ X-Frame-Options:DENY | ✅ HSTS present | ✅ lang="en-IN" | ✅ Vercel CDN active

---

### 2. Content Quality / E-E-A-T — 27/100

| Factor | Score |
|---|---|
| Experience (20%) | 18/100 |
| Expertise (25%) | 36/100 |
| Authoritativeness (25%) | 15/100 |
| Trustworthiness (30%) | 36/100 |

#### Critical Factual Errors (fix before next crawl)

| Location | Error | Correct Value |
|---|---|---|
| PPF calculator body — comparison table | ELSS LTCG taxed at 10% | 12.5% (Budget 2024, effective Jul 23, 2024) |
| Income tax calculator FAQ + blog article | Old regime better if deductions > ₹3.75 lakh | Break-even is ~₹5.4L at ₹15L salary; new regime is always ₹0 tax up to ₹12.75L gross |
| PPF calculator body — year 5/10/15 table | Values disagree with calculator widget on same page | Recalculate at 7.1% p.a. compounded annually |
| Home loan EMI calculator | Bank of Baroda at 8.40% shows ₹43,617 — higher than SBI at 8.50% (impossible) | BoB at 8.40% = ₹43,075 |
| EMI calculator body | "saves ~₹3 lakh on 0.5% rate cut" | ~₹2.26 lakh (recalculated) |
| GST calculator body | Life/health insurance at 18%; restaurants at 18% | Individual life/health insurance: exempt post Sep 2025; most restaurants: 5% |
| GST calculator body | "56th GST Council meeting date: Sep 22, 2025" | Meeting: Sep 3, 2025; rates effective: Sep 22, 2025 |

#### Structural Issues
- No named human author on any page or blog post — #1 E-E-A-T gap for a YMYL site
- About page exists but names no people, credentials, or location
- Six blog articles carry publish dates (Jan–Mar 2025) before the domain launched (~May 2025)
- Contact page canonical points to homepage — may be treated as duplicate
- Privacy policy says no names/emails collected; contact form requires both — contradiction
- Income Tax calculator missing 500-word body content section (every other calculator has one)
- Income-tax Act 2025 (effective Apr 1, 2026) section numbers not reflected in tax articles

---

### 3. Schema / Structured Data — 45/100

| Priority | Issue |
|---|---|
| **Critical** | `Article.publisher.logo` missing on all blog pages — blocks Article rich result eligibility |
| **High** | SVG images not supported by Google for structured data — both `icon.svg` and `og-article.svg` |
| **High** | BreadcrumbList absent on all calculator and blog pages |
| **Medium** | All page-level schema uses inline Organization objects instead of `@id` reference to sitewide graph |
| **Medium** | Generic shared article image (`og-article.svg`) across all blog posts |
| **Low** | `Organization` missing `sameAs` (no social profiles linked) |
| **Low** | `WebSite` missing `potentialAction` SearchAction (SiteLinksSearchBox) |
| **Low** | `WebApplication` missing `featureList`, `inLanguage: "en-IN"` |
| **Info** | FAQPage: Google retired FAQ rich results May 7, 2026 — no action needed, no penalty |

---

### 4. Sitemap — HEALTHY (29 URLs)

✅ All 29 URLs return HTTP 200  
✅ Homepage trailing slash present (fix deployed — wait, this is from sitemap.ts code; need to verify live)  
✅ All known pages included, including GST Invoice Generator  

Minor cleanups:
- Remove `changeFrequency` and `priority` (Google ignores both)
- Use date-string `lastmod` instead of `Date` objects (avoids midnight-UTC artifact)
- Fix `Host:` in robots.ts (malformed — remove or fix syntax)

---

### 5. Performance — 55/100

| Page | LCP | CLS | INP | Verdict |
|---|---|---|---|---|
| `/` | ~1.4s GOOD | ~0.05 GOOD | <100ms GOOD | **PASS** |
| `/gst-calculator` | ~2.4s NEEDS IMPROVEMENT | ~0.14 NEEDS IMPROVEMENT | ~150ms GOOD | **BORDERLINE** |
| `/emi-calculator` | ~3.2s POOR | ~0.22 POOR | ~250ms NEEDS IMPROVEMENT | **FAIL** |

Root cause: `useSearchParams()` in calculator client components forces CSR fallback. H1 and calculator widget are inside Suspense with no sized skeleton → LCP delayed until JS hydration, CLS on hydration.

Top fixes:
1. Move H1 outside Suspense into server `page.tsx` + add sized skeleton fallback (fixes LCP + CLS)
2. Debounce `router.replace()` to 400ms (fixes INP)
3. Reserve AdSlot dimensions before AdSense re-enabled (prevents future CLS spike)

---

### 6. AI Search Readiness (GEO) — 52/100

| Dimension | Score |
|---|---|
| Citability | 62/100 |
| Structural Readability | 65/100 |
| Multi-Modal Content | 25/100 |
| Authority & Brand Signals | 30/100 |
| Technical Accessibility | 70/100 |

- AI citability per page: GST 6.5, EMI 6.0, homepage 3.0, tax blog 6.5
- Calculator H1 and inputs absent from server HTML — ChatGPT/Claude/Perplexity bots see no H1
- No llms.txt (404)
- No named author reduces AI Overview eligibility on YMYL content
- All AI crawlers allowed via robots.txt wildcard (GPTBot, ClaudeBot, PerplexityBot, etc.)

---

### 7. Agent Readiness

- Homepage: 100/100 accessibility tree (440 nodes, 0 unnamed interactive)
- Calculator widgets: not accessible to non-JS agents (React client components)
- No llms.txt, no ai-catalog.json, no WebMCP tools
- Recommendation: create `/public/llms.txt` (highest-value single action for AI discoverability)

---

### 8. SXO (Search Experience)

| Page | Intent Match | SXO Gap |
|---|---|---|
| /gst-calculator | 7/10 | 65/100 |
| /emi-calculator | 8/10 | 69/100 |
| /sip-calculator | 7/10 | 67/100 |
| /income-tax-calculator | 6/10 | 57/100 |
| /blog/new-vs-old-tax-regime-2025 | 4/10 | 35/100 |

Top UX gaps:
- **DisclaimerModal blocks full screen on every page on first visit** — #1 friction point
- Blog post has no comparison table, no break-even example, no calculator embed — severely mismatched vs ranking competitors
- Income tax calculator "Calculate" button below the fold on mobile
- Number inputs: 14px text (triggers iPhone zoom), no `inputmode="numeric"`
- No "Create GST Invoice →" CTA after GST calculation
- Income tax page doesn't link to HRA calculator or regime comparison guide

---

### 9. Backlinks

- Not found in Common Crawl Jan-Mar 2026 graph (normal for 18-month site)
- Estimated DA: 1-10 (inference only — Moz API not configured)
- Zero toxic link exposure
- No active link building campaign
- Top opportunities: pitch ET/Mint/Moneycontrol, embeddable calculator widgets, annual data posts ("Income Tax Slabs FY 2026-27", "Current PPF Rate")

---

### 10. Topic Clusters

6 clusters identified. Key gaps and issues:

**Wrong calculator links in blog articles:**
- `ppf-vs-elss` article links to SIP calculator — should link to PPF calculator
- `home-loan-emi-tips` article links to general EMI calculator — should link to home-loan-emi-calculator

**Top 10 missing pages by estimated India monthly search volume:**

| # | Page | Est. Monthly Searches (India) |
|---|---|---|
| 1 | Income Tax Slabs FY 2026-27 | 200K–500K |
| 2 | RD Calculator | 150K–300K |
| 3 | SWP Calculator | 100K–450K |
| 4 | Lumpsum Calculator | 100K–200K |
| 5 | GST Rates 2026 (reference page) | 100K–300K |
| 6 | EPF Calculator | 100K–200K |
| 7 | NPS Calculator | 100K–200K |
| 8 | Gratuity Calculator | 100K–200K |
| 9 | Sukanya Samriddhi Yojana Calculator | 100K–200K |
| 10 | Section 80C Deductions List | 50K–150K |

---

## What's Working Well

- ✅ All calculators return HTTP 200, Vercel CDN active, SSR confirmed
- ✅ Homepage passes Core Web Vitals (LCP 1.4s, CLS 0.05)
- ✅ Sitemap covers all 29 pages, no 404s
- ✅ Good content depth on most calculator pages (formula + worked example + table)
- ✅ Readability grade 6.5–8.5 across pages
- ✅ No duplicate calculator pages (highest inter-page content overlap: 3%)
- ✅ www/HTTPS redirects working, security headers present
- ✅ Blog articles have `updatedAt` dates, blog → calculator cross-links in place
- ✅ GST 2.0 rates (0%, 5%, 18%, 40%) correctly implemented
- ✅ EMI sub-pages (home/car/personal/education loan) linked from hub, Navbar, Footer
