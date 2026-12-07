# Schema / Structured Data Audit — paisabatao.in
Audit date: 2026-12-08

---

## 1. Schema Inventory (what exists)

| Location | Schema type | Format |
|---|---|---|
| `app/layout.tsx` | Organization, WebSite | JSON-LD (`@graph`) |
| `app/blog/[slug]/page.tsx` | Article, BreadcrumbList | JSON-LD (two separate blocks) |
| `app/gst-calculator/page.tsx` | WebApplication | JSON-LD |
| `app/sip-calculator/page.tsx` | WebApplication | JSON-LD |
| All calculator pages (via `components/FAQSection.tsx`) | FAQPage | JSON-LD |
| `components/Breadcrumb.tsx` | (visual only — no JSON-LD output) | — |

---

## 2. Findings by File

---

### 2.1 `app/layout.tsx` — Organization + WebSite

#### CRITICAL — Organization logo is SVG

```json
"logo": { "@type": "ImageObject", "url": "https://www.paisabatao.in/icon.svg", ... }
```

Google requires PNG or JPEG for logo in structured data. SVG is not supported. This logo URL will be ignored or rejected by Google's Rich Results validation. Replace with a PNG version.

**Fix:** Add `public/logo.png` (180×60 or similar) and update the url to `https://www.paisabatao.in/logo.png`.

#### HIGH — Organization missing `sameAs`

No `sameAs` array linking to social profiles (Twitter/X, LinkedIn, Facebook, etc.). This strengthens Google's Knowledge Graph entity understanding and is a strongly recommended property.

**Fix example:**
```json
"sameAs": [
  "https://twitter.com/paisabatao",
  "https://www.linkedin.com/company/paisabatao"
]
```
Add whichever profiles actually exist.

#### MEDIUM — Organization missing `contactPoint`

No `contactPoint` property. While not required, it is a recommended property for Organization and may assist Google's entity disambiguation.

#### MEDIUM — WebSite missing `SearchAction` (SiteLinksSearchBox)

The WebSite block has no `potentialAction`. Adding a `SearchAction` enables the Sitelinks Searchbox rich result if Google grants it.

**Fix — add to the WebSite block:**
```json
"potentialAction": {
  "@type": "SearchAction",
  "target": {
    "@type": "EntryPoint",
    "urlTemplate": "https://www.paisabatao.in/?q={search_term_string}"
  },
  "query-input": "required name=search_term_string"
}
```
Only add this if the site has a working search feature. If not, omit.

#### MEDIUM — Organization `creator` on WebSite uses `@id` reference — good

The `publisher` on WebSite correctly uses `{ "@id": "https://www.paisabatao.in/#org" }` — this is correct graph linking. No action needed here.

---

### 2.2 `app/blog/[slug]/page.tsx` — Article + BreadcrumbList

#### CRITICAL — `publisher.logo` points to a non-existent file

```json
"publisher": { ..., "logo": { "@type": "ImageObject", "url": "https://www.paisabatao.in/logo.png", ... } }
```

`public/logo.png` **does not exist** in the repository. The `public/` directory contains only `og-article.svg` and `llms.txt`. This will cause a 404 for the logo URL and will fail Google's Article rich result validation.

