# Architecture

## Why extension is ignored
This integration intentionally ignores the Taplio Chrome extension to keep runtime local, auditable, and deterministic.

## Supported surface
Only the Taplio web app (`https://app.taplio.com`) is supported in v1.
Undocumented internal web requests are used strictly as web app traffic observations, not public APIs.

## Strategy
- UI/DOM-first for write operations and final confirmation.
- Network-first with DOM fallback for read operations.

## Candidate internal requests (undocumented)
| Operation | Method | URL pattern | Auth dependency | Request/response shape | Fragility | v1 use |
|---|---|---|---|---|---|---|
| List scheduled posts | GET | `/api/scheduled?limit={n}` | session cookies + CSRF | `{items:[...]}` | Medium (schema drift) | Network-first |
| List queue slots | GET | `/api/queue?limit={n}` | session cookies + CSRF | `{items:[slot...]}` | High (availability semantics) | Network-first |
| Fetch analytics | GET | `/api/analytics?limit={n}` | session cookies + CSRF | `{items:[metrics...]}` | Medium | Network-first |

## Operation policy
- Network first + DOM fallback: list scheduled posts, list queue slots, fetch recent analytics.
- DOM only: ensure session, open composer, save draft, schedule at datetime, tag assignment, final schedule confirmation.

## Assumptions
- Personal profile workflow only.
- Taplio keeps session in browser storage/cookies.
- UI has schedule/date controls reachable via semantic selectors.

## Fragility points
- Selector drift in composer and tag controls.
- Internal request path/schema drift.
- Modal/2FA interruptions.

## Scope
### In scope (v1)
Session, composer, draft, scheduled list, queue list, analytics list, next available by tag scheduling path.

### Out of scope
Company pages, advanced media workflows, direct LinkedIn automation, extension-based flows.
