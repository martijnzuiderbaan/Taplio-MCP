# Taplio MCP (Web App Integration, local-first)

## Setup
1. `npm install`
2. `cp .env.example .env`
3. Adjust paths/timezone as needed.

## Environment variables
See `.env.example` for:
- `TAPLIO_SESSION_FILE`
- `TAPLIO_ARTIFACTS_DIR`
- `TAPLIO_DRY_RUN`
- `TAPLIO_CONFIRM_REQUIRED`

## First login
Run `npm run login`, complete manual login in headed browser, session is persisted to local storage state JSON under ignored `artifacts/session/`.

## Session persistence
The client uses Playwright storage state; if expired, `taplio.ensure_session` returns `loginRequired: true`.

## Network inspection
Run `npm run inspect-network` to observe undocumented internal web app requests after login.

## Run MCP server
`npm run mcp`

## Dry-run and confirm-required behavior
- Scheduling and publish-like actions are non-destructive by default.
- `dryRun=true` skips final submit.
- `confirmRequired=true` prevents final submit unless explicitly overridden.

## Commands
- `npm run login`
- `npm run inspect-network`
- `npm run validate-session`
- `npm run smoke-test`
- `npm run mcp`
- `npm test`

## Known limitations
- Internal endpoints are undocumented and may drift.
- Selectors may require regular maintenance.
- Real E2E requires an active Taplio account and manual login.

## Troubleshooting
- Check `artifacts/screenshots` and `artifacts/html`.
- Re-run login if session expires.
- Update selectors for UI drift.
