# Content Quality and E-E-A-T Audit: www.paisabatao.in

- **Audit date:** 2026-12-08 (supersedes the 2026-11-14 version of this file)
- **Trigger:** GSC "Discovered - currently not indexed" for 13 URLs (report dated 2026-12-08)
- **Framework:** Google Search Quality Rater Guidelines (11 Sep 2025), YMYL finance standard
- **Method:** Source review of `app/**/page.tsx`, client components, `lib/blog/articles.ts`, `lib/calculators/*`, `workers/income-tax.ts`. Live fetch of 25 URLs with `render_page.py --mode never` (no SPA shell), `<main>` text extraction, 5-word-shingle Jaccard similarity, inbound internal-link count, `metadata_template.py` over 25 URLs, and independent recomputation of every worked example.

---

## Scores

| Metric | Score | 2026-11-14 |
|---|---|---|
| **E-E-A-T (weighted)** | **24 / 100** | 27 |
| Content Quality (overall) | 45 / 100 | 48 |
| AI Citation Readiness | 45 / 100 | 50 |
| Templated metadata risk | Low (`templated_ratio` 0.0, no shared CTA) | Low |

| Factor | Weight | Score | Weighted | Main reason |
|---|---|---|---|---|
| Experience | 20% | 15 | 3.0 | No first-hand signals anywhere. Unsourced statistics in the SIP post |
| Expertise | 25% | 32 | 8.0 | Good formulas and tables, but new high-severity errors found (salary example, tax engine, FD TDS, GST for freelancers). No named author or reviewer |
| Authoritativeness | 25% | 15 | 3.75 | No people, no `sameAs`, no external recognition, sources unlinked |
| Trustworthiness | 30% | 30 | 9.0 | /contact canonicalises to the homepage, personal Gmail, publish dates still earlier than the codebase, privacy policy contradicts the contact form |
| **Total** | | | **23.75** | |

**Fixed since 14 Nov:** GST slab table (insurance, restaurants, 56th Council dates, composition limit), income-tax FAQ break-even, EMI "0.5% saves ₹2.26L".
**Still open from 14 Nov:** PPF table, EMI month-120 split, car-loan EMI range, backdated blog dates, /contact canonical, About page, authors, /disclaimer, Income Tax body section, doubled brand in titles, stale home-loan rate context.

---

## 0. What the GSC status means, and what content can and cannot explain

"Discovered - currently not indexed" means Googlebot knows the URL but **has not fetched it**. Google has not read these 13 pages, so their own word count cannot be the direct cause. What does apply:

1. **Site-level quality and crawl demand.** For a small, young YMYL site, Google sets crawl priority from what it has already seen: the homepage, indexed calculators, indexed posts. Those pages have thin trust content and verifiable YMYL errors (Section 4). That lowers the value Google expects from crawling more URLs on the same host. **Content is a contributing factor here. It is not the whole cause.**
2. **No on-page factor separates indexed URLs from un-indexed ones.** The data below shows indexed and un-indexed pages are built the same way.
3. **Link signals are uniformly weak.** Every blog post gets exactly 2 in-body internal links (the /blog listing plus one calculator). /ppf-vs-elss gets 3. Posts do not link to each other. /about, /contact, /privacy-policy and /terms-of-use are linked **only from the footer**. FD, Salary and GST Invoice get in-body links only from / and /about.
4. **/contact is self-de-indexing.** It is a `"use client"` page with no metadata export, so it inherits the root layout's `alternates.canonical: "https://www.paisabatao.in/"` and the homepage `<title>`. Live HTML confirms `canonical=https://www.paisabatao.in`. Once Google crawls it, it will be classed as a duplicate of `/`. **Fix:** add `app/contact/layout.tsx` with its own `title`, `description` and `canonical`. Also remove the default canonical from `app/layout.tsx`, so any future page without metadata does not silently canonicalise to the homepage.

---

## 1. Thin content: word counts for the 13 un-indexed URLs

"Main" means text inside `<main>`, including calculator UI labels. "Prose" is the estimated explanatory text only.

