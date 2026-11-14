# Semantic Topic Clustering & Content Architecture: paisabatao.in

**Audit date:** 2026-11-14
**Scope:** 13 calculator/tool URLs + 9 blog articles (source of truth: `app/` routes and `lib/blog/articles.ts`)
**Market:** Indian salaried individuals and small business owners
**Category:** Content Architecture

> **About the search volumes:** These are **estimated ranges**, not Keyword Planner exports. The web search tools available here do not return Google Ads or Semrush data. The only third-party figures surfaced were from seojuice.com (Jan 2026): "lumpsum calculator" ~165K, "swp calculator" ~450K. Those are unverified and may not be India-only. All other ranges are directional, based on SERP competitiveness (how many banks, AMCs and fintechs field dedicated pages) and on query patterns for Indian personal finance. Confidence is marked on each row. Check the top 10 in Google Keyword Planner (Location = India) before you commit resources.

---

## 0. Executive summary

| # | Finding | Severity |
|---|---|---|
| 1 | Blog articles have **no in-body contextual links**. Each article gets exactly one category-level calculator CTA (`articles.ts` L712-716), and articles never link to each other. | High |
| 2 | Two CTAs point to the wrong hub. `ppf-vs-elss` links to the **SIP** calculator, not `/ppf-calculator`. `home-loan-emi-tips` links to `/emi-calculator`, not `/home-loan-emi-calculator`. | High |
| 3 | The four loan sub-pages (home, car, personal, education) are **dead ends**. They have zero outbound links, not even back to `/emi-calculator`. Their only inbound contextual link comes from `/emi-calculator` (fewer than 3 incoming). | High |
| 4 | `/income-tax-calculator` links to 3 ITR articles but **not** to `new-vs-old-tax-regime-2025`, which is its closest topical match. | Medium |
| 5 | **No true cannibalization**. Every audited pair shares 0-3 top-10 URLs, below the 4+ threshold. There are 3 soft-overlap risks to manage (Section 4). | Low-Medium |
| 6 | Big gaps in **govt savings schemes** (RD, SSY, NPS, EPF), **mutual fund tools** (lumpsum, SWP, step-up), **tax reference content** (slabs FY 2026-27, 80C) and **GST rates after the GST 2.0 slab rationalisation**. | High (opportunity) |
| 7 | **E-E-A-T accuracy bug** in `/home-loan-emi-calculator`. ₹50L @ 8.75% / 20y is shown as ₹44,115; the correct figure is **₹44,186** (this appears 4 times). Bank of Baroda @ 8.40% is shown as ₹43,617; the correct figure is **₹43,075** (as shown, it is higher than SBI's 8.50% EMI, which is impossible). The 30y figure is shown as ₹39,345; the correct figure is **₹39,335**. Checked with the standard reducing-balance formula. | High (trust) |
| 8 | **Freshness/legal drift.** The Income-tax Act, 2025 took effect on 1 Apr 2026 ("tax year" terminology, renumbered sections, e.g. 80C reported as s.123). Slug `new-vs-old-tax-regime-2025` doesn't match its title "FY 2026-27". The ITR articles are off-season, but the **belated/revised return deadline (31 Dec 2026)** is a live November-December traffic window. | Medium |

---

## 1. Current content clusters (cluster map)

Hubs are the calculator pages. For a tools site, the calculator is the highest-intent, most-linked asset, so it acts as the hub. Articles act as informational spokes that feed it.

```
                         [paisabatao.in home]
     _____________________________|_______________________________________
    |               |                 |                  |                |
[C1 INCOME TAX]  [C2 SALARY]      [C3 LOANS/EMI]    [C4 INVEST/MF]   [C5 SAVINGS &   [C6 GST /
 hub: /income-    hub: /salary-    hub: /emi-        hub: /sip-        80C SCHEMES]    SMALL BIZ]
 tax-calculator   calculator       calculator        calculator        hub: /ppf-      hub: /gst-
  |- new-vs-old    |- /hra-calc     |- /home-loan-    |- sip-vs-        calculator      calculator
  |  -tax-regime   |- hra-exemption |   emi-calc      |  lumpsum        |- ppf-vs-elss  |- /gst-invoice-
  |- which-itr-    |   -guide       |- /car-loan-     |- [GAP lumpsum   |- /fd-calc     |   generator
  |  form          |- [GAP CTC to   |- /personal-     |   calc]         |- [GAP RD]     |- gst-for-
  |- how-to-file-  |   in-hand]     |- /education-    |- [GAP SWP]      |- [GAP SSY]    |   freelancers
  |  itr           |- [GAP EPF]     |- home-loan-emi- |- [GAP step-up]  |- [GAP NPS]    |- [GAP GST
  |- itr-last-date |- [GAP gratuity]|   tips          |                 |- [GAP 80C     |   rates 2026]
  |- [GAP slabs]   |                |- [GAP home loan |                 |   guide]      |- [GAP GST
  |- [GAP TDS]     |                |   tax benefit]  |                 |               |   registration]
```

### Cluster inventory (existing assets)

| Cluster | Hub (calculator) | Existing spokes | Health |
|---|---|---|---|
| C1 Income Tax & ITR | `/income-tax-calculator` | `new-vs-old-tax-regime-2025`, `which-itr-form-to-file-ay-2026-27`, `how-to-file-itr-fy-2025-26`, `itr-filing-last-date-2026` | Strongest cluster (4 spokes). Hub is missing its link to the regime article. Spokes are not interlinked. |
| C2 Salary & HRA | `/salary-calculator` | `/hra-calculator`, `hra-exemption-guide` | Thin. Salary calculator only links out to the regime article. No CTC/PF/gratuity content. |
| C3 Loans & EMI | `/emi-calculator` | `/home-loan-emi-calculator`, `/car-loan-emi-calculator`, `/personal-loan-emi-calculator`, `/education-loan-emi-calculator`, `home-loan-emi-tips` | Sub-pages are dead ends with only ~3 short content blocks each. Car, personal and education loans have no supporting articles. |
| C4 Mutual Funds / SIP | `/sip-calculator` | `sip-vs-lumpsum` | Under-built given SIP's very high search demand. |
| C5 Savings & 80C Schemes | `/ppf-calculator` | `/fd-calculator`, `ppf-vs-elss` | ppf-vs-elss CTA misroutes to the SIP calculator. FD has no supporting article. |
| C6 GST & Small Business | `/gst-calculator` | `/gst-invoice-generator`, `gst-for-freelancers` | The invoice generator is only linked from the homepage. This is the only cluster aimed at the small-business half of the audience, and it is barely built. |

**Why PPF, not FD, is the C5 hub:** FD likely has more search volume. But PPF bridges the tax-saving (80C/ELSS/NPS/SSY) and safe-savings (FD/RD) audiences, and it already receives the `ppf-vs-elss` link. If you want a pure volume hub, use FD and treat 80C content as a sub-cluster.

---

## 2. SERP overlap matrix (cannibalization validation)

These counts are shared organic URLs in the observed top results, checked live on 2026-11-14. Same-domain/different-URL results count as **0**. "Domain overlap" is noted for context.

| Keyword A | Keyword B | Shared URLs | Domain overlap | Verdict |
|---|---|---|---|---|
| how to file ITR online FY 2025-26 | which ITR form to file AY 2026-27 | 0 | cleartax, taxbuddy, taxguru | Separate posts, interlink |
| how to file ITR online FY 2025-26 | ITR filing last date 2026 | 0 | cleartax | Separate, interlink |
| which ITR form to file | ITR filing last date 2026 | 0 | cleartax, qwikfilings, taxheal | Separate, interlink |
| new vs old tax regime | income tax calculator FY 2025-26 | 0 | factohr, cleartax, angelone, patronaccounting | Separate (article vs tool), strong interlink |
| HRA calculator | HRA exemption calculation rules | **2-3** (factohr HRA calc, petpooja HRA calc, finnovate HRA calc) | ~6 | **Interlink tier.** The "rules" SERP is calculator-heavy (soft risk, see 4.2) |
| EMI calculator | home loan EMI calculator | 0 | adityabirla/personalfn variants | Separate URLs justified |
| SIP calculator | SIP vs lumpsum | 0 | 5paisa, groww, valueresearch | Separate |
| salary calculator in hand CTC | income tax calculator | 0 | petpooja, patronaccounting, stockcalc | Separate |

**Methodology note:** Under the 4+ overlap = same-cluster rule, *none* of these pairs qualifies as a SERP-merge cluster. That is the expected (and healthy) result for a site that pairs transactional calculators with informational articles. The clusters above are **topical / link-architecture clusters**, not merge candidates. No page needs to be consolidated.

---

## 3. Topic gaps (missing high-volume Indian finance topics)

| Gap area | Missing assets | Why it matters for this audience |
|---|---|---|
| Govt savings schemes | RD, Sukanya Samriddhi (SSY), NPS, EPF calculators | Core salaried and family-saver queries. All are dominated by calculator SERPs, which is a format the site already ships. |
| Mutual fund tools | Lumpsum, SWP, Step-up SIP calculators | Natural extensions of `/sip-calculator`. Can reuse its compounding logic. |
| Tax reference | Income tax slabs FY 2026-27, 80C deductions list, TDS rates chart, Form 16 guide, Income-tax Act 2025 changes | High-volume, recurring, seasonal tax queries. The new Act creates a fresh-content window. |
| Salary/HR | CTC to in-hand guide, gratuity calculator (new Labour Codes) | Labour Codes in force since 21 Nov 2025 (rules notified 8 May 2026) are changing gratuity and wage structure, so the topic is trending. |
| GST / small business | GST rates list 2026 (post-rationalisation), GST registration process, GST return due dates | The only small-business cluster. It currently has one article. |
| Loans | Home loan tax benefit (s.24b/80C), prepayment calculator, home loan eligibility calculator | Turns the 4 dead-end loan sub-pages into a real cluster. |

---

## 4. Content cannibalization risks

| ID | Pages | Risk | Evidence | Fix |
|---|---|---|---|---|
| 4.1 | `/blog/new-vs-old-tax-regime-2025` vs `/income-tax-calculator` vs future "income tax slab FY 2026-27" | **Medium (future)** | 0 shared URLs today. But the calculator is meta-titled "Old vs New" in many competitor SERPs, and a slabs article will also discuss regimes. The slug year "2025" conflicts with the title "FY 2026-27". | Calculator owns "income tax calculator" plus "old vs new regime calculator". The article owns "new vs old tax regime which is better". The slabs article owns "income tax slab FY 2026-27" and shows slab tables only, with a link to the regime article for the comparison. Consider a 301 to an evergreen slug `/blog/new-vs-old-tax-regime` (update sitemap and the salary-calculator link). |
| 4.2 | `/hra-calculator` vs `/blog/hra-exemption-guide` | **Low-Medium** | 2-3 shared URLs. The "HRA exemption calculation" SERP rewards calculators. | Calculator targets "HRA calculator / HRA exemption calculator". The guide targets "HRA exemption rules / how to claim HRA (proof, landlord PAN, metro list)". Remove "calculation" phrasing from the guide's title/H1. |
| 4.3 | `/home-loan-emi-calculator` "Tips to Reduce Your Home Loan Interest" section vs `/blog/home-loan-emi-tips` | **Low-Medium** | Both target "reduce home loan EMI/interest". The calculator page does not link to the blog. | Shrink the calculator's tips block to 2 lines plus a contextual link to `home-loan-emi-tips`. Make sure the blog targets "how to reduce home loan EMI". |
| 4.4 | `/blog/ppf-vs-elss` vs future "Section 80C deductions" article | **Low (future)** | The ppf-vs-elss title includes "Best Tax-Saving Option Under Section 80C". | Retitle to comparison intent: "PPF vs ELSS: Returns, Lock-in & Tax Compared". Let the 80C article own "80C deductions / tax saving options". |
| 4.5 | `how-to-file-itr` vs `itr-filing-last-date-2026` | **Low** | 0 shared URLs, but both cover deadlines and late fees (s.234F). | Keep deadline tables only in the last-date article. The how-to article should mention the deadline in one line and link out. |
| 4.6 | `/emi-calculator` vs 4 loan sub-pages | **Low (thin-content risk, not cannibalization)** | 0 shared URLs, so separate SERPs justify separate URLs. All 4 sub-pages render the same `EMICalculatorClient` with ~3 content blocks each. | Add 400-700 words of loan-type-specific content per page (rates table, eligibility, tax benefits, prepayment rules) and cross-links (Section 6). |

**Primary-keyword uniqueness check:** No two existing URLs share a primary keyword. Pass.

---

## 5. Priority new content: top 10 (by estimated monthly India search volume x fit)

| Rank | Page | Type | Primary keyword | Est. monthly searches (IN) | Confidence | Cluster / hub | Template | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | Income Tax Slabs FY 2026-27 (Tax Year 2026-27) | Article (pillar-length, 2,500-3,500w) | income tax slab 2026-27 | 200K-500K (peaks Feb-Jul) | Medium | C1 / `/income-tax-calculator` | explainer | Slabs unchanged for FY 2026-27 under the new Act. Cover the 87A rebate (₹60K, zero tax to ₹12L), surcharge and cess, and the old regime table. |
| 2 | RD Calculator | Tool | rd calculator | 150K-300K | Medium | C5 / `/ppf-calculator` (pair with FD) | landing-page | Reuse FD compounding logic (quarterly compounding). Add bank and post office rate table. |
| 3 | SWP Calculator | Tool | swp calculator | 100K-450K | Low (seojuice ~450K, unverified) | C4 / `/sip-calculator` | landing-page | Retirees and the FIRE audience. Low build cost. |
| 4 | Lumpsum Calculator | Tool | lumpsum calculator | 100K-200K | Medium (seojuice ~165K) | C4 / `/sip-calculator` | landing-page | Instantly closes the loop with the `sip-vs-lumpsum` article. |
| 5 | GST Rates 2026: Complete List (New Slabs) | Article | gst rates list 2026 | 100K-300K | Medium | C6 / `/gst-calculator` | explainer + table | Highest-demand small-business topic. Verify the current notified slab structure on cbic-gst.gov.in before publishing. |
| 6 | EPF / PF Calculator | Tool | epf calculator | 100K-200K | Medium | C2 / `/salary-calculator` | landing-page | Use the 8.25% FY 2025-26 rate (ratified Jun 2026). Link from the salary calculator's PF deduction line. |
| 7 | NPS Calculator | Tool | nps calculator | 100K-200K | Medium | C5 / `/ppf-calculator` | landing-page | Covers 80CCD(1B) ₹50K extra deduction and employer NPS under the new regime. |
| 8 | Gratuity Calculator (New Labour Code 2026) | Tool | gratuity calculator | 100K-200K, trending | Medium | C2 / `/salary-calculator` | landing-page | Labour Codes in force; one-year rule for fixed-term staff; expanded wage base. Freshness edge. |
| 9 | Sukanya Samriddhi Yojana Calculator | Tool | sukanya samriddhi yojana calculator | 100K-200K | Medium | C5 / `/ppf-calculator` | landing-page | Same logic family as PPF (annual compounding, deposit cap). |
| 10 | Section 80C Deductions List 2026 | Article | 80c deductions list | 50K-150K | Medium | C5 / `/ppf-calculator` (cross-link C1) | listicle | Old-regime only. Note the reported renumbering to s.123 under the 2025 Act (verify). Do not compete with ppf-vs-elss (see 4.4). |

### Extended backlog (11-20)

| Page | Type | Est. volume | Cluster |
|---|---|---|---|
| Step-up SIP Calculator | Tool | 50K-100K | C4 |
| Compound Interest Calculator | Tool | 100K-200K | C4 (cross C5) |
| CTC to In-Hand Salary: How It's Calculated | Article | 50K-100K | C2 |
| TDS Rates Chart FY 2026-27 | Article | 50K-150K (seasonal) | C1 |
| Home Loan Tax Benefits (s.24b + 80C, old vs new regime) | Article | 30K-60K | C3 (cross C1) |
| Home Loan Prepayment Calculator | Tool | 20K-50K | C3 |
| Form 16: How to Download & Read | Article | 50K-100K (Jun-Jul peak) | C1 |
| GST Registration Process & Documents | Article | 50K-100K | C6 |
| GST Return Filing Due Dates 2026-27 | Article | 30K-60K | C6 |
| Income-tax Act 2025: What Changed for Salaried Taxpayers | Article | 20K-60K (rising) | C1 |

**Time-sensitive action (Nov-Dec 2026):** Update `itr-filing-last-date-2026` with a prominent **belated return deadline: 31 Dec 2026** and revised return guidance. Searches like "belated ITR last date" peak now.

---

## 6. Internal linking matrix

Legend: **M** = mandatory (hub to/from spoke), **R** = recommended (sibling spokes), **O** = optional (cross-cluster). Existing links are marked [exists]. Everything else is new.

### C1 Income Tax & ITR (hub `/income-tax-calculator`)
| From | To | Type | Anchor |
|---|---|---|---|
| /income-tax-calculator | /blog/new-vs-old-tax-regime-2025 | M | "new vs old tax regime: which is better" |
| /income-tax-calculator | which-itr-form / how-to-file-itr / itr-last-date | M [exists] | (keep) |
| /income-tax-calculator | income-tax-slab (new) | M | "income tax slabs FY 2026-27" |
| each C1 article | /income-tax-calculator | M [exists via CTA] | Add a second **in-body** contextual link: "calculate your tax" |
| new-vs-old-tax-regime | which-itr-form, income-tax-slab | R | "which ITR form", "tax slab rates" |
| which-itr-form | how-to-file-itr, itr-last-date | R | "step-by-step ITR filing", "ITR due date" |
| how-to-file-itr | which-itr-form, itr-last-date | R | |
| itr-last-date | how-to-file-itr, which-itr-form | R | |
| new-vs-old-tax-regime | /hra-calculator, /blog/ppf-vs-elss | O | "HRA exemption (old regime only)", "80C options" |

### C2 Salary & HRA (hub `/salary-calculator`)
| From | To | Type | Anchor |
|---|---|---|---|
| /salary-calculator | /hra-calculator, hra-exemption-guide, EPF calc (new), gratuity calc (new) | M | "HRA calculator", "PF deduction", "gratuity" |
| /hra-calculator, hra-exemption-guide, EPF, gratuity | /salary-calculator | M | "in-hand salary calculator" |
| /hra-calculator | hra-exemption-guide | R [exists] | |
| hra-exemption-guide | /hra-calculator | R (change CTA, already correct) | "HRA exemption calculator" |
| /salary-calculator | /income-tax-calculator | O | "income tax on salary" |
| hra-exemption-guide | new-vs-old-tax-regime | O | "HRA isn't available in the new regime" |

### C3 Loans & EMI (hub `/emi-calculator`)
| From | To | Type | Anchor |
|---|---|---|---|
| /emi-calculator | 4 loan sub-pages | M [exists] | (keep) |
| each loan sub-page | /emi-calculator | **M (missing)** | "EMI calculator for any loan" |
| home / car / personal / education sub-pages | each other (2 siblings each) | R | "car loan EMI", "personal loan EMI"… |
| /home-loan-emi-calculator | /blog/home-loan-emi-tips | **M (missing)** | "how to reduce home loan EMI" |
| /blog/home-loan-emi-tips | /home-loan-emi-calculator | M (**fix CTA**, currently `/emi-calculator`) | "home loan EMI calculator" |
| /education-loan-emi-calculator | new-vs-old-tax-regime | O | "80E interest deduction (old regime)" |
| /home-loan-emi-calculator | home-loan-tax-benefit (new) | R | "home loan tax benefits" |

### C4 Mutual Funds / SIP (hub `/sip-calculator`)
| From | To | Type | Anchor |
|---|---|---|---|
| /sip-calculator | sip-vs-lumpsum [exists], lumpsum calc, SWP calc, step-up SIP | M | "lumpsum calculator", "SWP calculator" |
| all spokes | /sip-calculator | M | "SIP calculator" |
| sip-vs-lumpsum | lumpsum calc | R | "lumpsum returns calculator" |
| lumpsum calc | SWP calc | R | "plan withdrawals with SWP" |
| /sip-calculator | /blog/ppf-vs-elss | O | "ELSS SIP for tax saving" |

### C5 Savings & 80C (hub `/ppf-calculator`)
| From | To | Type | Anchor |
|---|---|---|---|
| /ppf-calculator | ppf-vs-elss [exists], /fd-calculator, RD, SSY, NPS, 80C article | M | |
| /blog/ppf-vs-elss | /ppf-calculator | M (**fix CTA**, currently `/sip-calculator`) | "PPF calculator" |
| ppf-vs-elss | /sip-calculator | R (keep as secondary in-body link) | "ELSS SIP calculator" |
| /fd-calculator | RD calc | R | "RD calculator" |
| /fd-calculator | /ppf-calculator | M | "PPF vs FD returns" |
| 80C article | /ppf-calculator, ppf-vs-elss, NPS, SSY, home-loan-tax-benefit | R/O | |
| 80C article | new-vs-old-tax-regime | O | "80C is old-regime only" |

### C6 GST & Small Business (hub `/gst-calculator`)
| From | To | Type | Anchor |
|---|---|---|---|
| /gst-calculator | /gst-invoice-generator | **M (missing)** | "free GST invoice generator" |
| /gst-invoice-generator | /gst-calculator, gst-for-freelancers | M | "GST calculator" |
| /gst-calculator | gst-for-freelancers [exists], GST rates 2026 (new), GST registration (new) | M | |
| gst-for-freelancers | /gst-invoice-generator, GST registration | R | "create a GST invoice" |
| gst-for-freelancers | which-itr-form | O | "ITR-3/ITR-4 for freelancers" |

### Implementation notes (code)
- `lib/blog/articles.ts` L709-716 maps CTA by **category**. Add an optional per-article `relatedCalc` and a `related: string[]` (slugs) field, and render a "Related guides" block in `app/blog/[slug]/page.tsx`. Then add 2-3 contextual `<a>` links inside article bodies (the "Related guides" block alone is not enough for link equity).
- Loan sub-pages: add a shared "Other loan EMI calculators" + "Guides" block below `<FAQSection>`.
- Target state: every page has at least 3 inbound internal links and no orphans. Currently below threshold: the 4 loan sub-pages, `/gst-invoice-generator`, `gst-for-freelancers`, `sip-vs-lumpsum`, `hra-exemption-guide`, `home-loan-emi-tips`.

---

## 7. Pre-delivery validation

| Check | Status |
|---|---|
| No two posts share a primary keyword | PASS (existing). Planned pages assigned unique keywords; 4.1 and 4.4 guardrails applied. |
| Every spoke links to hub | FAIL today (loan sub-pages, invoice generator, ppf-vs-elss misroute). PASS once matrix applied. |
| Hub links to every spoke | FAIL today (income tax calc to regime article; GST calc to invoice generator; home-loan calc to tips). PASS once matrix applied. |
| Every spoke has 3+ incoming links | FAIL today (9 pages). PASS once matrix applied. |
| No orphans | No true orphans (sitemap and nav), but 5 pages have only 1 contextual inbound link. |
| Template matches intent | PASS (tools = landing-page/transactional; vs = comparison; slabs = explainer; 80C = listicle). |
| Cluster size constraints (2-5 clusters, 2-4 posts) | Site has 6 hub clusters. That fits a multi-hub tools site, not a single-pillar plan. C1 and C3 exceed 4 spokes; use sub-groups (ITR filing vs tax planning; loan types vs loan guides). |
| SERP overlap supports groupings | Groupings are topical. All intra-cluster pairs measured are 0-3 overlap (interlink tier), so no merges are warranted. |

---

## 8. Structured findings (for `audit-data.json`, category: Content Architecture)

```json
{
  "category": "Content Architecture",
  "audited_at": "2026-11-14",
  "volume_data_source": "estimated ranges; not Keyword Planner verified",
  "clusters": [
    {"id": "C1", "name": "Income Tax & ITR", "hub": "/income-tax-calculator",
     "spokes": ["/blog/new-vs-old-tax-regime-2025", "/blog/which-itr-form-to-file-ay-2026-27", "/blog/how-to-file-itr-fy-2025-26", "/blog/itr-filing-last-date-2026"],
     "planned": ["income-tax-slab-fy-2026-27", "tds-rates-chart-fy-2026-27", "form-16-guide", "income-tax-act-2025-changes"]},
    {"id": "C2", "name": "Salary & HRA", "hub": "/salary-calculator",
     "spokes": ["/hra-calculator", "/blog/hra-exemption-guide"],
     "planned": ["/epf-calculator", "/gratuity-calculator", "ctc-to-in-hand-salary"]},
    {"id": "C3", "name": "Loans & EMI", "hub": "/emi-calculator",
     "spokes": ["/home-loan-emi-calculator", "/car-loan-emi-calculator", "/personal-loan-emi-calculator", "/education-loan-emi-calculator", "/blog/home-loan-emi-tips"],
     "planned": ["home-loan-tax-benefit", "/home-loan-prepayment-calculator"]},
    {"id": "C4", "name": "Mutual Funds / SIP", "hub": "/sip-calculator",
     "spokes": ["/blog/sip-vs-lumpsum"],
     "planned": ["/lumpsum-calculator", "/swp-calculator", "/step-up-sip-calculator", "/compound-interest-calculator"]},
    {"id": "C5", "name": "Savings & 80C Schemes", "hub": "/ppf-calculator",
     "spokes": ["/fd-calculator", "/blog/ppf-vs-elss"],
     "planned": ["/rd-calculator", "/sukanya-samriddhi-calculator", "/nps-calculator", "section-80c-deductions-list"]},
    {"id": "C6", "name": "GST & Small Business", "hub": "/gst-calculator",
     "spokes": ["/gst-invoice-generator", "/blog/gst-for-freelancers"],
     "planned": ["gst-rates-list-2026", "gst-registration-process", "gst-return-due-dates"]}
  ],
  "serp_matrix": [
    {"a": "how to file itr online", "b": "which itr form to file", "shared": 0},
    {"a": "how to file itr online", "b": "itr filing last date 2026", "shared": 0},
    {"a": "which itr form to file", "b": "itr filing last date 2026", "shared": 0},
    {"a": "new vs old tax regime", "b": "income tax calculator", "shared": 0},
    {"a": "hra calculator", "b": "hra exemption calculation rules", "shared": 2},
    {"a": "emi calculator", "b": "home loan emi calculator", "shared": 0},
    {"a": "sip calculator", "b": "sip vs lumpsum", "shared": 0},
    {"a": "salary calculator in hand", "b": "income tax calculator", "shared": 0}
  ],
  "issues": [
    {"id": "CA-01", "severity": "high", "title": "Blog articles have no in-body contextual or article-to-article links", "location": "lib/blog/articles.ts"},
    {"id": "CA-02", "severity": "high", "title": "Misrouted CTAs: ppf-vs-elss -> /sip-calculator; home-loan-emi-tips -> /emi-calculator", "location": "lib/blog/articles.ts L709-716"},
    {"id": "CA-03", "severity": "high", "title": "Loan EMI sub-pages are dead ends with <3 inbound contextual links", "location": "app/*-loan-emi-calculator/page.tsx"},
    {"id": "CA-04", "severity": "high", "title": "Incorrect EMI figures on home loan page (44,115 should be 44,186; BoB 8.40% 43,617 should be 43,075; 30y 39,345 should be 39,335)", "location": "app/home-loan-emi-calculator/page.tsx L48, L63-66"},
    {"id": "CA-05", "severity": "medium", "title": "Income tax calculator does not link to new-vs-old regime article", "location": "app/income-tax-calculator/page.tsx L49-51"},
    {"id": "CA-06", "severity": "medium", "title": "GST invoice generator not linked from GST calculator", "location": "app/gst-calculator/page.tsx"},
    {"id": "CA-07", "severity": "medium", "title": "Slug/title year mismatch and Income-tax Act 2025 freshness drift", "location": "/blog/new-vs-old-tax-regime-2025"},
    {"id": "CA-08", "severity": "low", "title": "Soft overlap: HRA guide vs HRA calculator; home-loan tips section vs home-loan-emi-tips; future 80C article vs ppf-vs-elss", "location": "see section 4"}
  ],
  "scorecard": {"existing_urls": 22, "clusters": 6, "true_cannibalization_pairs": 0, "soft_overlap_risks": 5, "pages_below_3_inbound": 9, "content_gaps_prioritised": 20}
}
```

---

## Sources (SERP checks, 2026-11-14)
- ITR how-to: [cleartax](https://cleartax.in/s/how-to-efile-itr), [koinx](https://www.koinx.com/in/blog/how-to-file-itr-online/)
- ITR form: [cleartax](https://www.cleartax.in/s/which-itr-to-file), [taxbuddy](https://www.taxbuddy.com/blog/which-itr-to-file-in-fy-2025-26-ay-2026-27)
- ITR deadline: [angelone](https://www.angelone.in/news/taxation/itr-filing-deadline-2026-is-the-last-date-july-31-or-august-31-here-s-who-must-file-by-when), [tax2win](https://tax2win.in/guide/itr-filing-due-date)
- Regime: [cleartax](https://cleartax.in/c/old-vs-new-tax-regime), [businesstoday](https://www.businesstoday.in/personal-finance/tax/story/old-vs-new-tax-regime-for-fy-2025-26-how-exemptions-and-deductions-work-for-taxpayers-under-both-systems-536419-2026-06-12)
- Slabs FY 2026-27: [bajajfinserv](https://www.bajajfinserv.in/investments/income-tax-slabs), [businesstoday](https://www.businesstoday.in/personal-finance/tax/story/tax-slabs-fy-2026-27-what-budget-2026-changed-for-individual-taxpayers-and-which-regime-works-best-514044-2026-02-01)
- HRA: [cleartax](https://cleartax.in/s/hra-house-rent-allowance), [groww HRA calc](https://groww.in/calculators/hra-calculator)
- EMI / home loan: [zerodha](https://zerodha.com/calculators/emi-calculator/), [HDFC](https://homeloans.hdfc.bank.in/home-loan-emi-calculator)
- SIP / lumpsum: [SEBI SIP calc](https://investor.sebi.gov.in/calculators/sip_calculator.html), [valueresearch](https://www.valueresearchonline.com/stories/50916/sip-or-lumpsum-which-is-better/)
- Volume hints (unverified): [seojuice IN finance](https://seojuice.com/keyword-research/finance/all/IN/)
- EPF 8.25%: [outlookmoney](https://www.outlookmoney.com/retirement/govt-ratifies-825-per-cent-epf-interest-rate-for-2025-26-interest-likely-to-be-credited-from-this-month)
- Gratuity / Labour Codes: [businesstoday](https://www.businesstoday.in/personal-finance/tax/story/new-labour-code-could-boost-your-gratuity-but-raise-your-tax-bill-heres-how-525962-2026-04-16)
- 80C: [cleartax](https://cleartax.in/s/80C-Deductions)
- PPF 7.1%: [bajajfinserv](https://www.bajajfinserv.in/investments/ppf-interest-rates)