**Fix:** Create `public/logo.png` (recommended: 600×60 max per Google's Article schema docs) and serve it at `/logo.png`.

#### HIGH — Article `image` uses SVG format

```json
"image": { "@type": "ImageObject", "url": "https://www.paisabatao.in/og-article.svg", ... }
```

Google explicitly rejects SVG for Article `image`. This will cause the Article rich result to be ineligible. The `og-article.svg` is also used for OpenGraph images — OG SVG is also poorly supported across social platforms.

**Fix:** Generate a PNG or JPEG version of the OG image (e.g., `public/og-article.png`, 1200×630) and update both the Article schema `image.url` and the layout.tsx OpenGraph `images` array.

#### INFO — Article `image` and `publisher.logo` are inconsistent

The Article schema references `logo.png` for publisher but `og-article.svg` for image. Once both are switched to valid PNG/JPEG files they should be distinct: `logo.png` for publisher logo (narrow, e.g. 600×60) and `og-article.png` for the article image (wide, 1200×630).

#### PASS — Article `author` uses `@id` reference correctly

```json
"author": { "@id": "https://www.paisabatao.in/#org" }
```
Correctly links back to the Organization node. No action needed.

#### PASS — BreadcrumbList present on blog pages

Three-level breadcrumb (Home > Blog > Article title) with absolute URLs and correct position numbering. No issues found.

#### PASS — `datePublished` / `dateModified` in ISO 8601 format

Dates come from `article.publishedAt` and `article.updatedAt`. Assuming these are stored as ISO 8601 strings (from `lib/blog/articles`), this is correct.

---

### 2.3 Calculator pages — WebApplication

Reviewed: `gst-calculator/page.tsx`, `sip-calculator/page.tsx`. Pattern is identical across all calculator pages.

#### MEDIUM — Missing `inLanguage`

All WebApplication blocks omit `inLanguage`. This is a recommended property for Indian-language/locale sites.

**Fix — add to each WebApplication schema:**
```json
"inLanguage": "en-IN"
```

#### MEDIUM — Missing `featureList`

`featureList` is a recommended property for WebApplication that helps Google understand what the tool does.

**Fix example for GST calculator:**
```json
"featureList": ["Add GST", "Remove GST", "CGST SGST IGST breakdown", "All GST 2.0 slabs"]
```

#### MEDIUM — `creator` does not use `@id` link

The calculator WebApplication blocks use:
```json
"creator": { "@type": "Organization", "name": "PaisaBatao", "url": "https://www.paisabatao.in" }
```

This creates a disconnected Organization node not linked to the `#org` node defined in layout.tsx. Use the `@id` reference instead:
```json
"creator": { "@id": "https://www.paisabatao.in/#org" }
```

#### HIGH — No `BreadcrumbList` JSON-LD on calculator pages

The `components/Breadcrumb.tsx` component is a visual-only UI element — it renders navigation HTML but emits **no JSON-LD**. Calculator client files (e.g., `GSTCalculatorClient.tsx`, `SIPCalculatorClient.tsx`) import and render this component, but no BreadcrumbList structured data is output on calculator pages.

Blog pages have BreadcrumbList in their `page.tsx` server component. Calculator `page.tsx` files have no equivalent.

**Fix — add to each calculator `page.tsx`:**
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.paisabatao.in/" },
    { "@type": "ListItem", "position": 2, "name": "GST Calculator", "item": "https://www.paisabatao.in/gst-calculator" }
  ]
}
```
Adjust name/item per calculator. This can be generated via a shared helper.

---

### 2.4 `components/FAQSection.tsx` — FAQPage (all calculator pages)

#### INFO — FAQPage schema present but Google retired FAQ rich results

Google retired FAQ rich results for all sites on **May 7, 2026**. The FAQPage JSON-LD currently injected on every calculator page no longer produces any SERP feature.

- **Priority:** Info (not Critical — the schema does no active harm)
- **Action:** No urgent change required. The JSON-LD can be left in place as it may provide minor benefit to AI-overview or GEO (unconfirmed). Removing it reduces page weight slightly. Recommend leaving it but setting expectations that no Google rich result will appear.
- **Do not** convert these to `QAPage` — these are authored FAQs, not genuine user Q&A.

---

## 3. Summary Table

| ID | File | Severity | Issue |
|---|---|---|---|
| S-01 | `app/layout.tsx` | CRITICAL | Organization `logo.url` points to `icon.svg` — SVG rejected by Google; switch to PNG |
| S-02 | `app/blog/[slug]/page.tsx` | CRITICAL | `publisher.logo.url` = `/logo.png` — file does not exist in `public/` (404) |
| S-03 | `app/blog/[slug]/page.tsx` | HIGH | Article `image.url` = `og-article.svg` — Google rejects SVG for Article image |
| S-04 | All calculator `page.tsx` | HIGH | No `BreadcrumbList` JSON-LD on calculator pages (visual Breadcrumb only) |
| S-05 | `app/layout.tsx` | HIGH | Organization missing `sameAs` (social profile links) |
| S-06 | All calculator `page.tsx` | MEDIUM | WebApplication missing `inLanguage: "en-IN"` |
| S-07 | All calculator `page.tsx` | MEDIUM | WebApplication missing `featureList` |
| S-08 | All calculator `page.tsx` | MEDIUM | `creator` not linked via `@id` to `#org` node |
| S-09 | `app/layout.tsx` | MEDIUM | WebSite missing `potentialAction` (SearchAction) |
| S-10 | `components/FAQSection.tsx` | INFO | FAQPage schema on all calculators — Google retired FAQ rich results May 7, 2026; no SERP impact |

