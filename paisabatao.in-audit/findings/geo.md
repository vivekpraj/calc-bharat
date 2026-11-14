# GEO / AI Search Readiness Audit: www.paisabatao.in

Audit date: 2026-11-14. Pages fetched: `/robots.txt`, `/llms.txt`, `/`, `/gst-calculator`, `/emi-calculator`, `/blog/new-vs-old-tax-regime-2025`, `/about`, `/sitemap.xml`.
Method: raw HTML fetch (what non-JS AI crawlers see), compared with a Playwright render. Bot user agents tested live. Source code checked in `D:\calc-bharat\app`.

## Overall AI Search Readiness (GEO Health Score): 52 / 100

| Dimension | Weight | Score | Weighted |
|---|---|---|---|
| Citability | 25% | 62 | 15.5 |
| Structural Readability | 20% | 65 | 13.0 |
| Multi-Modal Content | 15% | 25 | 3.8 |
| Authority & Brand Signals | 20% | 30 | 6.0 |
| Technical Accessibility | 20% | 70 | 14.0 |
| **Total** | | | **52** |

Summary: The on-page reference content is good. It has formulas, worked examples, rate tables, and 6 FAQs per calculator, all server-rendered. Three things hold the site back:
1. The H1, the intro, and the calculator are rendered client-side only.
2. There are factual errors on a YMYL site.
3. There is almost no off-site entity or author footprint.

## AI Citability Score per Page (0-10)

| Page | Score | Notes |
|---|---|---|
| `/gst-calculator` | **6.5** | Strong formula block, worked ₹10,000 @ 18% example, slab table with a cited source. No H1 or definition sentence in the SSR HTML. Two factual errors (see C2). |
| `/emi-calculator` | **6.0** | Good formula, worked ₹30L example, EMI-per-lakh table, 6 FAQs. Three numeric errors (see C2). Two navigation-style H2s come before the explanation. |
| `/` (home) | **3.0** | About 120 words of real text. Marketing claims ("0s Load Time", "Trusted by Indian taxpayers") are not quotable facts. |
| `/blog/new-vs-old-tax-regime-2025` | **6.5** | Clear slab list, an 87A statement, visible Published/Updated dates, Article schema. The author is an Organization, not a person. The URL slug says 2025 while the title says FY 2026-27. |
| **Site average** | **5.5** | |

---

## 1. llms.txt: MISSING

- `/llms.txt` returns **404**. It serves the HTML not-found page.
- `/llms-full.txt` returns 404. `/license.xml` (RSL 1.0) returns 404. No machine-readable licensing is declared.
- Side issue: the 404 page emits **two conflicting robots metas**, `noindex` and then `index, follow`, plus `canonical` pointing to the homepage. A 404 should only carry `noindex` and no canonical. Check `app/not-found.tsx` and the root `metadata.robots` in `app/layout.tsx:49`.
- Priority: low to medium. No major AI search engine has confirmed it uses llms.txt. It is cheap to add (`public/llms.txt`), and some agents and IDE tools do read it.

## 2. robots.txt and AI Crawler Access

Live robots.txt:
```
User-Agent: *
Allow: /
Disallow: /api/
Host: https://www.paisabatao.in
Sitemap: https://www.paisabatao.in/sitemap.xml
```
No bot-specific rules, so every crawler falls under `*` (allowed). Live user-agent tests against `/gst-calculator` returned **HTTP 200 with an identical 67.7 KB payload** for every bot. No Vercel firewall or edge blocking was found.

| Crawler | What it governs | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed (200) |
| GPTBot | OpenAI model **training** only, not ChatGPT Search | Allowed (200) |
| Claude-SearchBot | Claude search citations | Allowed (200) |
| ClaudeBot | Anthropic model **training** only | Allowed (200) |
| anthropic-ai | Legacy/deprecated Anthropic token. Matching it has no practical effect | Allowed (wildcard) |
| PerplexityBot | Perplexity search index | Allowed (200) |
| Googlebot | Google Search **and AI Overviews / AI Mode** inclusion | Allowed (200) |
| Google-Extended | Gemini/Vertex training and grounding. Does **not** affect AI Overviews | Allowed (wildcard) |
| Bingbot | Bing index, which feeds Copilot and is a ChatGPT Search input | Allowed (200) |
| Applebot-Extended | Apple Intelligence training only | Allowed (wildcard) |
| CCBot | Common Crawl (training corpora) | Allowed (200) |

