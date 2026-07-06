<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import type { UploadFile } from 'element-plus';
import { fetchTemplates, uploadTemplate } from '../api/template';
import type { Template } from '@onlineword/shared';

const MAX_SIZE = 20 * 1024 * 1024;

const templates = ref<Template[]>([]);
const loading = ref(false);
const uploadKey = ref(0);

function formatDate(value: string | Date): string {
  return new Intl.DateTimeFormat('zh-CN').format(new Date(value));
}

async function loadTemplates() {
  loading.value = true;
  try {
    templates.value = await fetchTemplates();
  } catch {
    ElMessage.error('加载模板列表失败');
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
  if (raw.size > MAX_SIZE) {
    ElMessage.error('文件大小不能超过 20MB');
    return;
  }
  try {
    await uploadTemplate(raw);
    ElMessage.success('模板上传成功');
    await loadTemplates();
    uploadKey.value++;
  } catch {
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
      :key="uploadKey"
      drag
      action=""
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
      <el-table-column label="上传时间">
        <template #default="{ row }">
          {{ formatDate(row.createdAt) }}
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<style scoped>
.template-manage {
  padding: 1rem;
}
</style>
