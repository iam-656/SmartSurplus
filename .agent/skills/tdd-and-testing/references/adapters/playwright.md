# Adapter: Playwright (web, also Electron via experimental support)

1. **Setup:** `npm init playwright@latest` (creates `playwright.config.*`, tests folder). Use the config `webServer` option to start the app for tests; set `baseURL`.
2. **Run:** `npx playwright test` (all), `npx playwright test path/to/file.spec.ts` (one file), `npx playwright test -g "B-07"` (by title), `--grep @smoke` (by tag), headless by default, `--headed` to watch. `npx playwright show-report` opens the HTML report.
3. **Pending/tags:** `test.fixme('B-07: ...', ...)` or `test.skip(...)` for pending. Tag with `{ tag: '@smoke' }` in test details or put `@smoke` in the title. Title format: `B-07: <behavior title>`.
4. **Selectors:** prefer role/label locators (`getByRole`, `getByLabel`, `getByText`); use `data-testid` (`getByTestId`) when roles are not enough. Avoid CSS/XPath chains.
5. **Multi-user:** create two contexts: `const a = await browser.newContext(); const b = await browser.newContext();` each with its own page and login; act in parallel, then assert both views.
6. **Artifacts:** in config set `use: { trace: 'on-first-retry', screenshot: 'only-on-failure', video: 'retain-on-failure' }`.
7. **CI:** `npx playwright install --with-deps` on Linux runners; upload the report folder as an artifact; use `workers` and `retries` from the spec (retries <= 2).
8. **Gotchas:** never use fixed `waitForTimeout` as a fix; rely on auto-waiting and `expect` assertions. Seed data per test or per worker to avoid shared-state flakiness.
