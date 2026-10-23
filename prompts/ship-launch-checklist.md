---
id: ship-launch-checklist
title: Pre-launch check
stage: ship
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{url}}, {{product}}, {{domain}}, {{index_html}}
---

## When to use

Right before gate G6. Paste the live `index.html` (or let the model fetch the URL).

## Prompt

```
Run a pre-launch check on {{product}} at {{url}}. The intended domain is {{domain}}.

<index_html>{{index_html}}</index_html>

Check and report PASS or FAIL with the exact value found:
1. Page title, meta description, og:title, twitter:title all use the same product name.
2. Canonical URL matches {{domain}}.
3. OG image is set, loads, and is 1200x630.
4. Social handle in twitter:site is real and owned by us (flag it if unsure).
5. Favicon is custom, not the builder's default.
6. robots.txt allows search and AI crawlers we want (GPTBot, PerplexityBot, ClaudeBot, Google-Extended).
7. No API keys or secrets in the page source or JS bundle.
8. README has no placeholders like REPLACE_WITH_PROJECT_ID.
9. Analytics is installed.

List the fixes in priority order.
```

## Evals

- E1: All 9 checks reported with the value found.
- E2: Catches a name mismatch when one is planted.
- E3: Flags any visible API key.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
