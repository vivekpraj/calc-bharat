# Content Quality and E-E-A-T Audit: www.paisabatao.in

- **Audit date:** 2026-11-14
- **Framework:** Google Search Quality Rater Guidelines (Sept 11, 2025), YMYL (Your Money or Your Life) finance standard
- **Pages fetched (22):** /, /about, /contact, /privacy-policy, /terms-of-use, /disclaimer (404), /terms (404), /blog, 3 blog posts, 8 calculators, 3 loan-specific EMI calculators, /gst-invoice-generator
- **Method:** `render_page.py` (no SPA shell detected, so raw HTML was used), extraction of `<main>` text, 5-word-shingle Jaccard similarity, Flesch/FKGL readability, `metadata_template.py` run over 21 URLs, and independent recomputation of every worked example

---

## Scores

| Metric | Score | Previous |
|---|---|---|
| **E-E-A-T (weighted)** | **27 / 100** | ~27 |
| Content Quality (overall) | 48 / 100 | n/a |
| AI Citation Readiness | 50 / 100 | n/a |
| Templated metadata risk | Low (0% templated) | n/a |

### E-E-A-T breakdown

| Factor | Weight | Score | Weighted | Main reason |
|---|---|---|---|---|
| Experience | 20% | 18 | 3.6 | No first-hand signals, case studies, screenshots, or "we filed / we tested" narrative |
| Expertise | 25% | 36 | 9.0 | Formulas and source lines are a real improvement, but no credentialed author or reviewer is named and there are 10+ verified factual errors on YMYL figures |
| Authoritativeness | 25% | 15 | 3.75 | Domain is about 18 months old, has no external recognition, `Organization` has no `sameAs`, and source citations are plain text with no links |
| Trustworthiness | 30% | 36 | 10.8 | Privacy and Terms pages exist, but the publish dates are implausible, /contact canonicalises to the homepage, the contact email is a personal Gmail, and the policy contradicts the contact form |
| **Total** | | | **27.15** | |

**Why the score has not moved:** The new calculator content added real depth, so Expertise went up. Two things cancelled that gain out. First, checking the numbers turned up factual errors inside those same new sections. Second, two new trust problems were found: the publish dates and the /contact canonical. The main weakness from last time, **no named human author or reviewer**, has not been fixed. On a YMYL finance site, that weakness caps the score however much content is added.

**Projected score after the P0/P1 fixes below:** about 55–62.

---

## Correction to the brief

- **An About page exists** at `/about` (HTTP 200, 272 words). It has **no people, credentials, founding date, location or legal entity** in it. It is an About page for a product, not for a publisher. In E-E-A-T terms it does almost the same job as having no About page.
- **The Terms page is at `/terms-of-use`** (200). `/terms` and `/disclaimer` both return 404.
- **Not every calculator got the 500-word content section.** `/income-tax-calculator` has only the widget, a slab table and an FAQ. It has no formula section and no worked example. This is the highest-stakes calculator on the site.

---

## 1. E-E-A-T signals

| Signal | Status | Evidence |
|---|---|---|
| Author bylines on blog posts | MISSING | No byline is visible. `Article.author` is `{"@type":"Organization","name":"PaisaBatao"}` |
| Author bio / credentials | MISSING | No /author pages and no people on /about |
| Reviewer ("Reviewed by CA ...") | MISSING | /about says "Every calculator is reviewed against official CBDT guidelines" but names no reviewer. CBDT also has no authority over GST, PPF or SIP |
| About page | WEAK | Exists but has no humans, entity name, address or founding date |
| Organization schema | WEAK | Only name, url, logo and description. No `sameAs`, `founder`, `foundingDate`, `contactPoint` or `address` |
| External recognition | NONE | No press, no "as featured in", no social profiles |
| First-hand experience | NONE | Worked examples are textbook. Nothing like "when we filed ITR-2 for a freelancer client..." |
| Unsubstantiated claims | PRESENT | Homepage says "Trusted by Indian taxpayers & investors" and "0s Load Time". /about says "No ads cluttering your results" (re-check this if AdSense is planned) |

## 2. YMYL compliance: factual accuracy (most important section)

For YMYL pages the QRG treats inaccurate financial information as a Lowest-quality signal. Every figure below was recomputed independently.

### Verified errors

