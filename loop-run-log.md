# Loop Run Log — onlineword

Append one entry per run. Prune entries older than 30 days.

## Format

```json
{
  "run_id": "2026-06-09T08:15:00Z",
  "pattern": "daily-triage",
  "duration_s": 45,
  "items_found": 4,
  "actions_taken": 1,
  "escalations": 0,
  "tokens_estimate": 52000,
  "outcome": "report-only | fix-proposed | escalated | no-op"
}
```

## Recent Runs

<!-- Loop appends below this line -->

```json
{
  "run_id": "2026-07-15T13:59:42Z",
  "pattern": "daily-triage",
  "duration_s": 100,
  "items_found": 5,
  "actions_taken": 0,
  "escalations": 2,
  "tokens_estimate": 50000,
  "outcome": "report-only"
}
```

```json
{
  "run_id": "2026-07-15T15:04:40Z",
  "pattern": "daily-triage",
  "duration_s": 60,
  "items_found": 4,
  "actions_taken": 0,
  "escalations": 1,
  "tokens_estimate": 20000,
  "outcome": "report-only"
}
```