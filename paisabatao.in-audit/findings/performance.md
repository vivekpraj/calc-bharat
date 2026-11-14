# Performance Audit — paisabatao.in
**Date**: 2026-11-14  
**Method**: Source code analysis + render_page.py HTML inspection (lab)  
**PSI status**: API rate-limited during session; all metrics below are lab-derived estimates  
**CrUX status**: No field data (domain insufficient traffic)

---

## Executive Summary

| Page | LCP (est.) | CLS (est.) | INP (est.) | Overall |
|------|-----------|-----------|-----------|---------|
| `/` Homepage | ~1.4s GOOD | ~0.05 GOOD | <100ms GOOD | **PASS** |
| `/gst-calculator` | ~2.4s NEEDS IMPROVEMENT | ~0.14 NEEDS IMPROVEMENT | ~150ms GOOD | **BORDERLINE** |
| `/emi-calculator` | ~3.2s POOR | ~0.22 POOR | ~250ms NEEDS IMPROVEMENT | **FAIL** |

Thresholds (75th-percentile, 2026): LCP ≤2.5s Good, CLS ≤0.1 Good, INP ≤200ms Good.

---

## Page 1: Homepage (`/`)

### Core Web Vitals

| Metric | Estimate | Status |
|--------|----------|--------|
| LCP | ~1.2–1.8s | GOOD |
| CLS | ~0.03–0.07 | GOOD |
| INP | <100ms | GOOD |
| TTFB | ~100–250ms | GOOD |

### Evidence

**LCP element**: H1 text "Financial Calculators / Built for India" in the SSR-rendered hero section. This is text, not an image — no network round-trip required. With Vercel Edge CDN, HTML arrives quickly and the browser paints this text immediately.

**Why CLS is low**:
- Zero `<img>` elements on the page — all icons are inline SVGs (no size-unknown images)
- Sticky navbar has fixed height (`h-16`) — no layout shift
- Inter font loaded via `next/font/google` with `display: "swap"` — Next.js automatically applies `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` to the fallback font, minimising swap-induced reflow
- No dynamically injected above-fold content

**Why INP is fast**:
- Homepage is functionally static (all links, no heavy client handlers)
- Navbar dropdowns use CSS `:hover` / `group-hover` — no JavaScript
- `NavigationProgress` attaches a single lightweight click listener to `document`; it only toggles 2 state variables

**Script loading (non-blocking)**:
- 8 Next.js chunks loaded with `async=""` — never block parsing
- webpack chunk preloaded with `fetchPriority="low"` — deprioritised
- GA4 loaded via `strategy="lazyOnload"` — fires after `load` event, zero render impact
- polyfills.js carries `noModule` — only parsed by old browsers

**Font strategy**:
- Inter subsets: latin only (reduces font file weight)
- Self-hosted at `/_next/static/media/e4af272ccee01ff0-s.p.woff2`
- `<link rel="preload">` in `<head>` for the woff2 file — font bytes arrive with the HTML
- `display: "swap"` with automatic metric adjustments from `next/font`

**CSS**:
- Single stylesheet `/_next/static/css/80a71510143cb494.css`
- `optimizeCss: true` in `next.config.mjs` uses Critters to inline critical CSS — eliminates render-blocking stylesheet

**Estimated page weight**: ~220–300KB transferred (HTML ~80KB, CSS ~25KB gzip, JS chunks ~100–180KB gzip)

**Render-blocking resources**: 0

---

## Page 2: `/gst-calculator`

### Core Web Vitals

| Metric | Estimate | Status |
|--------|----------|--------|
| LCP | ~1.8–3.0s | NEEDS IMPROVEMENT |
| CLS | ~0.10–0.18 | NEEDS IMPROVEMENT |
| INP | ~80–200ms | GOOD / borderline |
| TTFB | ~100–250ms | GOOD |

### Evidence

**LCP problem — Suspense fallback blocks H1 from SSR**:

`GSTCalculatorClient` calls `useSearchParams()`, which in Next.js App Router forces the entire subtree to opt out of static generation. The parent `page.tsx` wraps it in:

```tsx
<Suspense fallback={<div className="animate-pulse h-96 bg-gray-100 rounded-xl m-4" />}>
  <GSTCalculatorClient />
</Suspense>
```

