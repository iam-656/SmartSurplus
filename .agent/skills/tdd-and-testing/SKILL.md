---
name: tdd-and-testing
description: Test-driven development and automated testing driven by the project's test-spec file, across web, mobile and desktop. Reads .project/design/test-spec.md and expected-behavior.md, validates the spec, builds the behavior-to-test traceability matrix, writes acceptance tests (pending first, then per slice), unit, integration, end-to-end and concurrency tests using the tool named in the spec, and protects tests from being weakened. Use whenever tests, TDD, test cases, Playwright, Maestro, end-to-end testing, regression, coverage, flaky tests or "write tests for" are mentioned, and before implementing any behavior.
---

# TDD and Testing

One generic skill. The **test spec** says which tool and structure to use; **adapters** say how to write idiomatic tests in that tool.

## 1. Read and validate the spec
1. Read `.project/design/test-spec.md` (and `test-spec.<target>.md` if split) and `expected-behavior.md`.
2. Validate against `references/spec-format.md` (required header fields: targets, layers, commands, paths, naming, ci). List missing or contradictory fields and **stop** if a required one is missing. Do not guess commands.
3. For each `e2e_tool`, read `references/adapters/<tool>.md`.
   **Missing adapter:** do not improvise. Fetch the tool's official docs, draft an adapter file in the same format as the existing ones, show it to the human, and continue only after approval.

## 2. Plan the tests
Build or update `.project/traceability.md`: behavior ID -> layer -> test file -> status. Every `active` behavior needs at least one test. Choose the lowest layer that proves the behavior:
unit and integration for logic and APIs, component tests for UI pieces, **E2E only for critical user journeys** and behaviors tagged `smoke`. Tests for `deprecated` behaviors are retired only with human approval.

## 3. Acceptance tests (whole iteration, pending first)
Create one acceptance test per behavior in the acceptance path from the spec, titled `B-07: <title>` (per `naming`). Mark them pending using the adapter's mechanism (skipped/fixme) so the suite runs and reports them as pending. They are **owned by the human**.

## 4. Red-green per slice
1. Enable the slice's acceptance tests. Add unit/integration tests for the slice's logic.
2. Run them and **see them fail for the right reason** (missing behavior, not a typo).
3. Implement the minimum to pass. Run again. Refactor with tests green.
4. Add concurrency tests for behaviors with a concurrency case (`references/concurrency-tests.md`).
5. Tag tests `smoke` or `regression` per the spec. Keep the smoke set small and fast.

## 5. Protect the judge (hard rules)
- Never edit, skip, delete, loosen, or add retries to acceptance tests or previously passing tests to make a run pass.
- Never hardcode expected values, special-case test inputs, mock the very thing under test, or exit the test process early.
- If a test appears wrong or contradicts a behavior: **stop**, write a note naming the behavior ID, the test, and your reasoning, and ask the human. Changing the behavior means updating `expected-behavior.md` first, by the human.
- Fixing a failing test by fixing the code is the only default path.
- CI also guards this (see `devops-setup`), but do not rely on it.

## 6. Quality of the tests themselves
- A test must fail if the behavior is broken. After writing, mentally or actually break the behavior and confirm.
- Test through the public interface (UI action, API call), not private functions.
- Deterministic: fixed test data, no fixed sleeps, wait on observable conditions.
- Use a separate test database and test accounts. Never production data or secrets in tests.
- Flaky tests: quarantine with a ticket; do not silently retry forever.
- Coverage numbers are a signal, not a target.

## 7. Report
After each run: pass/fail/pending counts, behaviors without a passing test, any quarantined tests.

## Gotchas
- E2E is slow: too many E2E tests make CI painful. Keep them to critical journeys.
- iOS simulator tests need a macOS runner; check `ci.runner_os` in the spec.
- Mobile and desktop tools differ in how they tag, skip, and run single tests; always use the adapter, not memory.
