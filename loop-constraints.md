# Loop Constraints

> Add rules below with `/constraints <rule>` in your agent.
> The `loop-constraints` skill reads this file at the start of every run.
> Constraints here are **binding** — the agent MUST follow them.

## Push & Merge
- Don't push before telling me
- Never auto-merge to main without human approval
- Always create a draft PR first; let me review before marking ready

## Paths
- Never edit .env, .env.*, auth/, payments/, secrets/, credentials/
- Never edit infrastructure configs without human approval

## Code
- Always run tests before proposing a fix
- Never disable tests to make CI green
- Never refactor unrelated code — one fix per run
- Max 3 fix attempts per item; escalate after
- Enforce the attempt limit mechanically: log each try to `loop-ledger.json` and run `loop-context --check` before retrying (see the `loop-guard` skill)

## Communication
- Always tell me what you're about to do before doing it
- Never close an issue or PR without my approval

## Budget
- If token spend hits 80% of daily cap, switch to report-only
- If loop-pause-all is active, exit immediately

---
<!-- Add your own rules below. Use plain English. The loop reads this verbatim. -->

## Paths（onlineword 项目）
- Never edit apps/server/prisma/migrations/ — 数据库迁移必须人工审核
- Never edit uploads/, templates.json — 运行时数据文件，非代码
- Never edit .turbo/, node_modules/, dist/
- Never edit docker/ 或 CI 配置 without human approval

## Code（onlineword 项目）
- 修复前必须运行 `pnpm test`（turbo 全量）；单包用 `pnpm --filter @onlineword/server test` / `pnpm --filter @onlineword/web test`
- 提交前必须通过 `pnpm typecheck`
- 前端改动需用 agent-browser 在浏览器中验证后才算完成
- 修改 packages/shared 或 packages/word-engine 后，必须确认依赖它的 apps 能正常 build

## Push & Merge（onlineword 项目）
- 当前开发分支是 main（本地仓库，无 remote）；loop 禁止自动合并/推送，任何提交必须先告知用户并获确认
- 提交信息遵循现有规范: `type(scope): 描述`，如 `feat(web): add template list`、`fix(server): ...`