| URL | Main words | Prose (est.) | Floor | Verdict |
|---|---|---|---|---|
| /about | 272 | ~230 | n/a (trust page) | Thin on trust content. See Section 3 |
| /contact | 88 | ~60 | n/a | 68% of the page is nav/footer boilerplate. The canonical bug is the bigger problem |
| /privacy-policy | 348 | 348 | n/a | Adequate length, inaccurate content (Section 7) |
| /terms-of-use | 395 | 395 | n/a | Adequate |
| /fd-calculator | 776 | ~560 | 800 | Substantive, with formula, worked example, 3 tables and tips. Factual errors (Section 4) |
| /salary-calculator | 778 | ~600 | 800 | Substantive, but the worked example is wrong (Section 4) |
| /gst-invoice-generator | 570 | **~250** | 800 | **Thin.** About 320 of the 570 words are form UI: two 30-state dropdowns and a blank invoice preview. Explanatory content is 5 FAQs only |
| /blog/gst-for-freelancers | 486 | 486 | 1,500 | Thin for YMYL. **Contains 2 legal errors** |
| /blog/home-loan-emi-tips | 543 | 543 | 1,500 | Thin. Rate context is stale |
| /blog/how-to-file-itr-fy-2025-26 | 1,236 | 1,236 | 1,500 | Near floor. Contradicts the sibling ITR post |
| /blog/hra-exemption-guide | 515 | 515 | 1,500 | Thin. Contradicts /hra-calculator on metro cities |
| /blog/itr-filing-last-date-2026 | 1,126 | 1,126 | 1,500 | Near floor. Misattributes two law changes |
| /blog/ppf-vs-elss | 529 | 529 | 1,500 | Thin, but accurate |

For comparison: homepage 240 (thin), /income-tax-calculator 661 (about 420 prose), /emi-calculator 641, /sip-calculator 658, /gst-calculator 684, /hra-calculator 774, /ppf-calculator 701.

## 2. Indexed vs un-indexed blog posts: no content difference

| Post | Status | Words | Internal body links in | Published (as shown) | Sources / tables / author |
|---|---|---|---|---|---|
| which-itr-form-to-file-ay-2026-27 | Indexed | 1,224 | 2 | 2026-04-27 | None / none / none |
| new-vs-old-tax-regime-2025 | Indexed | 562 | 2 | 2025-03-01 | None / none / none |
| sip-vs-lumpsum | Indexed | 519 | 2 | 2025-01-20 | None / none / none |
| how-to-file-itr-fy-2025-26 | Not indexed | 1,236 | 2 | 2026-04-24 | None / none / none |
| itr-filing-last-date-2026 | Not indexed | 1,126 | 2 | 2026-04-23 | None / none / none |
| home-loan-emi-tips | Not indexed | 543 | 2 | 2025-02-14 | None / none / none |
| hra-exemption-guide | Not indexed | 515 | 2 | 2025-01-10 | None / none / none |
| gst-for-freelancers | Not indexed | 486 | 2 | 2025-02-28 | None / none / none |
| ppf-vs-elss | Not indexed | 529 | 3 | 2025-03-10 | None / none / none |

**Conclusion:** Length, template, link count and publish date do not predict index status. The two longest un-indexed posts (1,236 and 1,126 words) are longer than two of the indexed ones. Which posts got crawled is most likely down to discovery order and the crawl budget Google gives the host. To change that, raise **site-wide** quality and trust and add more internal links. Padding individual posts will not do it.

What all 9 posts have in common, and the QRG penalises for YMYL:
- No author, no reviewer, `Article.author` points to the Organization.
- No linked primary sources (CBDT, CBIC, RBI, NSI, AMFI).
- No tables and no worked computation, except one HRA example.
- **Backdated publish dates.** The repo's first commit is 2026-04-07 (`git log`), but 6 posts claim to be published Jan to Mar 2025, 13 to 15 months before the code existed. All 6 also carry the same `updatedAt: 2026-04-20`. The QRG treats misleading page dates as deceptive.
- No "related articles" block, so posts are dead ends for crawlers.

## 3. About page (/about): generic, and says nothing about who publishes the site

Content (272 words): a hero ("Free Financial Calculators Built for Every Indian"), "Why We Built PaisaBatao" (two paragraphs about competitors being outdated), three principle cards (Always Free / Always Accurate / Privacy First), a list of 9 calculators, and a disclaimer.

**It answers "what is this product" but not "who is responsible for this YMYL advice."** That second question is the one the QRG asks raters to answer for finance sites.

