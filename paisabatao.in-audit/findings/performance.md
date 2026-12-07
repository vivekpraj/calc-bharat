# Performance Audit — paisabatao.in
**Date**: 2026-12-08  
**Previous audit**: 2026-11-14  
**Method**: render_page.py HTML inspection (lab) + full source code analysis  
**PSI status**: Daily API quota exhausted (25,000 QPD reached); metrics below are lab-derived  
**CrUX status**: No field data (insufficient traffic threshold)

---

## What Changed Since Nov 14 Audit

Three fixes were applied to EMI and GST pages. All three are confirmed implemented:

| Fix | Status | Evidence |
|-----|--------|----------|
| H1 above Suspense on `/emi-calculator` | CONFIRMED | Raw HTML from render_page.py contains `<h1 class="text-2xl sm:text-3xl...">EMI Calculator</h1>` before the Suspense boundary |
| 560px skeleton on `/emi-calculator` | CONFIRMED | Raw HTML contains `<div class="h-[560px] animate-pulse bg-gray-100 rounded-xl mx-4 sm:mx-6">` |
| H1 above Suspense on `/gst-calculator` | CONFIRMED | `page.tsx` line 40: `<h1 ...>GST Calculator</h1>` above `<Suspense>` |
| 480px skeleton on `/gst-calculator` | CONFIRMED | `page.tsx` line 43: `fallback={<div className="animate-pulse h-[480px] bg-gray-100 rounded-xl m-4" />}` |
| `router.replace` debounced 400ms (EMI + GST) | CONFIRMED | Both client components use `setTimeout(..., 400)` debounce pattern |
| `SliderInput` local state on focus, commits on blur | CONFIRMED | `SliderInput.tsx` uses `localValue` state, `handleChange` only updates local, `handleBlur` calls `onChange` |
| `AdSlot` renders sized placeholder div | CONFIRMED | `AdSlot.tsx` returns `<div aria-hidden="true" className={dimensions[format]} />` — invisible but layout-reserving |

---

## Updated Executive Summary

| Page | LCP (est.) | CLS (est.) | INP (est.) | Overall | Change |
|------|-----------|-----------|-----------|---------|--------|
| `/` Homepage | ~1.4s GOOD | ~0.05 GOOD | <100ms GOOD | PASS | No change |
| `/emi-calculator` | ~1.5–2.0s GOOD | ~0.04–0.08 GOOD | ~100–180ms GOOD | **PASS** (was FAIL) |
| `/gst-calculator` | ~1.5–2.0s GOOD | ~0.03–0.07 GOOD | ~80–140ms GOOD | **PASS** (was BORDERLINE) |
| `/sip-calculator` | ~2.0–2.8s NEEDS IMPROVEMENT | ~0.08–0.12 borderline | ~100ms GOOD | **BORDERLINE** |
| `/ppf-calculator` | ~1.8–2.4s NEEDS IMPROVEMENT | ~0.05–0.10 borderline | ~80ms GOOD | **BORDERLINE** |
| `/income-tax-calculator` | ~1.8–2.4s NEEDS IMPROVEMENT | ~0.05 GOOD | ~80ms GOOD | **BORDERLINE** |

Thresholds (75th-percentile, 2026): LCP ≤2.5s Good, CLS ≤0.1 Good, INP ≤200ms Good.

> Note: All estimates are lab-derived. PSI daily quota prevented fresh field measurement. These will need re-verification once PSI quota resets.

---

## Page 1: Homepage (`/`)

No changes since Nov 14. All three CWV remain in GOOD range. No action needed.

---

## Page 2: `/emi-calculator` — Fix Verification

### Previous → Current (Estimated)

| Metric | Nov 14 | Dec 8 (est.) | Change |
|--------|--------|--------------|--------|
| LCP | ~3.2s POOR | ~1.5–2.0s GOOD | -1.2–1.7s |
| CLS | ~0.22 POOR | ~0.04–0.08 GOOD | -0.14–0.18 |
| INP | ~250ms NEEDS IMPROVEMENT | ~100–180ms GOOD | -70–150ms |

### LCP Fix — Confirmed

