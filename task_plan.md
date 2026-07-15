# 任务计划：在线 Word 报告编辑器

## 目标
构建一个基于 Vue 3 + Node.js 的在线 Word 报告编辑系统，支持导入 Word 模板，并将模板中的表格/标识与后台 XML 数据进行映射联动。

## 当前阶段
阶段 8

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
- [x] 设计映射数据结构（占位符/表格 ↔ SQL 视图字段）
- [x] 实现映射配置 UI
- [x] 后端保存映射关系
- **状态：** complete

### 阶段 8：报告导出
- [ ] 后端根据模板 + 映射 + 产品代码生成最终 docx
- [ ] 前端触发下载
- [ ] 端到端验证
- **状态：** pending

## 关键问题
1. 选择哪种 docx-editor 方案？（自研 mammoth/docx 封装 vs 开源 Vue3 组件）
2. 模板中的"标识"如何定义？（占位符格式如 `{{field}}`、书签、自定义 XML）
3. 表格映射是行级循环还是单元格级映射？
4. 数据源是否只支持 XML，还是同时支持 JSON/API？

## 已做决策
| 决策 | 理由 |
|------|------|
| 采用 Monorepo（pnpm workspace + Turborepo） | 前后端共享类型，统一构建与联调 |
| 后端使用 Express + Prisma + SQLite | 技术栈简单，开发成本低，可迁移到 PostgreSQL |
| 前端使用 Vue 3 + Vite + Element Plus | 与 CLAUDE.md 技术底座一致，组件库完善 |
| 模板上传入口放在"模板管理"页面 | 用户选择：顶部导航 + 单页管理 |
| 采用 `@eigenpal/docx-editor-vue` 作为 docx 编辑器 | 高保真编辑，支持导入/渲染/保存 docx |
| 采用 SQL 视图/查询映射方案 | 资管季报数据来自多表，视图可封装 JOIN/聚合，阶段 8 按产品代码参数化查询 |

## 遇到的错误
| 错误 | 尝试次数 | 解决方案 |
|------|---------|---------|
| `pnpm dev` 报错 `pipeline` 字段过时 | 1 | 将 `turbo.json` 中 `pipeline` 重命名为 `tasks` |
| Prisma schema 中 SQLite 不支持 enum | 1 | 将 `DatasourceType` enum 改为 String 字段 |
| `word-engine` 中 `Buffer` 类型缺失 | 1 | 添加 `@types/node` 依赖 |
| `uploadTemplate` 手动设置 `multipart/form-data` 导致 boundary 丢失 | 1 | 移除手动 Content-Type，让浏览器自动设置 |
| 旧 dev server 占用端口 3001 | 1 | taskkill 释放端口 |
| Prisma generate 报 EPERM | 2 | 删除 locked query engine 临时文件后重试 |
| tsx watch 重启时端口 3001 未释放 | 1 | 预编译 word-engine/shared 后单独启动服务 |
| Web 类型检查：@onlineword/word-engine 找不到 | 1 | 在 apps/web 添加 workspace 依赖 |
| Web 类型检查：Element Plus 表格行类型推断失败 | 1 | 模板中使用 `as Datasource` 显式断言 |
| 保存映射后 templateId/datasourceId 为空 | 1 | deserializeMappings 保留原始字段 |

## 备注
- 阶段 7 已完成：占位符/表格与 SQL 视图字段的映射框架已建立。
- 阶段 8 待开始：根据模板 + 映射 + 产品代码生成最终 docx。
