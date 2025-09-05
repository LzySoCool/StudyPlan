<script setup>
import { ref, computed, onMounted } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import Sidebar from '@/components/common/layout/Sidebar.vue';
import Topbar from '@/components/common/layout/Topbar.vue';

const route = useRoute();
const activePage = ref('学习计划');
const user = ref({ name: '张同学', role: '学生用户' });

// 检查当前路由是否需要显示主布局（侧边栏和顶部栏）
const showMainLayout = computed(() => {
  return route.matched.some(record => record.meta.requiresAuth);
});

const handleNavClick = (page) => {
  activePage.value = page;
};

onMounted(() => {
  // Initialize any global functionality here
});
</script>

<template>
  <div v-if="showMainLayout" class="app-container">
    <Sidebar 
      :active-page="activePage" 
      :user="user"
      @nav-click="handleNavClick"
    />
    <div class="main-content">
      <Topbar :active-page="activePage" :user="user" />
      <main class="content">
        <RouterView />
      </main>
    </div>
  </div>
  <RouterView v-else />
</template>

<style>
:root {
  --primary-color: #FFF9C4;
  --primary-dark: #FFEB3B;
  --secondary-color: #F5F5F5;
  --text-primary: #333333;
  --text-secondary: #666666;
  --border-color: #E0E0E0;
  --card-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  --sidebar-width: 250px;
  --topbar-height: 60px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

html, body, #app {
  height: 100%;
  width: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

body {
  background-color: #f9f9f9;
  color: var(--text-primary);
  font-size: 14px;
  line-height: 1.5;
}

.app-container {
  display: flex;
  height: 100vh;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0; /* 防止内容溢出 */
  height: 100%;
  overflow: hidden;
}

.content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background-color: var(--secondary-color);
  -webkit-overflow-scrolling: touch;
  min-height: 0; /* 修复Safari的flexbox滚动问题 */
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}

::-webkit-scrollbar-track {
  background-color: transparent;
}

/* 响应式调整 */
@media (max-width: 768px) {
  :root {
    --sidebar-width: 70px;
  }
  
  .content {
    padding: 16px;
  }
}
</style>
