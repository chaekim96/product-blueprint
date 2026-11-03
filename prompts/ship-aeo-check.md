---
id: ship-aeo-check
title: AI engine visibility check
stage: ship
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{product}}, {{category}}, {{facts}}
---

## When to use

Two to four weeks after launch, and on every loop. A light version of the Profound Test 5 accuracy audit (the test plans live in the [geo-readiness-research](https://github.com/chaekim96/geo-readiness-research/blob/main/profound-test-plans/test-plans.md) repo).

## Prompt

```
I want to know how AI engines describe {{product}}.

Category buyers would search for: {{category}}
Facts that should be true: {{facts}}

1. Write 10 prompts a buyer might ask: 4 branded ("What is {{product}}?"), 3 comparison, 3 unbranded category prompts ("best {{category}} tool").
2. For each, I'll paste answers from ChatGPT, Perplexity, Gemini and Claude. Score each claim using: Correct, Outdated, Wrong, Missing.
3. Summarize: mention rate on unbranded prompts, error rate, and the 3 errors that would cost the most.
4. For each error, suggest the page or source to fix.
```

## Evals

- E1: Prompt mix is 4 branded, 3 comparison, 3 unbranded.
- E2: Scoring uses only the four rubric labels.
- E3: Each error has a suggested source fix.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
