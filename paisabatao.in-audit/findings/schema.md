# Schema Markup Audit — paisabatao.in
Audit date: 2026-11-14
Pages audited: 5
Tool: render_page.py --mode auto (raw HTTP; Playwright not triggered — JSON-LD is server-rendered via Next.js App Router RSC)

---

## Summary Table

| Page | Blocks detected | Critical | Warnings | Info |
|---|---|---|---|---|
| Homepage | Organization + WebSite | 0 | 2 | 0 |
| /gst-calculator | Org+WebSite + WebApplication + FAQPage | 0 | 2 | 1 |
| /emi-calculator | Org+WebSite + WebApplication + FAQPage | 0 | 2 | 1 |
| /blog/new-vs-old-tax-regime-2025 | Org+WebSite + Article | 1 | 3 | 0 |
| /blog/home-loan-emi-tips | Org+WebSite + Article | 1 | 3 | 0 |

---

## Page 1 — Homepage (https://www.paisabatao.in/)

### Detected Schema
Single `<script type="application/ld+json">` block with an `@graph` containing:
- `Organization` (`@id: https://www.paisabatao.in/#org`)
- `WebSite` (`@id: https://www.paisabatao.in/#website`)

### Validation

#### Organization — PASS with warnings
| Property | Status | Notes |
|---|---|---|
| @context | PASS | `https://schema.org` |
| @type | PASS | `Organization` |
| @id | PASS | `https://www.paisabatao.in/#org` |
| name | PASS | "PaisaBatao" |
| url | PASS | absolute URL |
| logo | PASS | upgraded to `ImageObject` with url, width (180), height (60) |
| description | PASS | present |
| sameAs | MISSING | no social/external profile links — reduces entity disambiguation |
| contactPoint | MISSING | optional but recommended for brand Knowledge Panel |

#### WebSite — PASS with warnings
| Property | Status | Notes |
|---|---|---|
| @context | PASS | `https://schema.org` |
| @type | PASS | `WebSite` |
| @id | PASS | `https://www.paisabatao.in/#website` |
| name | PASS | "PaisaBatao" |
| url | PASS | absolute URL |
| publisher | PASS | references `@id` of Organization |
| potentialAction (SearchAction) | MISSING | SiteLinksSearchBox rich result not enabled |

### Missing Opportunities

**WARNING — SiteLinksSearchBox (`potentialAction` on WebSite)**
Adding a `SearchAction` to the WebSite block enables Google SiteLinksSearchBox in branded SERPs.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.paisabatao.in/#org",
      "name": "PaisaBatao",
      "url": "https://www.paisabatao.in",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.paisabatao.in/icon.svg",
        "width": 180,
        "height": 60
      },
      "description": "Free Indian financial calculators for GST, EMI, SIP, Income Tax, HRA, PPF, FD and salary.",
      "sameAs": [
        "https://twitter.com/paisabatao",
        "https://www.linkedin.com/company/paisabatao"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.paisabatao.in/#website",
      "name": "PaisaBatao",
      "url": "https://www.paisabatao.in",
      "publisher": {
        "@id": "https://www.paisabatao.in/#org"
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://www.paisabatao.in/?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    }
  ]
}
```
Note: Only add `potentialAction` if the site has a functional search endpoint at that URL pattern. If no sitewide search exists, omit it. `sameAs` values above are placeholders — replace with real profile URLs or remove.

---

## Page 2 — /gst-calculator

### Detected Schema
Three `<script type="application/ld+json">` blocks:
1. `@graph` — Organization + WebSite (sitewide, identical to homepage)
2. `WebApplication`
3. `FAQPage` (6 questions)

### Validation

#### WebApplication — PASS with warnings
| Property | Status | Notes |
|---|---|---|
| @context | PASS | `https://schema.org` |
| @type | PASS | `WebApplication` |
| name | PASS | "GST Calculator India" |
| url | PASS | absolute URL |
| description | PASS | present |
| applicationCategory | PASS | "FinanceApplication" |
| operatingSystem | PASS | "Any" |
| offers | PASS | price "0", priceCurrency "INR" |
| creator | PASS | Organization present |
| featureList | MISSING | recommended — describes calculator capabilities |
| screenshot | MISSING | recommended — improves rich result appearance |
| inLanguage | MISSING | recommended — `"en-IN"` |
| creator @id link | MISSING | creator Organization uses inline object; should reference `@id: "https://www.paisabatao.in/#org"` for entity linking |

