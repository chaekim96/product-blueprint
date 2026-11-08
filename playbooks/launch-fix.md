# Launch fix

For a problem that would hurt a public launch: a leaked key, an injection path, a wrong name, data loss. The rule is **prove it broke, fix it, prove it's fixed**, with the same check both times.

## 1. Write it down first

In the PRD's decision log, one row per blocker:

- What breaks, for whom, and how you'd notice.
- The check that shows it. Pick something a script can run, like "the built JS contains the key" or "this input stores 99999 minutes".

## 2. Reproduce

Run the check on the current code and save the output. If you can't reproduce it, stop and find out why before changing anything.

## 3. Fix the smallest thing

Prompt: `build-fix-bug`. Fix the cause, not the symptom. Common ones:

| Blocker | Fix |
| --- | --- |
| API key in the browser | Move the call to a server function (Vercel `api/`, Supabase edge function). In dev, serve the same handler from Vite middleware so the key never gets bundled. |
| User text in the prompt | Rules in the system instruction. User text in tags, marked as data. Validate the model's output (types, ranges) before storing it. |
| Wrong or mixed names | One name in title, meta, OG tags, canonical URL and README. |

## 4. Prove it

1. Run the same check from step 2. Save the output next to the first one.
2. Add a test that would fail if the problem came back.
3. Test against the runtime you'll deploy to (a production build, the real function), not only the dev server.
4. Say what you couldn't test, like "the 25 cases still need a run against the live model".

## 5. Close it out

- Update the PRD: gate results, decision log, known issues.
- If the blocker could happen in any build, add it to [lessons.md](../lessons.md) and to the gate that should have caught it.
