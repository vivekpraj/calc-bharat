# GEO / AI Search Readiness Audit: www.paisabatao.in

Audit date: 2026-12-08. This is a re-audit; the previous run was 2026-11-14 and scored 52.
Pages fetched: `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/license.xml`, `/sitemap.xml`, the home page, `/about`, all 13 tool URLs, `/blog/new-vs-old-tax-regime-2025`, and a 404 URL.
Method: raw HTML fetch, which is what non-JS AI crawlers receive. Live user-agent tests were run for 8 bots. Source checked in `D:\calc-bharat\app` and `D:\calc-bharat\public\llms.txt`. All figures on the site were recomputed independently.

## GEO Health Score: 55 / 100 (was 52)

| Dimension | Weight | Score | Weighted | Change |
|---|---|---|---|---|
| Citability | 25% | 64 | 16.0 | +2: GST errors fixed. EMI/PPF numeric errors remain |
| Structural Readability | 20% | 66 | 13.2 | +1 |
| Multi-Modal Content | 15% | 25 | 3.8 | 0 |
| Authority & Brand Signals | 20% | 30 | 6.0 | 0 |
| Technical Accessibility | 20% | 78 | 15.6 | +8: llms.txt live, 9 of 14 tools now have an SSR H1 |
| **Total** | | | **54.6, rounded to 55** | |

The two Nov 14 changes worked, but only partly. llms.txt is live and accurate, and the H1 fix on EMI and GST is correct. Five other calculator pages still have no H1 in static HTML. The biggest blockers have not changed: the numeric errors on YMYL pages, no named human author or reviewer, and no off-site entity footprint.

---

## 1. llms.txt: PRESENT, accurate, but not spec-formatted

- `https://www.paisabatao.in/llms.txt` returns **200** as `text/plain; charset=utf-8` (2,660 bytes). It is byte-identical to `public/llms.txt`.
- `/llms-full.txt`, `/.well-known/llms.txt`, and `/license.xml` (RSL 1.0) all return **404**. No machine-readable licence is declared.

**Coverage check:**

| Check | Result |
|---|---|
| All tool URLs listed | **PASS.** All 13 tool URLs match `sitemap.xml` exactly |
| All blog posts listed | **PASS.** 9 of 9 match the sitemap |
| GST 2.0 rates | **Partial.** Lists 0/5/18/40% and "effective Sep 22, 2025". **Missing the special 3% rate on gold/silver**, which the GST page itself lists |
| PPF 7.1% | **PASS.** "7.1% p.a. (unchanged since April 2020)". There is no "as of" quarter, so add "verified for Oct-Dec 2026 quarter" and update it each quarter |
| New regime slabs, ₹12.75L zero-tax threshold | **PASS.** Matches the income-tax page |
| Budget 2026 facts | **FAIL.** "Budget 2026" appears only as a claim in the intro. There is no actual Budget 2026 fact, such as the presentation date, what changed or stayed the same for FY 2026-27, or the start of the Income-tax Act, 2025 on 1 Apr 2026 |
| Old regime slabs, standard deduction, 87A, 80C limit | **Missing.** The income-tax page has them; llms.txt does not |
| Methodology, sources, authorship | **Missing.** There is no `## Sources` section (CBIC, CBDT, NSI, RBI) and no "last updated" date |

**Format problems against the llmstxt.org spec:**
1. Line 2 `> https://www.paisabatao.in` uses the blockquote for a URL. The spec reserves the blockquote for a **one-sentence summary** of the site.
2. Entries are written as `- Name: URL`. The spec expects markdown links with a description: `- [GST Calculator](https://www.paisabatao.in/gst-calculator): Add or remove GST at 0/3/5/18/40%...`.
3. Utility sections such as "AI Crawler Access" should go under `## Optional`.
4. Blog slug `/blog/new-vs-old-tax-regime-2025` is labelled "FY 2026-27". The mismatch is visible to LLMs as well.

Suggested header:
```
# PaisaBatao
> Free financial calculators for India (GST, EMI, income tax, SIP, PPF, FD, HRA, salary), updated for FY 2026-27. Last updated: 2026-12-08.

Sources: CBIC GST rate notifications (effective 22 Sep 2025), CBDT / Income-tax Act 2025, National Savings Institute (PPF), RBI.
```

