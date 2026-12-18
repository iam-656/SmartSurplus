---
name: load-testing
description: Load, stress and concurrency testing of the backend API with k6 before deployment. Defines realistic user scenarios from the behaviors, writes a small smoke load test that runs in CI on every PR and a larger stress test run manually in a test environment, and sets pass/fail thresholds. Use whenever the user mentions load testing, stress testing, performance, many users at once, simultaneous logins, scalability, k6, Locust or Artillery, or asks whether the app will hold up for real users.
---

# Load Testing

Goal: find slow or broken behavior under many simultaneous users **before** real users do. It tests the backend/API, not the mobile or desktop UI.

## Rules
- **Never run load tests against production or against free-tier services you do not control.** Free tiers have quotas and terms; a test can exhaust them or get you blocked. Use localhost, a dedicated test environment, or a preview deployment with a test database.
- Use test accounts and seed data. Never real user data.
- State the target numbers before testing (from `dev-contracts.md` non-functional section). If none exist, propose them to the human and wait.

## Procedure
1. From the behaviors, pick the key flows: login/signup, the main read path, the main write path, and any behavior with a concurrency case.
2. Copy `assets/k6-smoke.js` and `assets/k6-stress.js` into the project's tests folder (path per `test-spec.md`) and adapt the URLs, auth, and scenarios. Keep secrets out of the scripts; read them from environment variables (`__ENV.NAME`).
3. **Smoke load (CI, every PR):** about 10-20 virtual users for 30-60 seconds against a preview or CI-started app. Thresholds: error rate under 1%, p95 latency under the spec target. Keep it fast and cheap.
4. **Stress (manual, before releases):** ramp users up in stages until errors or latency cross the thresholds; record the breaking point and the first bottleneck.
5. **Concurrency correctness** is tested separately (`tdd-and-testing/references/concurrency-tests.md`): load tests show speed, those tests show correctness.
6. Record results in the PR or in `.project/hardening/perf-notes.md`: date, scenario, numbers, bottleneck, fix.

## Interpreting results
- Rising latency with flat CPU often means database connection limits or missing indexes.
- Errors only at higher load often mean a rate limit, connection pool limit, or an unhandled race.
- Compare runs; a single run is an anecdote.

## Gotchas
- Cold starts on free hosting skew the first requests; warm up first or exclude them.
- Load generated from your own laptop and home connection can be the bottleneck; note this when results look odd.
- Do not tune thresholds to make the test pass; change them only with a stated reason.
