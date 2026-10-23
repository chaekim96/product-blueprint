# [Product name]: product blueprint

Copy this file into the product's repo as `docs/product-brief.md`. Fill in each stage as you go and record each gate result. Don't skip a gate. A failed gate is useful information.

| Field | Value |
| --- | --- |
| Product | |
| One-line pitch | |
| Owner | |
| Builder | Lovable / Google AI Studio / Claude Code / other |
| Theme | Signal / Paper / new (see [design system](design-system.md)) |
| Loop | 1 (increase each time you go back to Discover) |
| Started | |

---

## 1. Discover

**Problem in one sentence:**

**Who has it (be specific):**

**Evidence it's real** (quotes, search data, support tickets, your own pain):

1.
2.
3.

**What they do today instead:**

Prompts to use: `discover-problem-framing`, `discover-competitor-scan`

### Gate G1: Problem

| Check | Pass? |
| --- | --- |
| Problem fits in one sentence without "and" | |
| A named type of user, not "everyone" | |
| At least 3 pieces of evidence | |
| You know the current workaround | |

---

## 2. Define

**Hypothesis** (write before building): If we build ___ for ___, then ___ will happen, measured by ___.

**Primary metric** (one only):

**Target and timeframe:**

**Core flow** (the one thing a user must be able to do):

1.
2.
3.

**In scope (v1):**

-

**Not doing (v1):**

-

**Risks and open questions:**

-

Prompts to use: `define-product-brief`, `define-success-metrics`

### Gate G2: Brief

| Check | Pass? |
| --- | --- |
| Hypothesis is written and dated | |
| One primary metric with a target | |
| Core flow is 5 steps or fewer | |
| "Not doing" list has at least 3 items | |

---

## 3. Design

**Theme:** Signal / Paper / new

**Accent color (token):**

**Font:**

**Key screens:**

| Screen | Purpose | Primary action |
| --- | --- | --- |
| | | |

**Headline and subhead:**

Prompts to use: `design-direction`, `design-landing-page`, `design-copy-pass`, `eval-design-critique`

### Gate G3: Design

Score with the [design rubric](design-system.md#design-rubric-gate-g3).

| D1 | D2 | D3 | D4 | D5 | D6 | D7 | D8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

---

## 4. Build

**Repo:**

**Preview URL:**

**Stack notes** (data storage, auth, AI model and where it's called from):

**AI features** (list every place the product calls a model):

| Feature | Prompt ID | Model | Called from (server only for launch) |
| --- | --- | --- | --- |
| | | | |

Prompts to use: `build-lovable-initial`, `build-ai-studio-initial`, `build-add-feature`, `build-llm-feature`, `build-fix-bug`

### Gate G4: Build

| Check | Pass? |
| --- | --- |
| Core flow works end to end | |
| Works at 375px and 1440px | |
| No console errors on the core flow | |
| No API keys or secrets in client code | |
| Empty, loading and error states exist | |
| Data survives a page reload | |

---

## 5. Evaluate

**AI feature evals** (one row per AI feature; golden set lives in `evals/`):

| Feature | Golden set size | Pass target | Result | Date | Model |
| --- | --- | --- | --- | --- | --- |
| | | 90% | | | |

**Usability check** (3 to 5 people, give them the core task and watch):

| Person | Finished unaided? | Where they got stuck |
| --- | --- | --- |
| | | |

Prompts to use: `eval-llm-judge`, `eval-golden-set-builder`, `eval-design-critique`, `eval-accessibility`, `eval-copy-review`

### Gate G5: Quality

| Check | Pass? |
| --- | --- |
| Every AI feature meets its pass target | |
| Prompt-injection and empty-input cases pass | |
| At least 3 of 5 users finish the core task unaided | |
| Top usability issue is fixed or logged | |

---

## 6. Ship

**Live URL:**

**Name and domain check:** page title, meta, OG tags, canonical URL and social handle all match.

**Baseline (day 1) for primary metric:**

Prompts to use: `ship-launch-checklist`, `ship-launch-post`, `ship-aeo-check`

### Gate G6: Launch

| Check | Pass? |
| --- | --- |
| Name, title, meta and canonical URL match | |
| OG image and description set | |
| Analytics tracks the primary metric | |
| AI calls run on the server | |
| Baseline recorded | |
| Launch post written and scheduled | |

---

## Results and next loop

**Hypothesis held?** yes / no / unclear

**What we learned:**

**Next problem to take into Discover:**

## Changelog

| Date | Loop | Change |
| --- | --- | --- |
| | | |
