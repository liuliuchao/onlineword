# 发现与决策

## 需求
- 在线编辑 Word 报告。
- 支持导入 Word 报告模板。
- 模板中的表格和标识可以与后台 XML 数据进行映射联动。

## 研究发现
- 项目采用前后端分离架构：前端 Vue 3 + docx-editor，后端 Node.js。
- 当前已有一个可运行的 monorepo 骨架，包含模板上传与列表展示能力。
- 后端模板接口仅存储 `.docx` 文件元数据，尚未解析模板内容。

## 技术决策
| 决策 | 理由 |
|------|------|
| Monorepo（pnpm workspace + Turborepo） | 前后端共享类型，降低版本漂移风险 |
| Express + Prisma + SQLite | 简单、类型安全、后续可迁移到 PostgreSQL |
| Vue 3 + Vite + Element Plus | 与项目技术底座一致，UI 组件丰富 |
| 模板上传后留在列表页 | 用户明确选择，不自动跳转编辑器 |
| 共享 axios client（`apps/web/src/api/client.ts`） | 避免每个 API 模块重复配置，便于统一拦截器 |

## 遇到的问题
| 问题 | 解决方案 |
|------|---------|
| Turbo 2.x 配置字段变更 | `pipeline` → `tasks` |
| SQLite 不支持 Prisma enum | 改为 String 字段 |
| `Buffer` 在 `word-engine` 中无类型 | 安装 `@types/node` |
| 上传同一份文件无法重复触发 | 给 `el-upload` 加 `:key` 并在上传后递增 |
| 大文件上传无限制 | 前端增加 20MB 大小校验 |

## 资源
- 项目仓库：`D:/work/nodejsProject/onlineword`
- 设计文档：`docs/superpowers/specs/2026-07-06-template-import-design.md`
- 实现计划：`docs/superpowers/plans/2026-07-06-template-import-plan.md`

## 视觉/浏览器发现
- `agent-browser` 验证：访问 `http://localhost:5173`，点击“模板管理”后可见上传组件与模板列表。
- 通过隐藏的文件输入上传 `.docx` 后，列表自动新增一行，显示名称、原始文件名和格式化后的上传时间。

---
*每执行2次查看/浏览器/搜索操作后更新此文件*
*防止视觉信息丢失*