| Missing | Why it matters |
|---|---|
| Any human name (founder, writer, reviewer) | Raters cannot assess expertise. The page reads like a template |
| Credentials (CA/ICAI number, SEBI RIA, finance background) | Needed for YMYL Expertise |
| Legal entity, city, founding date | Trust and accountability |
| Editorial / review process with names and cadence | "Reviewed against CBDT guidelines" is unverifiable. CBDT also has no role in GST, PPF, FD or SIP |
| Corrections policy | The site claims "Always Accurate", yet Section 4 lists 18 errors |
| How the site makes money | Says "No ads cluttering your results", but git history shows an Ads review in progress (`AdPopup disabled for Ads review`) |

Other issues: the title renders as "About PaisaBatao — ... | PaisaBatao" (brand twice), there is a nested `<main>` inside the layout `<main>`, and the page has no `AboutPage`/`Organization` schema with `founder`.

**Is it why Google deprioritises the whole site?** It is one input, not the mechanism. A thin About page on its own does not stop crawling. But together with no authors, a homepage of 240 words with unsupported claims ("Trusted by Indian taxpayers", "0s Load Time"), and factual errors, it makes Google value the site's YMYL content less, and that value is what sets crawl demand.

## 4. Factual accuracy (YMYL): all figures recomputed

### High severity

| # | Page | Claim | Correct | Source file |
|---|---|---|---|---|
| 1 | /salary-calculator worked example | ₹10L CTC → "tax roughly ₹25,500", "in-hand ₹57,000–58,000/month" | Cash gross ₹8,15,600 − ₹75,000 std ded. = taxable ₹7,40,600, which is under ₹12L, so **tax = ₹0** (87A). In-hand ≈ **₹63,767/month**. Professional tax and employee PF are **not deductible** under the new regime, but the text deducts them before computing tax | `app/salary-calculator/page.tsx:73` |
| 2 | /salary-calculator worked example | Components presented as a ₹10L CTC | Basic 4,00,000 + HRA 2,00,000 + Special 2,15,600 + Employer PF 48,000 + Gratuity 19,240 = **₹8,82,840**, not ₹10L | `page.tsx:66-70` |
| 3 | /salary-calculator | "New Regime better if deductions below ₹3–3.75 lakh"; "At ₹10L CTC crossover ≈ ₹2.5–3 lakh" | Obsolete pre-2025 rule. At ₹10L CTC the new regime tax is ₹0, so the old regime cannot win. This contradicts the site's own income-tax FAQ. It is the same error the 14 Nov audit flagged, which was fixed on one page and left on this one | `page.tsx:83-85` |
| 4 | /income-tax-calculator (engine) | New regime: `if (ti <= 1200000) return 0;` then full slab tax | **No 87A marginal relief.** For taxable income of ₹12,00,001–₹12,70,588 (salaried gross about ₹12.75L–₹13.46L), tax may not exceed the amount above ₹12L. Example: taxable ₹12.1L → site shows **₹63,960**, correct is **₹10,400**. This is a common salary band | `workers/income-tax.ts:99`, `IncomeTaxClient.tsx:82` |
| 5 | /fd-calculator (FAQ x2, example note, UI label, engine) | TDS threshold ₹40,000 (₹50,000 seniors) | **₹50,000 (₹1,00,000 seniors)** for bank/PO interest from 1 Apr 2025 (Finance Act 2025). The engine also applies the threshold to **total interest over the whole tenure** instead of per financial year | `page.tsx:8,10,87`; `FDCalculatorClient.tsx:96`; `lib/calculators/fd.ts:47` |
| 6 | /blog/gst-for-freelancers | "If you provide services to clients outside India (exports), you must register" | Wrong. Export of services is an inter-state supply, and inter-state service suppliers below ₹20L are exempt from compulsory registration (Notif. 10/2017-IT). Also omits the LUT requirement for zero-rating | `articles.ts:550` |
| 7 | /blog/gst-for-freelancers | "Supply through e-commerce operators (like Upwork, Fiverr): registration mandatory irrespective of turnover" | Wrong for services. Service suppliers through an ECO below threshold are exempt (Notif. 65/2017-CT). Upwork and Fiverr clients are mostly overseas, so the work is export anyway | `articles.ts:555` |
| 8 | /ppf-calculator table (still open) | Y5 ₹61,500 / ₹9,02,975; Y10 ₹1,15,900 / ₹21,27,448; Y15 interest ₹1,91,250 | Y5 **₹61,368 / ₹9,25,701**; Y10 **₹1,47,842 / ₹22,30,124**; Y15 interest **₹2,69,695**. The widget on the same page is correct | `app/ppf-calculator/page.tsx:69-71` |
| 9 | /hra-calculator vs /blog/hra-exemption-guide | Calculator: 8 metros "as per Budget 2026". Blog: 4 metros (Delhi, Mumbai, Kolkata, Chennai) | **The two pages contradict each other.** A reviewer must confirm the FY 2026-27 rule against the notified Income-tax Rules, 2026. As I understand it, the expansion to 8 cities came through the Rules, not the Budget. Then date-scope both pages ("FY 2025-26: 4 cities; FY 2026-27: 8 cities") | `hra-calculator/page.tsx:9,108`; `articles.ts:608,612` |

