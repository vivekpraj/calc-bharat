# Technical SEO Audit — paisabatao.in
**Audit Date:** 2026-11-14  
**Auditor:** Claude Sonnet 4.6 (Technical SEO)  
**Scope:** Full technical SEO — crawlability, indexability, security, URL structure, mobile, Core Web Vitals, structured data, JS rendering, IndexNow

---

## Overall Score: 68 / 100

| Category | Status | Score |
|---|---|---|
| Crawlability | PASS with warnings | 85/100 |
| Indexability | FAIL — canonical mismatch | 55/100 |
| Security | PASS with warnings | 78/100 |
| URL Structure | PASS | 90/100 |
| Mobile | PASS | 92/100 |
| Core Web Vitals (lab) | INFO — no images, text-based LCP | 75/100 |
| Structured Data | PARTIAL | 70/100 |
| JS Rendering | PASS — SSR confirmed | 95/100 |
| IndexNow | FAIL — not implemented | 0/100 |

---

## Priority Issue List

---

### CRITICAL

---

**C1 — Homepage canonical tag missing trailing slash; mismatches sitemap declaration**

- **Evidence:** Live homepage HEAD returns `<link rel="canonical" href="https://www.paisabatao.in"/>`. The sitemap.xml declares the homepage as `<loc>https://www.paisabatao.in/</loc>` (trailing slash). Google treats `https://www.paisabatao.in` and `https://www.paisabatao.in/` as two distinct URLs. The canonical therefore disagrees with the sitemap's preferred URL.
- **Impact:** Google must arbitrate between two conflicting canonicalization signals. This is the most likely root cause of the 2 "Duplicate without user-selected canonical" entries seen in Search Console and contributes to the 18 "Discovered not indexed" count — Google will not index a URL confidently when its canonical is ambiguous.
- **Status:** Codebase fix is pending deployment. Confirm the fix is `href="https://www.paisabatao.in/"` (trailing slash) everywhere, then re-deploy. After deployment, run a Search Console URL Inspection on the homepage and request re-indexing.
- **Recommendation:** Deploy the already-committed trailing-slash canonical fix immediately. After deployment, verify via `curl -s https://www.paisabatao.in/ | grep canonical`. Then submit the sitemap again via Search Console to clear the duplicate signal.

---

**C2 — 404 error page emits two conflicting robots meta tags**

- **Evidence:** Any URL returning a 404 (e.g., `/nonexistent-page-404`, `/indexnow`) contains both:
  - `<meta name="robots" content="noindex"/>`
  - `<meta name="robots" content="index, follow"/>`
  
  Additionally the 404 page carries `<link rel="canonical" href="https://www.paisabatao.in"/>`, pointing 404 content at the homepage.
- **Impact:** Google resolves conflicting robots directives by applying the most restrictive interpretation, so noindex wins — this part is correct. However, having a duplicate tag is a bug indicating the global layout is injecting `index, follow` on top of the page-level `noindex`. The canonical pointing to the homepage on a 404 is dangerous: if Google ever crawls a 404 URL that has been linked externally, the homepage canonical could cause it to be treated as a duplicate of the homepage.
- **Recommendation:** In the Next.js App Router, the global layout (`app/layout.tsx`) appears to inject a default `robots: { index: true, follow: true }` metadata which is then overridden at the page level. Remove the default robots export from the root layout and set it explicitly on each page. The 404 page canonical should either be absent or point to itself, not the homepage.

---

### HIGH

---

**H1 — `og:url` hardcoded to homepage URL on all calculator pages**

- **Evidence:**
  - `/gst-calculator` — `<meta property="og:url" content="https://www.paisabatao.in"/>` (should be `/gst-calculator`)
  - `/emi-calculator` — `<meta property="og:url" content="https://www.paisabatao.in"/>` (should be `/emi-calculator`)
  - Pattern is consistent across all calculator pages sharing the same layout.
- **Impact:** Social platforms (Facebook, LinkedIn, WhatsApp) use og:url as the canonical URL for the shared page. Any link shared from a calculator page will be attributed to the homepage by those platforms. This also creates an OG-level duplicate signal that reinforces the wrong canonical.
- **Recommendation:** In the shared metadata generator (likely `app/layout.tsx` or a shared `generateMetadata` helper), set `og:url` dynamically from the page's own canonical URL. In Next.js App Router:
  ```ts
  openGraph: {
    url: 'https://www.paisabatao.in/gst-calculator',
  }
  ```
  Wherever `og:url` is currently set to a static string, replace it with the dynamic `alternates.canonical` value or `usePathname()`.