---

## 4. Recommended JSON-LD Fixes

### Fix S-01 + S-05 + S-09 — Updated `siteSchema` in `app/layout.tsx`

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
        "url": "https://www.paisabatao.in/logo.png",
        "width": 180,
        "height": 60
      },
      "description": "Free Indian financial calculators for GST, EMI, SIP, Income Tax, HRA, PPF, FD and salary.",
      "sameAs": [
        "https://twitter.com/paisabatao"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.paisabatao.in/#website",
      "name": "PaisaBatao",
      "url": "https://www.paisabatao.in",
      "publisher": { "@id": "https://www.paisabatao.in/#org" },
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

Note: Replace `sameAs` URLs with whichever social profiles actually exist. Remove `potentialAction` block if no site search exists.

### Fix S-02 + S-03 — Updated Article schema in `app/blog/[slug]/page.tsx`

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "<article.title>",
  "description": "<article.description>",
  "datePublished": "<article.publishedAt>",
  "dateModified": "<article.updatedAt ?? article.publishedAt>",
  "image": {
    "@type": "ImageObject",
    "url": "https://www.paisabatao.in/og-article.png",
    "width": 1200,
    "height": 630
  },
  "author": { "@id": "https://www.paisabatao.in/#org" },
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
  "mainEntityOfPage": "https://www.paisabatao.in/blog/<article.slug>"
}
```

Required new files: `public/logo.png` and `public/og-article.png`.

### Fix S-04 — BreadcrumbList helper for calculator pages

Add a `buildCalcBreadcrumb(name, path)` helper and call it from each calculator `page.tsx`:

```typescript
// lib/schema/breadcrumb.ts
export function buildCalcBreadcrumb(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.paisabatao.in/" },
      { "@type": "ListItem", position: 2, name, item: `https://www.paisabatao.in${path}` },
    ],
  };
}
```

Usage in `gst-calculator/page.tsx`:
```tsx
import { buildCalcBreadcrumb } from "@/lib/schema/breadcrumb";
// inside the component:
<JsonLd data={buildCalcBreadcrumb("GST Calculator", "/gst-calculator")} />
```

### Fix S-06 + S-07 + S-08 — Updated WebApplication schema (example: GST)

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
  "featureList": ["Add GST", "Remove GST", "CGST SGST IGST breakdown", "0% 5% 18% 40% GST 2.0 slabs"],
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
  "creator": { "@id": "https://www.paisabatao.in/#org" }
}
```

---

## 5. File Action Checklist

| Action | File(s) |
|---|---|
| Create `public/logo.png` (PNG, 180×60 or 600×60) | `public/logo.png` (new) |
| Create `public/og-article.png` (PNG, 1200×630) | `public/og-article.png` (new) |
| Update Organization logo to `logo.png`, add `sameAs` | `app/layout.tsx` |
| Optionally add `potentialAction` SearchAction | `app/layout.tsx` |
| Update Article `image` to `og-article.png`, update publisher logo | `app/blog/[slug]/page.tsx` |
| Create breadcrumb schema helper | `lib/schema/breadcrumb.ts` (new) |
| Add `BreadcrumbList` JsonLd to each calculator page | All `app/*/page.tsx` calculator files |
| Add `inLanguage`, `featureList`, use `@id` for `creator` | All calculator `page.tsx` schema objects |