Priority: low to medium. No major AI search engine has confirmed it uses llms.txt, so the file mainly matters for agents and IDE tools. Keep it, but make it correct.

## 2. AI Crawler Access: PASS

Live robots.txt, which matches `app/robots.ts`. The non-standard `Host:` line from the last audit has been removed.
```
User-Agent: *
Allow: /
Disallow: /api/
Sitemap: https://www.paisabatao.in/sitemap.xml
```
Live UA test on `/emi-calculator`: every bot got **HTTP 200 with an identical 70,295-byte payload**. No edge or WAF blocking was found.

| Crawler | What it governs | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed (200) |
| GPTBot | OpenAI **training only**. It does not decide ChatGPT Search citations | Allowed (200) |
| Claude-SearchBot | Claude search citations | Allowed (200) |
| ClaudeBot | Anthropic **training only** | Allowed (200) |
| PerplexityBot | Perplexity index | Allowed (200) |
| Bingbot | Bing index, which feeds Copilot and is an input to ChatGPT Search | Allowed (200) |
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed (200) |
| Google-Extended | Gemini/Vertex training and grounding. Has no effect on AI Overviews | Allowed (wildcard) |
| Applebot-Extended | Apple Intelligence training only | Allowed (wildcard) |
| CCBot | Common Crawl training corpora | Allowed (200) |

Optional: to opt out of training while keeping search citations, add `Disallow: /` groups for GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, and cohere-ai. This is a business choice; it would not reduce search visibility.

## 3. Server-Rendered H1s: EMI and GST FIXED; 5 pages still fail

Raw HTML (no JS) results:

| Page | `<h1>` in static HTML | Notes |
|---|---|---|
| `/emi-calculator` | **Yes**, "EMI Calculator" | Fixed correctly. `page.tsx:45` renders the H1; `EMICalculatorClient showH1={false}`, so there is no duplicate after hydration |
| `/gst-calculator` | **Yes**, "GST Calculator" | Fixed correctly, using the same pattern (`page.tsx:40`) |
| `/income-tax-calculator`, `/ppf-calculator`, `/fd-calculator`, `/hra-calculator`, `/salary-calculator` | Yes | Client components without `useSearchParams`, so they SSR |
| `/` home, `/about`, blog posts | Yes | |
| **`/sip-calculator`** | **No (0 H1)** | `SIPCalculatorClient.tsx:94` holds the H1, and `useSearchParams()` at line 30 triggers `BAILOUT_TO_CLIENT_SIDE_RENDERING` |
| **`/home-loan-emi-calculator`** | **No** | `page.tsx:44` uses `<Suspense>` with no fallback around `EMICalculatorClient`, so its H1 is client-only |
| **`/car-loan-emi-calculator`** | **No** | Same pattern (`page.tsx:44`) |
| **`/personal-loan-emi-calculator`** | **No** | Same pattern (`page.tsx:44`) |
| **`/education-loan-emi-calculator`** | **No** | Same pattern (`page.tsx:44`) |
| `/gst-invoice-generator` | **2 H1s** | `GSTInvoiceClient.tsx:89` uses an `<h1>` for "Your Business Name" in the invoice preview. Change it to a `<p>` or `<div>` |

**Fix:** apply the EMI pattern to the 4 loan pages and SIP. Render `<h1>{title}</h1><p>{desc}</p>` in `page.tsx` above `<Suspense>`, and pass `showH1={false}`. SIP needs a `showH1` prop added. About 30 minutes in total.

The calculator widgets on EMI, GST, SIP and the 4 loan pages still render **0 `<input>` elements** and no default result in static HTML; the Suspense fallback is an empty grey div. Non-JS bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot) cannot see "₹10,000 + 18% GST = ₹11,800" or a default EMI result. A longer-term fix is to read `searchParams` in the server `page.tsx` and pass it as props, which removes the bailout entirely.

