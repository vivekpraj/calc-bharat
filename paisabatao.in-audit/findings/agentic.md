# Agent-Readiness Audit — paisabatao.in
Audited: 2026-12-08

---

## Lighthouse Agentic Browsing

PSI returned HTTP 429 (daily quota exhausted). No Lighthouse fraction is available for this run. Configure a personal Google API key (`/seo google setup`) to unblock future runs.

---

## Agent-UX Heuristic Score

**100 / 100 — complete**

Accessibility tree rendered successfully. 440 total nodes, 46 interactive nodes, 0 unnamed interactive elements, 0 inputs without labels, 8 semantic landmarks. The homepage passes the agent-UX heuristic without issues.

---

## Access Policy

| Agent token | Vendor | Purpose | Allowed | Explicit group |
|---|---|---|---|---|
| GPTBot | OpenAI | model training | yes | wildcard |
| OAI-SearchBot | OpenAI | AI search/citation | yes | wildcard |
| ChatGPT-User | OpenAI | user-triggered | yes (may not apply) | wildcard |
| ClaudeBot | Anthropic | model training | yes | wildcard |
| Claude-SearchBot | Anthropic | AI search/citation | yes | wildcard |
| Claude-User | Anthropic | user-triggered | yes | wildcard |
| PerplexityBot | Perplexity | AI search/citation | yes | wildcard |
| Perplexity-User | Perplexity | user-triggered | yes (generally ignores) | wildcard |
| Google-Extended | Google | training control token | yes | wildcard |
| CCBot | Common Crawl | model training | yes | wildcard |

Training access: allowed (wildcard).
Search/indexing access: allowed (wildcard).
User-triggered agent access: allowed (wildcard; Claude-User honours robots.txt, Perplexity-User and Google-Agent generally ignore it).

---

## Findings by Priority

### P0

#### P0-1: robots.txt has no named groups for AI crawlers — INFO

**Check:** robots-ai-groups (RFC 9309)
**Status:** info (not a defect, but a lost control point)
**Evidence:** `app/robots.ts` emits a single `User-agent: *` rule. All 13 tracked AI crawlers — GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, OAI-SearchBot, Claude-SearchBot, and others — fall through to the wildcard.

```
User-Agent: *
Allow: /
Disallow: /api/
```

**Why it matters:** With a wildcard-only file you cannot distinguish training crawlers (ClaudeBot, GPTBot, CCBot) from search-indexing crawlers (OAI-SearchBot, PerplexityBot) from real-time user-triggered agents (Claude-User, ChatGPT-User). If the site's policy ever diverges — for example, allowing search citation but opting out of training corpus inclusion — there is no mechanism to express that today without a rewrite.

**Fix (if policy distinction is wanted):** Add named groups in `app/robots.ts`:

```ts
rules: [
  { userAgent: ["GPTBot", "ClaudeBot", "CCBot", "Google-Extended"],
    allow: "/", disallow: ["/api/"] },
  { userAgent: ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"],
    allow: "/", disallow: ["/api/"] },
  { userAgent: "*", allow: "/", disallow: ["/api/"] },
],
```

If the current policy (all permitted, all same) is deliberate, no change is needed.

---

### P1

#### P1-1: llms.txt fails the Lighthouse spec check — FAIL

**Check:** llms-txt (community spec, llmstxt.org; Lighthouse audits it, Google Search does not use it)
**Status:** fail
**Evidence:** File is live at https://www.paisabatao.in/llms.txt (HTTP 200, `text/plain; charset=utf-8`, 2638 bytes). The agentic check reports one error: **"contains no Markdown links"**.

The file uses a bare-URL list style throughout:

```
- GST Calculator (GST 2.0: 0%, 5%, 18%, 40%): https://www.paisabatao.in/gst-calculator
```

The llmstxt.org spec requires standard Markdown hyperlink syntax:

```
- [GST Calculator (GST 2.0: 0%, 5%, 18%, 40%)](https://www.paisabatao.in/gst-calculator)
```

Additional issue: `llms-full.txt` returns HTTP 404. The spec permits an extended detail file at `/llms-full.txt`; its absence is not mandatory but parsers that follow the spec expect it to either exist or for the main file to link to per-page detail files using proper Markdown links.

