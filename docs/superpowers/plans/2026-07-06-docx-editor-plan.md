# docx-editor 接入实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在项目中接入 `@eigenpal/docx-editor-vue`，实现从模板列表进入编辑器、加载并编辑 `.docx`、保存回服务器。

**Architecture：** 后端新增模板下载与覆盖更新接口；前端新增 `EditorView.vue` 封装编辑器；`TemplateManageView.vue` 增加“编辑”入口；`App.vue` 负责视图切换。

**Tech Stack：** Vue 3, Element Plus, `@eigenpal/docx-editor-vue`, Express, multer, Prisma

---

## 文件变更清单

| 文件 | 动作 | 说明 |
|------|------|------|
| `apps/web/package.json` | 修改 | 添加 `@eigenpal/docx-editor-vue` 依赖 |
| `apps/web/src/main.ts` | 修改 | 引入 docx-editor 样式 |
| `apps/server/src/app.ts` | 修改 | 新增 `GET /api/templates/:id/download` 与 `PUT /api/templates/:id` |
| `apps/web/src/api/template.ts` | 修改 | 新增 `downloadTemplate` 与 `updateTemplate` |
| `apps/web/src/views/EditorView.vue` | 创建 | 编辑器页面 |
| `apps/web/src/views/TemplateManageView.vue` | 修改 | 增加“编辑”按钮并 emit 事件 |
| `apps/web/src/App.vue` | 修改 | 增加 editor 视图与状态切换 |

---

### Task 1: 安装 docx-editor 依赖并引入样式

**Files:**
- Modify: `apps/web/package.json`
- Modify: `apps/web/src/main.ts`

- [ ] **Step 1: 在 `apps/web/package.json` 中添加依赖**

在 `dependencies` 中加入：

```json
"@eigenpal/docx-editor-vue": "^1.9.0"
```

- [ ] **Step 2: 在 `apps/web/src/main.ts` 中引入样式**

```ts
import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import '@eigenpal/docx-editor-vue/styles.css';
import App from './App.vue';

const app = createApp(App);
app.use(ElementPlus);
app.mount('#app');
```

- [ ] **Step 3: 安装依赖并验证类型检查**

Run:
```bash
cd D:/work/nodejsProject/onlineword
pnpm install
pnpm --filter @onlineword/web typecheck
```
Expected: 0 errors。

- [ ] **Step 4: Commit**

```bash
cd D:/work/nodejsProject/onlineword
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git add apps/web/package.json apps/web/src/main.ts
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git commit -m "chore(web): add @eigenpal/docx-editor-vue dependency"
```

---

### Task 2: 后端新增模板下载接口

**Files:**
- Modify: `apps/server/src/app.ts`

- [ ] **Step 1: 在 `app.ts` 中 `app.get('/api/templates')` 之后添加下载路由**

```ts
app.get('/api/templates/:id/download', async (req, res) => {
  try {
    const template = await prisma.template.findUnique({ where: { id: req.params.id } });
    if (!template) {
      res.status(404).json({ error: 'Template not found' });
      return;
    }
    if (!fs.existsSync(template.filePath)) {
      res.status(404).json({ error: 'Template file not found' });
      return;
    }
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    );
    res.setHeader('Content-Disposition', `attachment; filename="${template.originalName}"`);
    fs.createReadStream(template.filePath).pipe(res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to download template' });
  }
});
```

- [ ] **Step 2: 验证类型检查**

Run:
```bash
cd D:/work/nodejsProject/onlineword
pnpm --filter @onlineword/server typecheck
```
Expected: 0 errors。

- [ ] **Step 3: Commit**

```bash
cd D:/work/nodejsProject/onlineword
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git add apps/server/src/app.ts
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git commit -m "feat(server): add template download endpoint"
```

---

### Task 3: 后端新增模板更新接口

**Files:**
- Modify: `apps/server/src/app.ts`

- [ ] **Step 1: 在下载路由之后添加更新路由**

```ts
app.put('/api/templates/:id', upload.single('file'), async (req, res) => {
  try {
    const template = await prisma.template.findUnique({ where: { id: req.params.id } });
    if (!template) {
      res.status(404).json({ error: 'Template not found' });
      return;
    }
    if (!req.file) {
      res.status(400).json({ error: 'Missing file' });
      return;
    }
    if (fs.existsSync(template.filePath)) {
      fs.unlinkSync(template.filePath);
    }
    const updated = await prisma.template.update({
      where: { id: req.params.id },
      data: {
        name: req.body.name ?? req.file.originalname,
        originalName: req.file.originalname,
        filePath: req.file.path,
      },
    });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update template' });
  }
});
```

- [ ] **Step 2: 验证类型检查**