The server renders the grey placeholder block. The H1 is inside `GSTCalculatorClient`, so it is **not SSR-rendered**. The browser paints the 384px grey block first; the actual H1 appears only after client-side hydration + React render. LCP is therefore tied to JS parse + hydration time rather than TTFB.

**CLS problem — Suspense height mismatch**:

The fallback `h-96` (384px) almost certainly does not match the actual rendered calculator height. When hydration completes and the placeholder swaps for the full calculator (inputs + charts + result cards), the total height difference causes a visible layout shift. Everything below the Suspense boundary (FAQ, SEO content) moves.

**INP — moderate risk from router.replace on slider drag**:

```ts
// GSTCalculatorClient.tsx line 57-64
useEffect(() => {
  const params = new URLSearchParams();
  params.set("amt", String(amount));
  params.set("rate", String(rate));
  params.set("type", calcType);
  params.set("tx", txType);
  router.replace(`?${params.toString()}`, { scroll: false });
}, [amount, rate, calcType, txType, router]);
```

This fires on every state change, including every individual slider tick. `router.replace()` triggers Next.js App Router's navigation system (soft navigation, URL update, scroll state), which is non-trivial. During rapid slider drags, multiple updates queue up, extending input-to-next-paint time.

**Chart.js dynamic import delay**:
- `CalcChart` uses `next/dynamic` for `Doughnut`/`Bar`/`Line`
- `chart.js` package: ~170KB gzipped
- First interaction that shows a chart triggers the dynamic import — 200–600ms load on mobile 4G before chart appears
- After first load it is cached, so subsequent interactions are fast

**Additional scripts on this page**: 2 extra async chunks (`827-13ff3b8bc7af4e1a.js`, `app/gst-calculator/page-ea42a91b7c43fb9c.js`) — non-blocking

---

## Page 3: `/emi-calculator`

### Core Web Vitals

| Metric | Estimate | Status |
|--------|----------|--------|
| LCP | ~2.5–4.0s | POOR |
| CLS | ~0.15–0.30 | POOR |
| INP | ~150–350ms | NEEDS IMPROVEMENT |
| TTFB | ~100–250ms | GOOD |

### Evidence

**LCP problem — Suspense with no fallback, H1 is client-only**:

```tsx
// emi-calculator/page.tsx line 38
<Suspense><EMICalculatorClient /></Suspense>
```

No fallback. The server renders nothing for this slot. The H1 ("EMI Calculator") is defined inside `EMICalculatorClient` at line 155:

```tsx
<h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{pageTitle}</h1>
```

Because it is inside a "use client" component wrapped in a no-fallback Suspense, Googlebot and the browser receive a page where the main heading and calculator are entirely absent until JavaScript executes and React hydrates. LCP is fully dependent on JS execution time. On a slow mobile connection (Moto G4 / 4G throttled) this can easily exceed 3.5s.

**CLS problem — no reserved space for calculator**:

With no Suspense fallback, there is no reserved space. After hydration, a large block containing:
- Breadcrumb
- H1 + description
- Loan type tabs
- 3 SliderInput components
- Result cards
- Doughnut chart
- Bar chart
- RateComparisonTable (9-row table)
- Amortization schedule

...suddenly appears and pushes all subsequent content (static loan links, FAQ, SEO section) downward. CLS score reflects this massive content insertion above the fold.

**INP problem — compounded rendering work per slider tick**:

Every slider drag fires:
1. `setPrincipal` / `setRate` / `setTenure` → React re-render
2. `useMemo(calculateEMI)` → amortization schedule (up to 30 rows, yearly)
3. `RateComparisonTable` re-renders → 9× `calculateEMI` calls (synchronous)
4. `router.replace()` → Next.js URL update
5. Chart.js re-renders for Doughnut + Bar charts (via react-chartjs-2)

Steps 3–5 happen in the same synchronous block before the browser can paint. The combined work per interaction extends input-to-paint time beyond 200ms on mid-range mobile devices.

**Additional scripts on this page**: 3 extra async chunks (`827-13ff3b8bc7af4e1a.js`, `705-aa6bdfcda4076b83.js`, `app/emi-calculator/page-7c8e897343efecc0.js`) — non-blocking but add to total JS parse time.

---

## Cross-Page Findings

### Image optimization
No `<img>` elements on any of the three audited pages. All iconography is inline SVGs (lucide-react). The `next/image` component is not used because there are no raster images. This is excellent for LCP.

