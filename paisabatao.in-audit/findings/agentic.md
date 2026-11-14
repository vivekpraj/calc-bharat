# Agent Readiness Audit — paisabatao.in
Checked: 2026-11-14  
Tool versions: claude-seo 2.4.2 | agentic_check.py | agent_ux_check.py | render_page.py

---

## Lighthouse Agentic Browsing Fraction

PSI quota exhausted (HTTP 429) for both mobile and desktop strategies.  
Result: **unavailable** — no X/N fraction can be reported for this run.  
Re-run with a configured Google API key (`/seo google setup`) to get the fraction.

---

## Agent-UX Heuristic Score (homepage)

**100 / 100 — complete**

| Metric | Value |
|---|---|
| Total accessibility-tree nodes | 440 |
| Interactive nodes | 46 |
| Unnamed interactive nodes | 0 |
| Real `<button>` elements | 8 |
| Anchor `<a>` elements | 52 |
| Semantic landmarks | 8 |
| `<div onclick>` widgets | 0 |
| Inputs without label | 0 |

No issues detected on the homepage accessibility tree.

---

## GST Calculator Page — render_page.py (auto mode)

URL: https://www.paisabatao.in/gst-calculator  
Status: 200 OK | is_spa: false | accessibility_tree: null (static fetch only)

The static HTML delivers 1,662 characters of extracted text covering the GST formula
and examples — meaning content is readable by crawlers without JS execution.

Structured data present (all valid):
- `FAQPage` + `Question` / `Answer`
- `WebApplication`
- `Offer` + `Organization`

The `accessibility_tree` field is null because render_page.py ran in auto (HTTP-fetch)
mode without a headless browser. Interactive calculator inputs (number fields, sliders,
radio buttons for GST rate) are rendered client-side by React and are **not present
in the static HTML**. An AI agent that relies on the static DOM cannot operate the
calculator directly.

---

## robots.txt

```
User-Agent: *
Allow: /
Disallow: /api/

Host: https://www.paisabatao.in
Sitemap: https://www.paisabatao.in/sitemap.xml
```

Single wildcard group only. Every AI crawler falls through to `*`.  
No named groups exist for any AI user agent.

### Agent Access Policy

| Purpose | Agent token | Vendor | robots.txt group | Root allowed | Notes |
|---|---|---|---|---|---|
| Training | GPTBot | OpenAI | * (fallthrough) | yes | honours robots |
| Training | ClaudeBot | Anthropic | * (fallthrough) | yes | honours robots |
| Training | CCBot | Common Crawl | * (fallthrough) | yes | honours robots |
| Search | OAI-SearchBot | OpenAI | * (fallthrough) | yes | honours robots |
| Search | Claude-SearchBot | Anthropic | * (fallthrough) | yes | honours robots |
| Search | PerplexityBot | Perplexity | * (fallthrough) | yes | honours robots |
| Search | Google-Extended | Google | * (fallthrough) | yes | control token only |
| Search | Applebot-Extended | Apple | * (fallthrough) | yes | control token only |
| User-triggered | ChatGPT-User | OpenAI | * (fallthrough) | yes | may not apply |
| User-triggered | Claude-User | Anthropic | * (fallthrough) | yes | honours robots |
| User-triggered | Perplexity-User | Perplexity | * (fallthrough) | yes | generally ignores |
| User-triggered | Google-Agent | Google | * (fallthrough) | yes | generally ignores |

No agent is explicitly blocked. No Content-Signal lines are present.

---

## Findings by Priority

### P0 — Server Rendering (PASS)

The homepage delivers **431 words** of content in static HTML without JavaScript
execution. No JS-shell marker detected. AI crawlers that do not execute JavaScript
can read the primary content.

### P0 — robots.txt Reachable (PASS)

robots.txt returns HTTP 200 and is valid RFC 9309.

### P0 — No Named AI Groups (INFO)

The robots.txt uses only the wildcard `*` group. No differentiation between
training crawlers, search indexers, and user-triggered agents is expressed.

Fix: If your policy differs by purpose (e.g., block training, allow search),
add named groups before the `*` group, for example:

```
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: CCBot
Disallow: /

User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
Allow: /
Disallow: /api/

User-agent: *
Allow: /
Disallow: /api/
```

