---
id: discover-competitor-scan
title: Competitor scan
stage: discover
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{problem}}, {{who}}, {{known_competitors}}
---

## When to use

After G1, to see who else solves the problem and where there's room. Use a model with web search turned on.

## Prompt

```
Map the alternatives for this problem. Use web search and cite a source for every claim.

<problem>{{problem}}</problem>
<who>{{who}}</who>
<known_competitors>{{known_competitors}}</known_competitors>

Return:
1. A table of 5 to 8 alternatives: name, what it does in one line, price, who it's for, biggest weakness. Include non-software workarounds (spreadsheets, agencies, doing nothing).
2. The gap: what none of them do well for this user, in 2 sentences.
3. One reason this gap might exist on purpose (it's hard, unprofitable, or users don't care).

Mark anything you couldn't verify as "unverified".
```

## Evals

- E1: At least 5 alternatives, including at least one non-software workaround.
- E2: Every price and claim has a source link or is marked "unverified".
- E3: The gap is specific to the named user, not a generic "better UX".
- E4: Includes a reason the gap might exist on purpose.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