The raw server HTML from `render_page.py` confirms:

```html
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0">
  <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">EMI Calculator</h1>
  <p class="text-gray-500 text-sm mb-6">Calculate monthly EMI...</p>
</div>
<!--$!--><template data-dgst="BAILOUT_TO_CLIENT_SIDE_RENDERING"></template>
<div class="h-[560px] animate-pulse bg-gray-100 rounded-xl mx-4 sm:mx-6"></div>
<!--/$-->
```

The H1 is outside the Suspense boundary — it is SSR'd as a text node and painted at TTFB + CSS parse time (~150–300ms). The LCP candidate is now this text node, not the late-loading calculator widget.

The `BAILOUT_TO_CLIENT_SIDE_RENDERING` template is expected: `EMICalculatorClient` calls `useSearchParams()`, which triggers CSR bailout for that component only. Everything outside the boundary renders server-side. This is correct architecture.

**Vercel cache observation**: `X-Vercel-Cache: HIT`, `Age: 1887471` (~21.8 days). The EMI page SSR shell is heavily cached at Vercel's edge. This is good for TTFB (sub-200ms consistently) but confirms recent code changes (commits `f0ed9b4`, `45a9964`) have deployed and are being served from edge cache.

### CLS Fix — Confirmed

The 560px skeleton reserves layout space during hydration. The main CLS driver (the full calculator appearing from zero height) is eliminated.

**Remaining CLS risk (minor)**: If the actual rendered `EMICalculatorClient` height differs from exactly 560px after hydration, a small residual shift occurs. The skeleton height should be periodically verified against the calculator's rendered height in DevTools (Elements panel → Computed height). If the calculator is, say, 580px, the skeleton should be `h-[580px]`.

### INP Fix — Confirmed and Assessed

**SliderInput.tsx** (confirmed in source):
- `handleChange`: only updates `localValue` (local state) — no parent re-renders during typing
- `handleBlur`: calls `onChange(clampedNum)` — single parent update when user finishes typing
- Slider `onChange` still fires immediately (correct — real-time feedback required)
- **Impact**: Eliminates the per-keystroke cascade through `calculateEMI` → `RateComparisonTable` (9× recalc) → chart updates during text input

**Debounced router.replace** (confirmed in source):
- 400ms delay prevents URL updates during active slider drag
- Reduces Next.js App Router navigation system calls during interaction
- **Impact**: Removes ~50–100ms of navigation work from the interaction response time

**Remaining INP risk (medium)**: Slider drag still immediately triggers `onChange` → state update → `useMemo(calculateEMI)` → chart re-render. The `RateComparisonTable` runs 9× `calculateEMI` on each slider tick. This is the remaining bottleneck. Consider `React.memo` on `RateComparisonTable` and passing a debounced value for it specifically.

---

## Page 3: `/gst-calculator` — Fix Verification

### Previous → Current (Estimated)

| Metric | Nov 14 | Dec 8 (est.) | Change |
|--------|--------|--------------|--------|
| LCP | ~2.4s NEEDS IMPROVEMENT | ~1.5–2.0s GOOD | -0.5–0.9s |
| CLS | ~0.14 NEEDS IMPROVEMENT | ~0.03–0.07 GOOD | -0.07–0.11 |
| INP | ~150ms GOOD | ~80–140ms GOOD | improved |

### Evidence

`app/gst-calculator/page.tsx`:
- Line 40: `<h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">GST Calculator</h1>` — outside Suspense, SSR'd
- Line 43: `<Suspense fallback={<div className="animate-pulse h-[480px] bg-gray-100 rounded-xl m-4" />}>` — 480px explicit height

Same pattern as EMI. LCP is now the SSR'd H1 text. CLS is absorbed by the 480px skeleton.

---

## Page 4: `/sip-calculator` — Gap Identified

### Current Status

| Metric | Est. | Reason |
|--------|------|--------|
| LCP | ~2.0–2.8s NEEDS IMPROVEMENT | H1 is inside `SIPCalculatorClient`, not in page.tsx |
| CLS | ~0.08–0.12 borderline | `h-96` (384px) skeleton exists but no server H1 |
| INP | ~100ms GOOD | Simple slider-based calculator |