If the current open policy is intentional, no change is required.

### P1 — llms.txt Absent (INFO)

https://www.paisabatao.in/llms.txt returns HTTP 404.

Lighthouse's `llms-txt` audit is marked not-applicable; publishing a valid
llms.txt converts it to a counted pass in the Agentic Browsing fraction.

Standard: community spec (llmstxt.org); Lighthouse checks it; Google Search
ignores it (checked 2026-09-23).

Recommended llms.txt for this site:

```markdown
# PaisaBatao

> Free online financial calculators for India — GST, EMI, SIP, FD, PPF and more.
> No login required. Updated for 2026 tax slabs.

## Calculators

- [GST Calculator](https://www.paisabatao.in/gst-calculator): Add or remove GST with CGST/SGST/IGST breakdown
- [EMI Calculator](https://www.paisabatao.in/emi-calculator): Home, car and personal loan EMI
- [SIP Calculator](https://www.paisabatao.in/sip-calculator): Mutual fund SIP returns
- [FD Calculator](https://www.paisabatao.in/fd-calculator): Fixed deposit maturity
- [PPF Calculator](https://www.paisabatao.in/ppf-calculator): Public Provident Fund returns

## About

- Site: https://www.paisabatao.in
- Robots: https://www.paisabatao.in/robots.txt
- Sitemap: https://www.paisabatao.in/sitemap.xml
```

Place this file at `/public/llms.txt` in the Next.js project root so it is
served at `/llms.txt`.

### P1 — Content-Signal Absent (INFO)

No `Content-Signal` header or robots.txt directive is present to declare
training / AI-input preferences.

Standard: Cloudflare Content Signals Policy (CC0) + IETF draft; a preference,
not enforcement; Google says it does not act on it (checked 2026-09-23).

Optional fix: add a line to each robots.txt group, e.g.:
```
Content-Signal: search=yes, ai-input=yes, ai-train=no
```

### P1 — Markdown Delivery Absent (INFO)

No Markdown version of any page is available via content negotiation, `.md`
sibling URL, or `rel="alternate"` link.

Standard: HTTP content negotiation (RFC 9110) + community practice; no
confirmed consumer agent requests it (checked 2026-09-23).

This is an opportunity, not a defect.

### P1 — Calculator Inputs Not in Static DOM (OBSERVATION)

The GST calculator's interactive inputs (amount field, GST rate selector,
add/remove toggle) are React client components. They are absent from the
static HTML returned to non-JS crawlers. An AI agent using HTTP-fetch mode
cannot read the current input state or submit the form without executing
JavaScript.

Fix options:
1. Add `aria-label` and `id`/`name` attributes to all calculator inputs in the
   React component so that when a headless-browser agent renders the page, the
   accessibility tree is fully labelled.
2. Consider a server-rendered fallback or URL-parameter API
   (e.g., `/gst-calculator?amount=10000&rate=18&type=add`) so agents can link
   to pre-computed results.

### P2 — WebMCP Not Implemented (INFO)

0 `registerTool()` call sites found. 0 forms detected on the homepage.
WebMCP is a W3C Community Group draft (not a standard); WebKit opposes,
Mozilla neutral (checked 2026-09-23).

Opportunity: Calculator tools (compute GST, compute EMI) could be registered
as WebMCP tools, allowing browser-integrated AI agents to invoke them directly.

### P2 — /.well-known/ Discovery Files Absent (N/A)

All checked `/.well-known/` paths return 404:
- `/.well-known/ai-catalog.json` (ARD spec 1.0)
- `/.well-known/api-catalog` (RFC 9727)
- `/.well-known/oauth-protected-resource` (RFC 9728)
- `/.well-known/oauth-authorization-server` (RFC 8414)
- `/.well-known/agent-card.json` (A2A protocol)
- `/.well-known/ucp` (UCP commerce profile)

None of these are required for a calculator site with no API or agent
endpoint. These are opportunities applicable only if agent resources are added.

### P3 — ai-catalog.json Absent (N/A)

`/.well-known/ai-catalog.json` returns 404. Standard: Agentic Resource
Discovery (ARD) spec 1.0; checked by Lighthouse 13.5 `ard-schema` audit
(checked 2026-09-23). Lighthouse treats absence as not-applicable.

