---
id: eval-copy-review
title: Copy review against my voice
stage: eval
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{copy}}
---

## When to use

Gate check for any page or screen copy. Scores the copy. Use `design-copy-pass` to rewrite it.

## Prompt

```
Score this copy against my voice rules. Don't rewrite it, just score it.

<copy>{{copy}}</copy>

Rules (PASS or FAIL each, with the line that breaks it):
V1. Most sentences are under 15 words.
V2. Leads with what the reader gets, not the feature.
V3. No em dashes.
V4. No hype words: revolutionary, seamless, leverage, unlock, game-changing, cutting-edge, empower.
V5. Buttons say what happens next.
V6. No claim the product can't back up today.

Overall: PASS only if all six pass.
```

## Evals

- E1: All six rules scored.
- E2: Each FAIL quotes the exact line.
- E3: Catches a planted em dash and hype word in a test paragraph.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