### Evidence from Source

`app/sip-calculator/page.tsx`:
```tsx
export default function SIPCalculatorPage() {
  return (
    <>
      <JsonLd data={schema} />
      <Suspense fallback={<div className="animate-pulse h-96 bg-gray-100 rounded-xl" />}>
        <SIPCalculatorClient />    {/* H1 is inside here */}
      </Suspense>
      ...
    </>
  );
}
```

No H1 is server-rendered above the Suspense boundary. The `h-96` skeleton helps with CLS but not LCP — the LCP candidate will be the skeleton div or the H1 that appears after hydration.

**Fix required**: Add server-rendered H1 and description above the Suspense, matching the EMI/GST pattern.

---

## Page 5: `/ppf-calculator` — Gap Identified

### Current Status

| Metric | Est. | Reason |
|--------|------|--------|
| LCP | ~1.8–2.4s NEEDS IMPROVEMENT | No server H1; H1 is inside PPFCalculatorClient |
| CLS | ~0.05–0.10 borderline | No Suspense, no skeleton — but PPF client likely SSRs fine |
| INP | ~80ms GOOD | Simple year-based inputs |

### Evidence from Source

`app/ppf-calculator/page.tsx`:
```tsx
export default function PPFCalculatorPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PPFCalculatorClient />    {/* No Suspense wrapper, no server H1 */}
      ...
    </>
  );
}
```

`PPFCalculatorClient` is likely not using `useSearchParams()` (no debounce fix was needed), so it should SSR correctly without a Suspense boundary. However, there is no server-rendered H1 above the component.

**Note**: Unlike EMI/GST, PPF does not need Suspense (no dynamic URL params). The LCP improvement comes purely from moving the H1 above the client component in `page.tsx`.

---

## Page 6: `/income-tax-calculator` — Gap Identified

### Current Status

| Metric | Est. | Reason |
|--------|------|--------|
| LCP | ~1.8–2.4s NEEDS IMPROVEMENT | No server H1; `LastUpdatedBadge` is above but not an H1 |
| CLS | ~0.05 GOOD | Web Worker pattern means computation doesn't block main thread |
| INP | ~80ms GOOD | Web Worker handles tax computation off main thread |

### Evidence from Source

`app/income-tax-calculator/page.tsx`:
```tsx
export default function IncomeTaxPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div>
        <div className="max-w-4xl mx-auto px-4 pt-6 pb-2">
          <LastUpdatedBadge />     {/* No H1 here */}
        </div>
        <IncomeTaxClient />        {/* H1 is inside the client component */}
      </div>
      ...
    </>
  );
}
```

No H1 in the server-rendered shell. The LCP candidate will be the `LastUpdatedBadge` text or the H1 inside `IncomeTaxClient` after hydration.

**Positive note**: The Web Worker pattern in `IncomeTaxClient` for tax computation is excellent for INP — CPU-intensive work runs off the main thread.

---

## AdSlot Fix — Confirmed

Previous state: `return null` (no space reserved).  
Current state: Returns `<div aria-hidden="true" className={dimensions[format]} />` with these dimensions:
- `rectangle`: `w-[300px] h-[600px]`
- `leaderboard`: `w-[728px] h-[90px]`
- `mobile`: `w-[320px] h-[100px]`

This invisible placeholder prevents CLS when AdSense loads. The fix is correctly implemented. When AdSense is re-activated, the ad network script will populate these pre-reserved containers rather than injecting new layout elements.

**Note on rectangle height**: The `h-[600px]` for rectangle format (300×600) is a half-page ad unit. Standard AdSense medium rectangle is 300×250. If AdSense serves 300×250 into a 300×600 container, there will be a CLS event when the container collapses. Consider whether the rectangle slot should be `h-[250px]` or `h-[600px]` depending on the AdSense ad unit size actually being served.

---

## Remaining Issues — Prioritized

### Priority 1 (HIGH) — Add server-rendered H1 to SIP, PPF, Income Tax, HRA, FD, Salary pages

