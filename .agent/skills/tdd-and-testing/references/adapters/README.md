# Adapters

One file per E2E tool, named exactly as `e2e_tool` appears in test-spec.md (lowercase). Format:

1. Install and config essentials
2. Run commands (all, one, headless, by tag)
3. How to mark tests pending/skipped, and tags (smoke/regression)
4. Selector strategy
5. Multi-user pattern
6. Failure artifacts
7. CI notes (runner OS, caching)
8. Gotchas

Adapters here were written from general knowledge. On first use in a project, check commands against the tool's current official docs and fix the adapter if they differ.
