# Adapter: Maestro (mobile Android/iOS; also web)

1. **Setup:** install the Maestro CLI per its official docs; run an Android emulator (Android Studio) or iOS simulator (macOS only). Flows are YAML files under the acceptance/flows path from the spec.
2. **Run:** `maestro test flows/` (all), `maestro test flows/b07-login.yaml` (one), `maestro test --include-tags=smoke flows/` (by tag; check the flag name in current docs).
3. **Flow header:** `appId: <bundle id>` then `tags: [smoke]` in the config section above `---`, then commands such as `launchApp`, `tapOn`, `inputText`, `assertVisible`, `assertNotVisible`. Name files with the behavior ID: `b07-login.yaml`. Keep one behavior per flow. Pending: keep the flow in a `pending/` subfolder or prefix `_pending-` so it is not run.
4. **Selectors:** prefer visible text and accessibility labels/ids (`tapOn: { id: "login-button" }`). Add accessibility ids in the app code for anything ambiguous.
5. **Multi-user:** two devices/emulators are awkward; test concurrency at API level (see `concurrency-tests.md`) and use Maestro for one-user journeys.
6. **Artifacts:** Maestro records screenshots/logs in its output directory; store them as CI artifacts.
7. **CI:** Android emulator runs on Linux runners; **iOS simulator needs a macOS runner** (costly on private repos, free on public). Use the spec's `ci.runner_os`.
8. **Gotchas:** keep flows independent (reset app state with `clearState` or `launchApp: { clearState: true }`); animations cause flakiness, so wait on `assertVisible` rather than sleeps. A Maestro MCP exists for letting an agent drive a live emulator; use it for exploring, not as a substitute for committed flows.