Run:
```bash
cd D:/work/nodejsProject/onlineword
pnpm --filter @onlineword/server typecheck
```
Expected: 0 errors。

- [ ] **Step 3: Commit**

```bash
cd D:/work/nodejsProject/onlineword
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git add apps/server/src/app.ts
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git commit -m "feat(server): add template update endpoint"
```

---

### Task 4: 前端新增模板下载与更新 API

**Files:**
- Modify: `apps/web/src/api/template.ts`

- [ ] **Step 1: 添加两个函数**

```ts
export async function downloadTemplate(id: string): Promise<ArrayBuffer> {
  const { data } = await apiClient.get<ArrayBuffer>(`/templates/${id}/download`, {
    responseType: 'arraybuffer',
  });
  return data;
}

export async function updateTemplate(id: string, file: File): Promise<Template> {
  const formData = new FormData();
  formData.append('file', file);
  const { data } = await apiClient.put<Template>(`/templates/${id}`, formData);
  return data;
}
```

- [ ] **Step 2: 验证类型检查**

Run:
```bash
cd D:/work/nodejsProject/onlineword
pnpm --filter @onlineword/web typecheck
```
Expected: 0 errors。

- [ ] **Step 3: Commit**

```bash
cd D:/work/nodejsProject/onlineword
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git add apps/web/src/api/template.ts
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git commit -m "feat(web): add download and update template api"
```

---

### Task 5: 创建编辑器页面 `EditorView.vue`

**Files:**
- Create: `apps/web/src/views/EditorView.vue`

- [ ] **Step 1: 编写组件**

```vue
<script setup lang="ts">
import { ref, onMounted, useTemplateRef } from 'vue';
import { ElMessage, ElButton } from 'element-plus';
import { DocxEditor } from '@eigenpal/docx-editor-vue';
import type { DocxEditorRef } from '@eigenpal/docx-editor-vue';
import { downloadTemplate, updateTemplate } from '../api/template';

const props = defineProps<{
  templateId: string;
}>();

const emit = defineEmits<{
  (e: 'back'): void;
}>();

const buffer = ref<ArrayBuffer | null>(null);
const loading = ref(false);
const saving = ref(false);
const editorRef = useTemplateRef<DocxEditorRef>('editor');

async function loadDocument() {
  loading.value = true;
  try {
    buffer.value = await downloadTemplate(props.templateId);
  } catch {
    ElMessage.error('加载模板失败');
    emit('back');
  } finally {
    loading.value = false;
  }
}

async function handleSave() {
  const newBuffer = await editorRef.value?.save();
  if (!newBuffer) {
    ElMessage.error('保存失败：未能生成文档');
    return;
  }
  saving.value = true;
  try {
    const blob = new Blob([newBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });
    const file = new File([blob], 'updated.docx', {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });
    await updateTemplate(props.templateId, file);
    ElMessage.success('保存成功');
  } catch {
    ElMessage.error('保存失败');
  } finally {
    saving.value = false;
  }
}

onMounted(() => {
  void loadDocument();
});
</script>

<template>
  <div v-loading="loading" class="editor-view">
    <div class="toolbar">
      <el-button @click="emit('back')">返回模板管理</el-button>
      <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
    </div>
    <DocxEditor
      v-if="buffer"
      ref="editor"
      :document-buffer="buffer"
      style="height: calc(100vh - 160px); margin-top: 1rem;"
    />
  </div>
</template>

<style scoped>
.editor-view {
  padding: 1rem;
}
.toolbar {
  display: flex;
  gap: 0.5rem;
}
</style>
```

- [ ] **Step 2: 验证类型检查**

Run:
```bash
cd D:/work/nodejsProject/onlineword
pnpm --filter @onlineword/web typecheck
```
Expected: 0 errors。

- [ ] **Step 3: Commit**

```bash
cd D:/work/nodejsProject/onlineword
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git add apps/web/src/views/EditorView.vue
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git commit -m "feat(web): add EditorView with docx editor"
```

---

### Task 6: 模板列表增加编辑入口

**Files:**
- Modify: `apps/web/src/views/TemplateManageView.vue`

- [ ] **Step 1: 定义 emit 并添加操作列**

在 `<script setup>` 中添加：

```ts
const emit = defineEmits<{
  (e: 'edit', id: string): void;
}>();
```

在 `el-table` 中新增一列：

```vue
<el-table-column label="操作">
  <template #default="{ row }">
    <el-button link type="primary" @click="emit('edit', row.id)">编辑</el-button>
  </template>
</el-table-column>
```

- [ ] **Step 2: 验证类型检查**

Run:
```bash
cd D:/work/nodejsProject/onlineword
pnpm --filter @onlineword/web typecheck
```
Expected: 0 errors。

