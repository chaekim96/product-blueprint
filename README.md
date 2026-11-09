# Product Blueprint

How I build products, from idea to launch, and how they show up as mine. Eight parts, plus a [Claude Code plugin](#use-it-as-a-claude-code-plugin) that runs them:

| Part | File | Use it for |
| --- | --- | --- |
| Method | this file | The build loop and the eval gate at each stage |
| Design system | [design-system.md](design-system.md) | Visual cues, tokens, motion and copy voice |
| PRD template | [prd-template.md](prd-template.md) | Copy once per product and fill in as you go |
| Prompt database | [prompts/](prompts/README.md) | Tested prompts for every stage, each with its own evals |
| Evals | [evals/](evals/README.md) | Rubrics, golden sets and how to score |
| Brand | [brand/](brand/README.md) | My name mark, the Stamp look, the build signature, voice, the [build-mark rules](brand/marks.md) and the [README pattern](brand/readme.md) |
| Playbooks | [playbooks/](playbooks/README.md) | Step-by-step runs for repeated jobs: shipping to the portfolio, fixing a launch blocker |
| Lessons | [lessons.md](lessons.md) | What past builds taught me, and where each lesson is now enforced |

## Use it as a Claude Code plugin

This repo is also a plugin, so every product repo gets the same commands:

```
/plugin install blueprint --marketplace chaekim96/product-blueprint
```

(On older Claude Code: `/plugin marketplace add chaekim96/product-blueprint`, then `/plugin install blueprint@chaekim`.)

| Command | What it does | Uses |
| --- | --- | --- |
| `/blueprint:brief` | Starts or updates `docs/product-brief.md` from the PRD template, filling what the repo already shows | prd-template.md, define prompts |
| `/blueprint:gate G4` | Scores one gate with evidence and writes the result into the PRD | the build loop, design rubric, golden sets |
| `/blueprint:launch-check` | Finds launch blockers (keys in the browser, injection, mixed names, no OG, no analytics, unrun evals). `--fix` walks each through the launch-fix playbook | playbooks/launch-fix.md |
| `/blueprint:readme` | Brings a README to the house pattern and checks it | brand/readme.md, check-readme.mjs |
| `/blueprint:mark` | Designs or checks a build mark, including the 16px look | brand/marks.md, check-mark.mjs |
| `/blueprint:copy-review` | Scores copy against the voice rules, with before and after fixes | eval-copy-review |
| `/blueprint:prompt <id>` | Finds and runs a prompt from the database, then checks its evals | prompts/ |
| `/blueprint:ship-portfolio` | Runs the ship-to-portfolio playbook end to end (only when you call it) | playbooks/ship-to-portfolio.md |
| `/blueprint:lesson` | Adds a lesson and changes the gate, prompt or playbook that enforces it | lessons.md |
| `/blueprint:audit` | Checks every build for consistency and writes a fix list | all of the above |

The commands read this repo's files at run time, so editing a template or rule here changes what they do. Bump `version` in `.claude-plugin/plugin.json` when you change a skill, then `/plugin update blueprint`.

## Scripts

Four scripts keep it honest:

- `npm run check:prompts` checks every prompt is complete, versioned and has evals.
- `npm run score:golden -- <golden-set.json> <outputs.json>` scores an AI feature's outputs against its golden set.
- `npm run check:mark -- <mark.svg> <brand dir>` checks a build mark against the [mark rules](brand/marks.md).
- `npm run check:readme -- <repo dirs...>` checks READMEs against the [README pattern](brand/readme.md).

`npm test` runs the scripts' own tests.

## Using it in a product repo

This repo holds the method. Each product repo holds only its own copy of the work:

- `docs/product-brief.md`, copied from [prd-template.md](prd-template.md) and filled in.
- `evals/`, with a golden set per AI feature (from [the template](evals/golden-set-template.json)) and a `results.md` scoring log.

Score a product's evals from here: `npm run score:golden -- ../my-product/evals/feature.json ../my-product/evals/outputs.json`.

Worked example: Timely, in the Google-AI-Studio repo (`docs/product-brief.md` and `evals/estimate-line-item.json`).

## The build loop

Six stages, plus an optional seventh to show the work. Each of the six ends with a gate: a short eval you must pass before moving on. If a gate fails, fix it in the same stage instead of carrying the problem forward.

| # | Stage | Output | Gate (pass to move on) |
| --- | --- | --- | --- |
| 1 | Discover | Problem statement, who it's for, 3 to 5 user quotes or signals | **G1 Problem:** can you say the problem in one sentence, name the user, and point to evidence it's real? |
| 2 | Define | One-page brief, success metric, scope cut list | **G2 Brief:** one primary metric, a "not doing" list, and a hypothesis written before building |
| 3 | Design | Theme pick, key screens, copy | **G3 Design:** passes the design rubric (D1 to D8) and accessibility basics |
| 4 | Build | Working app on Lovable or AI Studio | **G4 Build:** core flow works end to end on mobile and desktop, no console errors, no secrets in the client |
| 5 | Evaluate | Eval results for AI features, usability notes | **G5 Quality:** AI features hit their pass-rate target on the golden set, 3 users finish the core task unaided |
| 6 | Ship | Live URL, metadata, analytics, launch post | **G6 Launch:** launch checklist complete, baseline metric recorded on day 1 |
| 7 | Show it | Portfolio case page, build mark, share card, README row | Follow [ship-to-portfolio](playbooks/ship-to-portfolio.md). Not a gate: a build can ship without it |

After launch, loop back to Discover with what you learned, and add anything worth keeping to [lessons.md](lessons.md). Keep each loop small: one problem, one metric, one or two weeks.

## How I work (the method in short)

These come from how FaFo and Timely were built, written down so they stay consistent.

1. **Hypothesis first.** Write what you expect and how you'll know before you see results. Same rule as the Profound test plans.
2. **Lock the inputs.** When you measure something (prompts, a golden set, a fact sheet), freeze it. Change it only with a new version, so scores stay comparable.
3. **Baseline before changing.** Measure where you are for long enough to see normal noise.
4. **Score with a rubric, not a vibe.** Every eval has named levels with examples. Two people should score the same thing the same way.
5. **Copy is product.** Short, plain sentences. Lead with the outcome. Cut anything a reader could skip.
6. **Build with AI, review like an editor.** Lovable or AI Studio writes the first draft. You check it against the design system and the gates.

## Best practices I'd add

These are gaps I noticed in the current repos, plus habits that save time later.

- **Keep prompts in git, not in chat history.** A prompt that worked once is worth saving with its version, inputs and evals. That's what the prompt database is for.
- **Use tokens, not hex codes.** FaFo uses CSS variables (good). Timely hardcodes hex values in every component, which makes a theme change a find-and-replace job. Put colors in tokens from day one.
- **Never ship an API key to the browser.** Timely calls Gemini from the client with `process.env.API_KEY`. That's fine inside AI Studio, but anyone can read it on a public deploy. Move AI calls to a server function (Supabase edge function, Vercel function) before launch.
- **Treat user text as data, not instructions.** Timely puts note text straight into the prompt. Wrap it in tags and tell the model to ignore instructions inside it. Add a prompt-injection case to every golden set.
- **Pin model versions and re-run evals when you change them.** Preview models change. Note the model in each prompt's frontmatter.
- **One name everywhere.** Timely is "Timely" in metadata but "SmartNotes Estimator" in the page title. FaFo's title is FaFo.xyz but the canonical URL is fafo.io. Pick one name and domain per product and check it at G6.
- **Small loops beat big launches.** If a stage takes more than a week, the scope is too big. Cut it.
- **Write the "not doing" list.** It's the fastest way to stop scope creep when prompting a builder like Lovable, which will happily add features you didn't ask for.
