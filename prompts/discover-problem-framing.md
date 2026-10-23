---
id: discover-problem-framing
title: Problem framing
stage: discover
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{idea}}, {{who}}, {{evidence}}
---

## When to use

At the start of a loop, when you have an idea but haven't pinned down the problem.

## Prompt

```
I'm exploring a product idea. Help me turn it into a sharp problem statement.

<idea>{{idea}}</idea>
<who>{{who}}</who>
<evidence>{{evidence}}</evidence>

Do this:
1. Write the problem in one sentence, without the word "and". Describe the user's pain, not the solution.
2. Name the specific user who feels it most. Not "everyone".
3. List what they do today instead, and why that falls short.
4. Rate my evidence: strong, weak or missing. Say what would make it stronger.
5. Give 3 questions I should answer before building. Be blunt if the idea looks weak.

Keep it under 250 words. Plain language.
```

## Evals

- E1: Problem statement is one sentence and contains no "and".
- E2: Problem describes a pain, not a feature or solution.
- E3: User is a specific group (role, situation or behavior), not "people" or "businesses".
- E4: Evidence rating is given with a concrete way to strengthen it.
- E5: Pushes back on at least one weak point instead of only agreeing.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
