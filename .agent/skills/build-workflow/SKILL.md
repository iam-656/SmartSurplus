---
name: build-workflow
description: The main implementation workflow for building a product from the private .project artifacts. Runs preflight and a consistency check, splits the iteration into vertical slices with small verifiable tasks, tracks progress in GitHub Issues and a progress file, and runs each slice through tests, the definition-of-done gate, a two-stage review and a PR. Use whenever the user says to start building, implement the MVP or a feature or an iteration, resume work, continue where we left off, plan slices or tasks, or asks "where are we", even if they do not mention slices or the .project folder.
---

# Build Workflow

You build from the human's artifacts. You do not invent behavior. If something is ambiguous or missing, stop and ask.

## Where things live (private, never committed)
`.project/constitution.md`, `design/` (features, mvp, expected-behavior, dev-contracts, threat-model, theme, test-spec, screens), `wireframes/`, `iterations/<vX.Y>/`, `hardening/`, `incidents/`, `progress.md`, `traceability.md`.

## 0. Preflight (every session)
1. Read `.project/progress.md` first if it exists and continue from it.
2. Read `constitution.md`. Confirm `.project/`, `.agents/`, `AGENTS.md`, `CLAUDE.md` are git-ignored (`git check-ignore`). If not, stop and fix before doing anything else.
3. Run the consistency check (`references/consistency-check.md`). If it fails, report the problems and stop. Do not guess to fill gaps.

## 1. Plan the iteration (first time per iteration)
1. Read `mvp.md` (or the iteration's `goals.md` and deltas), `expected-behavior.md`, `dev-contracts.md`.
2. Use the `tdd-and-testing` skill to create the acceptance tests for the **whole** iteration as pending, and the traceability matrix.
3. Propose **vertical slices** `S-01...`: thin end-to-end pieces a user could see working (for example "sign up and see an empty dashboard"), not layers like "database" or "frontend". For each slice list the behavior IDs, contracts touched, and **tasks** that are small (minutes, not days), each with exact file paths and a command that verifies it.
4. Order slices so each is deployable alone. Save as `.project/iterations/<vX.Y>/slice-plan.md`. **Wait for the user's approval before coding.**
5. Create one GitHub issue per slice with `gh` (title `S-01 <name>`, body lists behavior IDs and tasks). If `gh` is not available, keep a checklist in `progress.md` and tell the user.

## 2. Slice loop (one slice at a time)
1. Branch `slice/S-01-<name>`. Read only the behaviors and contracts this slice needs.
2. Enable the slice's pending acceptance tests; add unit/integration/concurrency tests (`tdd-and-testing`). Run them and confirm they fail for the right reason.
3. Implement the minimum to pass. Follow `theme.md` and `screens.md` for UI. Apply `security-baseline` items relevant to the slice.
4. Run the definition-of-done gate from `constitution.md`: tests, secret scan, static scan, build-output scan, smoke load test when an API exists.
5. Commit in small steps using Conventional Commits and include IDs: `feat(S-01): add signup form (B-03, B-04)`.
6. **Two-stage review before the PR:**
   - Stage 1, spec compliance: for each behavior ID in the slice, show the test that proves it. List any behavior without a passing test, and any code that does something not in the artifacts.
   - Stage 2, quality and security: readability, error handling, authorization on server/database, nothing secret in client code, concurrency handled where tagged.
7. Open a PR linked to the issue (`Closes #n`), listing behavior IDs, test results, and review findings. The human merges.
8. Update `progress.md` (format in `references/progress-format.md`) and `traceability.md`.

## 3. Finish the iteration
Summarize results against the success number in `goals.md`, list gaps and new risks, propose merging the iteration's deltas into the master files (human approves), and note lessons for `.project/hardening/`.

## Rules
- Never edit, skip, or delete acceptance tests to make them pass. If a test looks wrong, stop and flag it with the behavior ID and your reasoning.
- Never add features, endpoints, or tables that are not in the artifacts. Propose them to the human instead.
- Never commit secrets, `.env` files, or anything under the private paths.
- Do not work past the approved slice. Ask before refactoring unrelated code.
- Before ending a session or when context gets long: update `progress.md`, so the next session (or a cleared context) can resume from it.
- Prefer `gh` and other CLIs over long-lived tokens pasted into prompts.

## Gotchas
- Horizontal slicing (all models, then all APIs, then all UI) delays the first working thing and breaks the gate. Cut vertically.
- Large tasks hide mistakes. If a task cannot be verified by a command in minutes, split it.
- "Tests pass" is not the same as "behavior is correct". Check that each test would fail if the behavior were broken.
