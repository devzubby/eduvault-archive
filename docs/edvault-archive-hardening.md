# EdVault Archive reliability slices

## Ownership dispute evidence (#1301)

Evidence is appended only while a dispute is `opened` or `reviewing`. Each entry records the submitting actor and timestamp, and terminal disputes cannot be changed. Admins may append evidence; non-admin callers must match the buyer/opening actor. A failed or concurrent update returns a typed reason and leaves the existing bundle untouched.

## Resumable migration checkpoints (#1305)

`SafeMigration.execute()` reuses the newest incomplete checkpoint for its migration id and resumes strictly after `lastProcessedId`. A killed run can be restarted safely; completed checkpoints are never reused. Review a dry run before `--execute`; rollback remains the migration's documented procedure.

## Async form recovery (#1299)

Upload failures are announced through an assertive live region and expose a keyboard-focusable Retry action. Successful completion uses a polite status region. Retry reuses the already uploaded payload when available, avoiding duplicate uploads.

## Rate-limit telemetry (#1296)

The proxy records accepted and blocked requests per route/client bucket and exposes the blocked count in `X-RateLimit-Blocked`. Counters are bounded in memory and reset with process restart; they are operational telemetry, not an authorization decision.
