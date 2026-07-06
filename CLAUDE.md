#项目介绍
- 构建一个使用可以在线编辑word报告的项目，且支持导入word报告模板，报告模板中的表格和标识可以与后台xml数据进行映射联动。

#技术底座
- 前端 vue3、docx-editor
- 后的nodejs

# 项目规划

## 目录结构

```
onlineword/
├── apps/
│   ├── web/                            # 前端 Vue 3 应用
│   │   ├── src/
│   │   │   ├── components/WordEditor/  # docx-editor 二次封装 + 映射面板
│   │   │   ├── views/                  # 编辑器页、模板管理页、数据源管理页
│   │   │   ├── composables/            # useTemplate、useMapping 等
│   │   │   ├── stores/                 # Pinia 全局状态
│   │   │   ├── api/                    # axios 封装的 REST 调用
│   │   │   ├── types/                  # 前端本地类型
│   │   │   ├── utils/
│   │   │   ├── App.vue
│   │   │   └── main.ts
│   │   ├── public/
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── server/                         # 后端 Node.js 服务
│       ├── src/
│       │   ├── modules/
│       │   │   ├── template/           # 模板管理
│       │   │   ├── datasource/         # 数据源配置
│       │   │   ├── mapping/            # 映射关系持久化
│       │   │   └── report/             # 报告导出
│       │   ├── services/               # 跨模块公共服务
│       │   ├── middleware/
│       │   ├── models/
│       │   ├── utils/
│       │   ├── config/
│       │   ├── db/
│       │   └── app.ts                  # Express 入口
│       ├── tests/
│       ├── prisma/
│       │   └── schema.prisma
│       ├── tsconfig.json
│       └── package.json
│
├── packages/
│   ├── shared/                         # 前后端共享类型与工具
│   │   ├── src/types/                  # template.ts、datasource.ts、mapping.ts、report.ts
│   │   ├── src/utils/                  # xml.ts 等
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── word-engine/                    # Word/XML 核心解析/生成库
│       ├── src/parser.ts               # docx 解析
│       ├── src/renderer.ts             # 数据回填生成 docx
│       ├── src/mapping.ts              # 占位符/表格映射识别
│       ├── package.json
│       └── tsconfig.json
│
├── examples/                           # 示例模板与 XML 数据
│   ├── templates/
│   └── data/
│
├── configs/                            # 共享 tsconfig / eslint / prettier 配置
├── scripts/                            # 初始化/迁移脚本
├── docker/                             # 前后端 Dockerfile
├── pnpm-workspace.yaml
├── turbo.json
├── package.json
└── README.md
```

## 技术栈

| 层级 | 技术 | 版本建议 |
|------|------|----------|
| 运行时 | Node.js | >=20.11.0 |
| 包管理器 | pnpm | 9.x |
| 任务编排 | Turborepo | 2.x |
| 前端 | Vue + Vite + Pinia + Element Plus | Vue ^3.4、Vite ^5.0 |
| Word 处理 | mammoth + docx | 视最终 docx-editor 方案而定 |
| 后端 | Express + Prisma | Express ^4.19、Prisma ^5.15 |
| 测试 | Vitest + @vue/test-utils + supertest | Vitest ^1.6 |

## 实施顺序

1. 初始化 monorepo 目录与配置文件（pnpm workspace、Turborepo、共享 tsconfig）。
2. 定义 `packages/shared` 核心类型。
3. 搭建后端骨架：Express + Prisma + SQLite，先实现模板上传与列表。
4. 搭建前端骨架：Vite + Vue3 + Pinia + Element Plus。
5. 接入 docx-editor，实现 docx 导入/渲染/保存。
6. 实现占位符/表格与 XML 字段的可视化映射。
7. 实现报告导出：模板 + 映射 + 数据 -> 最终 docx。

## 验证方式

- 运行 `pnpm install` 能成功安装所有依赖。
- 运行 `pnpm dev` 同时启动前端 Vite 与后端服务，前端可访问后端 API。
- 前端页面能导入 `.docx` 模板并展示。
- 后端接口能接收模板上传并返回列表。

## 快速开始

```bash
# 安装 pnpm（如尚未安装）
npm install -g pnpm

# 安装依赖
cd D:/work/nodejsProject/onlineword
pnpm install

# 生成 Prisma 客户端并迁移数据库
pnpm --filter @onlineword/server db:generate
pnpm --filter @onlineword/server db:migrate

# 启动前后端开发服务
pnpm dev
```
