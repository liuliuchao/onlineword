<script setup lang="ts">
import { ref } from 'vue';

const message = ref('在线 Word 报告编辑器');
</script>

<template>
  <div class="app">
    <h1>{{ message }}</h1>
    <p>前端 Vue 3 + 后端 Node.js 项目骨架已就绪</p>
  </div>
</template>

<style scoped>
.app {
  padding: 2rem;
  font-family: system-ui, sans-serif;
}
</style>
