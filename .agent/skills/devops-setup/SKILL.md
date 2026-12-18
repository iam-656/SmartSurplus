---
name: devops-setup
description: Teach and implement DevOps step by step using free, industry-used tools, centered on GitHub. Sets up the CI pipeline, branch protection, secret and dependency scanning, test-protection guards, deployment with preview environments, containers and infrastructure as code, and monitoring, one level at a time with an explanation of each tool. Use whenever the user mentions CI/CD, GitHub Actions, pipelines, deployment, hosting, Docker, Terraform or OpenTofu, Sentry, Grafana, uptime monitoring, branch protection, Dependabot, release automation, or asks how to set up or learn DevOps.
---

# DevOps Setup (learning-first)

The human is learning DevOps by doing it. For every step: say what the tool is, why it exists, what it will do in this project, and where to find it afterward. Then implement it. One level per project stage; do not add everything at once.

## Levels (the constitution says which level this release targets)
1. **Secure CI on GitHub:** Actions (lint, tests, build, gates), branch protection/rulesets, Dependabot, secret scanning and push protection plus gitleaks, static analysis (CodeQL or Semgrep), pre-commit hooks, the two guard workflows.
2. **Deployment:** host connected to GitHub (preview per PR, production on merge), OIDC instead of long-lived keys where supported, release-please for versions/changelog.
3. **Containers and IaC:** Docker image, GHCR, Trivy scan, OpenTofu for infrastructure as code.
4. **Observability:** Sentry (errors), Grafana Cloud or similar (logs/metrics), uptime check, product analytics; connect alerts to GitHub Issues (see `incident-triage`).

Platform notes: web deploys to a host; mobile builds an artifact, optional over-the-air updates, store release; desktop builds installers per OS (matrix) and attaches them to GitHub Releases. Details in `references/levels.md`.

## Procedure
1. Read `constitution.md` (level, budget/region limits) and `test-spec.md` (commands, runner OS).
2. **Before recommending or configuring any hosted tool, look up its current free tier and sign-up requirements in the official docs** and tell the human, with the date. Limits change. Flag card or region friction.
3. Implement the level in small PRs: one tool per PR where practical, each with a short explanation in the PR description.
4. Install the guard workflows from `assets/workflows/` (adjust paths): `protect-tests.yml` and `private-docs-guard.yml`.
5. Write or update `.project/OPS.md` from `assets/OPS-template.md`: every tool, its dashboard URL, purpose, where its credentials live (name only), and how it connects to the others. This answers "where is that tool?" for the human.
6. Verify end to end: open a test PR, confirm checks run and block merging when red.

## Security rules for pipelines
- Secrets only in the platform's secret store (GitHub Actions secrets, host env vars). Never in the repo, workflow files, or logs.
- Set `permissions:` on every workflow to the minimum (default `contents: read`).
- Pin third-party actions to a full commit SHA (look up the current SHA for the version; do not guess). First-party `actions/*` may use a major version tag.
- Do not run untrusted code with secrets (be careful with `pull_request_target` and forks).
- Prefer short-lived OIDC credentials to stored cloud keys.
- Branch protection: require PR, required checks, no direct pushes to `main`, and code owner review for the test paths.
- Do not give the coding agent production credentials. Deploys happen through CI after human merge.

## Gotchas
- Private repos have limited free Actions minutes and macOS minutes cost much more than Linux; public repos are free on standard runners. Check current billing docs.
- Never put `.project/` or `.agents/` in the repo; the guard workflow fails the PR if they appear.
- Do not install tools for their own sake; each tool must answer a question the project has.
