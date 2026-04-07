# Manual Runbook

## Expired session
1. Run `npm run login`.
2. Complete login manually.
3. Re-run `npm run validate-session`.

## 2FA interruption
Keep browser headed; complete challenge, then resume command.

## Selector drift
1. Check latest screenshot in `artifacts/screenshots`.
2. Inspect page HTML in `artifacts/html`.
3. Update `packages/taplio-client/src/selectors.ts`.

## Changed network schemas
1. Run `npm run inspect-network`.
2. Update `packages/taplio-client/src/network.ts` parser.
3. Keep DOM fallback active.

## Queue read failure
Use DOM fallback and verify queue visually.

## Failed scheduling flow
Re-open composer, verify date/time input, rerun with `dryRun=true`.

## Missing tag in UI
Abort scheduling; verify tag selector behavior and supported tag creation path.

## Schedule confirmation mismatch
Do not publish/schedule. Capture screenshot + HTML and return structured failure.