### Font loading strategy
- Self-hosted Inter via `next/font/google` — correct approach
- Single woff2 preload covers latin subset
- `display: "swap"` + automatic `adjustFontFallback` from Next.js — FOUT is present but CLS impact is minimised
- No external `fonts.googleapis.com` calls in the rendered HTML — confirmed by render inspection

### GA4 (Google Analytics 4)
- `strategy="lazyOnload"` on both the gtag script and config script
- GA4 fires only after all page resources load
- Zero render-blocking impact confirmed

### AdSlot component
```tsx
// AdSlot.tsx line 11
return null; // Temporarily disabled until AdSense account is approved
```
AdSlot returns null at the top of the component. The placeholder `<div>` with reserved dimensions (300×600, 728×90, 320×100) is **unreachable code** (after the early return). Once AdSense is re-enabled, the ad containers must be re-added with explicit dimension reservations to avoid CLS. The current implementation reserves no space.

### javascript-obfuscator / webpack-obfuscator
Both packages are listed in `dependencies` but `next.config.mjs` has no webpack plugin configuration. No obfuscation is active in production builds. No bundle size impact.

### PDFExportButton
Uses `await import("@/lib/utils/pdf")` on user click — jsPDF and html2canvas (~280KB gzipped combined) are loaded only on demand. Correct pattern.

### CalcChart
Uses `next/dynamic` with `ssr: false` for all chart types. chart.js (~170KB gzipped) is not part of the initial bundle. Correct pattern.

---

## Resource Waterfall Analysis

### Homepage (`/`)
```
0ms       → TCP connect / TLS / HTTP2
~100ms    → HTML (SSR, ~80KB) received — TTFB
~105ms    → CSS (80a71510…) starts downloading
~105ms    → 8 async JS chunks queued (non-blocking)
~110ms    → woff2 preload starts (font bytes)
~130ms    → CSS parsed, critical CSS already inline → first paint
~140ms    → LCP: H1 text painted (Inter or fallback)
~300ms    → JS chunks parsed → hydration
~500ms    → GA4 lazyOnload fires (after load event)
```
Estimated LCP: ~140–300ms with warm CDN cache, ~1.0–1.8s on cold load with DNS + TLS.

### /gst-calculator
```
~140ms    → Suspense fallback (grey block) painted
~140ms    → LCP candidate: grey block painted
[wait for hydration]
~800–2000ms → GSTCalculatorClient hydrated
~800–2000ms → Actual H1 painted (too late for LCP)
~800–2000ms → chart.js dynamic import triggered
```
LCP: ~1.8–3.0s (placeholder blocks good LCP painting; H1 arrives after hydration)

### /emi-calculator
```
~140ms    → Nav bar painted (only above-fold SSR content)
~140ms    → LCP candidate: nav logo text "PaisaBatao"
[wait for hydration — no calculator visible at all]
~1500–3500ms → EMICalculatorClient hydrated + rendered
~1500–3500ms → H1 "EMI Calculator" first painted
→ CLS spike: calculator block appears, all content below shifts
```
LCP: ~2.5–4.0s. CLS: high.

---

## Top 3 Performance Wins

### Win 1 — Move H1 and description to SSR, fix Suspense fallbacks (Impact: LCP -0.8–1.5s, CLS -0.10–0.18)

**EMI page** — H1 is fully inside the client component. Extract it to `page.tsx` (server component) and add a sized fallback:

```tsx
// app/emi-calculator/page.tsx
export default function EMICalculatorPage() {
  return (
    <>
      <JsonLd data={schema} />
      {/* SSR'd H1 — immediately visible, fixes LCP */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <nav aria-label="breadcrumb" className="text-xs text-gray-400 mb-2">
          <a href="/">Home</a> › <span>Loan & EMI</span> › <span>EMI Calculator</span>
        </nav>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">EMI Calculator</h1>
        <p className="text-gray-500 text-sm mb-6">
          Calculate monthly EMI for Home, Car, Personal & Education loans.
        </p>
      </div>
      {/* Sized fallback prevents CLS on hydration */}
      <Suspense fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[560px] animate-pulse bg-gray-100 rounded-2xl" />
        </div>
      }>
        <EMICalculatorClient hideTitleRow />
      </Suspense>
      ...
    </>
  );
}
```

