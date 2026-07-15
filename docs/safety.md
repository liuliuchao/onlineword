# Safety — onlineword

`loop-constraints` skill 在缺少 `loop-constraints.md` 时的 fallback；LOOP.md 的高危路径审核也引用此文件。

## Denylist（禁止 loop 自动编辑）

- `.env`, `.env.*`, `**/secrets/**`, `**/credentials/**`, `auth/`, `payments/`
- `apps/server/prisma/migrations/` — 数据库迁移，必须人工审核
- `uploads/`, `templates.json` — 运行时数据
- `.turbo/`, `node_modules/`, `dist/`
- `docker/`, `.github/workflows/` — 基础设施与 CI

## High-risk（可改但需人工复核，即使测试通过）

- `apps/server/prisma/schema.prisma` — schema 变更连带迁移
- `packages/word-engine/` — docx 解析/生成核心，影响导出正确性
- `packages/shared/` — 前后端共享类型，改动波及面大
- 根目录构建配置：`pnpm-workspace.yaml`、`turbo.json`、`configs/`

## 基本红线

- 禁止自动合并/推送到 `main`、`master`
- 禁止通过禁用测试让 CI 变绿
- 每个 loop 运行只做一个修复；单个条目最多 3 次尝试，之后升级人工
