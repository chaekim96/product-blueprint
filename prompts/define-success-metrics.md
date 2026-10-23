---
id: define-success-metrics
title: Success metric and hypothesis
stage: define
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{brief}}
---

## When to use

When the brief has more than one metric, or the metric can't be measured in week one.

## Prompt

```
Help me pick one primary success metric for this product.

<brief>{{brief}}</brief>

1. Suggest 3 candidate metrics. For each: what it measures, how to track it with simple analytics, and how fast it shows a signal.
2. Pick one as primary. Prefer a metric that shows the core flow is working (a user got value), not vanity numbers like signups or page views.
3. Set a target and timeframe, and say what result would mean the hypothesis failed.
4. Name 1 or 2 guardrail metrics that shouldn't get worse.
```

## Evals

- E1: Exactly one primary metric is chosen.
- E2: Primary metric reflects value delivered, not traffic or signups.
- E3: Includes a numeric target, a timeframe and a failure threshold.
- E4: Each metric has a concrete tracking method.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
