# test-spec.md schema

One primary file. YAML header = machine-checkable facts. Markdown body = rules and judgment. Behaviors are NOT copied here; reference them by ID from `expected-behavior.md`.
Split into `test-spec.<target>.md` per target only if the file passes ~300-400 lines.

## Header (YAML) - all required unless marked optional

```yaml
spec_version: 1
project: <name>
updated: <YYYY-MM-DD>
targets:
  - platform: web | mobile | desktop
    framework: <e.g. Next.js, Expo, Tauri>
    e2e_tool: <e.g. playwright, maestro>      # must match an adapter name
layers:
  unit: <tool>
  integration: <tool>
  component: <tool or none>
  e2e: <tool per target>
commands:                       # copy-paste runnable
  install: <cmd>
  test_all: <cmd>
  test_one: <cmd with placeholder>
  test_smoke: <cmd>
  test_e2e_headless: <cmd>
  ci: <cmd>
paths:
  unit: <dir>
  integration: <dir>
  acceptance: <dir>            # human-owned, protected
  fixtures: <dir>
  reports: <dir>
naming:
  file: <pattern>
  title: "B-<id>: <behavior title>"
selectors: <data-testid | accessibility labels | roles>
environments:
  - name: local | ci | preview
    secrets_needed: [NAME_ONLY]   # never values
artifacts_on_failure: [screenshot, video, trace]
ci:
  runner_os: <ubuntu-latest | macos-latest for iOS simulators>
  triggers: [pull_request, push_main, nightly]
  smoke_on_pr: true
  full_on: [push_main, nightly]
  timeout_minutes: <n>
  retries: <0-2>
```

## Body sections (in order)
1. Scope: what E2E covers vs lower layers; critical journeys
2. Per-target notes: browser/device matrix, emulator/simulator choice, known limits
3. Structure and conventions: folder layout, one behavior ID per test title, fixtures/page objects/flows
4. Test data and isolation: test DB, seed and reset, test accounts, never production data
5. Multi-user and concurrency scenarios required (by B-ID)
6. Pass criteria: flaky-test policy, coverage expectation (signal, not a goal)
7. Out of scope and known limitations
8. Assumptions (marked `ASSUMPTION:`) and commands that were not verified

## Rules for generating it
- No secret values, ever. Names only.
- One tool per layer per target, with an ADR reference.
- Mark any command you could not verify.