### Medium severity

| # | Page | Issue |
|---|---|---|
| 10 | ITR posts (contradiction) | /how-to-file says ITR-1 "cannot be used if you have capital gains" and ITR-4 turnover is "up to ₹2 crore". /which-itr-form says ITR-1 allows LTCG 112A up to ₹1.25L and 44AD is ₹3 crore. Two posts on the same site give conflicting answers |
| 11 | /blog/which-itr-form | 44AD ₹3 cr and 44ADA ₹75L are labelled "New for AY 2026-27". They took effect from FY 2023-24 (Budget 2023). LTCG-in-ITR-1 started with AY 2025-26 |
| 12 | /blog/itr-filing-last-date-2026 | ITR-U 48-month window is credited to "Budget 2026". It came in Finance Act 2025 |
| 13 | /blog/itr-filing-last-date-2026 | Late fee cited as "Income Tax Act 2025, Section 428, replacing 234F" for FY 2025-26 returns. That contradicts the sibling post, which says the 1961 Act applies to FY 2025-26. Use s.234F. The amounts (₹1,000 / ₹5,000) are correct |
| 14 | /blog/itr-filing-last-date-2026, /which-itr-form | ITR-3/4 non-audit due date "31 Aug 2026 (Budget 2026)" and "two house properties in ITR-1 (new)". **Verify against the notified ITR forms and Finance Act 2026** and link the source |
| 15 | /emi-calculator (still open) | Month 120: Interest ₹13,470 / Principal ₹12,565 should be **₹14,952 / ₹11,083**. Car-loan EMI per ₹1L "₹1,545–1,650" should be **₹1,584–1,686** (8.5–10.5%, 7 yrs) |
| 16 | /blog/home-loan-emi-tips (still open) | "Repo hikes 2022–2024 pushing rates to 9–9.5%". The hikes ended Feb 2023 and RBI cut rates through 2025. The post is stamped "Updated 20 Apr 2026" but ignores the cuts |
| 17 | /fd-calculator | Bank rate table "as of April 2026" (SBI 6.80%, Axis 7.10% at 1 yr) looks like 2024 pricing, before the 2025 repo cuts. Check against bank sites and add links. The worked example is slightly off: Y1 interest ₹37,248 (not ₹37,275), maturity **₹6,20,273** (not ₹6,20,368) |

### Low severity
- /gst-invoice-generator footer prints "Generated with **PaisaBatao.com**". The domain is .in (`GSTInvoiceClient.tsx:234`).
- /blog/sip-vs-lumpsum has unsourced statistics ("outperformed SIPs in 80% of cases", "AMFI data shows ... rarely < 10%"). Unverifiable precise figures are a common sign of AI-generated content. Cite them or remove them.
- /salary-calculator FAQ: "PF ... beyond ₹15,000 contribution is optional" is imprecise (it is about excluded employees at joining).
- /blog/gst-for-freelancers: "GSTR-3B monthly" ignores the QRMP quarterly option.

### Verified correct
New-regime slabs FY 2026-27 (0/4/8/12/16/20/24L), 87A ₹12L (new) and ₹12,500 up to ₹5L (old), standard deduction ₹75k/₹50k, cess 4%, PPF 7.1% (unchanged since Apr 2020; confirm the current quarter on NSI before each quarter), ELSS LTCG 12.5% above ₹1.25L, 80C ₹1.5L / ₹46,800 saving, GST 2.0 slabs and 56th Council dates (now fixed), composition ₹50L services (now fixed), DICGC ₹5L, s.234F amounts, SIP ₹23.2L example, HRA ₹14,000 example, EMI ₹26,035, home-loan tip figures, e-invoicing ₹5 cr.

## 5. Calculator pages: FD, Salary and GST Invoice vs EMI, SIP and GST

