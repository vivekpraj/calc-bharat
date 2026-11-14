# SXO (Search Experience Optimization) Findings: paisabatao.in

**Audit date:** 2026-11-14
**Scope:** /gst-calculator, /emi-calculator, /sip-calculator, /income-tax-calculator, /blog/new-vs-old-tax-regime-2025
**Method:** Each page was rendered with `render_page.py --mode always` (Playwright Chromium), plus a raw pre-JS fetch. Above-the-fold layout was measured in Playwright at 390x844 (mobile) and 1366x768 (desktop), both before and after dismissing the modal. The SERP was sampled with WebSearch for each target keyword. Page types follow the SXO page-type taxonomy.

> The **SXO Gap Score** is separate from the SEO Health Score. It measures how well each page matches what searchers expect, not technical SEO health.

---

## 0. Executive Summary

| Page | Target keyword | SERP dominant type (confidence) | Page type | Mismatch | Intent Match (0-10) | SXO Gap Score (/100) |
|---|---|---|---|---|---|---|
| /gst-calculator | GST calculator India | Tool (~93%) | Tool | ALIGNED | **7** | 65 |
| /emi-calculator | EMI calculator | Tool (~95%) | Tool | ALIGNED | **8** | 69 |
| /sip-calculator | SIP calculator | Tool (~97%) | Tool | ALIGNED | **7** | 67 |
| /income-tax-calculator | income tax calculator 2026-27 | Tool (~88%) | Tool (but you must click a button to see results) | MEDIUM | **6** | 57 |
| /blog/new-vs-old-tax-regime-2025 | new vs old tax regime 2025-26 | Comparison guide (~75%) + Tool (~15%) | Blog Post with no structured comparison | **HIGH** | **4** | 35 |

### Lead finding 1 (HIGH, affects every page): a blocking disclaimer modal hides the tool on first visit

On the first visit of each session, every audited page shows a full-screen **"Important Disclaimer" modal** that blurs the page behind it. That includes the blog post, which has no calculator at all. On mobile (390x844) the modal covers the bottom ~55% of the screen, and the calculator inputs behind it can't be used until the visitor taps "I Understand". Searchers arriving from Google want to use the tool right away, and this is the first thing they meet. It adds friction and risks short-click bounces back to the SERP. Google's intrusive-interstitial guidance also applies, because legal-notice interstitials are only exempt when they are legally *required*, and this one isn't.

**Fix:** Remove the modal. Keep the disclaimer as an inline, one-line notice directly under the result card ("Estimates only, based on FY 2026-27 rules. Not tax advice. [Full disclaimer]"). A full "Important Disclaimer" section already exists near the footer.

### Lead finding 2 (HIGH): the blog does not match the "vs" comparison SERP

Searchers for "new vs old tax regime 2025-26" are shown comparison guides with slab tables, worked salary examples, break-even figures and regime-comparison calculators. The PaisaBatao post is 511 words of prose with **no tables**. Even the slab rates are written as a sentence. It has no worked examples, no embedded calculator, and a stale ₹3.75 lakh break-even claim. Its years are also inconsistent: the URL says "2025", the meta description says "Budget 2025", and the H1 says "FY 2026-27".

---

## 1. SERP Analysis per Keyword

> Limitation: WebSearch returns organic URLs and titles, not a live Google SERP with ads, PAA, AI Overview or local pack. SERP features below are inferred from result composition and snippet themes, not observed directly.

### 1.1 "GST calculator India"
- **Top results:** ClearTax, Groww, greytHR, Bajaj Finserv, Cashfree, Easebuzz ("Updated for GST 2.0 Policy"), Oxyzo ("for SMEs"), Pine Labs, Enkash, letstranzact, profitbooks, Kotak Neo, mStock, plus several small calculator sites on pages.dev and 2 App Store listings.
- **Classification:** about 28 of 30 are Tool pages and 2 are app listings. **Dominant type: Tool, about 93%.**
- **Signals:**
  - Most ranking sites are B2B fintechs (payments, invoicing, payroll, SME lending), so the commercial intent is a business user.
  - "Add or remove GST" and "CGST/SGST/IGST split" are standard features.
  - "GST 2.0" appears in titles, so freshness is a ranking hook.
  - Several competitor snippets still describe the 12%/28% slabs. Accurate GST 2.0 content is a differentiator.
- **Intent:** Do (calculate now). Secondary: generate an invoice or bill with GST.

### 1.2 "EMI calculator"
- **Top results:** Zerodha, 5paisa, Razorpay, PayU, ICICI Pru, Go Digit, Choice, Business Standard, NISM, Finology, PersonalFN, Omni, NDC Bank, plus several small tool sites.
- **Classification:** 30 of 32 are Tool pages. **Dominant type: Tool, about 95%.**
- **Signals:**
  - Lenders and payment gateways rank, so these are borrowers at the decision stage.
  - Snippets mention reducing balance vs flat rate, floating-rate caveats, and processing fees being excluded.
- **Intent:** Do (calculate an EMI), then Decide (can I afford it, which tenure, prepay or not).