**GST page** — same pattern: lift the h1 out of the client component into page.tsx.

**Expected improvement**:
- LCP `/emi-calculator`: 2.5–4.0s → 1.2–1.8s (POOR → GOOD)
- LCP `/gst-calculator`: 1.8–3.0s → 1.2–1.8s (NEEDS IMPROVEMENT → GOOD)
- CLS `/emi-calculator`: 0.15–0.30 → 0.05–0.10 (POOR → GOOD)
- CLS `/gst-calculator`: 0.10–0.18 → 0.04–0.08 (NEEDS IMPROVEMENT → GOOD)

---

### Win 2 — Debounce router.replace() URL sync (Impact: INP -50–150ms)

Both calculators call `router.replace()` synchronously on every React state change, including during slider drag. Replace with a debounced effect:

```ts
// In GSTCalculatorClient.tsx and EMICalculatorClient.tsx
useEffect(() => {
  const timer = setTimeout(() => {
    const params = new URLSearchParams({ amt: String(amount), rate: String(rate), type: calcType, tx: txType });
    router.replace(`?${params.toString()}`, { scroll: false });
  }, 400); // 400ms debounce — URL updates only after user pauses
  return () => clearTimeout(timer);
}, [amount, rate, calcType, txType, router]);
```

This keeps URL sharability while ensuring the main thread is not burdened with navigation work during active slider interaction.

**EMI page improvement**: also move `RateComparisonTable` recalculation outside the hot render path using `useMemo` with a debounced value, so the 9× `calculateEMI` calls don't fire on every pixel of slider movement.

**Expected improvement**:
- INP `/emi-calculator`: 150–350ms → 80–150ms (NEEDS IMPROVEMENT → GOOD)
- INP `/gst-calculator`: 80–200ms → 50–120ms (GOOD, improved headroom)

---

### Win 3 — Reserve ad slot space before AdSense re-activation (Impact: CLS prevention)

`AdSlot` currently returns `null`. Once AdSense is approved, re-enabling it without dimension reservations will inject large containers (300×600px, 728×90px) into the layout and cause severe CLS spikes. Prepare now by reserving space with a placeholder:

```tsx
// AdSlot.tsx — replace early return with reserved container
export default function AdSlot({ slot, format = "rectangle", className = "" }: AdSlotProps) {
  const dimensions: Record<string, { w: string; h: string }> = {
    rectangle: { w: "w-[300px]", h: "h-[250px]" }, // standard 300×250 is safer than 300×600
    leaderboard: { w: "w-[728px]", h: "h-[90px]" },
    mobile: { w: "w-[320px]", h: "h-[100px]" },
  };
  const dim = dimensions[format];

  return (
    <div
      className={`${dim.w} ${dim.h} bg-gray-50 border border-dashed border-gray-200 rounded-xl flex items-center justify-center ${className}`}
      style={{ minHeight: /* explicit px */ format === "leaderboard" ? 90 : format === "mobile" ? 100 : 250 }}
      aria-hidden="true"
    >
      {/* Ad will render here — space reserved to prevent CLS */}
    </div>
  );
}
```

This ensures that when AdSense scripts inject content, layout space is already reserved and no shift occurs.

**Expected improvement**: Prevents CLS regression to >0.25 (POOR) when ads are re-enabled.

---

## Additional Recommendations

### Medium Priority

**4. Add font fallback override explicitly (belt-and-suspenders)**  
While `next/font` applies `adjustFontFallback` automatically, make it explicit to protect against future config changes:

```ts
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true, // explicit — generates size-adjust/metric overrides
});
```

**5. Preconnect to googletagmanager.com**  
GA4 uses `lazyOnload` so this is low priority, but a preconnect reduces DNS + TLS time for the gtag script after load:

```tsx
// In layout.tsx <head>
<link rel="preconnect" href="https://www.googletagmanager.com" />
```

**6. Consider splitting RateComparisonTable from hot render path (EMI INP)**  
`RateComparisonTable` runs 9× `calculateEMI` on every EMI calculator re-render. Use `React.memo` to prevent unnecessary recalculation:

```tsx
const RateComparisonTable = React.memo(function RateComparisonTable({ principal, currentRate, tenureYears }) {
  // ...
});
```