---

**H2 — Blog index page missing `og:url`, `og:site_name`, `og:locale`**

- **Evidence:** `/blog` returns only `og:title`, `og:description`, `og:type`. Missing:
  - `og:url`
  - `og:site_name`
  - `og:locale`
  - `og:image` (also missing on all pages — see H3)
- **Impact:** Incomplete OG data degrades social share previews and signals inconsistency to crawlers. Some OG validators will flag the page as having an incomplete OG block.
- **Recommendation:** Ensure the blog index page's `generateMetadata` function returns a full `openGraph` object matching the structure used on other pages.

---

**H3 — `og:image` absent on all pages audited**

- **Evidence:** No `<meta property="og:image">` tag was found on the homepage, `/gst-calculator`, `/emi-calculator`, `/blog`, or `/blog/new-vs-old-tax-regime-2025`.
- **Impact:** Social previews on Twitter/X, WhatsApp, LinkedIn, and Facebook will render with no image — significantly reducing click-through rates from social sharing. Twitter uses `summary` card (confirmed: `twitter:card = summary`) which also requires an image for the visual card type.
- **Recommendation:** Create a default og:image (1200×630px) and set it in the root layout metadata. For blog posts, use a per-post image or an auto-generated OG image using Next.js's `ImageResponse` API (`app/og/route.tsx`). Minimum: a branded fallback image in the root layout.

---

### MEDIUM

---

**M1 — HSTS header missing `includeSubDomains` and `preload`**

- **Evidence:** `Strict-Transport-Security: max-age=63072000` (2 years). Missing the `includeSubDomains` and `preload` directives.
- **Impact:** Without `includeSubDomains`, any subdomain (e.g., `api.paisabatao.in` if used) is not covered. Without `preload`, the site is not eligible for the HSTS preload list, meaning first-visit users on a fresh browser can still receive a non-HTTPS response before the HSTS header is set.
- **Recommendation:** Update in Vercel project settings or `vercel.json` headers:
  ```
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  ```
  After adding `preload`, submit the domain at hstspreload.org.

---

**M2 — CSP uses `'unsafe-inline'` for script-src**

- **Evidence:** `Content-Security-Policy: ... script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com ...`
- **Impact:** `'unsafe-inline'` negates most XSS protection value of the CSP. While common in Next.js deployments (GTM injection), it represents a security weakness. Not a direct SEO signal but Chrome will show a CSP violation warning in DevTools and it affects Site Reputation scoring.
- **Recommendation:** Implement nonce-based CSP. In Next.js App Router, generate a per-request nonce in middleware, pass it to the layout, and configure the CSP header with `'nonce-{value}'` instead of `'unsafe-inline'`. The GTM snippet must also be updated to use the nonce. This is a medium-effort implementation but meaningfully strengthens security posture.

---

**M3 — Robots.txt uses non-standard `Host:` directive**

- **Evidence:**
  ```
  User-Agent: *
  Allow: /
  Disallow: /api/
  
  Host: https://www.paisabatao.in
  Sitemap: https://www.paisabatao.in/sitemap.xml
  ```
  The `Host:` directive is a Yandex-specific extension. Google and Bing ignore it. Its value includes the protocol (`https://`) which is not the correct Yandex format either (Yandex expects just the hostname: `Host: www.paisabatao.in`).
- **Impact:** The malformed `Host:` directive could confuse Yandex's canonical preference. It has no effect on Google.
- **Recommendation:** Remove the `Host:` directive entirely since the www/non-www redirect is already handled by Vercel (308 redirect confirmed). The sitemap declaration and redirect chain are sufficient canonical signals.

---

**M4 — Sitemap homepage URL has trailing slash; all other 27 URLs do not**

