# Concurrency tests

Required for behaviors with a `Concurrency:` line. The test fires 2+ simultaneous requests/sessions at the same record and asserts the final state and responses.

Patterns to implement and test:
- **Transactions:** multi-step updates succeed or fail together. Test: force a failure mid-way, assert nothing partial remains.
- **Unique constraints:** two simultaneous creates of the same thing -> exactly one succeeds, the other gets a clear error. Test with parallel requests.
- **Optimistic locking:** each record has a version; an update with a stale version is rejected or merged, never silently overwrites. Test: two clients read v1, both save, second is rejected.
- **Idempotency:** the same request repeated (double click, retry) applies once. Test: send twice with the same key.
- **Authorization under race:** a permission revoked during an operation is respected.

How to test:
- API level: start N requests with `Promise.all`/`asyncio.gather`/threads against the test server; assert on DB state afterwards.
- UI level: two browser contexts or two device sessions (see adapter) editing the same item; assert the visible outcome for both users.
- Run these in the regression tier, repeat them several times locally to catch flakiness.
