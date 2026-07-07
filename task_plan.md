# 任务计划：在线 Word 报告编辑器

## 目标
构建一个基于 Vue 3 + Node.js 的在线 Word 报告编辑系统，支持导入 Word 模板，并将模板中的表格/标识与后台 XML 数据映射联动。

## 当前阶段
阶段 6

## 各阶段

### 阶段 1：项目骨架搭建
- [x] 初始化 monorepo（pnpm workspace + Turborepo）
- [x] 创建前端 `apps/web`（Vue 3 + Vite）
- [x] 创建后端 `apps/server`（Express + Prisma + SQLite）
- [x] 创建共享包 `packages/shared`
- [x] 创建 Word 引擎包 `packages/word-engine`
- **状态：** complete

### 阶段 2：核心类型定义
- [x] 定义 Template、Datasource、Mapping、Report 类型
- [x] 定义 XML 工具函数
- **状态：** complete

### 阶段 3：后端模板管理接口
- [x] 实现 `POST /api/templates` 模板上传
- [x] 实现 `GET /api/templates` 模板列表
- [x] 配置 Prisma schema 与迁移
- **状态：** complete

### 阶段 4：前端基础与导航
- [x] 引入 Element Plus
- [x] 创建 API 客户端（axios）
- [x] 创建顶部导航与视图切换
- **状态：** complete

### 阶段 5：模板导入入口
- [x] 创建 `TemplateManageView.vue`
- [x] 实现 `.docx` 上传与列表展示
- [x] 端到端验证（浏览器自动化上传）
- **状态：** complete

### 阶段 6：docx-editor 接入
- [x] 调研/选型 docx-editor 方案（mammoth + docx 或开源组件）
- [x] 实现 docx 导入并渲染为可编辑内容
- [x] 实现编辑后保存/导出 docx
- **状态：** complete

### 阶段 7：XML 数据映射联动
- [ ] 设计映射数据结构（占位符/表格 ↔ XML 字段）
- [ ] 实现映射配置 UI
- [ ] 后端保存映射关系
- **状态：** pending

### 阶段 8：报告导出
- [ ] 后端根据模板 + 映射 + XML 生成最终 docx
- [ ] 前端触发下载
- [ ] 端到端验证
- **状态：** pending

## 关键问题
1. 选择哪种 docx-editor 方案？（自研 mammoth/docx 封装 vs 开源 Vue3 组件）
2. 模板中的“标识”如何定义？（占位符格式如 `{{field}}`、书签、自定义 XML）
3. 表格映射是行级循环还是单元格级映射？
4. 数据源是否只支持 XML，还是同时支持 JSON/API？

## 已做决策
| 决策 | 理由 |
|------|------|
| 采用 Monorepo（pnpm workspace + Turborepo） | 前后端共享类型，统一构建与联调 |
| 后端使用 Express + Prisma + SQLite | 技术栈简单，开发成本低，可迁移到 PostgreSQL |
| 前端使用 Vue 3 + Vite + Element Plus | 与 CLAUDE.md 技术底座一致，组件库完善 |
| 模板上传入口放在“模板管理”页面 | 用户选择：顶部导航 + 单页管理 |

## 遇到的错误
| 错误 | 尝试次数 | 解决方案 |
|------|---------|---------|
| `pnpm dev` 报错 `pipeline` 字段过时 | 1 | 将 `turbo.json` 中 `pipeline` 重命名为 `tasks` |
| Prisma schema 中 SQLite 不支持 enum | 1 | 将 `DatasourceType` enum 改为 String 字段 |
| `word-engine` 中 `Buffer` 类型缺失 | 1 | 添加 `@types/node` 依赖 |
| `uploadTemplate` 手动设置 `multipart/form-data` 导致 boundary 丢失 | 1 | 移除手动 Content-Type，让浏览器自动设置 |

## 备注
- 阶段 6 开始之前需重新读取此计划并确认 docx-editor 方案。
- 做重大决策前重新读取此计划。