### 1.3 "SIP calculator"
- **Top results:** Groww, Zerodha (and Zerodha Fund House), ClearTax, Value Research, NISM, INDmoney, Upstox, Motilal Oswal MF, Edelweiss MF, FundsIndia, Kotak Neo, Anand Rathi, ICICI Pru, PowerUp.
- **Classification:** about 97% Tool. **Dominant type: Tool.**
- **Signals:**
  - **Feature variants rank:** step-up SIP, *SIP with inflation*, *goal-based "SIP required for target"* (INDmoney) and *LTCG-adjusted* returns (itoolverse).
  - AMCs and brokers rank because their next step is "Start SIP".
  - Disclaimers say projections are not guaranteed.
- **Intent:** Do (project a corpus), then Plan (how much SIP for my goal), then Act (start investing).

### 1.4 "income tax calculator 2026-27"
- **Top results:** ClearTax (5 URL variants), Tax2win, Upstox, Business Today, Kredily, sharpely, RegisterKaro, Finnovate, Enkash, Infyner, IndianPayCalculator, plus 1 TaxGuru article.
- **Classification:** about 88% Tool and 12% article. **Dominant type: Tool.**
- **Signals:**
  - Every tool frames the result as an **Old vs New regime comparison**.
  - Snippets mention that slabs are unchanged from FY 2025-26, ₹12 lakh rebate / ₹12.75 lakh effective nil for salaried taxpayers, the ₹75,000 standard deduction, and 4% cess.
  - Competitors have started using **Income-tax Act 2025 terminology** ("Tax Year 2026-27", "Section 156, formerly 87A").
- **Intent:** Do (compute tax), then Decide (which regime to declare to the employer or choose at filing).

### 1.5 "new vs old tax regime 2025-26"
- **Top results:** ClearTax (2 pages), Business Today (3, including Budget 2026 coverage), INDmoney (2), factoHR, L&T Finance, Kotak Neo, TaxBuddy (2), Sahi, eximpe, incorpx, IndianPayCalculator, plus **Patron Accounting's "Old vs New Regime Calculator"**.
- **Classification:** about 75% Comparison/Guide (tables plus worked examples), about 15% Tool (regime comparator) and about 10% News. **Dominant type: Comparison Page.**
- **Signals:**
  - "Full comparison" and "which is better" framing.
  - Salary-band comparisons ("15 lakh vs 25 lakh vs 30 lakh salary").
  - Break-even figures: about **₹5.4 lakh of deductions at ₹15 lakh salary** (Upstox, calcguru, zeebiz).
  - The ITR filing deadline (31 Jul 2026), and the rule that late filers default to the new regime.
  - Segment-specific guides: government employees, business owners, salaried taxpayers.
- **Intent:** Understand, then Compare, then Decide. As of Nov 2026, "2025-26" searchers are mostly belated or revised ITR filers. "2026-27" searchers are making their current-year employer declaration.

---

## 2. Page-Type Match and Mismatch Severity

| Page | Verdict | Evidence |
|---|---|---|
| GST | **ALIGNED** | Inputs, sliders, rate chips, live results, WebApplication schema. The tool starts 298px from the top on mobile. |
| EMI | **ALIGNED** | 3 sliders plus loan-type tabs. The Monthly EMI result shows above the fold on mobile (y=733). Amortization and a rate-comparison table are included. |
| SIP | **ALIGNED** | Monthly SIP / Lump Sum tabs, step-up option. Future Value shows above the fold on mobile (y=689). |
| Income Tax | **MEDIUM** | The tool is present and server-rendered (the only one of the 4 with inputs in the raw HTML). However, results stay hidden until the user taps **"Calculate Tax" at y=1164**, below the mobile fold. Every SERP competitor shows the regime comparison live. |
| Blog | **HIGH** | The taxonomy rule "Blog Post without structured comparison" applies when the SERP wants a Comparison Page. It has 0 tables, 0 images and 0 inputs. The only link to the calculator is at y=2419 of a 3326px page. |

---

## 3. Per-Page Deep Dive

### 3.1 /gst-calculator: Intent Match 7/10

**Above the fold (mobile, after the modal is dismissed):**
- Visible in order: breadcrumb, H1 "GST Calculator", subtitle, Amount input (₹10,000), slider, GST rate chips 0/3/5/18/40, Add/Remove radio, Intra/Inter-state radio, then the top of a "Base Amount ₹10,000" card.
- **The answer is not visible.** The GST Amount and Total Amount cards start at y=897, below the 844px fold. On mobile, the user changes an input and sees nothing change on screen.
- Desktop is fine: the result is at y=641.

**Trust signals above the fold:** None.
- No "Updated for GST 2.0 (56th Council, 22 Sep 2025)" badge. The income tax page has an equivalent badge, but this page doesn't, even though "GST 2.0" is a SERP title hook.
- "Verified against official CBDT guidelines" sits only in the footer. It also names CBDT, which is the wrong authority for GST.

**Mobile:**
- No horizontal scroll and a sticky 65px nav, which are good.
- However:
  - The amount text input is **14px**, which makes iOS Safari zoom in on focus.
  - It has **no `inputmode="decimal"`**, so the full keyboard opens.
  - The input is **112x30px**, below the 44-48px tap target size.
  - 32 of 36 interactive elements are smaller than 40px in one dimension.