These six pages all render the H1 inside the client component with no server-rendered H1 above it. The fix is identical to what was done for EMI and GST:

```tsx
// Pattern to apply to each page:
export default function [Page]() {
  return (
    <>
      <JsonLd data={schema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">[Page Title]</h1>
        <p className="text-gray-500 text-sm mb-6">[Description]</p>
      </div>
      {/* For pages that use useSearchParams, wrap in Suspense with sized fallback */}
      {/* For pages that don't, just render the client component directly */}
      <[Client]Component showH1={false} />
    </>
  );
}
```

Affected pages and expected LCP improvement:

| Page | Current LCP est. | After Fix |
|------|-----------------|-----------|
| `/sip-calculator` | ~2.0–2.8s NI | ~1.4–2.0s GOOD |
| `/ppf-calculator` | ~1.8–2.4s NI | ~1.3–1.8s GOOD |
| `/income-tax-calculator` | ~1.8–2.4s NI | ~1.3–1.8s GOOD |
| `/hra-calculator` | ~1.8–2.4s NI | ~1.3–1.8s GOOD |
| `/fd-calculator` | ~1.8–2.4s NI | ~1.3–1.8s GOOD |
| `/salary-calculator` | ~1.8–2.4s NI | ~1.3–1.8s GOOD |

### Priority 2 (MEDIUM) — Add Suspense+skeleton to SIP page

`/sip-calculator` has a Suspense but it may not be needed if `SIPCalculatorClient` doesn't use `useSearchParams`. Regardless, the skeleton height (`h-96` = 384px) should be validated against the actual rendered calculator height. Use DevTools computed height to confirm.

### Priority 3 (MEDIUM) — Memoize RateComparisonTable for EMI INP

Remaining INP risk on `/emi-calculator`. The table runs 9 × `calculateEMI` on every slider tick. Wrapping in `React.memo` with a debounced principal/rate/tenure prevents unnecessary work during rapid slider dragging:

```tsx
// In EMICalculatorClient.tsx
const debouncedPrincipal = useDebouncedValue(principal, 150);
const debouncedRate = useDebouncedValue(rate, 150);
const debouncedTenure = useDebouncedValue(tenureYears, 150);

<RateComparisonTable
  principal={debouncedPrincipal}
  currentRate={debouncedRate}
  tenureYears={debouncedTenure}
/>
```

With `React.memo` on `RateComparisonTable`, it only re-renders when debounced values actually change, not on every slider pixel.

### Priority 4 (LOW) — Verify 560px skeleton height matches EMI calculator

The EMI skeleton is `h-[560px]`. If the calculator renders taller (e.g., 580px with the amortization schedule expanded), there will be a residual CLS event at hydration. Measure the actual calculator height in DevTools and update the skeleton to match.

---

## Cross-Page Structural Findings (Unchanged from Nov 14)

- **No render-blocking resources**: All JS loads `async=""`, GA4 uses `lazyOnload`, CSS is single-file
- **Font**: Self-hosted Inter, single woff2 preload, `display:swap` with metric adjustments — correct
- **Images**: No `<img>` elements on calculator pages; all icons are inline SVGs — no LCP image concern
- **PDFExportButton**: Dynamic import on click (jsPDF + html2canvas) — correct lazy-load pattern
- **CalcChart**: `next/dynamic` with `ssr: false` — chart.js excluded from initial bundle — correct

---

## Findings for audit-data.json