- **Evidence:** In sitemap.xml, `https://www.paisabatao.in/` has a trailing slash while `https://www.paisabatao.in/gst-calculator` and all 26 other URLs do not. This is internally inconsistent within the same file.
- **Impact:** Minor confusion signal. Google is generally tolerant of this but consistency is preferred. Combined with the canonical tag issue (C1), it compounds the ambiguity around the homepage URL.
- **Recommendation:** After deploying the trailing-slash canonical fix, decide on a consistent URL format for the entire site. The sitemap currently uses no trailing slash for all pages except the homepage. If the canonical fix standardizes on trailing slash for the homepage only, that's acceptable — but verify that the Next.js router treats `/gst-calculator` and `/gst-calculator/` as the same (and canonicalizes one).

---

**M5 — Sitemap `lastmod` dates appear static and potentially stale**

- **Evidence:** Nine blog posts all share `lastmod: 2026-04-20`. Four utility pages (About, Contact, Privacy, Terms) also share `2026-04-20`. The homepage is `2026-05-30` while four loan calculators are `2026-09-13`. These dates appear to be manually set, not dynamically generated from actual file modification dates.
- **Impact:** Google uses `lastmod` as a crawl priority hint. If `lastmod` values do not change when page content changes, Googlebot may de-prioritize recrawling pages that have actually been updated.
- **Recommendation:** Generate `lastmod` dynamically from the actual `updatedAt` frontmatter of each page/post in the Next.js sitemap generator. For blog posts, use the most recent article edit date. For calculator pages, update `lastmod` whenever the tax rules or calculation logic changes.

---

**M6 — No `og:image` alt text / Twitter `summary_large_image` card type**

- **Evidence:** `twitter:card = summary` (small thumbnail). No og:image present.
- **Impact:** Twitter/X `summary` card renders very small. `summary_large_image` with a proper image dramatically increases CTR from social sharing.
- **Recommendation:** Once og:image is added (H3), change `twitter:card` from `summary` to `summary_large_image`. The image must be at least 300×157px with a 2:1 ratio; 1200×628px is recommended.

---

### LOW

---

**L1 — No IndexNow protocol implementation**

- **Evidence:** No IndexNow key file found at any common path. `GET /indexnow` returns 404. The MSValidation meta tag (`msvalidate.01`) confirms Bing Webmaster Tools is connected, but IndexNow submission is not active.
- **Impact:** Without IndexNow, URL change notifications to Bing and Yandex rely on Googlebot crawl discovery and manual sitemap submissions. New blog posts and updated calculator pages may take days to index on Bing vs. near-instant with IndexNow.
- **Recommendation:** Generate an IndexNow API key and place the verification file at `https://www.paisabatao.in/{key}.txt`. Then integrate IndexNow pings into the deployment pipeline or CMS publish hook. Next.js can POST to `https://api.indexnow.org/indexnow` on each static page build. Vercel's native IndexNow integration (available in Vercel dashboard) can automate this for Vercel-hosted Next.js apps.

---

**L2 — Permissions-Policy header is minimal**

- **Evidence:** `Permissions-Policy: camera=(), microphone=()`. Missing `geolocation=()`, `payment=()`, `usb=()`, `fullscreen=()`.
- **Impact:** While Chrome's Site Isolation and feature policy enforcement are independent of search ranking, an overly permissive or incomplete Permissions-Policy can contribute to lower security scores on tools like Observatory by Mozilla, which some SEO aggregators surface.
- **Recommendation:** Expand the header to explicitly deny all APIs not needed:
  ```
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  ```

---

**L3 — Structured data limited to Organization + WebSite on homepage; no ItemList**

- **Evidence:** Homepage JSON-LD contains only `Organization` and `WebSite` schema types. No `ItemList` for the calculator cards, no `SiteLinksSearchBox` (SearchAction is present in WebSite schema — confirm), no `BreadcrumbList`.
- **Impact:** An `ItemList` schema with `ListItem` entries pointing to each calculator URL could enable Rich Results for the homepage in SERP. Missing breadcrumb schema means no breadcrumb rich results on internal pages (confirmed: not found on GST/EMI pages during audit).
- **Recommendation:** 
  1. Add `ItemList` to the homepage pointing to each calculator with `name`, `url`, and `description`.
  2. Add `BreadcrumbList` to calculator and blog post pages.
  3. The `WebApplication` schema already present on calculator pages (confirmed on GST page with 4 JSON-LD blocks including `WebApplication` and `FAQPage`) is good. Ensure `FAQPage` schema is present on all calculator pages.

---

**L4 — Webpack script preloaded with `fetchPriority="low"`**