**Connection to the 13 "Discovered - currently not indexed" URLs:** "Discovered" means Googlebot has not fetched the URL yet. That is a crawl-priority signal driven by site authority, internal links, and perceived value, not a rendering problem. Still, the 4 loan-specific pages and SIP are the weakest URLs on the site: no SSR H1, a template shared with `/emi-calculator`, and only about 300 words of unique copy. They are likely among the 13. Give each loan page its own SSR H1 and lead answer, link to them from the home page and blog posts, and give these 13 URLs priority in the sitemap and in IndexNow pings. llms.txt has no effect on Google indexing.

## 4. Citability and Accuracy (YMYL)

**Fixed since Nov 14:**
- GST: the 56th Council date now reads "held September 3-4, 2025; rates effective September 22, 2025", and it is consistent across the body, table source line, and FAQs.
- GST: the services composition limit is now "₹50 lakh under Section 10(2A)".
- EMI: the savings claim is now "~₹2.26 lakh", which is correct.

**Still wrong. These are numbers that AI systems may quote:**

| Page | Claim on site | Recomputed value | File |
|---|---|---|---|
| `/emi-calculator` | Month 120: Interest ₹13,470, Principal ₹12,565 | **Interest ₹14,952, Principal ₹11,083** | `app/emi-calculator/page.tsx:91` |
| `/emi-calculator` | Car loan ~₹1,545-₹1,650 per lakh (8.5-10.5%, 7 yr) | **₹1,584-₹1,686** | `page.tsx:116` |
| `/emi-calculator` | Home loan ~₹756-₹840 per lakh | ₹751-₹841 | `page.tsx:110` |
| `/home-loan-emi-calculator` | ₹50L @ 8.75%, 20 yr EMI = ₹44,115 (body plus 3 table rows) | **₹44,186** | `app/home-loan-emi-calculator/page.tsx:54,69-71` |
| `/home-loan-emi-calculator` | Total interest ≈ ₹55.9L (20 yr) | ₹56.05L | `:54` |
| `/home-loan-emi-calculator` | 30-yr EMI ₹39,345 | **₹39,335** | `:54` |
| `/home-loan-emi-calculator` | 15 vs 20 yr on ₹50L saves ~₹14L | **~₹16.1L** at 8.75% | `:86` |
| `/home-loan-emi-calculator` FAQ | Section 80EEA listed as an available benefit for first-time buyers | 80EEA applied only to loans **sanctioned by 31 Mar 2022**, so it is not available on new loans. FY 2026-27 is also the first year under the Income-tax Act, 2025, so section references need checking | `:12` |
| `/ppf-calculator` worked-example table | Yr 5: interest ₹61,500, balance ₹9,02,975. Yr 10: ₹1,15,900, ₹21,27,448. Yr 15 interest ₹1,91,250 | **Yr 5: ₹61,368, ₹9,25,701. Yr 10: ₹1,47,842, ₹22,30,124. Yr 15 interest ₹2,69,695.** The calculator widget on the same page shows the correct Yr 5 values, so the page contradicts itself | PPF `page.tsx` table |
| `/ppf-calculator` | "Current rate: 7.1% (Q1 2026-27)", "Rates current as of April 2026" | Now 2 quarters stale. Update to the current quarter (Oct-Dec 2026) after checking the NSI/MoF notification | PPF client and page |
| `/ppf-calculator` rate history | Apr 2017-Sep 2018: 7.60-7.80% | Apr-Jun 2017 was 7.9%, so the range should be 7.6-7.9% | |
| `/gst-calculator` FAQ | Registration "₹10 lakh for North-Eastern states" | Still ambiguous. ₹10L applies to **services** in special-category states; goods thresholds differ by state. Check with CBIC and reword | |
| `/gst-calculator` body | "simplified 4-slab structure", but the table lists 5 rates | Reword as "4 main slabs (0/5/18/40%) plus a special 3% rate" | |
| `/about` | "No ads cluttering your results" | The site runs `AdSlot` components. An unverifiable or contradicted claim lowers trust | `app/about/page.tsx` |

**What is citable today.** These blocks are self-contained, give numbers, and are server-rendered:
- GST: the add/remove formulas, the worked example "₹11,800 × 100 ÷ 118 = ₹10,000", and the slab table with a source line.
- Income tax: both slab tables, and the FAQ "₹0-4 lakh = Nil, ₹4-8 lakh = 5% … income up to ₹12 lakh effectively tax-free (87A)". This is excellent passage shape.
- PPF: the FAQ "The current PPF interest rate is 7.1% per annum, compounded annually… since April 2020". This is ideal.