**Fix:** Convert every list item in `public/llms.txt` from `- Description: URL` to `- [Description](URL)`. After the conversion all 13 calculator links and 9 blog links will pass the Lighthouse Markdown-link check. The `> https://www.paisabatao.in` blockquote on line 2 should also be a plain-language description sentence rather than a bare URL — for example `> Free financial calculators for Indian taxpayers and investors, updated for FY 2026-27.`

---

#### P1-2: Calculator form inputs are not in the server-rendered HTML — INFO

**Check:** server-rendered content (practice, all fetchers)
**Status:** info (H1 passes; interactive form does not)
**Evidence from raw HTML fetch (no JavaScript):**

EMI Calculator (`/emi-calculator`):
- H1 "EMI Calculator" — present in raw HTML
- Meta title and description — present and descriptive
- H2 sections (formula, examples, FAQ) — present
- `<input>` elements: **0 found**
- `<label>` elements: **0 found**

GST Calculator (`/gst-calculator`):
- H1 "GST Calculator" — present in raw HTML
- Meta title and description — present and descriptive
- H2 sections — present
- `<input>` elements: **0 found**
- `<label>` elements: **0 found**

The H1 fix already deployed (server component) is working correctly — Googlebot and all bots that fetch without JS will see the heading. However, `EMICalculatorClient.tsx` is marked `"use client"` and renders entirely in the browser. The sliders, number inputs, and results are invisible to any non-JS fetcher. For a non-interactive bot (Googlebot light render, ChatGPT crawler, training crawlers) the page is: heading + static formula text + FAQ — no actual calculator widget.

**Why it matters for agents:** An AI assistant trying to use the calculator on behalf of a user (Claude-User, ChatGPT-User, Perplexity-User) cannot interact with inputs that do not appear in HTML. The agent sees the description and formula, which is enough for citation and explanation purposes, but cannot calculate a specific EMI for a user's loan parameters.

**Fix options (in priority order):**
1. Add a static worked-example table to the server-rendered `page.tsx` for common loan scenarios (₹20L/₹30L/₹50L at 8.5%/9%/10%) — this gives bots and non-JS agents immediately useful numeric data without touching the interactive widget.
2. Consider a `/api/emi?principal=3000000&rate=8.5&tenure=20` endpoint returning JSON (and optionally Markdown). This is usable by agent HTTP calls regardless of JS. The endpoint path would need to be added to `Allow` in robots.ts since `/api/` is currently disallowed.
3. Long-term: explore progressive enhancement — a minimal server-rendered form that works without JS, with the enhanced slider UX layered on top.

---

#### P1-3: No Content-Signal declaration — INFO

**Check:** Content-Signal (Cloudflare Content Signals Policy, CC0 + IETF draft; not enforced by any major engine as of 2026-09-23)
**Status:** info (optional; not a defect)
**Evidence:** No `Content-Signal` header on HTTP responses. No `Content-Signal:` lines in robots.txt groups.

The llms.txt file states "Content may be cited freely with attribution" in plain prose, but this is not machine-readable. A `Content-Signal: search=yes, ai-input=yes, ai-train=yes` line in the robots.txt wildcard group would make the same declaration machine-readable for tools that parse it.

**Fix (optional):** Add to the wildcard group in `app/robots.ts`:

```
# Content-Signal: search=yes, ai-input=yes, ai-train=yes
```

(Note: Next.js `MetadataRoute.Robots` does not have a first-class `Content-Signal` field. It would need to be injected as a raw comment or custom header until framework support lands.)

---

#### P1-4: No Markdown delivery — INFO

**Check:** markdown-delivery (HTTP content negotiation RFC 9110 + community practice; no confirmed consumer agent as of 2026-09-23)
**Status:** info (opportunity, not a defect)
**Evidence:**
- `Accept: text/markdown` negotiation returns `text/html` (Vary: Accept not set)
- `/index.md` returns 404
- No `rel="alternate" type="text/markdown"` link elements found

**Fix (optional):** The easiest path for a Next.js site is a route handler at `/[slug]/route.ts` that returns the page's static prose (intro + formula + FAQ) as Markdown when `Accept: text/markdown` is in the request, with `Vary: Accept` on the response. This benefits any future agent that requests Markdown to avoid parsing HTML.

---

### P2

#### P2-1: WebMCP not configured — INFO