- **Evidence:** `<link rel="preload" as="script" fetchPriority="low" href="/_next/static/chunks/webpack-...js"/>`. The font is correctly preloaded. The webpack runtime preload with low priority is unusual — a preload hint with low priority creates a mild contradiction (fetch early but deprioritize).
- **Impact:** Minor — this is Next.js-generated output. The font preload is the important one. The webpack low-priority preload is unlikely to cause measurable CWV degradation.
- **Recommendation:** No action required unless a Next.js upgrade resolves this in the framework output. Monitor LCP in CrUX data after deployment of other fixes.

---

**L5 — No hreflang tags (informational)**

- **Evidence:** No hreflang link tags found on any page. The site uses `lang="en-IN"` and `og:locale = en_IN`.
- **Impact:** None, unless the site intends to serve users in different regions with localized content (e.g., separate pages for Indian vs. global English). For a single-locale India-focused site, hreflang is not needed.
- **Recommendation:** No action needed. If a Hindi (`hi-IN`) language version is ever added, implement hreflang at that point.

---

## Crawlability Summary

| Check | Result | Notes |
|---|---|---|
| robots.txt accessible | PASS | 200 OK |
| robots.txt syntax | WARN | Malformed `Host:` directive (see M3) |
| Sitemap declared in robots.txt | PASS | `Sitemap: https://www.paisabatao.in/sitemap.xml` |
| Sitemap accessible | PASS | 200 OK, valid XML urlset |
| Sitemap URL count | INFO | 28 URLs |
| /api/ disallowed | PASS | Correctly blocked |
| No critical pages accidentally blocked | PASS | |
| X-Robots-Tag header | PASS | None on 200 pages (correct) |
| 404 page robots | FAIL | Duplicate/conflicting meta robots tags (see C2) |

---

## Indexability Summary

