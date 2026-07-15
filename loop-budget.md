# Loop Budget — onlineword

> Primary loop: **Daily Triage** (scaffolded by loop-init)

## Daily limits

| Loop | Max runs/day | Max tokens/day | Max sub-agent spawns/run |
|------|--------------|----------------|--------------------------|
| Daily Triage | 20 | 10000k | 0 (L1) / 2 (L2) |
| Oplog Progress | 4 | 50k | 0 (L1) |

## On budget exceed

1. Pause schedulers (`scheduler_delete` or disable automations)
2. Append event to `loop-run-log.md`
3. Notify human (Slack / issue / STATE.md High Priority)

## Kill switch

- Command or issue label: `loop-pause-all`
- Resume only after human clears the flag in STATE.md

## Alerts This Period

- 2026-07-15T15:28:59Z daily-triage: token 估算累计 ~103k/100k 超日上限，当日后续运行暂停；明日自动重置（运行次数上限 20/天 不变，本次为 token 维度触发）

## Estimate spend

```bash
npx @cobusgreyling/loop-cost --pattern daily-triage
```
