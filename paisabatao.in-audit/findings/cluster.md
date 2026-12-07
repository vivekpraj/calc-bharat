# Topic Clusters & Internal Linking: paisabatao.in

**Audit date:** 2026-12-08 (supersedes the 2026-11-14 version of this file)
**Trigger:** GSC Coverage. 6 of 9 blog articles are stuck in "Discovered - currently not indexed".
**Category:** Content Architecture
**Sources of truth:** `lib/blog/articles.ts`, `app/blog/page.tsx`, `app/blog/BlogArticles.tsx`, `components/BlogCard.tsx`, `app/blog/[slug]/page.tsx`, all `app/*-calculator/page.tsx`, `app/page.tsx`, `components/Navbar.tsx`, `components/Footer.tsx`, `app/sitemap.ts`, git history of `lib/blog/articles.ts`.

---

## 0. Executive summary

| # | Finding | Severity |
|---|---|---|
| 1 | **No article links to any other article.** Article bodies are plain strings (`Section.paragraphs: string[]`), and `app/blog/[slug]/page.tsx` renders them as text, so in-body links are impossible. The template has no "Related articles" block. The 3 indexed articles pass **zero** equity to the 6 un-indexed ones. | Critical |
| 2 | **Every article has about 2 inbound internal links**: one `/blog` card plus one calculator chip. `ppf-vs-elss` has 3. Indexed and un-indexed articles have the *same* link count, so link count alone does not explain the split. The likely cause is low crawl priority across the whole `/blog/*` pattern, compounded by thin or duplicative content (see #4, #5). | Critical |
| 3 | **The homepage links to zero articles**, and the footer links to zero articles. The `/blog` cards use the identical anchor text "Read article →" for all 9 links. The card title is an `<h2>`, not a link. | High |
| 4 | **Four of the 6 un-indexed articles are thin (about 490-560 words), and a calculator page already covers their topic in more depth:** `ppf-calculator` has a PPF vs ELSS vs NPS table; `emi-calculator` has the FAQ "How can I reduce my loan EMI?" with the same 5 levers; `hra-calculator` has a worked example, the 8-metro list and common mistakes. To Google, these articles look like lower-value duplicates of URLs it has already indexed. | High |
| 5 | **Backdated publish dates.** Six articles show `publishedAt` dates in Jan-Mar 2025. Git shows they were first committed on **2026-04-13**, 13-15 months later and before the domain's May 2025 launch. All six also carry an identical `updatedAt: 2026-04-20`. `new-vs-old-tax-regime-2025` is dated 2025-03-01 but discusses "FY 2026-27". | High (trust) |
| 6 | **Factual contradictions between the site's own pages.** `hra-exemption-guide` lists 4 metro cities; `hra-calculator` lists 8 (effective 1 Apr 2026). `how-to-file-itr` says ITR-1 cannot report capital gains and that the ITR-4 limit is ₹2 cr; `which-itr-form` says LTCG up to ₹1.25L is allowed and the limit is ₹3 cr. `itr-filing-last-date-2026` cites "Section 428 of the Income Tax Act 2025" for the late fee, while `how-to-file-itr` (correctly) says AY 2026-27 falls under the 1961 Act, so s.234F applies. | High (E-E-A-T) |
| 7 | **Belated ITR deadline is 31 Dec 2026, 23 days away.** No page targets "belated return". `itr-filing-last-date-2026` mentions it in one bullet and is not indexed. It also says the revised-return deadline is 31 Dec 2026; multiple sources report that Budget 2026 moved it to **31 Mar 2027**. | Critical (time-bound) |
| 8 | **Hub gaps.** There is no Income Tax Slabs pillar, no GST Rates reference page, no crawlable category hubs (the `/blog` filters are JS-only buttons), and breadcrumb category levels have no `href`. | High |
| 9 | **Cannibalization (on-page).** `/income-tax-calculator` has "New vs Old Tax Regime" in its title and repeats the article's break-even paragraph almost verbatim. `how-to-file-itr` Step 3 duplicates `which-itr-form` and contradicts it. | Medium |
| 10 | **Unresolved items from the 2026-11-14 audit.** Fixed: the CTAs for ppf-vs-elss and home-loan-emi-tips, and the BoB EMI figure. Still open: income-tax-calc does not link to new-vs-old; home-loan-emi-calc does not link to home-loan-emi-tips; the loan sub-pages are dead ends; gst-calc does not link to the invoice generator; the EMI figures ₹44,115 should be **₹44,186** and ₹39,345 should be **₹39,335** (`app/home-loan-emi-calculator/page.tsx` L54, L69-71). `getRelatedCalculator()` in `articles.ts` L708 is now dead code and still maps Investment to SIP. | Medium |

---

## 1. Internal link equity: inbound links per article

Counted from source. Nav and footer link only to `/blog`, never to individual articles.

| Article | GSC status | Words* | `/blog` card | Calculator chips linking in | Article → article | Homepage | **Total inbound** | Click depth |
|---|---|---|---|---|---|---|---|---|
| which-itr-form-to-file-ay-2026-27 | Indexed | ~1,240 | 1 | income-tax-calculator | 0 | 0 | **2** | 2 |
| new-vs-old-tax-regime-2025 | Indexed | ~570 | 1 | salary-calculator | 0 | 0 | **2** | 2 |
| sip-vs-lumpsum | Indexed | ~530 | 1 | sip-calculator | 0 | 0 | **2** | 2 |
| how-to-file-itr-fy-2025-26 | **Not indexed** | ~1,250 | 1 | income-tax-calculator | 0 | 0 | **2** | 2 |
| itr-filing-last-date-2026 | **Not indexed** | ~1,140 | 1 | income-tax-calculator | 0 | 0 | **2** | 2 |
| home-loan-emi-tips | **Not indexed** | ~540 | 1 | emi-calculator (*not* home-loan-emi-calculator) | 0 | 0 | **2** | 2 |
| gst-for-freelancers | **Not indexed** | ~490 | 1 | gst-calculator | 0 | 0 | **2** | 2 |
| hra-exemption-guide | **Not indexed** | ~520 | 1 | hra-calculator | 0 | 0 | **2** | 2 |
| ppf-vs-elss | **Not indexed** | ~560 | 1 | ppf-calculator, fd-calculator | 0 | 0 | **3** | 2 |

*Approximate words, from string content in `articles.ts`.

**Answers to the brief:**
- **How many internal links point to the 6 un-indexed articles?** 2 each (3 for ppf-vs-elss). That is below the 3-link minimum and gives Google no reason to raise their crawl priority.
- **Do the indexed articles link to the un-indexed ones?** **No.** No article links to any other article.
- **Outbound from every article page:** the "← Back to Articles" link to `/blog`, one "Related Tool" calculator card, and the nav/footer. Nothing else.
- **Why are 3 indexed and 6 not, when link signals are equal?** Google sampled a few `/blog/*` URLs, saw generic, thin or duplicative content with weak linking, and deprioritized the rest of the pattern. Two of the three indexed URLs serve topics no calculator page answers in depth (ITR form choice, regime choice), so they had unique value. The stuck ones either duplicate a calculator page (ppf, hra, home-loan) or contradict a sibling article (how-to-file, last-date). This is an inference; GSC cannot confirm causation.

**Unlinked brand mentions that should be links today** (text exists, but no hyperlink can render):

| Article | Unlinked mention | Should link to |
|---|---|---|
| gst-for-freelancers | "Use our GST Invoice Generator" | `/gst-invoice-generator` (the card CTA goes to gst-calculator instead) |
| hra-exemption-guide | "Use our HRA Calculator", "claim … when filing your ITR", "only under the old tax regime" | `/hra-calculator`, `how-to-file-itr`, `new-vs-old` |
| ppf-vs-elss | "Use our PPF Calculator … Pair it with our SIP Calculator", "only under the old tax regime" | `/ppf-calculator`, `/sip-calculator`, `new-vs-old` |
| home-loan-emi-tips | "Use our EMI Calculator", Tip 4 "Section 24(b) … old tax regime" | `/home-loan-emi-calculator`, `new-vs-old` |
| new-vs-old | "Use our Income Tax Calculator", HRA, 80C (PPF/ELSS), home loan interest | calc, `hra-exemption-guide`, `ppf-vs-elss`, `home-loan-emi-tips` |
| how-to-file-itr | Step 3 "Choose the Correct ITR Form", Step 5 calculator, "Rent receipts — HRA" | `which-itr-form`, calc, `hra-exemption-guide` |
| which-itr-form | Income Tax Calculator, deadlines in each form section, ITR-3 freelancers | calc, `itr-filing-last-date-2026`, `gst-for-freelancers` |
| itr-filing-last-date-2026 | Income Tax Calculator, ITR-1/2/3/4 references | calc, `which-itr-form`, `how-to-file-itr` |
| sip-vs-lumpsum | "Use our SIP Calculator", STP/debt funds | `/sip-calculator`, `ppf-vs-elss` (ELSS SIP) |

---

## 2. Cluster architecture (current state)

The calculators act as de facto hubs. None of the five clusters is a working hub-and-spoke: a hub is supposed to link to all of its spokes, spokes link back to it, and siblings link to each other.

| Cluster | De facto hub | Spokes (existing) | Hub → spokes | Spokes → hub | Spoke ↔ spoke | Verdict |
|---|---|---|---|---|---|---|
| **Tax** (ITR + planning) | `/income-tax-calculator` | which-itr, how-to-file, itr-last-date, new-vs-old | 3 of 4 (missing new-vs-old) | 4 of 4 (CTA card only) | **0** | Partial. No pillar; the calculator is a tool, not a topic hub. |
| **Salary** | `/salary-calculator` | `/hra-calculator`, hra-exemption-guide | 0 of 2 (salary links only to new-vs-old) | hra-guide → hra-calc only | hra-calc ↔ hra-guide (1 of 2 directions linked) | Broken |
| **Loans** | `/emi-calculator` | home/car/personal/education calcs, home-loan-emi-tips | 5 of 5 | 0 of 4 calcs (dead ends); tips → home-loan calc | 0 | Broken. Wrong parent: tips is linked from `/emi-calculator`, not from `/home-loan-emi-calculator`. |
| **Investment** | `/sip-calculator` + `/ppf-calculator` | sip-vs-lumpsum, ppf-vs-elss, `/fd-calculator` | 1 each | CTA only | 0 | Split hub, no pillar |
| **GST** | `/gst-calculator` | gst-for-freelancers, `/gst-invoice-generator` | 1 of 2 (no invoice-gen link) | 0 of 2 | 0 | Broken |

Visible breadcrumbs (`Breadcrumb` in each `*Client.tsx`) render "Home > Tax Calculators > …", but the category level has **no `href`**, so no category hub exists. Article pages show no breadcrumb at all; it exists only as JSON-LD.

---

## 3. Blog index → article links

- `app/blog/page.tsx` renders `BlogArticles` ("use client"). The initial state is "All", so all 9 `<a href="/blog/{slug}">` are in the SSR HTML. **Crawlable: yes.**
- **Weak anchors:** `BlogCard.tsx` L50-55 links only the text "Read article →", the same for every card. The title (`<h2>`, L38) is not a link, so Google gets no topical anchor text from the strongest blog page.
- **Category filters are `<button>` elements with JS state.** No crawlable `/blog/tax`, `/blog/gst` and so on, so there are no cluster index pages.
- The order is array order, not date order or priority order. There is no "featured" slot for urgent content (belated ITR).
- `/blog` is linked from the Navbar (desktop + mobile) and the Footer, so it sits at depth 1. Fine.

**Fix:** wrap the card title in the `<Link>` (descriptive anchor), add crawlable category hub routes, and add a pinned "Featured" slot.

---

## 4. Calculator → article links

| Calculator | Links to article(s) | Gap |
|---|---|---|
| income-tax-calculator | which-itr, how-to-file, itr-last-date | **Missing new-vs-old** (its closest match), hra-guide, ppf-vs-elss, and the future belated-ITR guide |
| salary-calculator | new-vs-old | Missing hra-exemption-guide |
| hra-calculator | hra-exemption-guide | OK. Add new-vs-old ("HRA only in old regime") |
| emi-calculator | home-loan-emi-tips | OK |
| **home-loan-emi-calculator** | **none** | **Missing home-loan-emi-tips.** It is the logical parent, and its own "Tips to reduce" block overlaps the article. |
| car / personal / education loan calcs | none | Dead ends: no link even back to `/emi-calculator` |
| sip-calculator | sip-vs-lumpsum | Add ppf-vs-elss (ELSS SIP) |
| ppf-calculator | ppf-vs-elss | OK |
| fd-calculator | ppf-vs-elss | OK (weak topical fit). Add an FD vs RD guide once built. |
| gst-calculator | gst-for-freelancers | Missing a `/gst-invoice-generator` link |
| gst-invoice-generator | none | Missing gst-for-freelancers |

All chip links use plain `<a>` (fine for SEO) inside a "Related … Guides" `<section>` below the FAQ, the lowest-value position on the page.

---

## 5. Article → article links

**Zero.** Root cause: `Section.paragraphs: string[]` has no link syntax, and `app/blog/[slug]/page.tsx` L149-156 renders each paragraph as a plain `<p>{para}</p>`.

**Minimal fix (load-bearing):** support markdown-style links inside strings and add a `related` field.

```ts
// lib/blog/articles.ts: Article interface
related?: string[];            // slugs, 3 same-cluster + 1 cross-cluster
relatedCalc?: { label: string; href: string };

// app/blog/[slug]/page.tsx: replace {para} with renderInline(para)
function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)]+\))/g);
  return parts.map((p, i) => {
    const m = p.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    return m ? <Link key={i} href={m[2]} className="text-brand-600 underline">{m[1]}</Link> : p;
  });
}
```
Apply `renderInline` to `bullets` as well. Then render a "Related guides" block from `article.related` above the Related Tool card. Restricting the pattern to `/`-prefixed internal paths keeps external links out.

---

## 6. Target link matrix (rescue plan for the 6 un-indexed URLs)

**M** = mandatory, **R** = recommended (same cluster), **O** = optional (cross-cluster). Every link here should be an in-body contextual link unless marked "block".

### From the 3 indexed articles (highest-value change; ships equity directly)
| From (indexed) | To (un-indexed) | Type | Anchor |
|---|---|---|---|
| which-itr-form | how-to-file-itr-fy-2025-26 | R | "step-by-step guide to filing ITR online" |
| which-itr-form | itr-filing-last-date-2026 | R | "ITR due dates and belated return deadline" |
| which-itr-form (ITR-3 section) | gst-for-freelancers | O | "GST registration rules for freelancers" |
| new-vs-old | hra-exemption-guide | O | "HRA exemption (old regime only)" |
| new-vs-old | ppf-vs-elss | O | "PPF vs ELSS for Section 80C" |
| new-vs-old | home-loan-emi-tips | O | "home loan interest under Section 24(b)" |
| new-vs-old | how-to-file-itr-fy-2025-26 | R | "how to select your regime while filing ITR" |
| sip-vs-lumpsum | ppf-vs-elss | R | "ELSS: SIP with a tax benefit" |

### Hubs and other pages
| From | To | Type | Anchor |
|---|---|---|---|
| Homepage (new "Latest guides" section, 6 cards) | belated-ITR guide, itr-last-date, how-to-file, hra-guide, ppf-vs-elss, gst-for-freelancers | M | article titles |
| /income-tax-calculator | new-vs-old, hra-guide, ppf-vs-elss (add to chips); belated guide (top banner) | M | descriptive |
| /home-loan-emi-calculator | home-loan-emi-tips | M | "5 ways to reduce home loan EMI without prepaying" |
| /salary-calculator | hra-exemption-guide | M | "HRA exemption rules" |
| /gst-calculator | /gst-invoice-generator | M | "free GST invoice generator" |
| /gst-invoice-generator | gst-for-freelancers, /gst-calculator | M | |
| car/personal/education calcs | /emi-calculator + 2 sibling calcs + home-loan-emi-tips | M/R | |
| /sip-calculator | ppf-vs-elss | O | "ELSS for tax saving" |
| how-to-file-itr | which-itr-form, itr-last-date, hra-guide, /income-tax-calculator | R/M | |
| itr-last-date | how-to-file-itr, which-itr-form, belated guide | R | |
| hra-exemption-guide | /hra-calculator, new-vs-old, how-to-file-itr, /salary-calculator | M/O | |
| ppf-vs-elss | /ppf-calculator, /sip-calculator, new-vs-old, sip-vs-lumpsum | M/R/O | |
| home-loan-emi-tips | /home-loan-emi-calculator, new-vs-old | M/O | |
| gst-for-freelancers | /gst-invoice-generator, /gst-calculator, which-itr-form | M/O | "ITR-3 or ITR-4 for freelancers" |
| BlogCard | each article | M (block) | the **title** as anchor |

**Projected inbound after the fix:** every un-indexed article goes from 2 links to 5-8 contextual links, including at least one from an already-indexed article and one from the homepage.

**After shipping:** set honest `updatedAt` values on edited articles, let the sitemap `lastmod` follow, and use GSC URL Inspection → Request Indexing for the 6 URLs, belated-ITR first.

---

## 7. Missing hub / cluster pages

| Missing page | Role | Primary keyword | Links out to | Priority |
|---|---|---|---|---|
| `/income-tax-slabs` (FY 2026-27, plus the FY 2025-26 table for ITR filers) | **Tax pillar** (2,500-3,500 words) | income tax slab 2026-27 | calc, new-vs-old, which-itr, how-to-file, last-date, belated, hra-guide, ppf-vs-elss | High (peaks Feb-Jul; build in Jan) |
| `/gst-rates` (GST rate list 2026, post-rationalisation) | **GST pillar** / reference table | gst rates list 2026 | gst-calc, invoice-gen, gst-for-freelancers | High. Verify current slabs on cbic-gst.gov.in. |
| `/blog/category/{tax,loans,investment,gst,salary}` | Crawlable cluster index pages (replace the JS-only filters) | n/a | all articles in the category plus the hub calculator | High (cheap) |
| ITR filing hub, e.g. `/blog/itr-filing-guide` (or a section of `/income-tax-slabs`) | Sub-hub for the 4-5 ITR articles | itr filing guide | which-itr, how-to-file, last-date, belated, revised/ITR-U | Medium |
| Section 80C deductions list | Bridge hub between Tax and Investment | 80c deductions list | ppf-vs-elss, ppf-calc, sip-calc, new-vs-old, home-loan-emi-tips | Medium |
| Breadcrumb category `href`s | Point "Tax Calculators", "Loan & EMI" and others at the category hubs | n/a | n/a | Medium |

---

## 8. Keyword cannibalization

| Pages | Overlap | Severity | Fix |
|---|---|---|---|
| `/income-tax-calculator` vs `/blog/new-vs-old-tax-regime-2025` | Calculator title: "Income Tax Calculator 2026-27 — **New vs Old Tax Regime** India". FAQ Q1 repeats the article's break-even text (₹12.75L / ₹5.4L / ₹7L) almost word for word. The calculator does not link to the article. | **Medium** | Calculator title: "Income Tax Calculator FY 2026-27 (Old vs New Regime Comparison)", which keeps the tool intent. Cut the FAQ answer to 2 lines plus a link to the article. The article owns "new vs old tax regime which is better". Consider an evergreen slug, `/blog/new-vs-old-tax-regime` (301 from the `-2025` slug, update the salary-calc link). |
| `how-to-file-itr` Step 3 vs `which-itr-form` | The same "choose the correct ITR form" section with **contradictory facts** (ITR-1 capital gains; ITR-4 ₹2 cr vs ₹3 cr) | **Medium** | Cut Step 3 to 2 sentences plus a link to which-itr-form. Fix the facts. |
| `/hra-calculator` vs `hra-exemption-guide` | The calculator has more, and fresher, content (worked example, 8-metro list, common mistakes) than the guide | **Medium** (likely contributes to non-indexing) | Repurpose the guide: target "HRA exemption rules / how to claim HRA without Form 16 / rent paid to parents / landlord PAN". Update the metro list. Remove the formula duplication and link to the calculator for the math. |
| `/emi-calculator` FAQ + `/home-loan-emi-calculator` "Tips" block vs `home-loan-emi-tips` | Same 5 levers (negotiate, balance transfer, tenure, fixed→floating, prepay) | Low-Medium | Expand the article to about 1,200 words with worked numbers (balance-transfer break-even, tenure table). Shrink the calculator blocks to 1-2 lines plus a link. |
| `/ppf-calculator` PPF/ELSS/NPS table vs `ppf-vs-elss` | Same comparison | Low-Medium | The article adds post-tax return scenarios (₹1.5L/yr for 15y at 7.1% vs 12% with LTCG). Retitle to "PPF vs ELSS: Returns, Lock-in & Post-Tax Value Compared". |
| `/fd-calculator` ("FD Calculator … & RD Maturity Amount") vs future `/rd-calculator` | Would compete | Low (future) | Once the RD calculator ships, drop "RD" from the FD title and link FD → RD. |
| `itr-filing-last-date-2026` vs the new belated-ITR guide | SERP overlap = 2 shared URLs (interlink tier) | Low | Separate URLs. The last-date article keeps the full calendar; the belated guide owns "belated return / how to file after deadline". Interlink both ways. |

**Primary-keyword uniqueness:** PASS. No two URLs have the same primary keyword, but the overlaps above need to be resolved.

---

## 9. Content freshness

| Article | `publishedAt` shown | **First committed (git)** | `updatedAt` shown | Issue |
|---|---|---|---|---|
| hra-exemption-guide | 2025-01-10 | 2026-04-13 | 2026-04-20 | Backdated 15 months; predates the May 2025 domain launch. **Stale:** 4 metros, but 8 apply from 1 Apr 2026. |
| sip-vs-lumpsum | 2025-01-20 | 2026-04-13 | 2026-04-20 | Backdated 15 months |
| home-loan-emi-tips | 2025-02-14 | 2026-04-13 | 2026-04-20 | Backdated 14 months |
| gst-for-freelancers | 2025-02-28 | 2026-04-13 | 2026-04-20 | Backdated 14 months. **Inaccurate:** "Upwork/Fiverr: registration mandatory irrespective of turnover". Service suppliers via e-commerce operators are exempt below the threshold (N/N 65/2017-CT), and overseas platforms are exports. |
| new-vs-old-tax-regime-2025 | 2025-03-01 | 2026-04-13 | 2026-04-20 | Backdated. A March 2025 date on an article about "FY 2026-27" is an anachronism. |
| ppf-vs-elss | 2025-03-10 | 2026-04-13 | 2026-04-20 | Backdated 13 months |
| itr-filing-last-date-2026 | 2026-04-23 | 2026-04-23 | n/a | Date OK. **Stale/incorrect:** revised return listed as 31 Dec 2026 (reported moved to 31 Mar 2027); late fee attributed to "s.428 of the 2025 Act" (AY 2026-27 is under the 1961 Act, so s.234F); ITR-U 48-month window attributed to Budget 2026 (verify; it was introduced by Finance Act 2025). |
| how-to-file-itr-fy-2025-26 | 2026-04-24 | 2026-04-24 | n/a | Date OK. Contradicts which-itr-form (see §0 #6). |
| which-itr-form-to-file-ay-2026-27 | 2026-04-27 | 2026-04-30 | n/a | 3-day backdate (minor). The "new for AY 2026-27" 44AD ₹3 cr / 44ADA ₹75L thresholds date from Finance Act 2023; verify the framing. |

**Fix:** set `publishedAt` to the real first-publish date (2026-04-13, or the actual deploy date). Set `updatedAt` only when content materially changes. Edits on 2026-11-05 and 2026-11-14 changed article text without bumping `updatedAt`. Uniform fake-old dates plus one blanket update date is a pattern that Google's systems and quality raters treat as a trust negative for YMYL finance content.

---

## 10. New cluster opportunities

### 10.1 Belated ITR: URGENT (deadline 31 Dec 2026, 23 days left)

SERP check (2026-12-08): "belated ITR last date 31 Dec 2026" vs "ITR filing last date 2026" share **2 URLs** (bankbazaar due-date, businesstoday 569746). That puts them in the interlink tier, so the belated guide gets its own URL. The belated SERP rewards penalty/how-to pages (cleartax belated-return, bajajfinserv penalty, caclubindia AY 2026-27 penalty).

**Reality check:** a new URL on a site where 6 URLs are stuck in "Discovered" may not be indexed within 23 days. Do both of the following, in this order:

1. **Today: update `itr-filing-last-date-2026`, a URL Google already knows.** Add a top section, "Missed 31 July / 31 August? File a belated return by 31 December 2026", that covers s.139(4), the s.234F fee (₹1,000 / ₹5,000), s.234A interest, the loss of loss carry-forward, and that refunds are still allowed. Correct the revised-return date (31 Mar 2027 with the s.234-I fee, per Budget 2026 reporting; verify on incometax.gov.in) and the s.428 error. Set `updatedAt: 2026-12-08`. Link it from the homepage and the income-tax calculator banner. Request indexing in GSC.
2. **Today: publish `/blog/belated-itr-filing`.** Use an **evergreen slug** so it can be reused for AY 2027-28. Primary keyword: "belated return filing"; secondary: "belated ITR last date 2026", "how to file ITR after due date", "penalty for late ITR filing AY 2026-27". Template: how-to guide, 1,200-1,500 words. Steps on the portal: select s.139(4) and the 234F challan. Add an FAQ block. Link it from the homepage "Latest guides", an `/income-tax-calculator` banner, all 4 tax articles, and the `/blog` featured slot. Add it to the sitemap with a real `lastmod`.
3. **January 2027 follow-ups (same cluster):** "ITR-U: updated return after 31 Dec" (window to 31 Mar 2031) and "Revised return till 31 Mar 2027".

### 10.2 RD Calculator
- RD currently lives inside `/fd-calculator` ("FD / RD Calculator"). The "rd calculator" SERP is 100% dedicated RD URLs (groww, cleartax, angelone, 5paisa, godigit, dhan). It shares **0 URLs** with "fd calculator" even though the same domains rank for both, so Google expects a separate page and the FD page cannot rank for RD.
- Build `/rd-calculator` (quarterly compounding, plus a bank and post-office rate table). It joins the Investment/Savings cluster: link FD ↔ RD ↔ PPF, add it to the homepage and nav, and drop "RD" from the FD title.

### 10.3 SWP Calculator
- The "swp calculator" SERP is all dedicated tools (zerodha, groww-style AMC/broker tools, cleartax). It shares 0 URLs with SIP SERPs, so it needs its own page.
- Build `/swp-calculator` in the Investment cluster, linked from the SIP calculator and sip-vs-lumpsum. Optional later spokes: "SWP taxation" and "SWP vs FD interest for monthly income". A lumpsum calculator would complete the SIP cluster and give `sip-vs-lumpsum` a matching tool.

---

## 11. Target cluster architecture

| Cluster | Pillar / hub | Spokes (existing + new) |
|---|---|---|
| Tax | `/income-tax-slabs` (new pillar) + `/income-tax-calculator` (tool hub) | new-vs-old, which-itr, how-to-file, itr-last-date, **belated-itr-filing (new)**, ITR-U (new, Jan) |
| Salary | `/salary-calculator` | `/hra-calculator`, hra-exemption-guide (repurposed), EPF calc (future) |
| Loans | `/emi-calculator` | 4 loan calcs (with back/sibling links), home-loan-emi-tips (expanded), home-loan tax benefits (future) |
| Investment & Savings | `/sip-calculator` + `/ppf-calculator` | sip-vs-lumpsum, ppf-vs-elss, `/fd-calculator`, **`/rd-calculator` (new)**, **`/swp-calculator` (new)**, 80C list (future) |
| GST | `/gst-rates` (new pillar) + `/gst-calculator` | `/gst-invoice-generator`, gst-for-freelancers (fact-fixed) |

---

## 12. Prioritised action list

| # | Action | Files | Effort | Impact |
|---|---|---|---|---|
| 1 | Update itr-last-date with the belated section and fact fixes; publish `/blog/belated-itr-filing`; homepage plus calculator banner; GSC Request Indexing | `lib/blog/articles.ts`, `app/page.tsx`, `app/income-tax-calculator/page.tsx` | S | Critical (time-bound) |
| 2 | Inline-link support plus a `related[]` block in the article template | `app/blog/[slug]/page.tsx`, `lib/blog/articles.ts` | S | Critical |
| 3 | Add the §6 links from the 3 indexed articles to the 6 un-indexed ones; convert the unlinked mentions in §1 | `lib/blog/articles.ts` | S | Critical |
| 4 | Homepage "Latest guides" section (6 article links) | `app/page.tsx` | S | High |
| 5 | BlogCard: make the title the link | `components/BlogCard.tsx` | XS | High |
| 6 | Fix publish dates to the real ones; honest `updatedAt` | `lib/blog/articles.ts` | XS | High |
| 7 | Fix factual contradictions (HRA metros, ITR-1 capital gains, ITR-4 limit, s.428 vs 234F, revised return date, GST e-commerce claim) | `lib/blog/articles.ts` | S | High |
| 8 | Missing calculator → article links (§4), loan sub-page back/sibling links, gst-calc → invoice-gen | `app/*-calculator/page.tsx` | S | High |
| 9 | Expand the 4 thin articles to 1,200+ words with unique angles; reduce duplication on calculator pages | `lib/blog/articles.ts`, calculator pages | M | High |
| 10 | De-cannibalize the income-tax-calc title and FAQ; trim how-to-file Step 3 | `app/income-tax-calculator/page.tsx`, `articles.ts` | XS | Medium |
| 11 | Category hub routes plus breadcrumb hrefs | `app/blog/category/[cat]/page.tsx`, `components/Breadcrumb.tsx` usage | M | Medium |
| 12 | Fix EMI figures (44,115 → 44,186; 39,345 → 39,335); delete dead `getRelatedCalculator` | `app/home-loan-emi-calculator/page.tsx`, `lib/blog/articles.ts` | XS | Medium |
| 13 | `/income-tax-slabs` pillar (before February 2027), `/gst-rates` | new routes | M | High (seasonal) |
| 14 | `/rd-calculator`, `/swp-calculator` | new routes | M | Medium-High |

---

## 13. Pre-delivery validation

| Check | Status |
|---|---|
| No two posts share a primary keyword | PASS. Overlaps flagged in §8 and resolved by retargeting. |
| Every spoke has 3+ incoming internal links | **FAIL today** (8 of 9 articles have 2; ppf-vs-elss has 3). PASS once §6 is applied (5-8 each). |
| Every spoke links to its hub | Partial today (CTA card only; loan sub-pages and invoice generator fail). PASS once §6 is applied. |
| Hub links to every spoke | FAIL (income-tax-calc → new-vs-old, home-loan-calc → tips, salary → hra-guide, gst-calc → invoice-gen are missing) |
| No orphan pages | PASS. No true orphans; all pages are in the sitemap and reachable at depth 2 or less. |
| Template matches intent | PASS (tools = transactional landing pages; vs = comparison; belated = how-to; slabs/GST rates = reference) |
| Word-count targets | FAIL. 6 articles are about 490-570 words (spoke target 1,200-1,800). No pillar exists (target 2,500-4,000). |
| Cluster size constraints | 5 clusters; Tax will hold 6 spokes, so split it into an "ITR filing" sub-hub and "tax planning" |
| SERP overlap supports groupings | PASS. All intra-cluster pairs measured are 0-3 shared URLs (interlink tier), so no merges are needed. |

---

## 14. Structured findings (for `audit-data.json`, category: Content Architecture)

```json
{
  "category": "Content Architecture",
  "audited_at": "2026-12-08",
  "gsc_context": {
    "discovered_not_indexed": ["/blog/gst-for-freelancers", "/blog/home-loan-emi-tips", "/blog/how-to-file-itr-fy-2025-26", "/blog/hra-exemption-guide", "/blog/itr-filing-last-date-2026", "/blog/ppf-vs-elss"],
    "indexed_inferred": ["/blog/new-vs-old-tax-regime-2025", "/blog/sip-vs-lumpsum", "/blog/which-itr-form-to-file-ay-2026-27"]
  },
  "inbound_internal_links": {
    "which-itr-form-to-file-ay-2026-27": 2, "new-vs-old-tax-regime-2025": 2, "sip-vs-lumpsum": 2,
    "how-to-file-itr-fy-2025-26": 2, "itr-filing-last-date-2026": 2, "home-loan-emi-tips": 2,
    "gst-for-freelancers": 2, "hra-exemption-guide": 2, "ppf-vs-elss": 3
  },
  "article_to_article_links": 0,
  "homepage_to_article_links": 0,
  "serp_matrix": [
    {"a": "belated itr last date 2026", "b": "itr filing last date 2026", "shared": 2, "verdict": "separate, interlink"},
    {"a": "rd calculator", "b": "fd calculator", "shared": 0, "verdict": "separate page required"},
    {"a": "swp calculator", "b": "sip calculator", "shared": 0, "verdict": "separate page required"},
    {"a": "how to file itr online", "b": "which itr form to file", "shared": 0, "source": "2026-11-14"},
    {"a": "new vs old tax regime", "b": "income tax calculator", "shared": 0, "source": "2026-11-14"},
    {"a": "hra calculator", "b": "hra exemption calculation rules", "shared": 2, "source": "2026-11-14"}
  ],
  "issues": [
    {"id": "CA-01", "severity": "critical", "title": "Zero article-to-article links; article template cannot render inline links", "location": "app/blog/[slug]/page.tsx L149-156; lib/blog/articles.ts Section type"},
    {"id": "CA-02", "severity": "critical", "title": "All 6 un-indexed articles have 2-3 inbound internal links; indexed articles pass no equity", "location": "site-wide"},
    {"id": "CA-03", "severity": "critical", "title": "Belated ITR (31 Dec 2026) has no targeting page; itr-last-date lists outdated revised-return date", "location": "lib/blog/articles.ts itr-filing-last-date-2026"},
    {"id": "CA-04", "severity": "high", "title": "Homepage and footer link to no articles; blog cards use identical 'Read article' anchor", "location": "app/page.tsx; components/BlogCard.tsx L50-55"},
    {"id": "CA-05", "severity": "high", "title": "Thin articles (about 500 words) duplicated by richer calculator content (ppf, hra, home-loan)", "location": "lib/blog/articles.ts; app/ppf-calculator, app/hra-calculator, app/emi-calculator"},
    {"id": "CA-06", "severity": "high", "title": "6 articles backdated to Jan-Mar 2025 (first committed 2026-04-13); blanket updatedAt 2026-04-20", "location": "lib/blog/articles.ts"},
    {"id": "CA-07", "severity": "high", "title": "Internal factual contradictions: HRA metros 4 vs 8; ITR-1 capital gains; ITR-4 limit; s.428 vs s.234F; GST e-commerce registration claim", "location": "lib/blog/articles.ts"},
    {"id": "CA-08", "severity": "high", "title": "Missing hubs: income tax slabs pillar, GST rates page, crawlable category pages", "location": "app/"},
    {"id": "CA-09", "severity": "medium", "title": "Cannibalization: income-tax-calculator title/FAQ vs new-vs-old article; how-to-file Step 3 vs which-itr-form", "location": "app/income-tax-calculator/page.tsx L8, L18; articles.ts"},
    {"id": "CA-10", "severity": "medium", "title": "Missing calc->article links: income-tax->new-vs-old, home-loan-emi->tips, salary->hra-guide, gst-invoice->gst-freelancers; loan sub-pages dead ends", "location": "app/*-calculator/page.tsx"},
    {"id": "CA-11", "severity": "medium", "title": "Home loan EMI figures wrong: 44,115 -> 44,186; 39,345 -> 39,335", "location": "app/home-loan-emi-calculator/page.tsx L54, L69-71"},
    {"id": "CA-12", "severity": "medium", "title": "RD and SWP calculators missing; RD buried in FD page cannot rank (0 SERP URL overlap)", "location": "app/fd-calculator"},
    {"id": "CA-13", "severity": "low", "title": "Dead code getRelatedCalculator() still maps Investment->SIP", "location": "lib/blog/articles.ts L708-719"}
  ],
  "scorecard": {"articles": 9, "articles_below_3_inbound": 8, "article_to_article_links": 0, "backdated_articles": 7, "factual_contradictions": 6, "missing_hubs": 3, "cannibalization_pairs_medium": 3}
}
```

---

## Sources (SERP and fact checks, 2026-12-08)
- Belated/revised deadlines: [incometax.gov.in ITR FAQ](https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-returns?mobile-app=1), [Business Today 2026-11-26](https://www.businesstoday.in/latest/trends/photo/missed-your-itr-31-december-need-to-correct-one-you-have-three-more-months-this-year-569746-2026-11-26), [Business Standard: revised return deadline extended](https://www.business-standard.com/finance/personal-finance/revised-return-deadline-extended-to-help-belated-filers-global-earners-126020501034_1.html), [Business Today: 3 big changes AY 2026-27](https://www.businesstoday.in/personal-finance/tax/story/itr-due-dates-revised-returns-and-audit-penalties-3-big-tax-changes-from-ay-2026-27-537295-2026-06-17), [caclubindia penalty AY 2026-27](https://www.caclubindia.com/articles/penalty-for-late-filing-of-income-tax-return-for-ay-202627-56020.asp), [cleartax belated return](https://cleartax.in/s/belated-return-not-filed-your-income-tax-return), [cleartax due dates](https://cleartax.in/s/due-date-tax-filing)
- HRA 8 metros: [Business Today draft rules](https://www.businesstoday.in/personal-finance/tax/story/draft-income-tax-rules-2026-whats-changing-in-hra-exemption-for-salaried-employees-515538-2026-02-10), [Moneylife](https://www.moneylife.in/article/new-income-tax-rules-from-1st-april-hra-exemption-extended-to-8-cities-fewer-forms-but-landlord-disclosure-now-mandatory/79998.html)
- RD SERP: [groww](https://groww.in/calculators/rd-calculator), [cleartax](https://cleartax.in/s/rd-calculator), [angelone](https://www.angelone.in/calculators/rd-calculator)
- FD SERP: [zerodha](https://zerodha.com/calculators/fd-calculator/), [cleartax](https://cleartax.in/s/fd-calculator)
- SWP SERP: [zerodha](https://zerodha.com/calculators/swp-calculator/), [cleartax](https://cleartax.in/s/swp-calculator)
- ITR last date SERP: [cleartax](https://cleartax.in/last-date-to-file-itr), [angelone](https://www.angelone.in/news/taxation/itr-filing-deadline-2026-is-the-last-date-july-31-or-august-31-here-s-who-must-file-by-when)