| Page | Claim on page | Correct value | Severity |
|---|---|---|---|
| /ppf-calculator (worked-example table) | Year 5: interest ₹61,500, balance ₹9,02,975 | ₹61,368 / ₹9,25,701. **The calculator widget on the same page shows the correct value** | High |
| /ppf-calculator | Year 10: interest ₹1,15,900, balance ₹21,27,448 | ₹1,47,842 / ₹22,30,124 | High |
| /ppf-calculator | Year 15 interest ₹1,91,250 | ₹2,69,695 (the maturity of ₹40,68,209 is correct) | High |
| /ppf-calculator (80C table) | ELSS: "10% LTCG on gains" | 12.5% LTCG above ₹1.25 lakh since 23 Jul 2024 | High |
| /emi-calculator | Month 120: Interest ₹13,470, Principal ₹12,565 | Interest ≈ ₹14,952, Principal ≈ ₹11,083 | Medium |
| /emi-calculator | "0.5% reduction on ₹30L saves ~₹3 lakh over 20 years" | ≈ ₹2.26 lakh | Medium |
| /emi-calculator (table) | Car loan EMI per ₹1L: ~₹1,545–₹1,650 | ≈ ₹1,584–₹1,686 at 8.5–10.5% over 7 years | Low |
| /gst-calculator (slab table) | Insurance listed under 18% | Individual life and health insurance premiums were exempted under GST 2.0 (22 Sep 2025) | High |
| /gst-calculator (slab table) | Restaurant meals listed under 18% | Most restaurant services are 5% (no ITC). 18% applies only in hotels with room tariff above ₹7,500 | High |
| /gst-calculator | "56th GST Council Meeting (September 22, 2025)" | The meeting was on 3 Sep 2025. 22 Sep 2025 is the date the new rates took effect | Medium |
| /gst-calculator FAQ | Composition limit for services "₹75 lakh" | ₹50 lakh for service providers. ₹75 lakh is the reduced limit for goods in special-category states | Medium |
| /blog/new-vs-old-tax-regime-2025 and /income-tax-calculator FAQ | "If deductions exceed ~₹3.75 lakh, old regime is better" | Under the current slabs, break-even is about ₹4.5L (₹10L income), ₹5.4L (₹15L), ₹7.1L (₹20L) and ₹8L (₹25L and above). ₹3.75L is a leftover from the pre-2025 slabs and **will push readers into the wrong regime** | High |
| /blog/home-loan-emi-tips | "repo rate hikes between 2022 and 2024 pushing rates to 9–9.5%" | Hikes ran May 2022–Feb 2023. RBI then cut by at least 100 bps during 2025. The post is stamped "Updated 20 Apr 2026" but says nothing about the cuts | Medium |
| /sip-calculator | Step-up SIP ≈ ₹17.1L ("47% more") | ≈ ₹16.9L (about 45%) using annual step-up with monthly compounding. Depends on method, so state the method | Low |

### Legal-framework currency (verify)
- The **Income-tax Act, 2025** replaces the 1961 Act from 1 April 2026 (tax year 2026-27). The HRA page cites "Section 10(13A), Income Tax Act 1961, as amended for FY 2026-27". The FD page cites "Income Tax Act 1961". The tax blog and calculator cite 87A, 80C, 24(b) and 80CCD with their old numbers. A qualified reviewer should confirm the new section numbering and "tax year" terminology. The old references should then be shown alongside the new ones as "(formerly Sec 80C)". Readers searching for the new numbers will not find these pages, and the content looks stale to raters.

### Disclaimers
- There is no per-page disclaimer on calculators except /sip-calculator, which has a SEBI-advisor note. The general disclaimer sits only on /about and /terms-of-use.
- `/disclaimer` returns 404. Add the page and put a short "informational only; last verified on <date> by <name>" box on every calculator and article.

## 3. Content depth

| Page | Main-content words* | Floor | Verdict |
|---|---|---|---|
| Homepage | ~240 | 500 | **Thin.** Mostly navigation cards and stat badges |
| /gst-calculator | ~630 | 800 (tool/service) | Substantive. Formula, worked example, slab table, cited source |
| /emi-calculator | ~630 | 800 | Substantive, but has the errors listed above |
| /sip-calculator | ~660 | 800 | Substantive. Best page on the site, with a risk caveat |
| /ppf-calculator | ~700 | 800 | Substantive. Rate history and rules box are strong, but the table is wrong |
| /fd-calculator, /hra-calculator, /salary-calculator | ~775 | 800 | Substantive |
| /income-tax-calculator | ~580 (mostly UI) | 800 | **Thin explanatory content.** Missing formula, worked example, surcharge/marginal-relief explanation and regime walkthrough |
| Blog posts (3 sampled) | 486–543 | 1,500 | **Thin for YMYL.** No worked computation in the tax-regime article, no sources, no tables |
| /about | ~270 | n/a | Thin on trust content |
| /contact | ~88 | n/a | Acceptable length, but see trust issues |