**Named data sources:**

| Page | Source attribution |
|---|---|
| GST | Yes: "56th GST Council Meeting, Ministry of Finance" |
| PPF | Yes: "National Savings Institute, Ministry of Finance" |
| Home loan | Weak: "sourced from respective bank websites", with no links or as-of date |
| EMI, SIP, Income tax | **None inline.** The income-tax slab table cites neither Finance Act/Budget 2026 nor CBDT |
| Sitewide | Footer line "verified against official CBDT guidelines and RBI notifications". This is generic, and linked only in the footer |

Add a one-line source with a link and an as-of date under every data table, for example "Source: CBDT, Income-tax Act 2025 / Finance Act 2026. Verified 2026-12-01."

## 5. Passage-Level Indexing

| Fact | Clear standalone passage? | Gap |
|---|---|---|
| GST slabs | Yes, in FAQ and table | No lead sentence under the H1. The first body text is a heading. Add: "Since 22 September 2025, India's GST has four main slabs, 0%, 5%, 18% and 40%, plus 3% on gold and silver; the 12% and 28% slabs were abolished." |
| PPF rate | Yes, in FAQ | Put the dated sentence directly under the H1, not only inside the widget label |
| New regime tax slabs | Yes, in FAQ and table | The table header says "unchanged from 2025-26" but does not say *per Budget 2026 (1 Feb 2026)*. Name the event that confirms it |
| 87A / ₹12.75L | Yes | |
| EMI per lakh | Table | Contains the errors listed above |

Headings are still declarative ("GST Calculation Formula", "How PPF Interest is Calculated"). Question-form H2/H3s ("What are the GST rates in India in 2026?", "What is the PPF interest rate today?") match conversational queries better. The navigation H2s "Loan-Specific EMI Calculators" and "Related Guide" still sit above the explainer on `/emi-calculator`. Move them below it.

## 6. AI Overview Eligibility (YMYL): what is missing

1. **No named human.** There is no author, founder, or "reviewed by CA" anywhere. Blog Article `author` is `{"@id": "#org"}`. For finance YMYL this is the largest single gap.
2. **No methodology or editorial-policy page** explaining sources, update cadence, and the review process.
3. **No visible "Last reviewed" date on calculators.** The only date text is "Updated every Budget season". The blog shows `dateModified 2026-04-20`, which is about 8 months old.
4. **Numeric errors** (section 4). AI Overviews cross-check numbers against ClearTax, Groww, BankBazaar, and .gov.in. A mismatch hurts selection.
5. **Unsupported superlatives** on the home page and About page ("most comprehensive", "always accurate", "no ads").
6. Positives: an FAQ on every tool, HTML tables, formulas, and worked examples all suit AI Overviews well. A disclaimer and "consult a CA" line are present.

## 7. Brand and Entity Signals

| Signal | Status (re-checked 2026-12-08) |
|---|---|
| Wikipedia | **None.** The API search for "paisabatao" returned 0 hits |
| Wikidata | **None.** `wbsearchentities` returned an empty result |
| YouTube (strongest correlation, ~0.74) | No channel, and none linked |
| Reddit | Not machine-verifiable. Check by hand in r/IndiaInvestments, r/personalfinanceindia, r/IndiaTax |
| LinkedIn / X / Instagram / Facebook | **No outbound social links on any page fetched** |
| Third-party mentions | Only "Featured on ToolPilot.ai" in the footer |

AI systems currently have nothing off-site to resolve "PaisaBatao" as an entity.

## 8. Structured Data for the Knowledge Graph

