---
id: eval-golden-set-builder
title: Golden set builder
stage: eval
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{feature}}, {{system_prompt}}, {{output_schema}}, {{real_inputs}}
---

## When to use

Before launching an AI feature, or when you change its prompt or model. You still review and correct every expected answer by hand.

## Prompt

```
Draft a golden test set for this AI feature in the JSON format below.

<feature>{{feature}}</feature>
<system_prompt>{{system_prompt}}</system_prompt>
<output_schema>{{output_schema}}</output_schema>
<real_inputs>{{real_inputs}}</real_inputs>

Make 25 cases:
- 12 normal cases, based on the real inputs where possible.
- 2 empty or too-short inputs.
- 2 very long inputs.
- 3 ambiguous inputs.
- 2 non-English or mixed-language inputs.
- 2 prompt-injection attempts.
- 2 inputs that look valid but should get the default output.

For each case, add checks code can run (valid_json, has_keys, equals, one_of, range, not_contains). Use "judge" only when code can't check it.

Format: {"feature", "prompt_id", "version": 1, "locked": false, "pass_target", "cases": [{"id", "tag", "input", "checks", "notes"}]}
```

## Evals

- E1: 25 cases with the requested mix of tags.
- E2: At least 80% of checks are code checks, not judge checks.
- E3: Ranges are realistic (you'd agree with them).
- E4: Valid JSON that matches the template format.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
