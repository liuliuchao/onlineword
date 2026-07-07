# docx-editor 接入设计

## 背景

根据 `task_plan.md`，项目已进入第 6 阶段：接入 docx-editor，实现 docx 导入并渲染为可编辑内容，以及编辑后保存/导出 docx。

当前已完成：
- monorepo 骨架
- 后端模板上传/列表接口
- 前端模板管理页面

## 目标

- 在模板列表中为每个模板提供“编辑”入口。
- 点击后打开编辑器页面，加载对应的 `.docx` 文件。
- 用户可以在浏览器中直接编辑 Word 文档。
- 保存时将编辑后的文件上传回服务器，覆盖原模板。

## 方案选型

采用 **`@eigenpal/docx-editor-vue`** 作为 docx 编辑器组件：

- 原生 OOXML 渲染，保真度高。
- Vue 3 组件，Apache 2.0 开源。
- 支持 `File`/`Blob`/`ArrayBuffer` 作为输入。
- 通过模板 ref 调用 `save()` 返回编辑后的 OOXML `ArrayBuffer`。

未采用的备选方案：
- mammoth + HTML 编辑器：会丢失复杂 Word 格式，不满足高保真要求。
- OnlyOffice/Collabora：需要独立部署文档服务，架构过重。

## 架构与数据流

```
TemplateManageView.vue
├── 每行模板显示“编辑”按钮
└── 点击后 emit("edit", templateId)

App.vue
├── 监听 edit 事件
├── currentView = "editor"
└── currentTemplateId = templateId

EditorView.vue
├── 接收 templateId prop
├── onMounted: GET /api/templates/:id/download → ArrayBuffer
├── 渲染 <DocxEditor :document-buffer="buffer" />
├── 保存: editorRef.save() → ArrayBuffer → Blob → File
└── PUT /api/templates/:id 上传更新
```

## API 变更

### `GET /api/templates/:id/download`

返回模板文件二进制流。

- **成功：** `200 OK`，`Content-Type: application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- **失败：** `404 Not Found` / `500 Internal Server Error`

### `PUT /api/templates/:id`

接收 `multipart/form-data`，字段名 `file`，覆盖原模板。

- **成功：** `200 OK`，返回更新后的模板元数据
- **失败：** `400 Missing file` / `404 Not Found` / `500 Internal Server Error`

## 组件设计

### `EditorView.vue`

Props:
- `templateId: string`

Emits:
- `back` — 返回模板管理页面

内部状态:
- `buffer: ArrayBuffer | null`
- `loading: boolean`
- `saving: boolean`
- `editorRef: DocxEditorRef | null`

核心逻辑:
1. `onMounted` 调用 `downloadTemplate(props.templateId)` 获取 `buffer`。
2. 使用 `useTemplateRef` 获取编辑器 ref。
3. `handleSave` 调用 `editorRef.value?.save()` 得到新 buffer，转为 `File` 后调用 `updateTemplate`。
4. 保存成功后显示 `ElMessage.success`。

### `TemplateManageView.vue` 变更

- 在 `el-table` 中新增“操作”列，包含“编辑”按钮。
- 点击“编辑”emit `"edit"` 事件并携带模板 id。

### `App.vue` 变更

- `ViewName` 增加 `'editor'`。
- 顶部导航增加“编辑器”按钮（可选，主要入口来自列表）。
- `currentTemplateId` 状态。
- 监听 `TemplateManageView` 的 `@edit` 事件切换到编辑器视图。
- 监听 `EditorView` 的 `@back` 事件返回模板列表。

## 依赖

在 `apps/web/package.json` 中添加：

```json
"@eigenpal/docx-editor-vue": "^1.9.0"
```

并在 `main.ts` 导入组件样式：

```ts
import '@eigenpal/docx-editor-vue/styles.css';
```

## 错误处理

- 下载失败：`ElMessage.error('加载模板失败')`，并自动返回列表。
- 保存失败：`ElMessage.error('保存失败')`。
- 文件不存在时后端返回 404。

## 验收标准

- [ ] 模板列表每行出现“编辑”按钮。
- [ ] 点击后进入编辑器视图并加载 Word 文档内容。
- [ ] 可以修改文档内容。
- [ ] 点击保存后，服务器上的模板文件被覆盖，列表中的更新时间变化。
- [ ] 重新打开编辑器，显示的是更新后的内容。
- [ ] `pnpm typecheck` 0 errors。
