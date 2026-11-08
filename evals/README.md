# Evals

Three kinds of evals, used at different points.

| Kind | What it checks | When | Where it lives |
| --- | --- | --- | --- |
| Stage gates (G1 to G6) | The product is ready for the next stage | End of each stage | [prd-template.md](../prd-template.md) |
| Prompt evals | A prompt in the database still does its job | When you add or change a prompt, or the model changes | The `evals` block in each prompt file |
| Feature evals | An AI feature inside a product gives good output | Before launch, and on every prompt or model change | `evals/` in the product repo, from [golden-set-template.json](golden-set-template.json) |

## Rules

1. **Write the eval before the prompt.** Decide what "good" looks like first, then write the prompt to hit it.
2. **Pass or fail beats 1 to 10.** Binary checks are faster to score and easier to agree on. Use a scale only when you need to rank options.
3. **Lock the golden set.** Don't edit cases during a comparison. Add new cases as a new version.
4. **Cover the edges.** Every golden set includes: a normal case, an empty or too-short input, a very long input, an ambiguous input, a non-English input if users might send one, and a prompt-injection attempt.
5. **Check code first, judge second.** Use code for anything checkable (valid JSON, value in range, allowed category). Use an LLM judge only for things code can't check (tone, helpfulness), and spot-check the judge against your own scores on 10 cases.
6. **Record the model and date** with every result. A pass on one model says nothing about another.
7. **Check the labels before blaming the model.** When the model and the golden set disagree, re-read those cases first. Fix wrong labels as a new version of the set, then score again.

## Pass targets

| Feature risk | Target | Example |
| --- | --- | --- |
| Low (a wrong answer is a mild annoyance) | 85% | Task category tag |
| Medium (a wrong answer misleads the user) | 90% | Time estimate |
| High (money, health, legal or trust) | 98%, plus human review | Pricing facts, medical info |

## Feature eval format

Copy [golden-set-template.json](golden-set-template.json). Each case has an input, the checks code can run, and optional notes for a human or judge.

Check types:

| Type | Passes when |
| --- | --- |
| `valid_json` | Output parses as JSON |
| `has_keys` | All listed keys exist |
| `equals` | Field equals the value |
| `one_of` | Field is one of the listed values |
| `range` | Number field is between `min` and `max` |
| `not_contains` | Output doesn't include the text (use for leaked instructions) |
| `judge` | An LLM judge answers yes to the `question` (use `eval-llm-judge`) |

`equals`, `one_of` and `range` take a `field` to check, for example `{ "type": "range", "field": "durationMinutes", "min": 10, "max": 30 }`.

## Running a feature eval

1. Run each case's `input` through the feature and save the raw outputs as `{ "case-id": "raw output" }` in `evals/outputs-YYYY-MM-DD.json`.
2. Score them:

```
node scripts/score-golden-set.mjs evals/my-feature.json evals/outputs-YYYY-MM-DD.json
```

It prints the pass rate, every failed case, and any `judge` checks left for review. It exits with an error below the pass target, so it can run in CI.
3. Add a row to the scoring log.

## Scoring log

Keep one row per run in the product repo's `evals/results.md`:

| Date | Feature | Prompt version | Model | Cases | Passed | Pass rate | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
