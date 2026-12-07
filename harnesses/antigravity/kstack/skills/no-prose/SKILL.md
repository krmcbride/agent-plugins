---
name: no-prose
description: >-
  Audit agent-facing prose such as GEMINI.md, AGENTS.md, rules, skills, and
  architecture docs: delete what restates code, replace enforceable rules with
  types, lints, and tests, and keep only the judgment a check cannot hold.
disable-model-invocation: true
---

# No Prose

The user invoked `/no-prose` to cut agent-facing prose down to what a check cannot hold. The scope is the files or directories the user names, or else the repository root.

## 1. Inventory and classify

List every agent-facing prose file in scope: `GEMINI.md`, `AGENTS.md`, `.agents/rules/**`, `.agents/skills/**`, and architecture or spec docs. For an audit of several files, record each file's size in bytes before and after. Classify each claim, not each file:

- **Restates:** code, types, or package scripts already say it, or a compiler or linter already enforces it.
- **Enforceable:** a check could enforce it, and none does yet.
- **Judgment:** no check can hold it.

## 2. Enforce first, then delete

Apply [Encode Lessons in Structure](../engineering-principles/references/encode-lessons-in-structure.md) before weighing any prose.

1. Delete the claims that restate.
2. Turn each enforceable claim into a type, a typed API, a lint whose error names the replacement, or a test. Prove the check fails on a real violation, then delete the prose it replaces. Never leave the prose beside the check.
3. Never delete an operational, runtime, or security rule on speculation: because a check could be written, or about code you did not inspect. The rule stays until the enforcing code exists and passes.
4. Shrink always-loaded files such as `GEMINI.md` and `AGENTS.md` to the judgment that survives. Judgment that serves one kind of task belongs in a skill or a path-scoped rule that loads on demand.

The audit ends here unless step 3 applies. Report what was deleted, each new check with the violation it failed on, the prose that survives and why, and the sizes before and after.

## 3. Ablate the surviving prose, only when warranted

Run this step only when the user asks for it or a large amount of prose survives step 2, and say what it will run before starting. It measures whether agents do real work any worse without the text. Hold its result to [Explain the Number](../engineering-principles/references/explain-the-number.md).

1. Pick one or two real tasks from the repository that the prose is meant to help, each with a deterministic check: a test, probe, or script that passes or fails.
2. Before any run, write down the tasks, the checks, and the prune rule, such as "delete the text unless the runs that had it pass more checks than the runs without it".
3. Run each task in fresh sessions from clean checkouts that differ only in the text under test: an unmodified control, and a copy with the text removed. No run may see another run's branch, history, or output.
4. Scale the design to the change. A paragraph needs one task and one pair of runs. Repeat runs only when one result could flip the verdict, and call a gap inside the spread between repeats inconclusive.
5. Grade with the deterministic checks first. Add a judge only for a quality no check can score: a fresh session given just the outputs and a short rubric, with branch names, commit ids, and agent notes stripped so it cannot tell which run had the text. This is scoring, not a code review.
6. Read each run's transcript. Confirm which files it opened and that it read nothing from another run. Text that loads on demand and that no control run opened was not tested by these tasks, so report it instead of scoring it.

Then apply the rule as written. Delete the text that failed it, and never argue for text that missed the bar. Turn a failure that recurred across runs into a test, type, or lint, not new prose. Report the tasks, the rule, each run's results, any text never opened, and what was deleted.