| Page | Prose | Formula | Worked example | Tables | FAQs | Sources line | Related guide link |
|---|---|---|---|---|---|---|---|
| EMI | ~450 | Yes | Yes (errors) | Yes | Yes | No | Yes |
| SIP | ~470 | Yes | Yes | Yes | Yes | Yes | Yes |
| GST | ~500 | Yes | Yes | Yes | Yes | Yes | Yes |
| **FD** | ~560 | Yes | Yes (minor error) | 3 | 5 | Yes | Yes |
| **Salary** | ~600 | No | Yes (**wrong**) | No | 5 | No | Yes |
| **GST Invoice** | **~250** | n/a | **No** | **No** | 5 | **No** | **No** |
| **Income Tax** | ~420 | **No** | **No** | Slab ref only | 7 | **No** | Yes |

- **FD and Salary are not thinner** than the probably-indexed EMI/SIP/GST pages. Their problem is accuracy.
- **GST Invoice is the thinnest tool page.** Add 400–600 words: a mandatory-fields checklist with a rule reference (CGST Rule 46), an intra- vs inter-state example (CGST+SGST vs IGST on ₹50,000 at 18%), HSN/SAC digit rules by turnover, a tax invoice vs bill of supply table, e-invoice/IRN thresholds, and a link to /blog/gst-for-freelancers once corrected.

## 6. Income Tax calculator: missing the 500-word body section

Confirmed. `app/income-tax-calculator/page.tsx` renders only `LastUpdatedBadge`, the widget (slab reference inside), 7 FAQs and 3 guide links. It has **no** body `<section>`, unlike FD, Salary, HRA, PPF, SIP, GST and EMI. This is the site's highest-stakes YMYL page. Add:
1. How tax is computed: gross → standard deduction → slabs → 87A → **marginal relief** → surcharge → cess.
2. Worked examples under both regimes at ₹10L, ₹15L and ₹25L, with the full arithmetic.
3. An income-banded break-even table (₹15L ≈ ₹5.4L deductions, ₹20L ≈ ₹7L, and so on).
4. Senior-citizen limits (old regime ₹3L / ₹5L), the surcharge table, and new-regime surcharge capped at 25%.
5. Income-tax Act 2025 section mapping ("Sec 80C, now Sec XX"), checked by a named CA.
6. Linked sources (incometax.gov.in, Finance Act 2026).
Fix engine error #4 **before** publishing the example, or the example will disagree with the widget.

## 7. Duplicate and boilerplate content

