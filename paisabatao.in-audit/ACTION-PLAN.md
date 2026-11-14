# PaisaBatao SEO Action Plan
**Date:** 2026-11-14 | **Health Score:** 50/100

---

## Phase 1 — Deploy Now (< 1 day)

> These are already coded or trivially fast. Do them before the next Googlebot crawl.

| # | Action | File | Impact |
|---|---|---|---|
| 1 | **Deploy the codebase** | — | Closes C1 canonical, og:url fix, CSP header |
| 2 | **Fix 404 robots conflict** — remove default `robots` from `app/layout.tsx`, set `noindex` only in the 404 page, remove homepage canonical from 404 | `app/not-found.tsx`, `app/layout.tsx` | Closes C2 |
| 3 | **Fix og:url on calculator pages** — set it to the page's own canonical URL in each `generateMetadata()` | All calculator `page.tsx` files | Closes H1 |
| 4 | **Add og:image to root layout** — 1200×630 PNG (convert og-article.svg to PNG), set as default OG image | `app/layout.tsx`, `public/og-default.png` | Closes H3 |
| 5 | **Fix Article.publisher.logo** — add `logo: { "@type": "ImageObject", url: "https://www.paisabatao.in/logo.png", width: 180, height: 60 }` to publisher in blog `page.tsx` | `app/blog/[slug]/page.tsx` | Unblocks Article rich results |
| 6 | **Create /public/llms.txt** | `public/llms.txt` | AI discoverability |
| 7 | **Fix old-regime break-even claim** — replace "deductions exceed ₹3.75 lakh" with accurate current figure (~₹5.4L at ₹15L salary; new regime always ₹0 up to ₹12.75L) | `app/income-tax-calculator/page.tsx`, `lib/blog/articles.ts` (new-vs-old-tax-regime article) | Closes critical factual error |
| 8 | **Fix ELSS LTCG rate** — change 10% to 12.5% | `app/ppf-calculator/page.tsx` | Closes critical factual error |
| 9 | **Fix wrong blog article calculator links** — ppf-vs-elss → /ppf-calculator; home-loan-emi-tips → /home-loan-emi-calculator | `lib/blog/articles.ts` lines ~709-716 | Fixes internal link equity |

---

## Phase 2 — This Week (days 2–7)

| # | Action | File | Impact |
|---|---|---|---|
| 10 | **Move H1 outside Suspense on all calculator pages** — add `<h1>` and subtitle in server `page.tsx` above `<Suspense>`, add sized skeleton fallback | All calculator `page.tsx` + client files | LCP + CLS: EMI FAIL→GOOD, GST BORDERLINE→GOOD |
| 11 | **Debounce router.replace() to 400ms** | EMI + GST client components | INP NEEDS IMPROVEMENT→GOOD |
| 12 | **Reserve AdSlot dimensions** — always render a fixed-size container, show placeholder until ad loads | `components/AdSlot.tsx` | Prevents CLS spike when AdSense re-enabled |
| 13 | **Fix Home Loan EMI figures** — recalculate BoB at 8.40% (should be ₹43,075, not ₹43,617), ₹50L/8.75%/20yr (₹44,186 not ₹44,115), 30yr (₹39,335 not ₹39,345) | `app/home-loan-emi-calculator/page.tsx` | Closes factual errors |
| 14 | **Fix EMI body content figures** — month-120 split, "saves ~₹2.26L" not "~₹3L" | `app/emi-calculator/page.tsx` | Closes factual errors |
| 15 | **Fix PPF table values** — recalculate Year 5/10/15 at 7.1% p.a. compounded annually to match calculator | `app/ppf-calculator/page.tsx` | Closes factual errors |
| 16 | **Add BreadcrumbList schema** — all calculator pages + all blog pages | All `page.tsx` files | Eligible rich result |
| 17 | **Fix og:url on blog index** — add full OG block | `app/blog/page.tsx` | Closes H2 |
| 18 | **Replace SVG logos/images with PNG/WebP** — convert `icon.svg` to PNG (180×60), create `og-article.png` (1200×630), update all schema references | `public/`, schema references | Unblocks schema image eligibility |
| 19 | **Fix contact page canonical** — give it its own canonical `/contact`, not homepage | `app/contact/page.tsx` | Removes duplicate signal |
| 20 | **Add inputmode="numeric" to calculator inputs** — prevents iPhone keyboard zoom | Calculator client components | Mobile UX |
| 21 | **Add Income Tax calculator 500-word content section** — same pattern as other calculators | `app/income-tax-calculator/page.tsx` | Content depth gap |

---

## Phase 3 — Month 2

