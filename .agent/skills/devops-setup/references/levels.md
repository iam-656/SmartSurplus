# DevOps levels: what each tool is and where it lives

| Tool | What it does | Where you open it | Connects via |
|---|---|---|---|
| GitHub Actions | Runs automated jobs on repo events | Repo -> Actions tab | workflow files in `.github/workflows/` |
| Branch protection / rulesets | Blocks merges unless checks pass | Repo -> Settings -> Rules/Branches | required status checks |
| Dependabot | Opens PRs for dependency updates and vulnerabilities | Repo -> Security / Pull requests | `.github/dependabot.yml` |
| Secret scanning / push protection | Blocks committed secrets | Repo -> Settings -> Code security | GitHub setting |
| gitleaks | Scans for secrets in code and history | CI log | workflow step |
| CodeQL / Semgrep | Static security analysis | Repo -> Security -> Code scanning | workflow step |
| pre-commit | Runs checks before each commit locally | your terminal | `.pre-commit-config.yaml` |
| Host (Vercel/Cloudflare Pages/Render etc.) | Builds and serves the app; preview per PR | host dashboard | GitHub integration |
| release-please | Version bumps and changelog PRs from commit messages | Repo -> Pull requests | workflow |
| Docker + GHCR | Packages the app; stores images | Repo -> Packages | workflow pushes images |
| Trivy | Scans images/dependencies for vulnerabilities | CI log | workflow step |
| OpenTofu | Infrastructure as code | your terminal / CI | `.tf` files, remote state |
| Sentry | Captures production errors with stack traces | sentry.io | SDK in app + GitHub integration |
| Grafana Cloud | Logs, metrics, dashboards | your Grafana stack URL | agent/exporters, alerts |
| Uptime monitor | Pings the site, alerts when down | provider dashboard | webhook/email to GitHub Issue |

Order of adoption: Level 1 -> 2 -> 3 -> 4. Mobile: add build service and store steps at Level 2. Desktop: installer matrix at Level 2.
Free-tier limits and sign-up rules change; check the provider's current pricing page each time (see SKILL procedure step 2).
