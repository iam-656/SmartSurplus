---
name: security-baseline
description: Security checks the coding agent must apply while building, so secrets and sensitive data never reach the browser or repo and common vulnerabilities are caught before deployment. Covers secrets handling, server-side authorization, input validation, rate limiting, security headers, data exposure in API responses, dependency and static scanning, and a build-output scan for leaked secrets. Use whenever implementing auth, APIs, forms, database access, environment variables, deployment config, or when the user mentions security, secrets, vulnerabilities, "inspect element", leaks, OWASP, or hardening.
---

# Security Baseline

Apply this to every slice. Security lives on the server and database; the UI is never the protection.

## Per-slice procedure
1. Read `.project/design/threat-model.md` and the slice's behaviors. List which checklist items below apply.
2. Implement them, with tests (negative tests: unauthorized access must fail).
3. Run `scripts/scan-build-output.sh <build-dir>` after a production build and fix every hit.
4. Run the secret scanner and static analysis configured in CI locally if possible.
5. Add a short note to the slice's PR: threats considered, tests added, anything deliberately deferred.

## Checklist (details in `references/checklist.md`)
- **Secrets:** server-only. Anything with a public prefix (`NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_`, etc.) is public by definition. No secrets in code, logs, error messages, client bundles, or git history. `.env*` ignored; commit only `.env.example` with names.
- **Authorization:** check "may this user do this to this record?" on the server/database for **every** operation. Test with another user's IDs. Use database row-level rules where the stack supports them.
- **Data exposure:** responses contain only fields the UI needs. Never return password hashes, tokens, internal IDs not needed, or other users' data.
- **Input:** validate and sanitize on the server (schema validation); parameterized queries only; escape output; limit upload size and type.
- **Auth:** use a proven provider or library; never write your own crypto or password storage.
- **Abuse:** rate-limit login, signup, password reset, and expensive endpoints.
- **Browser hardening:** security headers (CSP, `X-Content-Type-Options`, frame protection, HSTS on HTTPS), strict CORS allow-list, secure/HTTP-only/SameSite cookies, CSRF protection where cookies authenticate.
- **Dependencies:** lockfile committed, no unneeded packages, scanning enabled in CI.
- **Logging:** no secrets or personal data in logs; scrub error-reporting payloads.

## Gotchas
- Hiding a button is not authorization. The API must refuse.
- A secret that was ever committed is compromised even after deletion. Tell the human to rotate it; do not try to rotate or handle live credentials yourself.
- The most common leak is an over-broad API response, visible in the browser's Network tab.
- Generated code often adds permissive CORS (`*`) or disables checks to "make it work". Never do this.