*Includes calculator UI labels. Explanatory prose alone is roughly 450–650 words per calculator.

**Verdict on the new sections:** The sections are not thin. They have specific figures, formulas, tables and FAQs, and most of them cite a dated source. The problem is accuracy, not depth. Several of their specific numbers are wrong, and on a YMYL site a wrong specific number does more harm than a vague sentence.

**AI-content markers (QRG Sept 2025):**
- Every calculator uses the same skeleton: Formula, Worked Example, Table, FAQ, Related Guide. That is acceptable for tools.
- The PPF example table contradicts the live calculator on the same page. This is the classic sign of generated figures that nobody checked.
- There is no original insight, no first-hand perspective and no author.
- Phrasing is generic in places, for example "This is the power of compounding: time matters far more than the amount."
- None of this is disqualifying in itself. The fix is human review that can be seen on the page.

## 4. Duplicate content

5-word-shingle Jaccard similarity across 11 calculator pages:

| Pair | Similarity |
|---|---|
| home-loan-emi ~ car-loan-emi | 0.03 |
| car-loan-emi ~ personal-loan-emi | 0.02 |
| home-loan-emi ~ personal-loan-emi | 0.02 |
| All other pairs | ≤ 0.01 |

- **No near-duplicate calculator pages.** The loan-specific EMI variants have their own copy.
- **Topical overlap (minor cannibalisation):** /emi-calculator has a "5 Ways to Reduce Your Loan EMI" section that competes with /blog/home-loan-emi-tips. Shorten the calculator section to 2 lines and link to the post.
- **Contact page duplicate signal:** /contact serves the **homepage `<title>`, homepage meta description and `canonical=https://www.paisabatao.in`**. Google is being told that /contact is a duplicate of the homepage, so the site's main contact/trust page may never be indexed. The same root-layout fallback appears on the 404 routes.

### Templated metadata (`metadata_template.py`, 21 URLs)
- `site_risk`: **low** | `templated_ratio`: **0.0** | `shared_cta_phrases`: **none**
- Secondary: `brand_suffix_in_description` on /blog and /terms-of-use.
- Duplicate brand in titles: "Financial Insights & Articles | PaisaBatao | PaisaBatao", "Privacy Policy | PaisaBatao | PaisaBatao", "Terms of Use | PaisaBatao | PaisaBatao" and "About PaisaBatao — ... | PaisaBatao". The page title already contains the brand and the layout template adds it again.

## 5. Readability

| Page | Avg sentence length | Flesch Reading Ease | FK Grade |
|---|---|---|---|
| Calculators (range) | 10.0–13.8 | 53.7–69.2 | 6.5–8.5 |
| Tax-regime blog | 11.8 | 67.4 | 6.8 |
| Home-loan blog | 13.8 | 61.3 | 8.1 |

- Readability is **good** for a general Indian audience. The target is FK grade 7–9 and every page meets it. 1–4 sentences per page run over 25 words, mostly in FAQs.
- Homepage and About score lower (FRE 33–40), but that comes from list and badge fragments, not from complex prose.
- Jargon (NAV, ITC, LTCG, 87A) is usually defined. LTCG and ITC are not defined where they first appear.

## 6. AI citation readiness: 50/100

**Strengths**
- `FAQPage` + `WebApplication` schema on calculators. Question-shaped H2/H3s.
- Formulas are in plain text and easy to extract. Comparison tables are in HTML.
- Dated source lines on GST, PPF, FD and HRA ("Rates current as of April 2026").

**Weaknesses**
- Sources are plain text with **no links** to cbic-gst.gov.in, incometax.gov.in, nsiindia.gov.in, rbi.org.in or amfiindia.com.
- Factual errors make passages risky to quote. AI systems weigh agreement with other sources, and the wrong figures will disagree.
- Blog posts cite no sources at all and contain no tables or quotable data blocks.
- `Article.author` is an Organization, and there is no `reviewedBy` or `Person` entity.
- Calculators have no visible "Last updated" and no `dateModified`.
- The tax-regime article has no worked example (for instance, "₹15L salary: old ₹X vs new ₹Y"). That kind of passage is the one most likely to be cited.

## 7. Content freshness