**Check:** webmcp-tools (W3C Community Group draft; WebKit opposes, Mozilla neutral; checked 2026-09-23)
**Status:** info (opportunity)
**Evidence:** 0 `registerTool()` call sites found in scanned scripts. No `navigator.modelContext` or `document.modelContext` found. 0 annotated forms.

The calculator inputs are entirely client-side, but once JS loads the UI is a fully functional financial tool. Registering WebMCP tools (e.g., `calculateEMI`, `calculateGST`) would let a WebMCP-aware browser agent invoke the calculations programmatically rather than trying to manipulate sliders via the DOM.

**Fix (optional, Chrome-only as of audit date):** Wrap each calculator's core function with a `navigator.modelContext.registerTool()` call in `EMICalculatorClient.tsx` and the GST client component. This is a progressive enhancement — it has no effect in non-WebMCP browsers.

---

#### P2-2: No ai-catalog.json — NA

**Check:** ard-catalog (Agentic Resource Discovery spec 1.0; Lighthouse 13.5 `ard-schema` audit; checked 2026-09-23)
**Status:** not applicable (site has no MCP server or A2A agent to catalog)
**Evidence:** `/.well-known/ai-catalog.json` returns 404.

If WebMCP tools or an API endpoint for calculators are added in the future, publishing an `ai-catalog.json` would advertise them to agent discovery pipelines. Not required at present.

---

### P3

#### P3-1: No /.well-known documents — NA

The following `/.well-known` paths return 404 and are **not applicable** to this site type:

| Path | Standard | Verdict |
|---|---|---|
| /.well-known/api-catalog | RFC 9727 | Not applicable (no public API) |
| /.well-known/oauth-protected-resource | RFC 9728 | Not applicable (no OAuth resource) |
| /.well-known/oauth-authorization-server | RFC 8414 | Not applicable (no auth server) |
| /.well-known/agent-card.json | A2A protocol | Not applicable (no A2A agent) |
| /.well-known/ucp | UCP (Google/Shopify) | Not applicable (not an e-commerce site) |

None of these are defects. They would only be relevant if the site added agent-to-agent or commerce infrastructure.

---

## Standards Status Notes

- **llmstxt.org spec** — community spec, not a W3C or IETF standard. Lighthouse audits it. Google Search does not act on it (as of 2026-09-23).
- **Content-Signal** — Cloudflare Content Signals Policy (CC0) + IETF draft. No major engine confirmed to act on it as of 2026-09-23.
- **WebMCP** — W3C Community Group draft. Chrome implementing. WebKit opposes. Mozilla neutral. As of 2026-09-23.
- **ai-catalog.json (ARD)** — ARD spec 1.0. Checked by Lighthouse 13.5. As of 2026-09-23.
- **A2A agent card** — A2A protocol (Google/partners). As of 2026-09-23.

---

## Summary

| Priority | Check | Status |
|---|---|---|
| P0 | robots.txt AI groups | INFO — all bots allowed via wildcard, no policy distinction |
| P0 | Server-rendered content (homepage) | PASS — 431 words without JS |
| P0 | robots.txt reachable | PASS |
| P1 | llms.txt Lighthouse check | FAIL — no Markdown link syntax; fix is a format-only edit |
| P1 | Calculator inputs in raw HTML | INFO — H1 server-rendered correctly; form inputs are JS-only |
| P1 | Content-Signal | INFO — optional declaration not present |
| P1 | Markdown delivery | INFO — not available; optional |
| P1 | 404 handling | PASS |
| P1 | User-triggered agent access | PASS — none blocked |
| P2 | WebMCP | INFO — opportunity if calculator API tools are added |
| P2 | ai-catalog.json | NA |
| P3 | /.well-known documents | NA (all inapplicable to site type) |
| Agent-UX | Accessibility tree heuristic | 100 / 100 — complete |
| Lighthouse | Agentic Browsing fraction | UNAVAILABLE — PSI quota exhausted |

The two actionable items with the highest return are:

1. Fix the llms.txt Markdown link syntax (`public/llms.txt`) — a pure text edit, no code change, fixes the Lighthouse failure.
2. Add a static worked-example table (or a JSON API endpoint) to the calculator server components so non-JS bots and user-triggered agents can extract real numeric results — the current server-rendered content is good for understanding and citation, but not for computation.
