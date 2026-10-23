---
id: define-product-brief
title: One-page product brief
stage: define
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{problem}}, {{who}}, {{evidence}}, {{idea}}
---

## When to use

After G1 passes. Fills section 2 of the product template.

## Prompt

```
Draft a one-page product brief. Be strict about scope. A small v1 that ships beats a big one that doesn't.

<problem>{{problem}}</problem>
<who>{{who}}</who>
<evidence>{{evidence}}</evidence>
<idea>{{idea}}</idea>

Return these sections:
1. Hypothesis: "If we build ___ for ___, then ___ will happen, measured by ___."
2. Core flow: the one thing a user must be able to do, in 5 steps or fewer.
3. In scope for v1: 3 to 5 items.
4. Not doing in v1: at least 5 items, including things I'll be tempted to add.
5. Risks: the 3 most likely reasons this fails.
6. Build estimate: can one person build v1 in under 2 weeks with Lovable or AI Studio? If not, what to cut.

Under 400 words. No jargon.
```

## Evals

- E1: Hypothesis follows the "If... then... measured by" pattern with a measurable outcome.
- E2: Core flow is 5 steps or fewer.
- E3: "Not doing" list has at least 5 items.
- E4: Build estimate says yes or names what to cut.
- E5: Passes gate G2 in the product template.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