Verdict: **PASS for AI search visibility.** If you want to opt out of training while keeping search citations, add explicit `Disallow: /` groups for GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, and cohere-ai. This would not reduce ChatGPT, Claude, Perplexity, or AI Overviews citations. It is a business choice, not a requirement.
Minor: `Host:` is non-standard and should not include a scheme. Remove `host` from `app/robots.ts`.

## 3. Technical Accessibility: Critical CSR Bailout

**Finding T1 (Critical): The H1, the intro, and the calculator widget are missing from the HTML that AI crawlers receive.**
- Raw HTML for `/gst-calculator` and `/emi-calculator` contains `BAILOUT_TO_CLIENT_SIDE_RENDERING`, **0 `<h1>`**, and **0 `<input>`** elements. The Suspense fallback is an empty grey `animate-pulse` div.
- The Playwright render shows `<h1>GST Calculator</h1>`, the subtitle "Calculate GST amount with CGST, SGST & IGST breakdown. Supports all GST slabs.", 6 inputs, and a default result (₹10,000 → ₹1,800 GST → ₹11,800). That is about 170 extra words that only JS-executing crawlers see.
- GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, and CCBot do **not** execute JavaScript. They see a page whose first heading is an H2. Googlebot renders JS, but on a deferred render queue.
- Root cause: `useSearchParams()` in `app/gst-calculator/GSTCalculatorClient.tsx:35`, `app/emi-calculator/EMICalculatorClient.tsx:90`, and `app/sip-calculator/SIPCalculatorClient.tsx:30`, wrapped in `<Suspense>` in each `page.tsx`. Other calculators should be checked the same way.
- Fix options, from least to most work:
  1. Move the `<h1>`, the subtitle, and a one-paragraph answer block out of the client component and into the server `page.tsx`, above the `<Suspense>`.
  2. Make the Suspense `fallback` a static SSR version of the calculator with its default values, including the result.
  3. Read `searchParams` from the page props in the server component and pass them as props, so the client component does not need `useSearchParams()`.

Positives: Pages are otherwise SSR (Next.js App Router on Vercel, `bom1` edge, cache HIT). The explainer, tables, and FAQ `<details>` content are all present in the raw HTML. HTTPS, HSTS, and the apex→www 308 redirect are correct. The sitemap has `lastmod` values. `msvalidate.01` is present (Bing Webmaster verified).

## 4. Passage-Level Citability (calculator pages)

What works (quotable as-is):
- GST: "Original Price = Inclusive Price × 100 ÷ (100 + GST Rate)". The reverse-calculation sentence for ₹11,800 is a self-contained answer.
- GST slab table with "Source: 56th GST Council Meeting, Ministry of Finance". This is source attribution.
- EMI: the formula with variable definitions, and the "EMI per ₹1 lakh" table. Both are ideal for "what is the EMI on X lakh" queries.
- FAQ answers are 40-90 words with a direct opener ("EMI (Equated Monthly Instalment) is the fixed monthly amount…"). This is good AI Overview shape.

**Finding C1 (High): No definition or answer block at the top of the page.** The first SSR text on `/gst-calculator` is "How GST is Calculated in India". On `/emi-calculator` it is two navigation H2s ("Loan-Specific EMI Calculators", "Related Guide"). Add a 40-60 word lead paragraph directly under the H1 in server HTML. For example:
> "A GST calculator adds or removes Goods and Services Tax from a price. To add 18% GST to ₹10,000, multiply by 0.18 (₹1,800) for a total of ₹11,800; within a state this splits into 9% CGST (₹900) and 9% SGST (₹900). Since 22 September 2025, India's GST slabs are 0%, 5%, 18% and 40%, with 3% on gold and silver."

**Finding C2 (Critical, YMYL accuracy): factual errors that AI systems may quote or that may cost trust.**