- **Near-duplicates: none.** The highest 5-gram Jaccard similarity across 25 pages is 0.029 (privacy ~ terms). Tax blog ~ income-tax calculator is 0.021. Calculators are all ≤ 0.019.
- **Boilerplate ratio** (nav + footer share of page text): /contact 68%, /home 44%, /about 42%, legal pages 33–35%, calculators 20–26%. High on the trust pages because their main content is short.
- **Metadata templating** (`metadata_template.py`, 25 URLs): `site_risk` **low**, `templated_ratio` **0.0**, `shared_cta_phrases` **none**. Secondary: `brand_suffix_in_description` on /blog and /terms-of-use.
- **Doubled brand in titles:** "Privacy Policy | PaisaBatao | PaisaBatao", "Terms of Use | PaisaBatao | PaisaBatao", "Financial Insights & Articles | PaisaBatao | PaisaBatao", "About PaisaBatao — ... | PaisaBatao". Drop "| PaisaBatao" from the page-level titles, because the layout template adds it.
- **Content conflicts are a bigger problem than duplication:** HRA metros (#9), ITR form rules (#10), regime break-even (#3). Raters read contradictory YMYL advice on the same site as low trust.

## 8. Trust pages

- **Privacy policy** says "We do not collect: your name, email address", but /contact requires name and email and sends them to a third party (web3forms.com), which is not disclosed. It calls GA data "anonymised ... cannot identify you", which overstates GA4. It says no advertising cookies, which must change before Ads goes live. The contact email in the policy (hello@paisabatao.in) differs from the one on /contact (a personal Gmail address).
- **/disclaimer** is still missing. The disclaimer shows only as a session modal (`DisclaimerModal`, a full-screen overlay on first visit) and on /about and /terms. Put a static disclaimer and "last verified" box in the page body instead.
- **No publisher identity** anywhere: no entity, address, GSTIN or grievance contact.

## 9. AI citation readiness: 45/100

Strengths: FAQPage and WebApplication schema, question-shaped headings, plain-text formulas, HTML tables, dated source lines on 4 calculators.
Weaknesses: sources are unlinked; internal contradictions (an AI system checking agreement between sources will see them); no `Person`/`reviewedBy`; blog posts have no tables or data blocks; the Income Tax page, the page most likely to be cited, has no worked example.

---

## Prioritised recommendations

### P0: this week (accuracy and indexability blockers)
1. **Fix /contact canonical and title:** add `app/contact/layout.tsx` with metadata, and remove the default `alternates.canonical` from `app/layout.tsx`.
2. **Fix the tax engine:** add 87A marginal relief to `workers/income-tax.ts` and the client fallback, and test at taxable ₹12.1L (expected ₹10,400).
3. **Rewrite the salary worked example and rule of thumb** (#1–3).
4. **FD TDS:** change to ₹50k / ₹1L in 5 places, and compute TDS per FY in `lib/calculators/fd.ts`.
5. **Correct /blog/gst-for-freelancers** (#6, #7) and add LUT guidance.
6. **Resolve the HRA metro contradiction** (#9) after verification.
7. **Regenerate the PPF and EMI example tables from the calculator engines** (#8, #15) so they cannot drift.
8. **Use real publish dates** (none earlier than April 2026) and only change `updatedAt` when content actually changes.

### P1: within 30 days (E-E-A-T, raises site-level crawl demand)
9. Name a real author and a **named credentialed reviewer** (CA with ICAI number, or SEBI RIA). Show "Written by / Reviewed by / Last verified" on every calculator and post. Add `Person` schema with `reviewedBy`.
10. Rebuild /about as a publisher page: people, entity, city, editorial process, corrections policy, how the site makes money. Add a /disclaimer page.
11. Add the Income Tax body section (Section 6) and the GST Invoice body section (Section 5).
12. Align the privacy policy with what the site actually does (contact form, web3forms, GA4, upcoming ads) and use one domain email everywhere.
13. Reconcile the two ITR posts (#10–14) and link CBDT notifications.

### P2: within 60–90 days
14. Add a "Related articles" block to `app/blog/[slug]/page.tsx` and contextual in-body links from the homepage and calculators to /about and the blog posts.
15. Expand the 5-tip, HRA, PPF-ELSS and GST-freelancer posts to 1,200–1,800 words, each with a worked computation, a table and 3+ linked primary sources.
16. Homepage: add 300+ words on methodology and the people behind the site, and remove the "Trusted by" and "0s Load Time" claims.
17. Fix the doubled brand in titles and the "PaisaBatao.com" footer on invoices.

**Projected E-E-A-T after P0+P1:** about 55–62.

---

## Structured findings (audit-data.json, category "Content Quality")

```json
{
  "category": "Content Quality",
  "audit_date": "2026-12-08",
  "scores": {
    "content_quality": 45,
    "eeat_total": 24,
    "eeat": {"experience": 15, "expertise": 32, "authoritativeness": 15, "trustworthiness": 30},
    "ai_citation_readiness": 45
  },
  "metadata_template": {"site_risk": "low", "templated_ratio": 0.0, "shared_cta_phrases": {}, "pages_checked": 25},
  "word_counts_main": {
    "/": 240, "/about": 272, "/contact": 88, "/privacy-policy": 348, "/terms-of-use": 395,
    "/fd-calculator": 776, "/salary-calculator": 778, "/gst-invoice-generator": 570, "/income-tax-calculator": 661,
    "/emi-calculator": 641, "/sip-calculator": 658, "/gst-calculator": 684, "/hra-calculator": 774, "/ppf-calculator": 701,
    "/blog/gst-for-freelancers": 486, "/blog/home-loan-emi-tips": 543, "/blog/how-to-file-itr-fy-2025-26": 1236,
    "/blog/hra-exemption-guide": 515, "/blog/itr-filing-last-date-2026": 1126, "/blog/ppf-vs-elss": 529,
    "/blog/which-itr-form-to-file-ay-2026-27": 1224, "/blog/new-vs-old-tax-regime-2025": 562, "/blog/sip-vs-lumpsum": 519
  },
  "findings": [
    {"id": "contact-canonical-homepage", "severity": "critical", "pages": ["/contact"], "detail": "'use client' page without metadata inherits root canonical https://www.paisabatao.in/ and homepage title"},
    {"id": "no-named-authors", "severity": "critical", "pages": ["all"], "detail": "No human author/reviewer; Article.author is Organization"},
    {"id": "backdated-publish-dates", "severity": "critical", "pages": ["/blog/*"], "detail": "6/9 posts dated Jan-Mar 2025; repo first commit 2026-04-07; bulk updatedAt 2026-04-20"},
    {"id": "tax-engine-no-marginal-relief", "severity": "high", "pages": ["/income-tax-calculator"], "detail": "New regime lacks 87A marginal relief; taxable 12.1L shows 63,960 vs correct 10,400"},
    {"id": "salary-example-wrong", "severity": "high", "pages": ["/salary-calculator"], "detail": "Tax 25,500 should be 0; in-hand ~63,767 not 57-58k; components sum 8.83L not 10L; obsolete 3-3.75L rule"},
    {"id": "fd-tds-threshold-outdated", "severity": "high", "pages": ["/fd-calculator"], "detail": "40k/50k should be 50k/1L since FY 2025-26; engine applies threshold to total tenure interest"},
    {"id": "gst-freelancer-registration-errors", "severity": "high", "pages": ["/blog/gst-for-freelancers"], "detail": "Exports and ECO services wrongly stated as mandatory registration; LUT omitted"},
    {"id": "ppf-table-wrong", "severity": "high", "pages": ["/ppf-calculator"], "detail": "Y5/Y10/Y15 rows wrong; unchanged since 2026-11-14"},
    {"id": "hra-metro-contradiction", "severity": "high", "pages": ["/hra-calculator", "/blog/hra-exemption-guide"], "detail": "8 metros vs 4 metros; verify Income-tax Rules 2026; 'Budget 2026' attribution doubtful"},
    {"id": "about-page-generic", "severity": "high", "pages": ["/about"], "detail": "No people, credentials, entity, editorial or corrections policy; 'No ads' claim conflicts with Ads plan"},
    {"id": "itr-posts-contradict", "severity": "medium", "pages": ["/blog/how-to-file-itr-fy-2025-26", "/blog/which-itr-form-to-file-ay-2026-27", "/blog/itr-filing-last-date-2026"], "detail": "ITR-1 CG and ITR-4 2cr vs 3cr conflict; 44AD/44ADA mislabeled new; ITR-U credited to Budget 2026; s.428 vs 234F"},
    {"id": "income-tax-calc-no-body", "severity": "medium", "pages": ["/income-tax-calculator"], "detail": "No formula/worked-example section unlike all other calculators"},
    {"id": "gst-invoice-thin", "severity": "medium", "pages": ["/gst-invoice-generator"], "detail": "~250 words prose; rest is form UI"},
    {"id": "emi-example-errors", "severity": "medium", "pages": ["/emi-calculator"], "detail": "Month-120 split and car-loan range wrong; unchanged"},
    {"id": "stale-rate-context", "severity": "medium", "pages": ["/blog/home-loan-emi-tips", "/fd-calculator"], "detail": "Ignores 2025 RBI cuts; FD bank table likely 2024 rates"},
    {"id": "privacy-policy-inconsistency", "severity": "medium", "pages": ["/privacy-policy", "/contact"], "detail": "Claims no name/email collected; web3forms undisclosed; Gmail vs domain email"},
    {"id": "weak-internal-linking", "severity": "medium", "pages": ["/blog/*", "/about", "/contact", "/privacy-policy", "/terms-of-use"], "detail": "Posts get 2 body links, no cross-linking; trust pages footer-only"},
    {"id": "blog-thin-ymyl", "severity": "medium", "pages": ["/blog/*"], "detail": "6/9 posts 486-562 words; none cite sources; index status not explained by length"},
    {"id": "disclaimer-missing", "severity": "medium", "pages": ["/disclaimer"], "detail": "Only session modal plus /about and /terms"},
    {"id": "duplicate-brand-in-title", "severity": "low", "pages": ["/blog", "/privacy-policy", "/terms-of-use", "/about"], "detail": "Brand appears twice"},
    {"id": "invoice-wrong-domain", "severity": "low", "pages": ["/gst-invoice-generator"], "detail": "'PaisaBatao.com' on generated invoices"},
    {"id": "near-duplicate-content", "severity": "none", "pages": ["all"], "detail": "Max 5-gram Jaccard 0.029"}
  ]
}
```