#### FAQPage — INFO (no Google SERP benefit)
Google retired FAQ rich results for all sites on May 7, 2026. The FAQPage block is structurally valid (6 questions, all with `acceptedAnswer`) and uses correct `https://schema.org` context, but it will not trigger a SERP feature. No removal recommended — leave in place as it carries no penalty and may provide minor AI/GEO signal (unconfirmed).

**WARNING** — The FAQPage JSON-LD contains the Unicode minus sign (U+2212) and other non-ASCII characters. These are valid UTF-8 but verify the page's HTTP `Content-Type` header includes `charset=utf-8` to prevent misparse by crawlers using non-UTF-8 defaults.

### Missing Opportunities

**WARNING — BreadcrumbList**
No BreadcrumbList present. This is a recommended addition for all non-homepage pages and is eligible for Google breadcrumb rich results.

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.paisabatao.in"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "GST Calculator",
      "item": "https://www.paisabatao.in/gst-calculator"
    }
  ]
}
```

**Recommended WebApplication enhancement:**
```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "GST Calculator India",
  "url": "https://www.paisabatao.in/gst-calculator",
  "description": "Free GST calculator for India. Add or remove GST with CGST, SGST & IGST breakdown for all slabs.",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Any",
  "inLanguage": "en-IN",
  "featureList": "Add GST, Remove GST, CGST breakdown, SGST breakdown, IGST breakdown, support for 0% 5% 18% 40% slabs",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "INR"
  },
  "creator": {
    "@id": "https://www.paisabatao.in/#org"
  }
}
```

---

## Page 3 — /emi-calculator

### Detected Schema
Three `<script type="application/ld+json">` blocks:
1. `@graph` — Organization + WebSite (sitewide, identical)
2. `WebApplication`
3. `FAQPage` (6 questions)

### Validation
Identical structure to /gst-calculator. All findings from Page 2 apply:
- WebApplication: PASS with same warnings (missing featureList, screenshot, inLanguage, creator @id link)
- FAQPage: INFO — same retirement status applies
- FAQPage: WARNING — contains U+20B9 (₹ Rupee sign) — same Content-Type charset note applies
- BreadcrumbList: MISSING

**Recommended BreadcrumbList:**
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.paisabatao.in"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "EMI Calculator",
      "item": "https://www.paisabatao.in/emi-calculator"
    }
  ]
}
```

**Recommended WebApplication enhancement:**
```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "EMI Calculator India",
  "url": "https://www.paisabatao.in/emi-calculator",
  "description": "Free EMI calculator for Home, Car, Personal and Education loans in India. Instant monthly EMI with amortization schedule.",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Any",
  "inLanguage": "en-IN",
  "featureList": "Home Loan EMI, Car Loan EMI, Personal Loan EMI, Education Loan EMI, Amortization schedule, Total interest calculation",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "INR"
  },
  "creator": {
    "@id": "https://www.paisabatao.in/#org"
  }
}
```

---

## Page 4 — /blog/new-vs-old-tax-regime-2025

### Detected Schema
Two `<script type="application/ld+json">` blocks:
1. `@graph` — Organization + WebSite (sitewide)
2. `Article`

### Validation

#### Article — FAIL (1 Critical issue)

