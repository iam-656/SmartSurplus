# OPS.md (private) - where everything is

| Tool | Purpose | Dashboard URL | Credentials location (name only) | Connected to | Level |
|---|---|---|---|---|---|
| GitHub | Code, CI, issues | | | all | 1 |
| Host | Serves the app | | env vars in host dashboard | GitHub | 2 |
| Sentry | Error tracking | | SENTRY_DSN (host env) | app, GitHub | 4 |
| Grafana | Logs/metrics | | | app | 4 |
| Uptime | Up/down checks | | | webhook -> GitHub Issue | 4 |

## Runbooks
- Deploy: <how, who approves>
- Rollback: <how>
- Restore from backup: <how, last tested date>
- Rotate a leaked secret: <steps; human only>