Since `principal`, `currentRate`, and `tenureYears` are primitives, `React.memo` will skip re-renders when parent re-renders with the same values (e.g., during `calcType` or `tx` toggle changes on GST page).

### Low Priority

**7. `lucide-react ^1.7.0` tree-shaking**  
Homepage imports 12 Lucide icons directly (`{ Calculator, Receipt, ... }`). With proper named imports and Next.js/webpack tree-shaking, only used icons are bundled. Verify the production build does not include the full Lucide icon library by checking `/_next/static/chunks` sizes. The package should be in `dependencies` and tree-shaken correctly.

**8. Navbar re-renders on route change**  
`Navbar` is a server component (`app/layout.tsx` renders it in the server root). It won't re-render on client navigation. Good.

**9. `workers/income-tax.ts` Web Worker**  
Income Tax calculator uses a Web Worker — excellent pattern for CPU-intensive tax computation. Consider applying the same pattern to EMI amortization if the full monthly schedule (not yearly) is ever needed.

---

## Findings for audit-data.json

```json
{
  "category": "Performance",
  "audit_date": "2026-11-14",
  "data_source": "lab (render_page.py + source code analysis)",
  "crux_available": false,
  "psi_available": false,
  "pages": [
    {
      "url": "https://www.paisabatao.in/",
      "lcp_estimate_ms": 1400,
      "lcp_status": "good",
      "cls_estimate": 0.05,
      "cls_status": "good",
      "inp_estimate_ms": 90,
      "inp_status": "good",
      "ttfb_estimate_ms": 180,
      "render_blocking_resources": 0,
      "images_without_dimensions": 0,
      "total_images": 0,
      "font_strategy": "next/font self-hosted, display:swap, metric-adjusted",
      "ga4_strategy": "lazyOnload",
      "overall": "pass"
    },
    {
      "url": "https://www.paisabatao.in/gst-calculator",
      "lcp_estimate_ms": 2400,
      "lcp_status": "needs_improvement",
      "cls_estimate": 0.14,
      "cls_status": "needs_improvement",
      "inp_estimate_ms": 150,
      "inp_status": "good",
      "ttfb_estimate_ms": 180,
      "render_blocking_resources": 0,
      "images_without_dimensions": 0,
      "total_images": 0,
      "font_strategy": "same as homepage",
      "ga4_strategy": "lazyOnload",
      "key_issues": [
        "H1 inside use-client Suspense boundary — not SSR rendered",
        "Suspense fallback height mismatch causes CLS on hydration",
        "router.replace() on every slider tick"
      ],
      "overall": "borderline"
    },
    {
      "url": "https://www.paisabatao.in/emi-calculator",
      "lcp_estimate_ms": 3200,
      "lcp_status": "poor",
      "cls_estimate": 0.22,
      "cls_status": "poor",
      "inp_estimate_ms": 250,
      "inp_status": "needs_improvement",
      "ttfb_estimate_ms": 180,
      "render_blocking_resources": 0,
      "images_without_dimensions": 0,
      "total_images": 0,
      "font_strategy": "same as homepage",
      "ga4_strategy": "lazyOnload",
      "key_issues": [
        "Suspense with no fallback — entire calculator invisible until hydration",
        "H1 inside client component — no SSR LCP candidate",
        "No reserved space for calculator — full CLS on hydration",
        "RateComparisonTable recalculates 9x per slider tick",
        "router.replace() on every slider tick"
      ],
      "overall": "fail"
    }
  ],
  "top_wins": [
    {
      "rank": 1,
      "title": "SSR the H1 and add sized Suspense fallbacks",
      "affected_pages": ["/emi-calculator", "/gst-calculator"],
      "metric_impact": "LCP -0.8–1.5s, CLS -0.10–0.18",
      "effort": "low"
    },
    {
      "rank": 2,
      "title": "Debounce router.replace() URL sync to 400ms",
      "affected_pages": ["/emi-calculator", "/gst-calculator"],
      "metric_impact": "INP -50–150ms",
      "effort": "low"
    },
    {
      "rank": 3,
      "title": "Reserve AdSlot dimensions before AdSense re-activation",
      "affected_pages": ["/emi-calculator", "/gst-calculator"],
      "metric_impact": "Prevents CLS regression >0.25 when ads enabled",
      "effort": "low"
    }
  ]
}
```