**CTA after calculating:** Only "Share" and "Download PDF" (y=1690). There is no business-oriented next step, even though the site has a `/gst-invoice-generator` and the SERP is dominated by B2B fintechs.

**Exit paths:**
- Results lead to Share/PDF, then formula content, FAQ, 1 blog link (/blog/gst-for-freelancers), then the footer.
- `/gst-invoice-generator` is linked **only from the footer** (y=4416).
- There is no link to "reverse GST" or "GST on rent/services" content.
- The footer includes an outbound "Featured on ToolPilot.ai" link that leaks users off-site.

**User stories:**
1. As a **small business owner raising a bill**, I want to add 18% GST and split CGST/SGST, because I need to issue a correct invoice today. I'm blocked because, after calculating, I have to retype everything into an invoice tool I don't know exists.
   *(Signal: B2B fintechs Cashfree, Pine Labs, Oxyzo "for SMEs", Easebuzz, Enkash dominate the ranking set.)*
2. As a **consumer checking a bill**, I want to remove GST from an inclusive price, because I suspect I was overcharged. I'm blocked because the result is below the fold on my phone.
   *(Signal: "add or remove GST" in titles from greytHR, desiutility, PaisaBatao's own competitors.)*
3. As a **freelancer or accountant unsure about the new slabs**, I want confirmation that 12% and 28% are gone, because GST 2.0 changed my rates. I'm blocked because nothing near the tool says when the slabs were last verified.
   *(Signal: "Updated for GST 2.0 Policy" titles (Easebuzz). Competitor snippets still list 12/28%, so searchers are confused.)*

**Persona scores:**

| Persona | Relevance | Clarity | Trust | Action | Total | Rating |
|---|---|---|---|---|---|---|
| SMB invoice-maker | 18 | 17 | 13 | 7 | 55 | Needs Work |
| Consumer bill-checker | 22 | 15 | 14 | 14 | 65 | Good |
| Freelancer/CA (GST 2.0) | 20 | 18 | 12 | 12 | 62 | Good |

**Weakest persona: SMB invoice-maker.** Below the GST Breakdown card, add a primary button **"Create GST Invoice with these amounts →"** linking to `/gst-invoice-generator`, and pass the base, rate and type through as query params.

---

### 3.2 /emi-calculator: Intent Match 8/10

**Above the fold (mobile):**
- Visible in order: H1, loan-type tabs (Home/Car/Personal/Education), 3 input+slider pairs, "Prepayment (Optional)", then the **Monthly EMI ₹26,035 card at y=733**.
- This is the best-structured page on the site. The answer is visible without scrolling.

**Trust signals above the fold:** None.
- There's no "Reducing-balance method · rates as of Nov 2026" note.
- Typical bank rates are shown only in a content table far below the result.

**Mobile:** The same 14px, no-`inputmode`, 112x30 input issue as GST. The sliders are usable.

**CTA after calculating:** Share and Download PDF (y=2577). There's no "What next?" block for affordability, prepayment savings, or comparing lender rates.

**Exit paths:**
- A good loan-specific calculator block at y=2711 (Home, Car, Personal, Education) and 1 blog link (home-loan-emi-tips).
- There's no link to an affordability / "how much loan can I get" tool and no tax-benefit link (Sec 24b home loan interest leading to the income tax calculator).

**User stories:**
1. As a **first-time home buyer**, I want to know if ₹30L at 8.5% fits my salary, because the bank's EMI quote felt high. I'm blocked by having no affordability check (EMI as a share of income).
   *(Signal: lenders (NDC Bank, Razorpay, PayU) in results, so the borrower is at the decision stage.)*
2. As a **borrower comparing offers**, I want to see how a 0.5% rate difference changes total interest, because I'm negotiating. This is served well by the Rate Comparison Table, but it sits at y≈1300 and has no heading-level jump link.
   *(Signal: rate-convention and flat-vs-reducing snippets (Zerodha, 5paisa).)*
3. As a **cautious borrower**, I want to know what's excluded (fees, floating rates), because my EMI may change. I'm blocked because there's no caveat near the result.
   *(Signal: Zerodha's "not adjusted for floating-rate loans" and others' "processing fees charged separately" snippets.)*

**Persona scores:**

| Persona | Relevance | Clarity | Trust | Action | Total | Rating |
|---|---|---|---|---|---|---|
| First-time home buyer | 18 | 22 | 14 | 10 | 64 | Good |
| Offer comparer | 23 | 18 | 15 | 14 | 70 | Good |
| Cautious borrower | 17 | 15 | 12 | 12 | 56 | Needs Work |

**Weakest persona: cautious borrower.** Under the Monthly EMI card, add a one-line caveat: "Reducing-balance EMI. Excludes processing fee (typically 0.5-1%) and floating-rate resets." Also add a **"Prepay ₹1L/yr and save ₹X →"** nudge that opens the existing Prepayment panel.

---

### 3.3 /sip-calculator: Intent Match 7/10

**Above the fold (mobile):** H1, Monthly SIP / Lump Sum tabs, 3 inputs, "Step-up SIP", then the **Future Value card at y=689**. Good.

**Trust signals above the fold:** None.
- The default 12% return has no context, such as "Nifty 50 TRI 10-yr CAGR ≈ X%". The "Realistic Return Expectations by Fund Type" table is far below.
- There's no "projection, not guaranteed" note next to the number. Every AMC competitor shows one.

**Mobile:** The same input issues as GST and EMI.

**CTA after calculating:** Share and Download PDF only.

**Exit paths:**
- 1 blog link (SIP vs Lump Sum), then the footer.
- The **SERP-rewarded variants are missing**:
  - inflation-adjusted corpus
  - goal-based reverse mode ("SIP needed for ₹1 Cr")
  - post-LTCG value
- There's no link to the PPF or FD calculators for comparing risk.

**User stories:**
1. As a **new investor**, I want to see what ₹5,000/month becomes in 10 years, because I'm deciding whether to start. This is served (the result is above the fold), but I'm blocked by having no reality check on the 12% assumption.
   *(Signal: Edelweiss and PowerUp snippets stressing that projections are not exact.)*
2. As a **goal planner**, I want to know how much SIP I need for ₹1 crore or a child's education, because I have a target, not a monthly amount. I'm blocked because there is no reverse/goal mode.
   *(Signal: INDmoney "SIP Required for Your Goal" ranks. Finnovate and itoolverse rank with inflation and step-up variants.)*
3. As a **tax-aware investor**, I want my post-tax, inflation-adjusted corpus, because ₹1 crore in 20 years isn't ₹1 crore today. I'm blocked because the page has no inflation or LTCG toggle.
   *(Signal: "SIP Calculator with Step-Up & Inflation", "LTCG" in itoolverse and Finnovate titles.)*

**Persona scores:**

| Persona | Relevance | Clarity | Trust | Action | Total | Rating |
|---|---|---|---|---|---|---|
| New investor | 22 | 22 | 13 | 10 | 67 | Good |
| Goal planner | 9 | 8 | 13 | 8 | 38 | Critical Mismatch |
| Tax-aware investor | 10 | 10 | 13 | 8 | 41 | Needs Work |

**Weakest persona: goal planner.** Add a third tab, **"Goal SIP"** (Target amount, Years, Return, then Required monthly SIP). Also add an "Adjust for inflation (6%)" toggle that shows "Value in today's money". Both are feature parity with the SERP.

---

### 3.4 /income-tax-calculator: Intent Match 6/10

**Above the fold (mobile):**
- Visible in order: a "Tax slabs updated for FY 2026-27" badge, breadcrumb, H1, **the same badge again** (rendered twice, which looks like a bug), subtitle, Gross Income input, age chips, standard-deduction note, then the 80C input.
- **No result is visible.**
  - The "Calculate Tax" button is at **y=1164**, more than 300px below the fold.
  - After the tap, the page auto-scrolls to the result (scrollY 766). The result itself is excellent: "RECOMMENDED: NEW REGIME. Switch to the new regime to save ₹18,200."
  - It is the only calculator on the site that isn't live-updating. Competitors (ClearTax, Upstox, Tax2win) show the old vs new comparison immediately.
- The default inputs (₹8L income with ₹2.25L of deductions) produce correct output: old regime ₹18,200, new regime ₹0.

**Trust signals:**
- **Positive:** The FY 2026-27 badge, the standard-deduction note, and the full slab reference tables for both regimes.
- **Negative:**
  1. There's no "Reviewed by [CA name]" or author. This is YMYL tax content.
  2. **The FAQ says "If your total deductions exceed ₹3.75 lakh, the Old regime usually saves more."** That is the pre-Budget-2025 break-even. Current SERP sources give about ₹5.4 lakh at a ₹15L salary, and at incomes up to ₹12.75L the new regime is always ₹0. This stale claim undermines trust in the numbers.
  3. The page never mentions the **Income-tax Act 2025**, in force from 1 Apr 2026: the "Tax Year" terminology, Section 156 (formerly 87A) and Section 202 (formerly 115BAC). Competitors already use these terms.
  4. Unlike the other 3 calculators, it has no "How income tax is calculated" worked-example section.

**Mobile:**
- 10 inputs, all 14px text with no `inputmode`.
- "HRA Exemption" and "Other Deductions" are plain number boxes. Users must already know their HRA exemption, but the site has an HRA calculator that isn't linked here.
- The page is long before you can act.

**CTA after calculating:** Download PDF only. There's no Share button (the other calculators have one), and no "Declare this regime to your employer / Form 12BB" guidance.

**Exit paths:**
- 3 ITR-filing blog links (y≈4276+): which ITR form, how to file, deadlines. These are good for filers.
- Missing:
  - a link to `/hra-calculator` next to the HRA field
  - a link to `/salary-calculator` (in-hand pay)
  - a link to `/blog/new-vs-old-tax-regime-2025`, the comparison guide. The blog links to the calculator, but the calculator doesn't link back.

**User stories:**
1. As a **salaried employee filling the employer's regime declaration**, I want an instant old-vs-new verdict, because HR needs my choice this month. I'm blocked by having to scroll and tap before seeing anything.
   *(Signal: every ranking tool (ClearTax ×5, Upstox, Tax2win) shows the regime comparison as the core output.)*
2. As a **renter claiming HRA**, I want the calculator to work out my HRA exemption, because I don't know the exempt amount. I'm blocked because the field asks for a number I can't compute, and the HRA calculator isn't linked.
   *(Signal: "HRA" in old-regime deduction snippets (ClearTax, Business Today exemptions article).)*
3. As a **careful taxpayer**, I want to trust that the slabs and sections reflect the new Income-tax Act, because a wrong regime choice costs real money. I'm blocked by the stale ₹3.75L FAQ claim, missing new-Act terminology, and no reviewer credentials.
   *(Signal: competitors reference Section 156 / "Tax Year 2026-27". The SERP summary itself notes calculators conflict.)*

**Persona scores:**

| Persona | Relevance | Clarity | Trust | Action | Total | Rating |
|---|---|---|---|---|---|---|
| Employer-declaration employee | 22 | 12 | 15 | 12 | 61 | Good |
| HRA claimant (renter) | 14 | 10 | 14 | 7 | 45 | Needs Work |
| Careful taxpayer | 18 | 15 | 8 | 10 | 51 | Needs Work |

**Weakest persona: HRA claimant.** Next to the HRA field, add an inline link, **"Don't know your HRA exemption? Calculate it →"**, pointing to `/hra-calculator`. Ideally, expand the field into the 3 HRA inputs (basic, HRA received, rent paid, metro yes/no).

---

### 3.5 /blog/new-vs-old-tax-regime-2025: Intent Match 4/10

**Above the fold (mobile):** "Back to Articles", the "Tax" tag, a 3-line H1, "6 min read · Published 1 Mar 2025 · Updated 20 Apr 2026", then the start of the "Overview" section.
- There is no TL;DR verdict, no summary table and no calculator.
- "6 min read" is inflated: 511 words is about 2.5 minutes. That's a small but real trust leak.

**Trust signals:**
- The author is "PaisaBatao" (Organization in the schema). There is no named author or CA reviewer.
- There are no citations to the Finance Act or incometax.gov.in.
- The meta description says "The Union Budget 2025 revised…" while the H1 says FY 2026-27, so the page signals that it may be stale.
- The ₹3.75 lakh break-even is outdated (see 3.4).
- The disclaimer modal also fires here, on an article with no calculator.

**Mobile:** Readable. However, the new-regime slabs are a run-on sentence ("From ₹4 lakh to ₹8 lakh it is 5%. From ₹8 lakh…"), which is hard to scan on a phone. It should be a table.

**CTA:** A single "Try the Income Tax Calculator →" at y=2419, after 100% of the content. There's no mid-article CTA and no embedded calculator.

**Exit paths:** That one calculator link, then the footer. There are no related posts and no links to the ITR-filing guides that the income tax page links to.

**Keyword/year alignment:** The target is "2025-26", but the page is titled "FY 2026-27". The slabs are identical for both years (Budget 2026 made no change), so the page can rank for both if it says so explicitly. For example: "Slabs for FY 2025-26 (ITR filing, AY 2026-27) and FY 2026-27 (current year): unchanged."

**User stories:**
1. As a **salaried taxpayer at ₹10-25L**, I want to see which regime wins at my salary, because I need to decide quickly. I'm blocked because there's no salary-band table or worked examples.
   *(Signal: Upstox "15 lakh vs 25 lakh vs 30 lakh salary: which tax regime saves more". calcguru "the exact salary where each one wins".)*
2. As a **belated/revised ITR filer for FY 2025-26**, I want to confirm which regime I can still pick, because I missed the 31 Jul deadline. I'm blocked because the page doesn't cover filing rules (late filers default to the new regime).
   *(Signal: the SERP summary notes the 31 Jul 2026 deadline and the new-regime default for late filers.)*
3. As a **heavy-deduction claimant (home loan + HRA + 80C)**, I want the exact break-even, because I may be one of the few for whom the old regime still wins. I'm blocked by the outdated ₹3.75L figure, which contradicts what other ranking pages say (about ₹5.4L at ₹15L).
   *(Signal: break-even articles from Zee Biz, calcguru and Upstox.)*

**Persona scores:**

| Persona | Relevance | Clarity | Trust | Action | Total | Rating |
|---|---|---|---|---|---|---|
| Salary-band comparer | 14 | 8 | 9 | 10 | 41 | Needs Work |
| Belated ITR filer | 8 | 6 | 9 | 6 | 29 | Critical Mismatch |
| Heavy-deduction claimant | 15 | 10 | 5 | 10 | 40 | Needs Work |

**Weakest persona: belated ITR filer.** Add the H2 **"Filing ITR for FY 2025-26? Which regime can you still choose"**, covering the 31 Jul deadline, belated returns until 31 Dec 2026, and the default regime for late filers. Link it to `/blog/itr-filing-last-date-2026` and `/blog/how-to-file-itr-fy-2025-26`.

**SOLL (target) structure for the blog:**
1. H1: "New vs Old Tax Regime 2025-26 & 2026-27: Which Saves You More?"
2. A **TL;DR verdict box** above the fold: "Income ≤ ₹12.75L salaried → New regime (₹0 tax). Above that → Old regime only if deductions exceed the break-even in the table below."
3. A **side-by-side slab table** (old vs new).
4. A **salary-band table**: ₹8L / ₹12L / ₹15L / ₹20L / ₹25L / ₹30L / ₹50L, showing new-regime tax, the deductions needed for the old regime to win, and the verdict.
5. An **embedded income tax calculator** (or a deep link with pre-filled income).
6. "Which deductions survive in the new regime" (80CCD(2), standard deduction).
7. The ITR filing / switching rules section.
8. FAQ with FAQPage schema.
9. Named author plus "Reviewed by CA ___", with citations to incometax.gov.in.

---

## 4. Cross-Page Systemic Issues

| # | Issue | Pages | Severity |
|---|---|---|---|
| S1 | Blocking "Important Disclaimer" modal on first visit, blurring the tool | All 5 | HIGH |
| S2 | No trust signal near the result: no "last verified" date, method, source or reviewer. The "verified against CBDT/RBI" claim is footer-only. | All 4 calculators | HIGH (YMYL) |
| S3 | Mobile inputs are 14px (iOS zoom on focus), have no `inputmode="decimal"`, and are 112x30px tap targets | All 4 calculators | MEDIUM |
| S4 | Only "Share / Download PDF" after the result. No contextual next step. Relevant tools are linked only from the footer. | All 4 calculators | MEDIUM |
| S5 | The GST, EMI and SIP calculators (and their H1s) exist only after JS runs. The raw HTML has no H1 and 0 inputs. Google renders JS, but non-rendering AI crawlers see a page with no tool. Income tax is server-rendered correctly. | GST, EMI, SIP | MEDIUM (see `/seo technical`) |
| S6 | No named author or CA reviewer anywhere. Author is an Organization. | All 5 | MEDIUM (see `/seo content`) |
| S7 | No BreadcrumbList schema, although visual breadcrumbs exist | All 5 | LOW (see `/seo schema`) |
| S8 | Sitewide outbound footer link "Featured on ToolPilot.ai" | All 5 | LOW |

---

## 5. SXO Gap Score Breakdown (7 dimensions, 100 points)

| Dimension (max) | GST | EMI | SIP | Income Tax | Blog |
|---|---|---|---|---|---|
| Page Type (15) | 14 | 14 | 14 | 12 | 5 |
| Content Depth (15) | 9 | 11 | 10 | 7 | 5 |
| UX Signals (15) | 9 | 10 | 10 | 7 | 7 |
| Schema (15) | 11 | 11 | 11 | 11 | 8 |
| Media (15) | 9 | 11 | 11 | 9 | 2 |
| Authority (15) | 5 | 5 | 5 | 4 | 3 |
| Freshness (10) | 8 | 7 | 6 | 7 | 5 |
| **Total** | **65** | **69** | **67** | **57** | **35** |

**Evidence notes:**
- **Schema:** WebApplication, FAQPage and Organization are present on all calculators. Breadcrumb is missing everywhere. The blog has Article but with an Organization author.
- **Media:** The calculators have Chart.js canvases (GST 1, EMI 2, SIP 2) and the income tax charts appear after calculation. The blog has 0 images, 0 tables and 0 charts.
- **Content depth:** Word counts are GST 356, EMI 518, SIP 407, Income Tax 545 and Blog 511. All four calculators except income tax have formula and worked-example sections.
- **Freshness:**
  - GST cites the 56th Council (Sep 2025) GST 2.0 slabs, which is current.
  - Income tax says FY 2026-27 but has the stale break-even and no new-Act terminology.
  - The blog's dates are inconsistent.

---

## 6. Top SXO Gaps (prioritized)

1. **Remove the blocking disclaimer modal** (S1). Replace it with an inline one-liner under each result.
2. **Rebuild the blog as a Comparison Page** (Section 3.5 SOLL). Add tables, salary bands, break-even, the filing-year section, an embedded calculator, and coverage of both 2025-26 and 2026-27.
3. **Make the income tax calculator live-updating.** Remove "Calculate Tax", or at least show the regime verdict card directly under Gross Income. Fix the stale ₹3.75L FAQ.
4. **Add a result-adjacent trust strip** on all calculators: "Formula: [method] · Rates/slabs verified [date] against [GST Council / CBDT / RBI] · Reviewed by [CA name]".
5. **Add a contextual next step after each result:**
   - GST: Create invoice
   - EMI: Prepayment savings / home-loan tax benefit
   - SIP: Goal SIP / inflation-adjusted view
   - Income tax: HRA calculator, the regime guide, and "how to declare to your employer"
6. **Add SIP feature parity:** goal-based mode plus an inflation toggle.
7. **Fix mobile input ergonomics:** 16px font, `inputmode="decimal"`, at least 44px height, and full-width inputs on mobile.
8. **Make the GST result visible above the fold on mobile.** Move the "Total Amount / GST Amount" summary above the "Calculation Type / Transaction Type" radios, or add a compact sticky result bar.

---

## 7. Quick Wins (each under a day of effort)

| # | Quick win | Page | Effort | Impact |
|---|---|---|---|---|
| Q1 | Turn the disclaimer modal into an inline note (`components/DisclaimerModal.tsx`) | All | 1-2 h | HIGH |
| Q2 | Add `inputmode="decimal"` and `text-base` (16px) to calculator text inputs, and raise their height to `h-11` | All calculators | 1 h | MEDIUM |
| Q3 | Add a "Create GST Invoice with these amounts →" button under the result, linking to `/gst-invoice-generator` | GST | 1-2 h | HIGH |
| Q4 | Remove the duplicate "Tax slabs updated for FY 2026-27" badge (one above the breadcrumb, one under the H1) | Income Tax | 10 min | LOW |
| Q5 | Replace the "₹3.75 lakh" break-even claim in the FAQ and blog with a salary-dependent statement (e.g., "about ₹5.4L at ₹15L income; new regime always wins up to ₹12.75L salaried") | Income Tax, Blog | 30 min | HIGH (trust) |
| Q6 | Add "Calculate HRA exemption →" next to the HRA field, and "Not sure which regime? Read the full comparison →" under the result | Income Tax | 30 min | MEDIUM |
| Q7 | Convert the blog's slab sentence into an old vs new `<table>`, and add a TL;DR verdict box under the H1 | Blog | 1 h | HIGH |
| Q8 | Fix the blog's year signals: the meta description ("Budget 2025" to "Budget 2025, unchanged in Budget 2026"), "applies to FY 2025-26 and 2026-27" text, and the read time (6 min to 3 min) | Blog | 20 min | MEDIUM |
| Q9 | Add a "GST 2.0 slabs: verified 22 Sep 2025 (56th GST Council)" badge under the GST H1 | GST | 15 min | MEDIUM |
| Q10 | Add a one-line caveat under the EMI and SIP results ("Reducing-balance; excludes fees" / "Projection, not guaranteed; 12% ≈ long-run equity average") | EMI, SIP | 30 min | MEDIUM |
| Q11 | Add a Share button to the income tax result for parity with the other calculators | Income Tax | 15 min | LOW |
| Q12 | Remove the sitewide "Featured on ToolPilot.ai" footer link, or mark it `rel="nofollow"` | All | 5 min | LOW |

---

## 8. Cross-Skill Recommendations
- **`/seo content`:** E-E-A-T gaps on YMYL tax and finance pages (no named author or CA reviewer, stale break-even claim).
- **`/seo schema`:** Add BreadcrumbList on all pages. Change the blog's Article `author` to a Person with credentials. Add FAQPage to the blog once it has a FAQ.
- **`/seo technical`:** The GST/EMI/SIP calculators and H1 are client-rendered only (no H1 in the raw HTML). Server-render the calculator shell as /income-tax-calculator already does.
- **`/seo page`:** Blog thin-content audit (511 words vs comparison-guide competitors).

---

## 9. Limitations
- **The SERP is approximated.** WebSearch results are not a live, India-geolocated Google SERP. Ads, PAA questions, featured snippets, AI Overviews and exact ranking positions were **not observed directly**, so user-story signals rely on ranking-URL composition and snippet themes.
- **No ranking or traffic data.** Without GSC/GA4, there's no impressions, CTR, bounce or engagement data, so the impact of the modal and fold issues can't be quantified. Recommend `/seo google` for GSC query-level data.
- **Single render environment.** Rendering used headless Chromium at 390x844 and 1366x768. It wasn't tested on real iOS Safari or low-end Android, so the 14px-input zoom is inferred from iOS behavior, not observed.
- **Tax-law accuracy was not fully verified.** Slab tables matched SERP consensus. Section renumbering under the Income-tax Act 2025 (87A to 156 is consistent across sources; the 80C mapping is inconsistent across secondary sources) should be checked against the official Act text before editing.
- **Calculator outputs were spot-checked only:** the income tax default case (old regime ₹18,200 / new regime ₹0) and the EMI default (₹26,035 for ₹30L at 8.5% over 20 years). Edge cases (surcharge, marginal relief near ₹12L, senior-citizen slabs) were not tested.
- The homepage and other calculators (HRA, salary, PPF, FD, loan-specific EMI) were out of scope.

---

## 10. Structured Findings (for audit-data.json → "Search Experience")

```json
{
  "category": "Search Experience",
  "score_label": "SXO Gap Score",
  "pages": [
    {"url": "/gst-calculator", "keyword": "GST calculator India", "serp_type": "Tool", "serp_confidence": 0.93, "page_type": "Tool", "mismatch": "ALIGNED", "intent_match": 7, "sxo_gap_score": 65},
    {"url": "/emi-calculator", "keyword": "EMI calculator", "serp_type": "Tool", "serp_confidence": 0.95, "page_type": "Tool", "mismatch": "ALIGNED", "intent_match": 8, "sxo_gap_score": 69},
    {"url": "/sip-calculator", "keyword": "SIP calculator", "serp_type": "Tool", "serp_confidence": 0.97, "page_type": "Tool", "mismatch": "ALIGNED", "intent_match": 7, "sxo_gap_score": 67},
    {"url": "/income-tax-calculator", "keyword": "income tax calculator 2026-27", "serp_type": "Tool", "serp_confidence": 0.88, "page_type": "Tool (click-gated)", "mismatch": "MEDIUM", "intent_match": 6, "sxo_gap_score": 57},
    {"url": "/blog/new-vs-old-tax-regime-2025", "keyword": "new vs old tax regime 2025-26", "serp_type": "Comparison", "serp_confidence": 0.75, "page_type": "Blog Post", "mismatch": "HIGH", "intent_match": 4, "sxo_gap_score": 35}
  ],
  "findings": [
    {"id": "SXO-1", "severity": "high", "title": "Blocking disclaimer modal on first visit hides calculators", "pages": "all"},
    {"id": "SXO-2", "severity": "high", "title": "Tax-regime blog lacks comparison tables, salary bands, embedded calculator; stale break-even", "pages": ["/blog/new-vs-old-tax-regime-2025"]},
    {"id": "SXO-3", "severity": "medium", "title": "Income tax calculator results gated behind below-fold 'Calculate Tax' button", "pages": ["/income-tax-calculator"]},
    {"id": "SXO-4", "severity": "high", "title": "No result-adjacent trust signals (verified date, source, reviewer) on YMYL calculators", "pages": "calculators"},
    {"id": "SXO-5", "severity": "medium", "title": "Stale '₹3.75 lakh' old-vs-new break-even claim", "pages": ["/income-tax-calculator", "/blog/new-vs-old-tax-regime-2025"]},
    {"id": "SXO-6", "severity": "medium", "title": "Mobile inputs 14px, no inputmode, 112x30 tap targets", "pages": "calculators"},
    {"id": "SXO-7", "severity": "medium", "title": "No contextual post-result CTA; GST invoice generator only in footer", "pages": "calculators"},
    {"id": "SXO-8", "severity": "medium", "title": "SIP lacks goal-based and inflation-adjusted modes present in SERP", "pages": ["/sip-calculator"]},
    {"id": "SXO-9", "severity": "medium", "title": "GST result below mobile fold (y=897 vs 844 viewport)", "pages": ["/gst-calculator"]},
    {"id": "SXO-10", "severity": "medium", "title": "GST/EMI/SIP calculators and H1 client-rendered only", "pages": ["/gst-calculator", "/emi-calculator", "/sip-calculator"]}
  ]
}
```

---

**Sources (SERP sampling):**
- [ClearTax GST calculator](https://cleartax.in/s/gst-calculator), [Groww GST](https://groww.in/calculators/gst-calculator), [greytHR GST](https://www.greythr.com/tools/gst-calculator/), [Easebuzz GST 2.0](https://easebuzz.in/online-gst-calculator/), [Oxyzo GST](https://oxyzo.in/gst-calculator), [Cashfree GST](https://www.cashfree.com/gst-calculator/)
- [Zerodha EMI](https://zerodha.com/calculators/emi-calculator/), [Razorpay EMI](https://razorpay.com/s/emi-calculator/), [5paisa EMI](https://www.5paisa.com/calculators/emi-calculator), [NISM EMI](https://nism.ac.in/NISM%20Financial%20Calculators/EMI%20Calculator/index.html)
- [Groww SIP](https://groww.in/calculators/sip-calculator), [INDmoney goal SIP](https://www.indmoney.com/calculators/lic-sip-calculator), [Value Research SIP](https://www.valueresearchonline.com/sip-return-calc/), [itoolverse SIP with inflation](https://www.itoolverse.com/calculator/sip-calculator), [Edelweiss SIP](https://www.edelweissmf.com/calculators/sip-calculator)
- [ClearTax Income Tax FY 2026-27](https://cleartax.in/paytax/TaxCalculator), [Tax2win](https://tax2win.in/tax-tools/income-tax-calculator), [Upstox](https://upstox.com/calculator/income-tax-calculator/), [IndianPayCalculator](https://www.indianpaycalculator.in/income-tax-calculator)
- [ClearTax old vs new](https://cleartax.in/s/old-tax-regime-vs-new-tax-regime), [Business Today FY 2025-26](https://www.businesstoday.in/personal-finance/tax/story/old-vs-new-tax-regime-for-fy-2025-26-how-exemptions-and-deductions-work-for-taxpayers-under-both-systems-536419-2026-06-12), [INDmoney](https://www.indmoney.com/articles/tax/old-tax-regime-vs-new-tax-regime), [Patron Accounting comparator](https://www.patronaccounting.com/tools/old-vs-new-regime-calculator), [Upstox salary-band comparison](https://upstox.com/news/personal-finance/tax/15-lakh-vs-25-lakh-vs-30-lakh-salary-which-tax-regime-saves-you-more-money-in-fy-2025-26-full-comparison/article-194511/), [Zee Biz break-even](https://www.zeebiz.com/personal-finance/news-old-vs-new-tax-regime-2026-what-is-the-break-even-point-and-how-it-determines-your-tax-choice-394203)
- [ClearTax Income-tax Act 2025 section mapping](https://cleartax.in/s/income-tax-act-2025-section-numbers-old-vs-new)
