# Fragility Map

| Area | Severity | Break Signal | Repair Guidance |
|---|---|---|---|
| Login/session restore | High | redirected to login, cookie/state invalid | rerun login, refresh session file |
| Composer selectors | High | cannot locate editor or action buttons | update selectors centrally |
| Tag assignment | High | tag chip never appears | tighten verification, abort scheduling |
| Queue network schema | High | parsing errors/no items | inspect network and patch parser |
| Analytics mapping | Medium | fields undefined | map defensively and fallback to DOM |
| Scheduling confirmation | High | visible scheduled timestamp mismatch | stop flow and require manual confirmation |
