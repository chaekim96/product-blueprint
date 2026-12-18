# Lessons

Things I learned the hard way on real builds. Each one names where it came from and where the blueprint now enforces it, so the lesson is a rule, not a memory.

| Lesson | From | Enforced in |
| --- | --- | --- |
| **Put AI calls on a server from day one.** Calling a model from the browser is quick to build and the first thing to undo before launch. | Timely | G4 and G6 checks, [launch-fix](playbooks/launch-fix.md) |
| **Treat user text as data.** Rules go in the system instruction, user text in tags, and the output is validated before it's stored. | Timely | Prompt-injection cases in every golden set ([evals rule 4](evals/README.md#rules)), [launch-fix](playbooks/launch-fix.md) |
| **Check the labels before blaming the model.** A low score can mean the golden set is wrong. Re-read disagreements before tuning. | Review Labeler | [evals rule 7](evals/README.md#rules) |
| **Prove a fix with before and after.** Same check, run on the old code and the new. | Timely launch fixes | [launch-fix](playbooks/launch-fix.md) step 4 |
| **Rebuild generated files after merging main.** Stale generated files fail CI even when the source is right. | Portfolio PRs | [ship-to-portfolio](playbooks/ship-to-portfolio.md) step 5 |
| **Screenshot a production build.** StrictMode runs effects twice in dev, which can save an empty list over seeded data. | Timely screenshots | [ship-to-portfolio](playbooks/ship-to-portfolio.md) step 2 |
| **Test on the runtime you deploy to.** Dev servers hide differences in bundling, env vars and function routing. | Timely | [launch-fix](playbooks/launch-fix.md) step 4 |
| **One name everywhere.** Title, meta, OG, canonical URL and README match. | Timely, FaFo | G6 |
| **Make a written rule checkable.** A brand rule nobody measures drifts. Three marks drifted off the gradient recipe before a checker existed. | Build marks | `check-mark-colors.py` (portfolio), `npm run check:mark` |

## Adding a lesson

1. Add a row: the habit in one bold line, then why.
2. Name the build it came from.
3. Change a gate, prompt or playbook so the next build can't skip it. If nothing enforces it yet, write "not yet" and fix that next.
4. Add it to the portfolio's [Learnings page](https://chaekim.vercel.app/projects/learnings) too: `scripts/build-learnings.py` in chaekim-portfolio. The site can't read this repo, so both copies are updated by hand.