| # | Action | Impact |
|---|---|---|
| 22 | **Replace DisclaimerModal with inline note** — move disclaimer to one line under each result | Removes #1 UX friction; improves bounce rate |
| 23 | **Fix new-vs-old-tax-regime blog article** — add comparison table (slab-by-slab), break-even examples by salary band, embed income tax calculator, make year consistent (FY 2026-27 throughout) | Intent match 4/10 → 7/10; content depth for high-volume keyword |
| 24 | **Fix GST body content errors** — insurance exempt, restaurants 5%, meeting date Sep 3 2025 (rates effective Sep 22) | Factual accuracy on YMYL page |
| 25 | **Add Organisation.sameAs** — link to social profiles once created (LinkedIn, YouTube) | E-E-A-T + schema entity disambiguation |
| 26 | **Add SearchAction potentialAction to WebSite schema** — SiteLinksSearchBox eligibility | Schema rich result |
| 27 | **Dynamic lastmod in sitemap.ts** — read from article/page objects instead of static date | Crawl prioritization |
| 28 | **Remove changeFrequency + priority from sitemap.ts** — Google ignores them | Cleaner sitemap XML |
| 29 | **Fix Robots.txt Host: directive** — remove malformed line | Technical hygiene |
| 30 | **Enable IndexNow via Vercel dashboard** — instant Bing/Yandex pings on deploy | Faster indexing |
| 31 | **Privacy policy update** — remove "no names/emails collected" (contact form collects both); add ad cookies disclosure | Legal + trust |
| 32 | **Fix blog article publish dates** — do not show dates before domain launched (May 2025) | Trust signal |
| 33 | **Verify Income-tax Act 2025 section numbers** — have a CA confirm new section references for HRA, 80C, etc. | YMYL compliance |
| 34 | **Update "Tax slabs updated" badge** — appears twice on income tax page; remove duplicate | UX polish |
| 35 | **Add "Create GST Invoice →" CTA under GST result** | Conversion + internal linking |
| 36 | **Add HRA calculator link from income tax page** | Internal link gap |

---

## Phase 4 — Authority Building (Ongoing)

| # | Action | Impact |
|---|---|---|
| 37 | **Add a named author/CA reviewer** — real person with CA/CFP credentials on About page, blog posts, schema | Biggest single E-E-A-T lever (27→55+ score) |
| 38 | **Build 10 new pages** — prioritised: Income Tax Slabs FY 2026-27 article, RD Calculator, SWP Calculator, Lumpsum Calculator, EPF Calculator | 500K–1.5M total additional monthly search addressable |
| 39 | **Add time-sensitive ITR article update** — belated return deadline Dec 31, 2026; searches peak Nov–Dec | Seasonal traffic opportunity (immediate) |
| 40 | **Link building outreach** — pitch Economic Times, Mint, Moneycontrol journalists for calculator citations | DA boost; editorial links |
| 41 | **Create embeddable calculator widget** — embed code for GST/EMI/SIP | Passive backlink acquisition at scale |
| 42 | **Add Moz API key** to `C:\Users\DELL\.config\claude-seo\backlinks-api.json` — unlocks scored backlink reports | Re-run `/seo backlinks` with real DA data |
| 43 | **Add Social profiles** — YouTube Shorts (calculator explainers), LinkedIn | Brand presence; sameAs signals |
| 44 | **Fix cross-article internal linking** — add in-content links between related blog articles (not just the footer calculator link) | Link equity distribution |
| 45 | **Goal-based SIP calculator mode** — "How much SIP for ₹1 crore in 10 years?" | Feature gap vs competitors |

---

## GSC Actions (you must do these in Search Console)

After deploying Phase 1:
1. **Request Indexing** — submit each URL individually in URL Inspection:
   - `https://www.paisabatao.in/`
   - `https://www.paisabatao.in/emi-calculator`
   - `https://www.paisabatao.in/home-loan-emi-calculator`
   - `https://www.paisabatao.in/car-loan-emi-calculator`
   - `https://www.paisabatao.in/personal-loan-emi-calculator`
   - `https://www.paisabatao.in/education-loan-emi-calculator`
   - `https://www.paisabatao.in/gst-calculator`
   - `https://www.paisabatao.in/sip-calculator`
   - `https://www.paisabatao.in/blog`
2. **Validate Fix** on "Duplicate without user-selected canonical" issue
3. **Validate Fix** on any "Discovered not indexed" pages you've fixed

---

## Expected Score After Each Phase

| Phase | Actions | Expected Score |
|---|---|---|
| Baseline (now) | — | 50/100 |
| After Phase 1 | Deploy + critical fixes | ~58/100 |
| After Phase 2 | Performance + schema + content | ~65/100 |
| After Phase 3 | UX + blog + trust signals | ~72/100 |
| After Phase 4 + named author | Authority building | ~82/100 |