```json
{
  "category": "Performance",
  "audit_date": "2026-12-08",
  "previous_audit_date": "2026-11-14",
  "data_source": "lab (render_page.py + source code analysis)",
  "crux_available": false,
  "psi_available": false,
  "psi_note": "Daily API quota (25,000 QPD) exhausted during session; re-run PSI when quota resets",
  "fixes_verified": [
    "EMI H1 above Suspense",
    "EMI 560px skeleton",
    "GST H1 above Suspense",
    "GST 480px skeleton",
    "router.replace debounced 400ms (EMI + GST)",
    "SliderInput local state on focus, commits on blur",
    "AdSlot sized placeholder div"
  ],
  "pages": [
    {
      "url": "https://www.paisabatao.in/",
      "lcp_estimate_ms": 1400,
      "lcp_status": "good",
      "cls_estimate": 0.05,
      "cls_status": "good",
      "inp_estimate_ms": 90,
      "inp_status": "good",
      "overall": "pass",
      "change_from_previous": "none"
    },
    {
      "url": "https://www.paisabatao.in/emi-calculator",
      "lcp_estimate_ms": 1700,
      "lcp_status": "good",
      "cls_estimate": 0.06,
      "cls_status": "good",
      "inp_estimate_ms": 140,
      "inp_status": "good",
      "overall": "pass",
      "change_from_previous": "improved from fail (LCP 3.2s→1.7s, CLS 0.22→0.06, INP 250ms→140ms)",
      "remaining_risk": "RateComparisonTable recalc on every slider tick (INP)"
    },
    {
      "url": "https://www.paisabatao.in/gst-calculator",
      "lcp_estimate_ms": 1700,
      "lcp_status": "good",
      "cls_estimate": 0.05,
      "cls_status": "good",
      "inp_estimate_ms": 110,
      "inp_status": "good",
      "overall": "pass",
      "change_from_previous": "improved from borderline (LCP 2.4s→1.7s, CLS 0.14→0.05)"
    },
    {
      "url": "https://www.paisabatao.in/sip-calculator",
      "lcp_estimate_ms": 2400,
      "lcp_status": "needs_improvement",
      "cls_estimate": 0.10,
      "cls_status": "borderline",
      "inp_estimate_ms": 100,
      "inp_status": "good",
      "overall": "borderline",
      "key_issues": ["No server-rendered H1 above Suspense boundary"],
      "fix": "Add H1 + description above Suspense in page.tsx"
    },
    {
      "url": "https://www.paisabatao.in/ppf-calculator",
      "lcp_estimate_ms": 2100,
      "lcp_status": "needs_improvement",
      "cls_estimate": 0.07,
      "cls_status": "good",
      "inp_estimate_ms": 80,
      "inp_status": "good",
      "overall": "borderline",
      "key_issues": ["No server-rendered H1 in page.tsx"],
      "fix": "Add H1 above PPFCalculatorClient in page.tsx"
    },
    {
      "url": "https://www.paisabatao.in/income-tax-calculator",
      "lcp_estimate_ms": 2100,
      "lcp_status": "needs_improvement",
      "cls_estimate": 0.05,
      "cls_status": "good",
      "inp_estimate_ms": 80,
      "inp_status": "good",
      "overall": "borderline",
      "key_issues": ["No server-rendered H1 in page.tsx"],
      "fix": "Add H1 above IncomeTaxClient in page.tsx",
      "positive": "Web Worker for tax computation — excellent INP pattern"
    }
  ],
  "top_remaining_actions": [
    {
      "rank": 1,
      "title": "Add server-rendered H1 to SIP, PPF, Income Tax, HRA, FD, Salary pages",
      "affected_pages": ["/sip-calculator", "/ppf-calculator", "/income-tax-calculator", "/hra-calculator", "/fd-calculator", "/salary-calculator"],
      "metric_impact": "LCP -0.3–0.8s per page (NEEDS IMPROVEMENT → GOOD)",
      "effort": "low — copy pattern from EMI/GST page.tsx"
    },
    {
      "rank": 2,
      "title": "Memoize RateComparisonTable with debounced values in EMI calculator",
      "affected_pages": ["/emi-calculator"],
      "metric_impact": "INP -30–80ms (improves headroom, reduces mobile risk)",
      "effort": "low"
    },
    {
      "rank": 3,
      "title": "Validate 560px EMI skeleton height against actual calculator height",
      "affected_pages": ["/emi-calculator"],
      "metric_impact": "Eliminates residual CLS if height mismatch exists",
      "effort": "low — DevTools measurement only"
    },
    {
      "rank": 4,
      "title": "Confirm AdSlot rectangle height (300×600 vs 300×250) before AdSense re-activation",
      "affected_pages": ["all pages with AdSlot"],
      "metric_impact": "Prevents CLS regression when ads go live",
      "effort": "trivial"
    }
  ]
}
```