| Issue | Evidence | Severity |
|---|---|---|
| **Publish dates earlier than the site's launch** | The listing shows 6 of 9 posts dated 10 Jan–10 Mar 2025. The domain is about 18 months old (launched around May 2025), so these dates are earlier than the site itself | **Critical (trust)** |
| Date contradicts the title | "New vs Old Tax Regime ... FY 2026-27" says "Published: 1 Mar 2025". FY 2026-27 guidance could not exist then. The URL slug still says `-2025` | High |
| Bulk "Updated" stamp | All 4 checked posts show "Updated: 20 Apr 2026" (the home-loan one has unchanged 2022–24 rate context), and `dateModified` is 2026-04-20 on each | High |
| Listing not chronological | /blog order: 27 Apr 26, 24 Apr 26, 23 Apr 26, 1 Mar 25, 14 Feb 25, 20 Jan 25, 28 Feb 25, 10 Jan 25, 10 Mar 25 | Low |
| No visible freshness on calculators | No "Last verified" line, apart from source footers on 4 pages | Medium |
| GST, PPF and FD source lines | Dated April 2026 / Sept 2025. Good, keep these | Positive |

The QRG lists deceptive page information, including misleading dates, as an untrustworthy signal. Google also says outright that changing dates without making substantial changes is not a freshness signal. Use the real first-publish dates. Only change `dateModified` when the content has actually been revised, and say what changed.

## 8. Brand trust signals

| Signal | Status | Notes |
|---|---|---|
| HTTPS | OK | |
| Privacy policy | Present, but **inconsistent** | Says "We do not collect your name, email address" while /contact has a required Name + Email form. Contact email is hello@paisabatao.in, but /contact shows a **personal Gmail address**. Says no advertising cookies. Must be updated before AdSense/Ads goes live (git history mentions an Ads review) |
| Terms of use | Present (/terms-of-use) | Has an "informational only" clause |
| Disclaimer page | **404** | Disclaimer text exists only on /about and /terms-of-use |
| Contact page | Present, **mis-canonicalised** | Canonical points to `/` and it uses the homepage title. No physical address, phone, business entity, GSTIN or grievance officer |
| Who runs the site | **Unknown** | No legal entity, founder or city anywhere on the site |
| Editorial / correction policy | Missing | Important for a site that claims "always accurate" |

---

## Prioritised recommendations

### P0: fix within one week (accuracy and trust blockers)
1. **Correct every error in the Section 2 table.** Regenerate the PPF worked-example table from the calculator's own engine so the two can never drift apart again. Do the same for the EMI amortisation figures.
2. **Fix the publish dates.** Use the real first-publish date of each post, which cannot be earlier than the domain launch. Drop the "Updated" stamp on posts that were not substantively changed. Rename `/blog/new-vs-old-tax-regime-2025` (301 redirect) or retitle it so URL, title and date agree.
3. **Fix /contact metadata.** Give it its own `title`, `description` and `canonical=https://www.paisabatao.in/contact` (and check /about, /blog etc. have the same per-route metadata, which they do). Do the same on 404 routes, which should be `noindex` with no homepage canonical.
4. **Replace the 3.75-lakh rule of thumb** with an income-banded break-even table, for example ₹10L: ₹4.5L, ₹15L: ₹5.4L, ₹20L: ₹7.1L, ₹25L and above: ₹8L.
5. **Make privacy policy and contact consistent.** Use a domain email (hello@paisabatao.in) everywhere, disclose the data collected by the contact form, and add advertising-cookie language before any ad network goes live.

### P1: fix within 30 days (the gap holding E-E-A-T back)
6. **Name real people.** Add at least one named author (the founder, with a real bio, LinkedIn and relevant background) and one **named credentialed reviewer**, such as a Chartered Accountant with ICAI membership number or a SEBI-registered Investment Adviser with registration number. Put "Written by X · Reviewed by Y, CA · Last verified DD Mon YYYY" on every calculator and post.
7. **Schema.** Add a `Person` author with `url`, `sameAs` and `jobTitle`. Use `reviewedBy` on calculators (`WebPage`) and `Article`. Give `Organization` `founder`, `foundingDate`, `sameAs`, `contactPoint` and `address`.
8. **Rebuild /about** as a publisher page: who runs the site, the legal entity, city, team bios, an editorial process ("each rate change is checked against [named source] within 7 days by [name]"), a corrections policy, and how the site makes money.
9. **Publish /disclaimer** and add a short per-page disclaimer box to every calculator.
10. **Income Tax calculator:** add the missing 500+ word section. Cover the slab maths, a worked example under each regime, 87A marginal relief, surcharge and cess, and new Income-tax Act 2025 section mapping that a reviewer has checked.

