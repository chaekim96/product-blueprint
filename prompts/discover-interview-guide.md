---
id: discover-interview-guide
title: User interview guide
stage: discover
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{problem}}, {{who}}
---

## When to use

When your G1 evidence is weak and you need to talk to 3 to 5 users.

## Prompt

```
Write a 15-minute user interview guide to test this problem.

<problem>{{problem}}</problem>
<who>{{who}}</who>

Rules:
- Ask about past behavior ("Tell me about the last time..."), not opinions or future plans ("Would you use...").
- Don't mention my product idea until the last 2 minutes.
- 6 to 8 questions, each with one follow-up.
- End with: what would a strong signal sound like, and what would a weak one sound like.
```

## Evals

- E1: No question asks "would you use" or "would you pay" before the final section.
- E2: At least 4 questions ask about a specific past event.
- E3: Fits in 15 minutes (8 questions or fewer).
- E4: Includes strong and weak signal examples.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
