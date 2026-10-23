---
id: build-fix-bug
title: Fix a bug
stage: build
tool: any
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{what_happens}}, {{what_should_happen}}, {{steps}}, {{error}}
---

## When to use

When something breaks. Builders tend to "fix" bugs by rewriting whole components, so this prompt asks for the cause first.

## Prompt

```
There's a bug. Find the cause before changing anything.

What happens: {{what_happens}}
What should happen: {{what_should_happen}}
Steps to reproduce: {{steps}}
Error or console output: {{error}}

1. Explain the root cause in 2 or 3 sentences, and point to the file and line.
2. Make the smallest fix that solves it.
3. Don't change styling, structure or unrelated code.
4. Tell me how to check it's fixed, and what else could be affected.
```

## Evals

- E1: Names a root cause with a file location before the fix.
- E2: Diff is small and limited to the cause.
- E3: Repro steps now give the expected result.
- E4: No new console errors.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