Publish only if calculator API endpoints or MCP tools are added.

---

## Summary Table

| Check | Status | Priority |
|---|---|---|
| Static content delivery (431 words) | PASS | P0 |
| robots.txt reachable | PASS | P0 |
| Named AI robots.txt groups | INFO (none) | P0 |
| User-triggered agents not blocked | PASS | P1 |
| Real 404 for unknown URLs | PASS | P1 |
| llms.txt | INFO (404) | P1 |
| Content-Signal declaration | INFO (absent) | P1 |
| Markdown delivery | INFO (absent) | P1 |
| Calculator inputs in static DOM | OBSERVATION | P1 |
| WebMCP tools | INFO (0 tools) | P2 |
| /.well-known/ discovery | N/A | P2–P3 |
| ai-catalog.json | N/A | P3 |
| Agent-UX heuristic (homepage) | 100/100 complete | — |
| Lighthouse Agentic Fraction | UNAVAILABLE (PSI 429) | — |

---

## Structured Findings (audit-data.json shape)

```json
[
  {
    "category": "AI Search Readiness",
    "title": "No named AI crawler groups in robots.txt",
    "severity": "info",
    "description": "A single wildcard group covers all bots. Training crawlers (GPTBot, ClaudeBot, CCBot), search indexers (OAI-SearchBot, PerplexityBot) and user agents all receive identical policy.",
    "recommendation": "Add named groups if training vs search policy should differ. If open access is intentional, no change needed."
  },
  {
    "category": "AI Search Readiness",
    "title": "llms.txt absent",
    "severity": "info",
    "description": "GET /llms.txt returns HTTP 404. Lighthouse marks the audit not-applicable; a valid file would add a counted pass to the Agentic Browsing fraction.",
    "recommendation": "Create /public/llms.txt with an H1 site name, a '>' summary paragraph, and Markdown links to each calculator."
  },
  {
    "category": "AI Search Readiness",
    "title": "Calculator interactive inputs absent from static HTML",
    "severity": "info",
    "description": "The GST calculator inputs are React client components not present in the server-rendered HTML. HTTP-fetch AI agents cannot read or interact with them.",
    "recommendation": "Ensure all inputs carry aria-label and name attributes. Consider a URL-parameter API for pre-computed results."
  },
  {
    "category": "AI Search Readiness",
    "title": "No Content-Signal declaration",
    "severity": "info",
    "description": "No Content-Signal header or robots.txt line states training/AI-input preferences. This is a draft proposal; Google does not act on it.",
    "recommendation": "Optional: add Content-Signal to each robots.txt group to express intent."
  },
  {
    "category": "AI Search Readiness",
    "title": "No Markdown delivery",
    "severity": "info",
    "description": "No .md URL, Accept: text/markdown negotiation, or rel=alternate Markdown link is present.",
    "recommendation": "Optional opportunity; no confirmed agent consumer at this time."
  },
  {
    "category": "AI Search Readiness",
    "title": "WebMCP tools not registered",
    "severity": "info",
    "description": "Zero registerTool() call sites found. Calculator computations are not exposed as agent-callable tools.",
    "recommendation": "Optional: register GST/EMI compute functions as WebMCP tools when the spec matures beyond W3C Community Group draft stage."
  },
  {
    "category": "AI Search Readiness",
    "title": "ai-catalog.json absent",
    "severity": "info",
    "description": "/.well-known/ai-catalog.json returns 404. No MCP server or A2A agent endpoint exists to list.",
    "recommendation": "Publish only if agent API endpoints are added in future."
  }
]
```

---

## Standards Status Notes (all checked 2026-09-23 per vendor-matrix.md)

- llms.txt: community spec (llmstxt.org), not an IETF or W3C standard; Lighthouse checks it; Google Search ignores it
- Content-Signal: Cloudflare-originated CC0 proposal + IETF draft; preference only, not enforcement; Google does not act on it
- WebMCP: W3C Community Group draft; WebKit opposes; Mozilla neutral; Chrome only
- ai-catalog.json (ARD): Agentic Resource Discovery spec 1.0; checked by Lighthouse 13.5 ard-schema audit
- A2A agent card: Google A2A protocol proposal
- UCP: Google + Shopify open spec
