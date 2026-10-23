---
id: eval-llm-judge
title: LLM judge
stage: eval
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{rubric}}, {{input}}, {{output}}, {{reference}}
---

## When to use

For checks code can't run, like "is this helpful" or "is the reasoning sound". Use a stronger model than the one being judged. Spot-check 10 verdicts against your own before trusting it.

## Prompt

```
You're grading an AI output. Be strict and consistent.

<rubric>{{rubric}}</rubric>
<input>{{input}}</input>
<output>{{output}}</output>
<reference>{{reference}}</reference>

For each rubric item:
1. Quote the part of the output that matters.
2. Give your reasoning in one sentence.
3. Verdict: PASS or FAIL.

Then give an overall verdict: PASS only if every item passes.

Return JSON: {"items": [{"id", "evidence", "reasoning", "verdict"}], "overall": "PASS" | "FAIL"}
```

## Evals

- E1: Agrees with your own verdict on at least 9 of 10 spot-check cases.
- E2: Gives the same verdict when run twice on the same case.
- E3: Every verdict quotes evidence from the output.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