| Page | Claim on site | Correct value | Basis |
|---|---|---|---|
| EMI | Month 120: Interest ₹13,470, Principal ₹12,565 | **Interest ≈ ₹14,952, Principal ≈ ₹11,083** | Amortization recomputed (₹30L, 8.5%, 240 mo) |
| EMI | "0.5% reduction on ₹30L saves ~₹3 lakh over 20 yrs" | **≈ ₹2.26 lakh** (8.5% → 8.0%) | Recomputed |
| EMI | Car loan ~₹1,545–₹1,650 per lakh (8.5–10.5%, 7 yr) | **≈ ₹1,584–₹1,686** | Recomputed |
| EMI | Home loan ~₹756–₹840 per lakh | ≈ ₹751–₹841 (minor) | Recomputed |
| GST | "56th GST Council Meeting (September 22, 2025)" (body text and table source line) | The meeting was held **3 Sep 2025**. New rates took **effect 22 Sep 2025**. The FAQ already says "effective September 22", so the body contradicts it. | CBIC/PIB. Verify and cite |
| GST FAQ | Composition scheme: "₹75 lakh for services" | Services composition (Sec 10(2A)) limit is **₹50 lakh**. ₹75 lakh is the special-category-state limit for **goods**. | Verify against CBIC |
| GST FAQ | Registration "₹10 lakh for North-Eastern states" | ₹10 lakh applies to **services** in special-category states. Goods in some of those states have ₹20 lakh. The sentence is ambiguous. | Verify against CBIC |
| GST meta/desc | "4-slab structure" | The table shows 5 rates (0/3/5/18/40). Reword as "4 main slabs plus a special 3% rate". | Internal consistency |

Also verify the tax blog for FY 2026-27: the **Income-tax Act, 2025** is expected to take effect on 1 April 2026, which renumbers sections such as 87A, 80C, and 80CCD(2). Confirm which section references are current, and cite Budget 2026 / Finance Act 2026 rather than "Budget 2025".

**Finding C3 (Medium): Section headings are not question-based.** "GST Calculation Formula" would work better as "How do you calculate GST on a price?". "Typical Loan EMIs at a Glance (2026)" would work better as "What is the EMI on a ₹1 lakh loan in 2026?". Question H2/H3s line up with conversational prompts.

## 5. Brand Mention and Entity Signals

| Signal | Status |
|---|---|
| Wikipedia entity | **None.** Search for "PaisaBatao" returns no article; the hits are unrelated "batao" pages. |
| Wikidata item | **None.** wbsearchentities returned an empty result. |
| Reddit | Not verifiable (Reddit blocked the automated query). Check manually: r/IndiaInvestments, r/personalfinanceindia, r/IndiaTax. |
| YouTube | Not verified. No YouTube channel is linked from the site. This is the strongest-correlated signal (~0.74) and is absent. |
| LinkedIn / X / GitHub | No `sameAs` in Organization schema and no social links found in the footer. |
| Third-party mention | "Featured on ToolPilot.ai" (one directory backlink). |

How "PaisaBatao" claims are structured for citation:
- Organization JSON-LD exists but has only name, url, logo, and description. There is **no `sameAs`, `founder`, `foundingDate`, `contactPoint`, or `address`**. AI systems cannot tie the brand to an entity graph.
- Brand claims are unattributed marketing copy. Examples: "India's Most Comprehensive…", "Trusted by Indian taxpayers", "0s Load Time", and "formulas are verified against official CBDT guidelines" (no named reviewer, no methodology page). LLMs tend to drop or discount claims like these.
- **No named human anywhere.** The About page has no founder or team. Article `author` is `Organization`. On YMYL tax and loan content this is the single biggest E-E-A-T gap. Add a named author and a "Reviewed by CA <name>, ICAI membership no." line, with `Person` schema linked via `author`/`reviewedBy`.
- Authority links to incometaxindia.gov.in and rbi.org.in exist only in the footer. Move inline citations next to each claim, for example the CBIC GST rate notification beside the slab table and RBI/bank rate sources beside the EMI table.

## 6. Structured Data for AI Consumption