| Check | Result | Notes |
|---|---|---|
| Homepage canonical | FAIL | No trailing slash; mismatches sitemap (see C1) |
| /gst-calculator canonical | PASS | `https://www.paisabatao.in/gst-calculator` |
| /emi-calculator canonical | PASS | `https://www.paisabatao.in/emi-calculator` |
| /blog canonical | PASS | `https://www.paisabatao.in/blog` |
| /blog/* canonicals | PASS | Checked `/blog/new-vs-old-tax-regime-2025` — correct |
| Loan calculators canonicals | PASS | All 4 checked — correct |
| All key pages meta robots | PASS | `index, follow` |
| 404 page meta robots | FAIL | Duplicate tags (noindex + index,follow) |
| og:url correctness | FAIL | Hardcoded to homepage on calculator pages (see H1) |

---

## Security Headers Summary

| Header | Value | Assessment |
|---|---|---|
| HTTPS | Enforced | 308 redirect from HTTP (PASS) |
| www redirect | Enforced | 308 non-www → www (PASS) |
| HSTS | `max-age=63072000` | 2 years — GOOD; missing includeSubDomains + preload (see M1) |
| CSP | Present | Uses `unsafe-inline` — weakened (see M2) |
| X-Frame-Options | `DENY` | PASS |
| X-Content-Type-Options | `nosniff` | PASS |
| Referrer-Policy | `strict-origin-when-cross-origin` | PASS |
| Permissions-Policy | `camera=(), microphone=()` | PARTIAL (see L2) |
| Access-Control-Allow-Origin | `*` | INFO — wildcard CORS on HTML pages |

**Note on CORS:** `Access-Control-Allow-Origin: *` on HTML document responses is unusual and unneeded (CORS on HTML has no browser effect). It is harmless but adds unnecessary header bloat.

---

## URL Structure Summary

| Check | Result | Notes |
|---|---|---|
| HTTP → HTTPS redirect | PASS | 308 Permanent |
| Non-www → www redirect | PASS | 308 Permanent |
| URL format | PASS | Lowercase, hyphen-separated, no parameters |
| Redirect chain length | PASS | Single-hop redirects confirmed |
| All key pages return 200 | PASS | 10 calculator pages + blog + utility pages checked |
| All blog posts return 200 | PASS | All 9 sitemap blog posts return 200 |
| No 3xx chains | PASS | No multi-hop redirects detected |

---

## Mobile Summary

| Check | Result | Notes |
|---|---|---|
| Viewport meta | PASS | `width=device-width, initial-scale=1` |
| Charset meta | PASS | `utf-8` |
| Lang attribute | PASS | `lang="en-IN"` |
| Responsive CSS | PASS | Tailwind-based responsive classes in source |
| Touch targets | INFO | Cannot fully assess from static HTML; no fixed-size buttons detected |

---

## Core Web Vitals (Lab Signals)

The site is confirmed as **SSR (is_spa: false)** — Next.js App Router renders full HTML server-side. This is the optimal configuration for LCP.

| Signal | Assessment | Evidence |
|---|---|---|
| LCP candidate | H1 text "Financial Calculators Built for India" | No hero images in initial HTML; text-based LCP loads fastest |
| Font preload | PRESENT | WOFF2 font preloaded — reduces font swap CLS |
| Image LCP risk | LOW | Zero img tags in homepage HTML |
| CLS risk | LOW | No layout-shifting elements detected in static HTML; Tailwind CSS handles responsive layout |
| INP risk | MEDIUM | Calculator pages use heavy client-side JS (chart libraries suspected); cannot measure from static HTML |
| Render-blocking resources | LOW | CSS is preloaded; JS chunks use async attribute |
| Vercel CDN cache | HIT | `X-Vercel-Cache: HIT` — CDN serving pages (good for TTFB) |

**Recommendation for INP:** Financial calculators update DOM on every input change. Ensure calculator state updates use `startTransition()` or `useDeferredValue()` to avoid blocking the main thread. This is the most likely INP risk for this site type.

---

## Structured Data Summary

| Page | Schema Types | Assessment |
|---|---|---|
| Homepage | Organization, WebSite | Missing ItemList for calculator links |
| /gst-calculator | Organization, WebApplication, FAQPage + 1 more | GOOD |
| /blog/new-vs-old-tax-regime-2025 | 3 blocks (types not enumerated) | Present |
| Blog index | Not checked for JSON-LD | — |

---

## JavaScript Rendering

| Check | Result |
|---|---|
| Render mode | SSR (server-side rendered) |
| is_spa detected | false |
| Initial HTML completeness | Full — meta tags, canonical, JSON-LD all in raw HTML |
| Googlebot JS requirement | None — full content in initial response |
| Next.js App Router | Confirmed |
| Client-side hydration | Present (expected for interactivity) |

---

## IndexNow Protocol

| Check | Result |
|---|---|
| Bing Webmaster Tools connected | PASS (msvalidate.01 present) |
| IndexNow key file | NOT FOUND |
| IndexNow submissions | NOT DETECTED |
| Recommendation | Implement via Vercel dashboard (see L1) |

---

## Prioritized Action Plan

### Deploy Immediately (blocks indexing)
1. **C1** — Deploy trailing-slash canonical fix for homepage. Verify: `curl -s https://www.paisabatao.in/ | grep canonical` should return `href="https://www.paisabatao.in/"`.
2. **C2** — Remove default `robots: index, follow` from root layout. Set it explicitly per-page. Fix 404 page to have only `noindex` with no canonical tag.

### Fix Within 1 Week (revenue/indexing impact)
3. **H1** — Fix `og:url` on all calculator pages to use page-specific URLs.
4. **H2** — Add full OG block to blog index page.
5. **H3** — Add `og:image` (1200×630px) to root layout and per-post overrides.
6. **M6** — Change `twitter:card` to `summary_large_image` after adding og:image.

### Fix Within 1 Month (trust and discovery)
7. **M1** — Add `includeSubDomains; preload` to HSTS header.
8. **M3** — Remove `Host:` directive from robots.txt.
9. **M4** — Standardize sitemap URL trailing-slash consistency.
10. **M5** — Generate dynamic `lastmod` dates in sitemap from actual content modification dates.
11. **L1** — Enable IndexNow via Vercel dashboard.

### Backlog (ongoing improvement)
12. **M2** — Implement nonce-based CSP (medium-effort refactor).
13. **L3** — Add `ItemList` schema to homepage and `BreadcrumbList` to calculator/blog pages.
14. **L2** — Expand Permissions-Policy header.

---

*Audit performed by static HTTP analysis and SSR HTML inspection. CWV field data (CrUX) requires PageSpeed Insights or Search Console Core Web Vitals report for lab-to-field validation.*
