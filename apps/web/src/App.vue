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
