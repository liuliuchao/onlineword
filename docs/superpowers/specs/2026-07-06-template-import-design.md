# 模板导入入口设计

## 背景

当前前端 `apps/web/src/App.vue` 仅显示占位文案，用户访问 `http://localhost:5173` 时没有任何可操作的功能入口。需要提供一个导入 Word 报告模板的入口，并展示已上传的模板列表。

## 目标

- 在页面顶部提供导航入口“模板管理”。
- 进入模板管理页后，用户可上传 `.docx` 模板文件。
- 上传成功后刷新模板列表，并显示成功提示，不跳转页面。
- 列表展示模板名称、原始文件名、上传时间。

## 方案选型

采用 **“顶部导航 + 单页模板管理”** 方案：

- 顶部导航在 App.vue 中实现，主体根据当前导航切换视图。
- 模板管理页同时包含上传组件和列表，结构清晰、开发最快。

未采用的备选方案：
- 列表页 + 上传对话框：多一次点击，不符合最小可用原则。
- 导入向导：需要占位符识别等后续能力，当前阶段过度设计。

## 页面结构

```
App.vue
├── 顶部导航栏（标题 + “模板管理” 链接）
└── 主体内容区
    ├── 首页占位视图（默认）
    └── TemplateManageView.vue
        ├── 上传区域（el-upload，限制 .docx）
        └── 模板列表（el-table）
```

## 数据流

1. 页面加载时，`TemplateManageView.vue` 调用 `GET /api/templates` 获取列表。
2. 用户选择 `.docx` 文件后，`el-upload` 以 multipart/form-data 调用 `POST /api/templates`。
3. 上传成功回调中：显示 `ElMessage.success`，重新调用 `loadTemplates()` 刷新列表。

## API 依赖

- `GET /api/templates` — 返回模板列表
- `POST /api/templates` — 接收 `file` 字段，返回创建的模板对象

## 技术细节

- 全局引入 Element Plus：`main.ts` 中 `app.use(ElementPlus)` 并导入 CSS。
- 使用 `axios` 发起请求，Vite 代理 `/api` 到后端 `localhost:3001`。
- 视图切换使用 App.vue 内部 `currentView` ref，不引入 vue-router（当前阶段无多页面需求）。

## 验收标准

- [ ] 页面顶部出现“模板管理”导航入口。
- [ ] 点击后显示上传组件和空列表。
- [ ] 选择一个 `.docx` 文件上传后，列表中出现该模板。
- [ ] 上传非 `.docx` 文件时被前端拒绝。
- [ ] 上传成功后显示成功提示，页面不跳转。