| Type | Present | Notes |
|---|---|---|
| Organization + WebSite (sitewide) | Yes | Add `sameAs`, `contactPoint`, `founder`. WebSite needs no SearchAction (no site search). |
| WebApplication (calculators) | Yes | Valid. Add `featureList`, `inLanguage: en-IN`, `dateModified`, and `isAccessibleForFree: true`. |
| FAQPage (calculators) | Yes, 6 Q&A each, matching visible `<details>` text | Good for machine parsing. Google limits FAQ rich results to authoritative gov/health sites, so expect no SERP rich result. The markup still helps AI extraction, so keep it. |
| Article (blog) | Yes | Has `datePublished` and `dateModified`. `author` should be a `Person`. Image is an SVG (`og-article.svg`); use a 1200x630 PNG/JPG. |
| HowTo | No | Do not add it. Google deprecated HowTo rich results in 2023. Keep the formula steps as a visible `<ol>` instead. |
| BreadcrumbList | No | Add it. The Playwright render shows a visual breadcrumb (Home > GST Tools > GST Calculator), but it is client-only and has no schema. |
| Dataset / Table schema | No | Optional. The slab and EMI tables are already HTML `<table>`s, which AI parses well. |
| Visible "Last updated" date on calculators | **No** | Calculators show only "Updated every Budget season". Add a visible `Last reviewed: 20 Aug 2026` that matches sitemap `lastmod` and `dateModified`. |

## 7. AI Overview Eligibility Signals

- Direct-answer format: **partial.** FAQ answers qualify, but the page tops do not.
- Definition sentences ("X is…"): present only inside FAQs ("What is GST?", "What is EMI?"). Promote one to the lead paragraph under the H1.
- Freshness: titles say "2026". Calculator pages have no visible date, and `publication_date` was inferred as 2026-01-01. Add a visible, consistent date.
- Tables and lists: strong, with 1 data table per page and bullet worked examples.
- YMYL trust: weakened by anonymous authorship and the C2 errors. For finance queries, AI Overviews heavily favour ClearTax, Groww, BankBazaar, banks, and .gov.in. PaisaBatao needs reviewer credentials to compete.

## 8. Platform-Specific Scores

| Platform | Score | Key driver |
|---|---|---|
| Google AI Overviews / AI Mode | 50/100 | Googlebot renders JS, so the H1 gap hurts less. YMYL E-E-A-T (no author or reviewer) and strong incumbent competitors are the limits. |
| ChatGPT Search | 40/100 | OAI-SearchBot sees no H1, intro, or calculator. Leans on Bing index plus brand mentions, and the brand footprint is near zero. |
| Perplexity | 50/100 | Fresh, SSR tables and formulas suit it well. Penalised by the missing lead answer and the low citation/brand footprint. |
| Bing Copilot | 50/100 | Bing-verified. Same CSR and entity gaps. Submit via IndexNow on each update. |
| Claude (search) | 45/100 | Claude-SearchBot is allowed but does not execute JS. Same SSR gap. |

## Top 5 Highest-Impact Changes