The current sitewide Organization node:
```json
{"@type":"Organization","@id":"https://www.paisabatao.in/#org","name":"PaisaBatao","url":"https://www.paisabatao.in","logo":{"@type":"ImageObject","url":"https://www.paisabatao.in/icon.svg","width":180,"height":60},"description":"Free Indian financial calculators ..."}
```
It is **not enough for a knowledge graph**:
- There is no `sameAs`, which is the main entity-reconciliation signal. Add it once social profiles exist.
- There is no `founder` (Person), `foundingDate`, `contactPoint` (email, `contactType: "customer support"`, `areaServed: "IN"`), `address`/`areaServed`, or `alternateName: "Paisa Batao"`.
- The logo is an **SVG with a 180x60 declared size**. Google requires a raster logo (PNG/JPG, at least 112x112). Use a square PNG.
- WebApplication nodes lack `dateModified`, `inLanguage: "en-IN"`, `isAccessibleForFree`, `featureList`, and `publisher: {"@id": "#org"}`. They currently repeat an inline creator instead of referencing `#org`.
- There is **no BreadcrumbList schema** and no `Person` schema. Blog posts need `author` and `reviewedBy` as `Person` with `jobTitle` and `sameAs` (LinkedIn, ICAI listing).
- FAQPage markup is present and matches the visible text. Keep it for AI extraction, even though Google shows FAQ rich results only for gov/health sites.

## 9. Platform Scores

| Platform | Score | Change | Driver |
|---|---|---|---|
| Google AI Overviews / AI Mode | 50 | 0 | Googlebot renders JS, so the H1 fix gains little here. YMYL E-E-A-T and the errors are the limits |
| ChatGPT Search | 44 | +4 | OAI-SearchBot now sees H1s on 9 of 14 tools. Brand footprint is near zero |
| Perplexity | 53 | +3 | Rewards SSR tables and formulas. Hurt by the missing source links and lead answers |
| Bing Copilot | 52 | +2 | Bing-verified. Use IndexNow for the 13 unindexed URLs |
| Claude search | 48 | +3 | Claude-SearchBot is allowed and does not run JS. Benefits from the SSR H1s |

## 10. Top 5 Highest-Impact Changes

| # | Change | Impact | Effort |
|---|---|---|---|
| 1 | **Fix the remaining numeric and factual errors**: the EMI month-120 split and car/home per-lakh ranges; the home-loan ₹44,115 → ₹44,186 EMI and other ₹50L figures; the PPF worked-example table; the stale PPF "Q1 2026-27" label; 80EEA; the GST registration wording; the "4-slab" wording. Add a unit test that recomputes every hard-coded example from `lib` functions so this cannot recur | Critical (YMYL trust; stops AI quoting wrong numbers) | 2-3 h |
| 2 | **SSR the H1 and a 40-60 word lead answer** on SIP and the 4 loan-specific EMI pages, using the `showH1={false}` pattern. Add lead answer blocks to EMI, GST, PPF, and income tax. Change the invoice-preview `<h1>` to a `<p>` | High (non-JS AI crawlers, and likely helps the "Discovered" URLs) | 1-2 h |
| 3 | **Named author and expert reviewer**: founder/team on `/about`, a "Reviewed by CA [name], ICAI no." line and a visible "Last reviewed" date on each tool and post, `Person` schema with `reviewedBy`, and a `/methodology` page listing CBIC, CBDT, NSI, and RBI sources. Add inline source links and as-of dates under each table | High (AIO eligibility for YMYL) | 1-2 days, needs a real reviewer |
| 4 | **Entity footprint and schema**: create a YouTube channel (short "how to calculate GST/EMI/tax" videos) and LinkedIn/X profiles. Add `sameAs`, `founder`, `contactPoint`, `alternateName`, and a PNG logo to Organization. Add BreadcrumbList. Take part genuinely in Indian personal-finance subreddits. Create a Wikidata item once independent sources exist | High (brand mentions are the strongest AI-citation correlate) | Schema: 1 h. Off-site work is ongoing |
| 5 | **Upgrade llms.txt**: spec format (summary blockquote, `[title](url): description` links, `## Optional`), add the 3% GST rate, actual Budget 2026 / Income-tax Act 2025 facts, old-regime slabs, standard deduction, a sources list, and a "Last updated" date. Optionally add `llms-full.txt`. Rename the `/blog/new-vs-old-tax-regime-2025` slug with a 301 | Medium-low | 1 h |

Lower priority: images or charts with alt text and SSR text summaries (Multi-Modal 25/100: 0 content images, and charts are CSR-only); move the navigation H2s below the explainer on `/emi-calculator`; question-form headings; optional training-bot opt-out; RSL `license.xml`. The 404 page now emits two `noindex` robots metas and no canonical. That is acceptable, but de-duplicate it.

