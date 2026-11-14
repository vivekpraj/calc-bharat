# Sitemap Audit — paisabatao.in
Audit date: 2026-11-14
Audited URL: https://www.paisabatao.in/sitemap.xml

---

## Summary

| Metric | Value |
|--------|-------|
| Total URLs in sitemap | 29 |
| URLs returning 200 | 29 |
| URLs returning 404 | 0 |
| URLs redirecting | 0 |
| File size limit (50 MB / 50 k URLs) | PASS (29 URLs) |
| XML schema valid | PASS |
| Sitemap declared in robots.txt | PASS |
| Homepage trailing-slash fix deployed | PASS |
| GST Invoice Generator included | PASS (was previously excluded) |

---

## Validation Checks

### PASS — XML Format
The sitemap is well-formed XML with the correct namespace:
`xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"`
No syntax errors detected.

### PASS — URL Count
29 URLs, well within the 50,000 URL and 50 MB uncompressed limits.

### PASS — All URLs Return 200
Every URL in the sitemap was verified to return HTTP 200 without redirects.

### PASS — Sitemap in robots.txt
`robots.txt` correctly declares:
```
Sitemap: https://www.paisabatao.in/sitemap.xml
```

### PASS — Homepage Trailing Slash
The homepage is listed as `https://www.paisabatao.in/` (with trailing slash). The fix referenced in the site context is live.

### PASS — GST Invoice Generator
`https://www.paisabatao.in/gst-invoice-generator` is present in the sitemap at priority 0.9. The previous exclusion has been resolved.

### PASS — lastmod Reflects Real Change Dates
Dates in the sitemap correspond to documented change events (launch, performance pass, SEO pass, content expansion). The `new Date()` anti-pattern is not used for static pages. All dates predate today (2026-11-14), so no future-dated entries.

### INFO — lastmod Format Uses Full ISO Datetime Instead of Date-Only
All `<lastmod>` values use the datetime form `2026-08-20T00:00:00.000Z`. W3C Datetime allows this, but the time portion is always midnight UTC (zero), which makes it clear these are artificial. The date-only form (`2026-08-20`) is cleaner and equally valid.

### INFO — Deprecated Tags Present: `<changefreq>` and `<priority>`
Both tags appear on all 29 entries. Google has publicly stated it ignores both. Bing similarly disregards `<priority>`. These tags add ~40 bytes per URL and create maintenance overhead when values drift from reality. They are safe to remove.

### WARNING — robots.txt Contains Non-Standard `Host:` Directive
```
Host: https://www.paisabatao.in
```
The `Host:` directive is a Yandex-only extension and is not recognised by Google or Bing. Even for Yandex, the value should be a bare domain (`www.paisabatao.in`), not a full URL with `https://`. Google ignores it; Yandex may misparse it. It should be removed or corrected.

---

## Coverage: Known Pages vs Sitemap

### Pages in sitemap and returning 200 (all present)

| URL | lastmod | HTTP |
|-----|---------|------|
| / | 2026-05-30 | 200 |
| /income-tax-calculator | 2026-08-20 | 200 |
| /gst-calculator | 2026-08-20 | 200 |
| /gst-invoice-generator | 2026-08-20 | 200 |
| /emi-calculator | 2026-08-20 | 200 |
| /sip-calculator | 2026-08-20 | 200 |
| /salary-calculator | 2026-08-20 | 200 |
| /hra-calculator | 2026-08-20 | 200 |
| /ppf-calculator | 2026-08-20 | 200 |
| /fd-calculator | 2026-08-20 | 200 |
| /home-loan-emi-calculator | 2026-09-13 | 200 |
| /car-loan-emi-calculator | 2026-09-13 | 200 |
| /personal-loan-emi-calculator | 2026-09-13 | 200 |
| /education-loan-emi-calculator | 2026-09-13 | 200 |
| /blog | 2026-04-27 | 200 |
| /about | 2026-04-20 | 200 |
| /contact | 2026-04-20 | 200 |
| /privacy-policy | 2026-04-20 | 200 |
| /terms-of-use | 2026-04-20 | 200 |
| /blog/which-itr-form-to-file-ay-2026-27 | 2026-04-27 | 200 |
| /blog/how-to-file-itr-fy-2025-26 | 2026-04-24 | 200 |
| /blog/itr-filing-last-date-2026 | 2026-04-23 | 200 |
| /blog/new-vs-old-tax-regime-2025 | 2026-04-20 | 200 |
| /blog/home-loan-emi-tips | 2026-04-20 | 200 |
| /blog/sip-vs-lumpsum | 2026-04-20 | 200 |
| /blog/gst-for-freelancers | 2026-04-20 | 200 |
| /blog/hra-exemption-guide | 2026-04-20 | 200 |
| /blog/ppf-vs-elss | 2026-04-20 | 200 |

Note: `/about` was not listed in the provided known-pages inventory but exists in `app/about/` and returns 200. Its inclusion is correct.

### Missing pages (in known list, absent from sitemap)
None. All pages from the known-pages inventory are present.

### Extra pages (in sitemap, 404 or redirected)
None.

---

## Recommendations (Priority Order)

### 1. Remove `<changefreq>` and `<priority>` from sitemap.ts [Low effort / Clean up]
Both are ignored by Google. Removing them reduces generated XML size and eliminates the need to keep the values accurate.

In `app/sitemap.ts`, drop the `changeFrequency` and `priority` keys from every entry. The MetadataRoute.Sitemap type marks both as optional, so no type errors will result.

### 2. Use date-only lastmod format [Low effort / Cosmetic]
Change the `new Date("2026-08-20")` pattern to emit `"2026-08-20"` directly, or verify that Next.js serialises `Date` objects as date-only strings. Currently Next.js serialises them as `2026-08-20T00:00:00.000Z`, which is valid but noisy. If using a string instead of a Date object, ensure the type is compatible (`string | Date` is accepted by MetadataRoute.Sitemap).

### 3. Fix or remove the `Host:` directive in robots.ts [Low effort / Correctness]
In `app/robots.ts`, remove the `host` field entirely, or if Yandex traffic warrants it, change the value to the bare domain `www.paisabatao.in` without the `https://` scheme.

### 4. Update blog lastmod dates if articles are revised [Ongoing]
Six blog posts share the launch date `2026-04-20`. If any article content is updated, the `updatedAt` field on the article object should be set to the actual revision date so Google can prioritise recrawling.

---

## Quality Gate Assessment
- Location pages: 0 — no quality gate triggered.
- No thin/duplicate content patterns detected in the sitemap structure.
- No doorway-page risk.