| Property | Status | Notes |
|---|---|---|
| @context | PASS | `https://schema.org` |
| @type | PASS | `Article` |
| headline | PASS | present, under 110 chars |
| description | PASS | present |
| datePublished | PASS | `2025-03-01` — ISO 8601 |
| dateModified | PASS | `2026-04-20` — ISO 8601 |
| image | PASS (with warning) | ImageObject with url, width 1200, height 630 — see image warnings below |
| author | PASS | Organization — acceptable; see note |
| publisher | PASS (with critical) | Organization present — but **missing `logo`** |
| publisher.logo | **CRITICAL — MISSING** | Google's Article rich result requires `publisher.logo` as an ImageObject. Without it the Article cannot render as a rich result. |
| mainEntityOfPage | PASS | absolute URL present |
| url | MISSING | recommended — the canonical URL of the article |
| inLanguage | MISSING | recommended — `"en-IN"` |
| keywords | MISSING | recommended |
| wordCount | MISSING | optional but useful signal |

**CRITICAL — publisher.logo missing**
Google's Article rich result documentation lists `publisher.logo` as a required property. The current publisher block only has `name` and `url`. All article pages will fail rich result eligibility until this is added.

**WARNING — Generic shared image**
Both blog articles use the identical image URL `https://www.paisabatao.in/og-article.svg`. Google recommends article-specific images that represent the article content. A single generic image across all articles reduces eligibility for image-enhanced rich results and may cause duplicate content signals in Google's image index.

**WARNING — SVG image format**
Both `image.url` (og-article.svg) and the Organization `logo.url` (icon.svg) point to SVG files. Google's structured data documentation specifies that images should be in JPG, PNG, GIF, or WebP format. SVG is not listed as supported. Crawlers and rich result renderers may not process SVG correctly. Recommended: provide JPG or WebP equivalents (minimum 696px wide; 1200x630 preferred for articles).

**WARNING — author as Organization**
The `author` is set to `Organization`. This is technically valid, but Google's author rendering in Article rich results is optimised for `Person` authors with a `name` and optionally `url`/`sameAs`. If articles have no individual byline, Organization is acceptable — flag this as a future consideration if the site adds author profiles.

### Missing Opportunities

**BreadcrumbList — MISSING**
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.paisabatao.in"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://www.paisabatao.in/blog"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "New vs Old Tax Regime: Which Should You Choose in FY 2026-27?",
      "item": "https://www.paisabatao.in/blog/new-vs-old-tax-regime-2025"
    }
  ]
}
```

**Corrected Article block (fixes Critical + Warnings):**
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "New vs Old Tax Regime: Which Should You Choose in FY 2026-27?",
  "description": "The Union Budget 2025 revised the new tax regime slabs. Here is a clear breakdown to help you decide which regime saves you more tax this financial year.",
  "url": "https://www.paisabatao.in/blog/new-vs-old-tax-regime-2025",
  "datePublished": "2025-03-01",
  "dateModified": "2026-04-20",
  "inLanguage": "en-IN",
  "image": {
    "@type": "ImageObject",
    "url": "https://www.paisabatao.in/images/blog/new-vs-old-tax-regime-2025.jpg",
    "width": 1200,
    "height": 630
  },
  "author": {
    "@type": "Organization",
    "name": "PaisaBatao",
    "url": "https://www.paisabatao.in"
  },
  "publisher": {
    "@type": "Organization",
    "name": "PaisaBatao",
    "url": "https://www.paisabatao.in",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.paisabatao.in/logo.png",
      "width": 180,
      "height": 60
    }
  },
  "mainEntityOfPage": "https://www.paisabatao.in/blog/new-vs-old-tax-regime-2025"
}
```
Note: Replace image URL with the article-specific JPG/WebP path once created. Replace logo URL with a JPG/PNG version of the logo.

---

## Page 5 — /blog/home-loan-emi-tips

### Detected Schema
Two `<script type="application/ld+json">` blocks:
1. `@graph` — Organization + WebSite (sitewide)
2. `Article`

### Validation
Identical structure to Page 4. All findings apply:
- publisher.logo: **CRITICAL — MISSING** (same fix required)
- Generic shared image (og-article.svg): WARNING
- SVG image format: WARNING
- BreadcrumbList: MISSING

