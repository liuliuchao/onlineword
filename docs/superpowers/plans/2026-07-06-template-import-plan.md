# 模板导入入口实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在前端页面增加顶部导航和“模板管理”页面，实现 `.docx` 模板上传与列表展示。

**Architecture:** App.vue 提供顶部导航和视图切换；TemplateManageView.vue 负责模板上传与列表展示；api 目录封装对后端 `/api/templates` 的 HTTP 调用；Element Plus 提供 UI 组件。

**Tech Stack:** Vue 3, Element Plus, Axios, TypeScript, Vite

---

## 文件变更清单

| 文件 | 动作 | 说明 |
|------|------|------|
| `apps/web/src/main.ts` | 修改 | 全局注册 Element Plus 并导入样式 |
| `apps/web/src/api/template.ts` | 创建 | 模板相关 API 封装 |
| `apps/web/src/views/TemplateManageView.vue` | 创建 | 模板上传与列表页面 |
| `apps/web/src/App.vue` | 修改 | 顶部导航 + 视图切换 |

---

### Task 1: 全局引入 Element Plus

**Files:**
- Modify: `apps/web/src/main.ts`

- [ ] **Step 1: 编辑 main.ts**

```ts
import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import App from './App.vue';

const app = createApp(App);
app.use(ElementPlus);
app.mount('#app');
```

- [ ] **Step 2: 验证 dev 服务仍可启动**

Run: `cd D:/work/nodejsProject/onlineword && pnpm dev`
Expected: 前端 `http://localhost:5173` 正常打开，无 Element Plus 相关报错。

- [ ] **Step 3: Commit**

```bash
git add apps/web/src/main.ts
git commit -m "chore(web): import element-plus globally"
```

---

### Task 2: 创建模板 API 封装

**Files:**
- Create: `apps/web/src/api/template.ts`

- [ ] **Step 1: 编写 API 文件**

```ts
import axios from 'axios';
import type { Template } from '@onlineword/shared';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function fetchTemplates(): Promise<Template[]> {
  const { data } = await api.get<Template[]>('/templates');
  return data;
}

export async function uploadTemplate(file: File): Promise<Template> {
  const formData = new FormData();
  formData.append('file', file);
  const { data } = await api.post<Template>('/templates', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data;
}
```

- [ ] **Step 2: 验证类型检查通过**

Run: `cd D:/work/nodejsProject/onlineword/apps/web && pnpm typecheck`
Expected: 0 errors（`@onlineword/shared` 已构建，类型可解析）。

- [ ] **Step 3: Commit**

```bash
git add apps/web/src/api/template.ts
git commit -m "feat(web): add template api client"
```

---

### Task 3: 实现模板管理页面

**Files:**
- Create: `apps/web/src/views/TemplateManageView.vue`

- [ ] **Step 1: 编写页面组件**

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ElMessage, ElUpload, ElButton, ElTable, ElTableColumn } from 'element-plus';
import type { UploadFile } from 'element-plus';
import { fetchTemplates, uploadTemplate } from '../api/template.js';
import type { Template } from '@onlineword/shared';

const templates = ref<Template[]>([]);
const loading = ref(false);

async function loadTemplates() {
  loading.value = true;
  try {
    templates.value = await fetchTemplates();
  } finally {
    loading.value = false;
  }
}

async function handleUpload(uploadFile: UploadFile) {
  const raw = uploadFile.raw;
  if (!raw) return;
  if (!raw.name.endsWith('.docx')) {
    ElMessage.error('仅支持 .docx 文件');
    return;
  }
  try {
    await uploadTemplate(raw);
    ElMessage.success('模板上传成功');
    await loadTemplates();
  } catch (err) {
    console.error(err);
    ElMessage.error('模板上传失败');
  }
}

onMounted(() => {
  void loadTemplates();
});
</script>

<template>
  <div class="template-manage">
    <h2>模板管理</h2>

    <el-upload
      drag
      action="#"
      :auto-upload="false"
      :show-file-list="false"
      accept=".docx"
      @change="handleUpload"
    >
      <el-button type="primary">点击或拖拽上传 .docx 模板</el-button>
    </el-upload>

    <el-table :data="templates" v-loading="loading" style="margin-top: 1rem">
      <el-table-column prop="name" label="模板名称" />
      <el-table-column prop="originalName" label="原始文件名" />
      <el-table-column prop="createdAt" label="上传时间" />
    </el-table>
  </div>
</template>

<style scoped>
.template-manage {
  padding: 1rem;
}
</style>
```

- [ ] **Step 2: 验证类型检查**

Run: `cd D:/work/nodejsProject/onlineword/apps/web && pnpm typecheck`
Expected: 0 errors。

- [ ] **Step 3: Commit**

```bash
git add apps/web/src/views/TemplateManageView.vue
git commit -m "feat(web): add template management view"
```

---

### Task 4: 更新 App.vue 导航与视图切换

**Files:**
- Modify: `apps/web/src/App.vue`

- [ ] **Step 1: 重写 App.vue**

```vue
<script setup lang="ts">
import { ref } from 'vue';
import TemplateManageView from './views/TemplateManageView.vue';

type ViewName = 'home' | 'templates';
const currentView = ref<ViewName>('home');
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
      <TemplateManageView v-else />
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

Run: `cd D:/work/nodejsProject/onlineword/apps/web && pnpm typecheck`
Expected: 0 errors。

- [ ] **Step 3: Commit**

```bash
git add apps/web/src/App.vue
git commit -m "feat(web): add top navigation and view switching"
```

---

### Task 5: 端到端验证

- [ ] **Step 1: 确保后端服务已生成 Prisma 客户端且数据库已迁移**

Run:
```bash
cd D:/work/nodejsProject/onlineword
pnpm --filter @onlineword/server db:generate
pnpm --filter @onlineword/server db:migrate
```

- [ ] **Step 2: 启动完整开发环境**

Run: `cd D:/work/nodejsProject/onlineword && pnpm dev`
Expected:
- 前端 `http://localhost:5173` 可访问。
- 顶部出现“首页”和“模板管理”导航。
- 点击“模板管理”显示上传区域和空列表。

- [ ] **Step 3: 上传模板并验证列表刷新**

操作：
1. 选择一个 `.docx` 文件上传。
2. 观察成功提示。
3. 列表中出现该模板，显示名称、原始文件名、上传时间。

Expected: 上传成功且列表自动刷新。

- [ ] **Step 4: 验证非 .docx 文件被拒绝**

操作：选择一个 `.txt` 文件上传。
Expected: 出现错误提示“仅支持 .docx 文件”，不上传。

---

## 自审清单

1. **Spec coverage:**
   - 顶部导航入口 → Task 4
   - 模板上传 → Task 3
   - 上传后刷新列表并提示 → Task 3 `handleUpload`
   - 列表展示名称/原始文件名/上传时间 → Task 3 `el-table`

2. **Placeholder scan:** 无 TBD/TODO/模糊描述。

3. **Type consistency:** `Template` 类型来自 `@onlineword/shared`，与后端返回结构一致。
