# Consistency check (run before planning or coding)

Read the artifacts and verify. Report each failure with the file and ID. Stop if any "must" fails.

Must:
- every MVP feature in `features.md` has at least one `active` behavior
- every behavior has Given/When/Then, a tag (`smoke`/`regression`), and a unique ID
- every endpoint and table in `dev-contracts.md` is used by at least one behavior
- every threat-model mitigation maps to a behavior or contract rule
- `test-spec.md` has all required header fields; each `e2e_tool` has an adapter in `tdd-and-testing/references/adapters/` (if not, stop and follow "missing adapter" in that skill)
- `constitution.md` exists and defines the definition of done
- no secret values in any artifact
- no `later`/`never` items from `scope.md` appear in the MVP

Should (warn):
- vague criteria without numbers or observable outcomes
- behaviors with no error or empty-state case
- screens in `screens.md` not mapped to behaviors

Output: a short table (check, result, details) and a verdict: PASS, PASS WITH WARNINGS, or FAIL.
