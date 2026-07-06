# onlineword

在线编辑 Word 报告项目。

## 技术栈

- 前端：Vue 3 + Vite + Pinia + Element Plus + docx-editor
- 后端：Node.js + Express + Prisma + SQLite
- 工程化：pnpm workspace + Turborepo + TypeScript

## 快速开始

```bash
# 安装 pnpm（如尚未安装）
npm install -g pnpm

# 安装依赖
pnpm install

# 启动开发服务（前后端同时启动）
pnpm dev
```

## 目录说明

- `apps/web`：前端应用
- `apps/server`：后端服务
- `packages/shared`：前后端共享类型与工具
- `packages/word-engine`：Word/XML 解析与生成核心库
- `examples/`：示例 Word 模板与 XML 数据
