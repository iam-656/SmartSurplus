# Security checklist (map each item to a test or a CI check)

| Area | Check | How verified |
|---|---|---|
| Secrets | `.env*` ignored; `.env.example` has names only | gitleaks in CI, pre-commit hook |
| Secrets | No secret in client bundle | `scripts/scan-build-output.sh` |
| Authz | Every endpoint enforces ownership/role | negative tests per endpoint |
| Authz | Database rules deny by default | policy tests / integration tests |
| Data | Responses limited to needed fields | API response snapshot/contract tests |
| Input | Server-side schema validation on every input | tests with invalid/oversized/hostile input |
| Input | Parameterized queries only | static analysis (CodeQL/Semgrep) |
| Auth | Session/cookie flags, token expiry, logout invalidates | integration tests |
| Abuse | Rate limits on auth and costly routes | test: N rapid requests -> 429 |
| Browser | CSP, headers, CORS allow-list | header check in CI or ZAP baseline on preview |
| Deps | Lockfile, update bot, vulnerability alerts | Dependabot + CI audit |
| Logs | No secrets/PII in logs and error reports | review + test on error paths |
| Files | Upload limits and type checks | tests |

Dynamic scan: run OWASP ZAP baseline against a **preview/test** deployment, never production and never someone else's site.