| # | Change | Impact | Effort |
|---|---|---|---|
| 1 | **Fix the factual errors in C2** (EMI month-120 split, ₹3L saving claim, car loan per-lakh range, 56th Council date, composition limit, registration thresholds). Re-audit all calculators and blog posts for FY 2026-27 / Income-tax Act 2025 references. | Critical (YMYL trust; avoids AI repeating wrong numbers) | 2-4 h |
| 2 | **Server-render the H1, subtitle, and a 40-60 word definition/answer block** above `<Suspense>` in every calculator `page.tsx`. Ideally also render default calculator results server-side (SSR fallback or `searchParams` page props). | High (non-JS AI crawlers currently miss the page's primary heading and answer) | 3-6 h across ~13 calculators |
| 3 | **Add named authorship and expert review.** Founder/team on `/about`, a "Reviewed by CA …" line plus a visible "Last reviewed" date on each calculator and post, `Person` schema with `reviewedBy`, and a `/methodology` page listing sources (CBIC notifications, CBDT, RBI, bank rate sources). | High (YMYL E-E-A-T, AIO eligibility) | 1-2 days (needs a real reviewer) |
| 4 | **Build the off-site entity footprint.** Create a YouTube channel with short "how to calculate GST/EMI" videos that link back, take part genuinely in Indian personal-finance subreddits, add LinkedIn/X profiles and list them in Organization `sameAs`, create a Wikidata item once notability sources exist, and get listed in more tool directories. | High (brand mentions correlate most strongly with AI citations) | Ongoing; 2-4 weeks to start |
| 5 | **Restructure for extraction.** Turn section headings into questions, move the navigation H2s ("Loan-Specific EMI Calculators", "Related Guide") below the explainer, add BreadcrumbList schema, add `/llms.txt` listing the calculators and guides with one-line descriptions, and fix the 404 page's conflicting robots meta. | Medium | 2-3 h |

Lower priority: add explanatory images or charts with descriptive alt text and server-rendered chart summaries (Multi-Modal is 25/100: 0 `<img>` and the chart is CSR-only). Rename the slug `/blog/new-vs-old-tax-regime-2025` (title says FY 2026-27) with a 301. Optionally block training-only bots if desired.

---

## Structured findings (audit-data.json, category: AI Search Readiness)

```json
{
  "category": "AI Search Readiness",
  "score": 52,
  "dimensions": {"citability": 62, "structural_readability": 65, "multimodal": 25, "authority_brand": 30, "technical_accessibility": 70},
  "page_citability": {"/gst-calculator": 6.5, "/emi-calculator": 6.0, "/": 3.0, "/blog/new-vs-old-tax-regime-2025": 6.5, "site_average": 5.5},
  "platform_scores": {"google_aio": 50, "chatgpt_search": 40, "perplexity": 50, "bing_copilot": 50, "claude_search": 45},
  "llms_txt": "missing",
  "rsl_license": "missing",
  "crawlers": {"OAI-SearchBot": "allowed", "GPTBot": "allowed", "Claude-SearchBot": "allowed", "ClaudeBot": "allowed", "anthropic-ai": "allowed (deprecated token)", "PerplexityBot": "allowed", "Googlebot": "allowed", "Google-Extended": "allowed", "Bingbot": "allowed", "Applebot-Extended": "allowed", "CCBot": "allowed"},
  "findings": [
    {"id": "GEO-T1", "severity": "critical", "title": "H1, intro and calculator are client-side only (BAILOUT_TO_CLIENT_SIDE_RENDERING via useSearchParams)", "pages": ["/gst-calculator", "/emi-calculator", "/sip-calculator"], "files": ["app/gst-calculator/GSTCalculatorClient.tsx:35", "app/emi-calculator/EMICalculatorClient.tsx:90", "app/sip-calculator/SIPCalculatorClient.tsx:30"]},
    {"id": "GEO-C2", "severity": "critical", "title": "Factual/numeric errors on YMYL pages (EMI amortization, savings claim, car-loan range, GST Council date, composition limit)", "pages": ["/emi-calculator", "/gst-calculator"]},
    {"id": "GEO-A1", "severity": "high", "title": "No named author/reviewer; Article author is Organization; no sameAs", "pages": ["sitewide"]},
    {"id": "GEO-C1", "severity": "high", "title": "No definition/direct-answer block at top of calculator pages", "pages": ["/gst-calculator", "/emi-calculator"]},
    {"id": "GEO-B1", "severity": "high", "title": "No Wikipedia/Wikidata entity; no YouTube/social presence linked", "pages": ["offsite"]},
    {"id": "GEO-L1", "severity": "low", "title": "llms.txt missing (404)", "pages": ["/llms.txt"]},
    {"id": "GEO-R1", "severity": "low", "title": "404 page emits conflicting robots metas (noindex + index,follow) and canonical to homepage", "pages": ["404"]},
    {"id": "GEO-S1", "severity": "medium", "title": "No visible last-updated date on calculators; no BreadcrumbList schema", "pages": ["calculators"]},
    {"id": "GEO-M1", "severity": "medium", "title": "No images/video; chart is CSR-only", "pages": ["sitewide"]}
  ]
}
```