- [ ] **Step 3: Commit**

```bash
cd D:/work/nodejsProject/onlineword
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git add apps/web/src/views/TemplateManageView.vue
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git commit -m "feat(web): add edit button to template list"
```

---

### Task 7: App.vue 增加编辑器视图切换

**Files:**
- Modify: `apps/web/src/App.vue`

- [ ] **Step 1: 更新 App.vue**

```vue
<script setup lang="ts">
import { ref } from 'vue';
import TemplateManageView from './views/TemplateManageView.vue';
import EditorView from './views/EditorView.vue';

type ViewName = 'home' | 'templates' | 'editor';
const currentView = ref<ViewName>('home');
const currentTemplateId = ref<string | null>(null);

function handleEdit(id: string) {
  currentTemplateId.value = id;
  currentView.value = 'editor';
}

function handleBack() {
  currentView.value = 'templates';
  currentTemplateId.value = null;
}
</script>

<template>
  <div class="app">
    <header class="nav">
      <h1 class="title">在线 Word 报告编辑器</h1>
      <nav>
        <button
          class="nav-link"
          :class="{ active: currentView === 'home' }"
          @click="currentView = 'home'"
        >
          首页
        </button>
        <button
          class="nav-link"
          :class="{ active: currentView === 'templates' }"
          @click="currentView = 'templates'"
        >
          模板管理
        </button>
      </nav>
    </header>

    <main class="main">
      <div v-if="currentView === 'home'">
        <p>欢迎使用在线 Word 报告编辑器，请选择“模板管理”开始导入模板。</p>
      </div>
      <TemplateManageView v-else-if="currentView === 'templates'" @edit="handleEdit" />
      <EditorView
        v-else-if="currentView === 'editor' && currentTemplateId"
        :template-id="currentTemplateId"
        @back="handleBack"
      />
    </main>
  </div>
</template>

<style scoped>
.app {
  font-family: system-ui, sans-serif;
}
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid #e4e7ed;
}
.title {
  margin: 0;
  font-size: 1.25rem;
}
.nav-link {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem 1rem;
  font-size: 1rem;
  color: #606266;
}
.nav-link.active {
  color: #409eff;
  font-weight: bold;
}
.main {
  padding: 1rem;
}
</style>
```

- [ ] **Step 2: 验证类型检查**

Run:
```bash
cd D:/work/nodejsProject/onlineword
pnpm --filter @onlineword/web typecheck
```
Expected: 0 errors。

- [ ] **Step 3: Commit**

```bash
cd D:/work/nodejsProject/onlineword
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git add apps/web/src/App.vue
GIT_AUTHOR_NAME="Claude" GIT_AUTHOR_EMAIL="claude@example.com" GIT_COMMITTER_NAME="Claude" GIT_COMMITTER_EMAIL="claude@example.com" git commit -m "feat(web): integrate EditorView into App navigation"
```

---

### Task 8: 端到端验证

- [ ] **Step 1: 启动开发环境**

Run:
```bash
cd D:/work/nodejsProject/onlineword
pnpm --filter @onlineword/server db:generate
pnpm --filter @onlineword/server db:migrate
pnpm dev
```

- [ ] **Step 2: 浏览器验证编辑流程**

1. 访问 `http://localhost:5173`。
2. 进入“模板管理”，上传一个 `.docx` 文件。
3. 列表中出现该模板，点击“编辑”。
4. 编辑器加载文档内容，修改部分文字。
5. 点击“保存”。
6. 页面提示“保存成功”。
7. 返回模板管理，重新点击“编辑”，确认显示的是修改后的内容。

- [ ] **Step 3: 验证下载接口**

Run:
```bash
curl -s -o /tmp/test.docx http://localhost:3001/api/templates/<template-id>/download
ls -l /tmp/test.docx
```
Expected: 文件大小大于 0。

- [ ] **Step 4: 验证更新接口**

Run:
```bash
curl -s -X PUT -F "file=@/tmp/test.docx" http://localhost:3001/api/templates/<template-id>
```
Expected: 返回更新后的模板元数据，且 `updatedAt` 字段已更新。

---

## 自审清单

1. **Spec coverage:**
   - 模板下载 → Task 2
   - 模板更新 → Task 3
   - 前端 API → Task 4
   - 编辑器页面 → Task 5
   - 列表编辑入口 → Task 6
   - 视图切换 → Task 7
   - 端到端验证 → Task 8

2. **Placeholder scan:** 无 TBD/TODO/模糊描述。

3. **Type consistency:** `downloadTemplate` 返回 `ArrayBuffer`，与 `DocxEditor` 的 `document-buffer` prop 一致；`updateTemplate` 接收 `File`，与 `PUT /api/templates/:id` 的 multer 配置一致。