### P2: fix within 60–90 days (depth and citability)
11. Expand the 3 sampled blog posts (and probably the rest) to 1,200–1,800 words, each with one worked computation, one table and 3 or more **linked** primary sources (CBIC, CBDT/incometax.gov.in, RBI, NSI, AMFI).
12. Turn all "Source:" lines into hyperlinks and add a visible "Last verified" date to each calculator. Emit `dateModified` only when the verified content changes.
13. Add first-hand experience content: anonymised reader case studies ("a ₹14L Pune salary: here is how the regime choice played out"), and ITR-portal screenshots in the filing guides.
14. Homepage: add 300+ words on methodology and who is behind the site. Remove unsupported claims ("Trusted by...", "0s Load Time").
15. Fix the doubled brand in titles (layout template plus page title), and remove "PaisaBatao" from the /blog and /terms-of-use descriptions.
16. Cut the EMI-reduction section on /emi-calculator down to a link to the blog post.

---

## Structured findings (for audit-data.json, category "Content Quality")

```json
{
  "category": "Content Quality",
  "audit_date": "2026-11-14",
  "scores": {
    "content_quality": 48,
    "eeat_total": 27,
    "eeat": {"experience": 18, "expertise": 36, "authoritativeness": 15, "trustworthiness": 36},
    "ai_citation_readiness": 50
  },
  "metadata_template": {"site_risk": "low", "templated_ratio": 0.0, "shared_cta_phrases": {}, "pages_checked": 21},
  "findings": [
    {"id": "no-named-authors", "severity": "critical", "pages": ["all"], "detail": "No human author or reviewer anywhere; Article.author is Organization"},
    {"id": "backdated-publish-dates", "severity": "critical", "pages": ["/blog"], "detail": "6/9 posts dated Jan-Mar 2025, before domain launch; FY 2026-27 article dated 1 Mar 2025"},
    {"id": "factual-errors-ymyl", "severity": "high", "pages": ["/ppf-calculator", "/emi-calculator", "/gst-calculator", "/blog/new-vs-old-tax-regime-2025", "/income-tax-calculator", "/blog/home-loan-emi-tips"], "detail": "PPF table vs widget mismatch; ELSS LTCG 10% (now 12.5%); insurance and restaurants mis-slabbed under GST 2.0; 3.75L regime breakeven obsolete; EMI amortisation month-120 split wrong"},
    {"id": "contact-canonical-homepage", "severity": "high", "pages": ["/contact"], "detail": "canonical=https://www.paisabatao.in and homepage title/description"},
    {"id": "privacy-policy-inconsistency", "severity": "high", "pages": ["/privacy-policy", "/contact"], "detail": "Claims no name/email collected while contact form requires both; email mismatch (domain vs personal Gmail)"},
    {"id": "disclaimer-404", "severity": "medium", "pages": ["/disclaimer"], "detail": "No standalone disclaimer; only SIP calculator has a per-page caveat"},
    {"id": "about-page-no-people", "severity": "high", "pages": ["/about"], "detail": "No founder, entity, address, credentials or editorial policy"},
    {"id": "legal-framework-currency", "severity": "medium", "pages": ["/hra-calculator", "/fd-calculator", "/income-tax-calculator", "/blog/new-vs-old-tax-regime-2025"], "detail": "Cites Income Tax Act 1961 sections for FY 2026-27; verify against Income-tax Act 2025"},
    {"id": "income-tax-calc-thin", "severity": "medium", "pages": ["/income-tax-calculator"], "detail": "No formula/worked-example section unlike other calculators"},
    {"id": "blog-thin-ymyl", "severity": "medium", "pages": ["/blog/*"], "detail": "Posts ~490-545 words, no sources, no tables, no worked computations"},
    {"id": "homepage-thin", "severity": "low", "pages": ["/"], "detail": "~240 words; unsupported 'Trusted by' claim"},
    {"id": "bulk-updated-stamp", "severity": "medium", "pages": ["/blog/*"], "detail": "All checked posts dateModified 2026-04-20 without substantive changes"},
    {"id": "sources-unlinked", "severity": "medium", "pages": ["calculators"], "detail": "Source lines are plain text, no hyperlinks to primary sources"},
    {"id": "duplicate-brand-in-title", "severity": "low", "pages": ["/blog", "/privacy-policy", "/terms-of-use", "/about"], "detail": "'| PaisaBatao | PaisaBatao'"},
    {"id": "near-duplicate-calculators", "severity": "none", "pages": ["calculators"], "detail": "Max 5-gram Jaccard 0.03 - no duplication issue"},
    {"id": "readability", "severity": "none", "pages": ["all"], "detail": "FK grade 6.5-8.5, FRE 53-69 - good"}
  ]
}
```
