# MCP Tools

All schedule-related tools default to dry run and confirmation required.

- `taplio.ensure_session` `{}` -> `{ success, loginRequired, sessionStatus, screenshotPaths }` (DOM)
- `taplio.open_composer` `{}` -> `{ success, executionMode, screenshotPaths }` (DOM)
- `taplio.save_draft` `{ content, tag?, dryRun? }` -> `{ success, executionMode, draftIdentifier?, tag?, tagStatus, screenshotPaths, notes }` (DOM)
- `taplio.schedule_post` `{ content, scheduledFor, timezone, tag?, dryRun?, confirmRequired? }` -> `{ success, executionMode, scheduledFor, visibleScheduledFor?, tag?, tagStatus, screenshotPaths, notes }` (DOM)
- `taplio.list_scheduled_posts` `{ limit }` -> `{ success, executionMode, items[], screenshotPaths, notes }` (Network-first then DOM)
- `taplio.list_queue_slots` `{ limit, timezone? }` -> `{ success, executionMode, items[], screenshotPaths, notes }` (Network-first then DOM)
- `taplio.fetch_recent_analytics` `{ limit }` -> `{ success, executionMode, items[], screenshotPaths, notes }` (Network-first then DOM)
- `taplio.schedule_next_available_by_tag` `{ content, tag, timezone, dryRun?, confirmRequired? }` -> `{ success, executionMode, tag, tagStatus, scheduledFor, visibleScheduledFor?, screenshotPaths, notes }` (Hybrid)
- `taplio.healthcheck` `{}` -> `{ success, version, environment, authState, lastSuccessfulRun? }`

Failure behavior: returns structured failure with notes and local artifact paths.