**Corrected Article block:**
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "5 Tips to Reduce Your Home Loan EMI Without Prepaying",
  "description": "Struggling with a heavy home loan EMI? These five strategies can meaningfully reduce your monthly outgo without requiring lump sum prepayments.",
  "url": "https://www.paisabatao.in/blog/home-loan-emi-tips",
  "datePublished": "2025-02-14",
  "dateModified": "2026-04-20",
  "inLanguage": "en-IN",
  "image": {
    "@type": "ImageObject",
    "url": "https://www.paisabatao.in/images/blog/home-loan-emi-tips.jpg",
    "width": 1200,
    "height": 630
  },
  "author": {
    "@type": "Organization",
    "name": "PaisaBatao",
    "url": "https://www.paisabatao.in"
  },
  "publisher": {
    "@type": "Organization",
    "name": "PaisaBatao",
    "url": "https://www.paisabatao.in",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.paisabatao.in/logo.png",
      "width": 180,
      "height": 60
    }
  },
  "mainEntityOfPage": "https://www.paisabatao.in/blog/home-loan-emi-tips"
}
```

**BreadcrumbList:**
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.paisabatao.in"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://www.paisabatao.in/blog"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "5 Tips to Reduce Your Home Loan EMI Without Prepaying",
      "item": "https://www.paisabatao.in/blog/home-loan-emi-tips"
    }
  ]
}
```

---

## Cross-Cutting Issues

### 1. Entity linking — inline vs @id reference
The sitewide `@graph` block correctly defines the Organization entity with `@id: "https://www.paisabatao.in/#org"`. However, all page-level blocks (WebApplication, Article) define an inline Organization object rather than referencing the established entity:

**Current (inline — not linked):**
```json
"creator": {
  "@type": "Organization",
  "name": "PaisaBatao",
  "url": "https://www.paisabatao.in"
}
```

**Recommended (linked via @id):**
```json
"creator": {
  "@id": "https://www.paisabatao.in/#org"
}
```
This applies to `creator` on WebApplication blocks and `author`/`publisher` on Article blocks (where structurally possible). Linking via @id helps Google consolidate the entity graph across pages.

### 2. SVG format for logo and article images
Both `Organization.logo.url` and all `Article.image.url` values point to `.svg` files. Google's rich result documentation specifies raster formats (JPG, PNG, WebP, GIF). Provide raster equivalents:
- Logo: add a `logo.png` or `logo.jpg` (min 112x112px; Google recommends 180x60px for publisher logos)
- Article images: create per-article JPG/WebP at 1200x630px

### 3. BreadcrumbList absent on all non-homepage pages
None of the four non-homepage pages include BreadcrumbList. This is an eligible Google rich result that improves SERP appearance and click-through. Priority: add to all calculator and blog pages.

---

## Prioritised Action List

| Priority | Issue | Affects |
|---|---|---|
| Critical | Article `publisher.logo` missing — blocks Article rich result | /blog/new-vs-old-tax-regime-2025, /blog/home-loan-emi-tips |
| High | SVG images not supported by Google rich results — replace with JPG/WebP | All pages (logo + article images) |
| High | BreadcrumbList absent on all non-homepage pages | /gst-calculator, /emi-calculator, both blog pages |
| Medium | Generic shared article image — use article-specific images | Both blog pages |
| Medium | `creator`/`author`/`publisher` use inline Organization — link to `@id` instead | WebApplication + Article pages |
| Low | WebApplication missing `featureList`, `inLanguage` | /gst-calculator, /emi-calculator |
| Low | Organization missing `sameAs` — reduces entity disambiguation | Sitewide (homepage graph block) |
| Low | WebSite missing `potentialAction` (SearchAction) — no SiteLinksSearchBox | Homepage |
| Info | FAQPage blocks — no Google SERP benefit since May 7, 2026; no action required | /gst-calculator, /emi-calculator |