---

## Structured findings (audit-data.json, category: AI Search Readiness)

```json
{
  "category": "AI Search Readiness",
  "audit_date": "2026-12-08",
  "score": 55,
  "previous_score": 52,
  "dimensions": {"citability": 64, "structural_readability": 66, "multimodal": 25, "authority_brand": 30, "technical_accessibility": 78},
  "platform_scores": {"google_aio": 50, "chatgpt_search": 44, "perplexity": 53, "bing_copilot": 52, "claude_search": 48},
  "llms_txt": {"status": "present", "http": 200, "matches_repo": true, "spec_compliant": false, "lists_all_tools": true, "missing": ["GST 3% special rate", "Budget 2026 facts", "old regime slabs", "sources", "last-updated date"]},
  "llms_full_txt": "missing",
  "rsl_license": "missing",
  "crawlers": {"OAI-SearchBot": "allowed", "GPTBot": "allowed", "Claude-SearchBot": "allowed", "ClaudeBot": "allowed", "PerplexityBot": "allowed", "Bingbot": "allowed", "Googlebot": "allowed", "Google-Extended": "allowed", "Applebot-Extended": "allowed", "CCBot": "allowed"},
  "ssr_h1": {
    "pass": ["/", "/about", "/emi-calculator", "/gst-calculator", "/income-tax-calculator", "/ppf-calculator", "/fd-calculator", "/hra-calculator", "/salary-calculator", "/blog/*"],
    "fail_no_h1": ["/sip-calculator", "/home-loan-emi-calculator", "/car-loan-emi-calculator", "/personal-loan-emi-calculator", "/education-loan-emi-calculator"],
    "duplicate_h1": ["/gst-invoice-generator"]
  },
  "findings": [
    {"id": "GEO-C2", "severity": "critical", "title": "Numeric/factual errors on YMYL pages (EMI month-120 split, per-lakh ranges, home-loan 8.75% EMI 44,115 vs 44,186, 30yr EMI, 15v20 saving, PPF worked-example table, 80EEA, stale PPF quarter, GST registration wording)", "pages": ["/emi-calculator", "/home-loan-emi-calculator", "/ppf-calculator", "/gst-calculator"], "status": "partially fixed"},
    {"id": "GEO-T1", "severity": "high", "title": "H1 client-only on SIP and 4 loan-specific EMI pages (useSearchParams bailout; Suspense without SSR H1)", "files": ["app/sip-calculator/SIPCalculatorClient.tsx:30,94", "app/home-loan-emi-calculator/page.tsx:44", "app/car-loan-emi-calculator/page.tsx:44", "app/personal-loan-emi-calculator/page.tsx:44", "app/education-loan-emi-calculator/page.tsx:44"], "status": "fixed on EMI+GST only"},
    {"id": "GEO-T2", "severity": "low", "title": "Duplicate H1 on GST invoice generator (invoice preview seller name)", "files": ["app/gst-invoice-generator/GSTInvoiceClient.tsx:89"]},
    {"id": "GEO-A1", "severity": "high", "title": "No named author/reviewer, methodology page, or visible last-reviewed date; Article author is Organization", "pages": ["sitewide"]},
    {"id": "GEO-C1", "severity": "high", "title": "No 40-60 word lead answer under H1; inline source links missing on EMI/SIP/income-tax tables", "pages": ["calculators"]},
    {"id": "GEO-B1", "severity": "high", "title": "No Wikipedia/Wikidata entity, no YouTube/social profiles, no sameAs", "pages": ["offsite"]},
    {"id": "GEO-S1", "severity": "medium", "title": "Organization schema lacks sameAs/founder/contactPoint/alternateName; SVG logo; no BreadcrumbList; WebApplication lacks dateModified/publisher ref"},
    {"id": "GEO-L1", "severity": "low", "title": "llms.txt present but not spec-formatted; missing 3% GST rate, Budget 2026 facts, sources, last-updated", "status": "improved (was 404)"},
    {"id": "GEO-M1", "severity": "medium", "title": "No content images/video; charts CSR-only"}
  ]
}
```
