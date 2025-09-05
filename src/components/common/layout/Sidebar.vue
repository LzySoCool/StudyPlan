<script setup>
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const props = defineProps({
  activePage: {
    type: String,
    default: '学习计划'
  },
  user: {
    type: Object,
    default: () => ({
      name: '张同学',
      role: '学生用户'
    })
  }
});

const router = useRouter();
const route = useRoute();
const isMobile = ref(window.innerWidth < 768);

const navItems = [
  { id: 1, icon: 'home', text: '首页概览', path: '/app/dashboard' },
  { id: 2, icon: 'book', text: '学习计划', path: '/app/plans' },
  { id: 3, icon: 'calendar-alt', text: '任务日历', path: '/app/calendar' },
  { id: 4, icon: 'tasks', text: '任务管理', path: '/app/tasks' },
  { id: 5, icon: 'comments', text: '树洞鸭聊天', path: '/app/chat' },
  { id: 6, icon: 'bookmark', text: '错题本', path: '/app/mistakes' },
  { id: 7, icon: 'chart-line', text: '学习分析', path: '/app/analytics' },
  { id: 8, icon: 'cog', text: '系统设置', path: '/app/settings' }
];

const isActive = (itemPath) => {
  // 移除 /app 前缀进行比较，因为 route.path 已经包含了 /app
  const normalizedPath = route.path.replace(/^\/app/, '');
  const normalizedItemPath = itemPath.replace(/^\/app/, '');
  return normalizedPath.startsWith(normalizedItemPath);
};

const navigate = (path) => {
  router.push(path);
};

// 响应式处理
window.addEventListener('resize', () => {
  isMobile.value = window.innerWidth < 768;
});
</script>

<template>
  <div class="sidebar">
    <div class="logo-container">
      <div class="logo">
        <font-awesome-icon :icon="['fas', 'graduation-cap']" />
        <span class="logo-text">督学系统</span>
      </div>
    </div>
    
    <div class="nav-menu">
      <div 
        v-for="item in navItems" 
        :key="item.id"
        class="nav-item"
        :class="{ 'active': isActive(item.path) }"
        @click="navigate(item.path)"
      >
        <font-awesome-icon :icon="['fas', item.icon]" />
        <span class="nav-text">{{ item.text }}</span>
      </div>
    </div>
    
    <div class="user-info">
      <div class="user-avatar">{{ user.name.charAt(0) }}</div>
      <div class="user-details">
        <div class="user-name">{{ user.name }}</div>
        <div class="user-role">{{ user.role }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sidebar {
  width: var(--sidebar-width);
  background-color: white;
  box-shadow: var(--card-shadow);
  z-index: 100;
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
}

.logo-container {
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid var(--border-color);
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.logo i {
  color: var(--primary-dark);
}

.nav-menu {
  padding: 20px 0;
  flex: 1;
  overflow-y: auto;
}

.nav-item {
  padding: 12px 24px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--text-secondary);
  margin: 4px 12px;
  border-radius: 6px;
}

.nav-item:hover {
  background-color: var(--primary-color);
  color: var(--text-primary);
}

.nav-item.active {
  background-color: var(--primary-color);
  color: var(--text-primary);
  border-left: 4px solid var(--primary-dark);
  font-weight: 500;
}

.nav-item i {
  margin-right: 12px;
  font-size: 18px;
  width: 24px;
  text-align: center;
}

.user-info {
  padding: 20px;
  display: flex;
  align-items: center;
  border-top: 1px solid var(--border-color);
  background-color: rgba(255, 255, 255, 0.9);
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  color: var(--text-primary);
  font-weight: bold;
  flex-shrink: 0;
}

.user-details {
  flex: 1;
  overflow: hidden;
}

.user-name {
  font-weight: 600;
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-role {
  font-size: 12px;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .sidebar {
    width: 70px;
  }
  
  .logo-text, .nav-text, .user-details {
    display: none;
  }
  
  .logo-container {
    padding: 20px 10px;
  }
  
  .logo {
    justify-content: center;
  }
  
  .nav-item {
    justify-content: center;
    padding: 16px 0;
    margin: 4px 0;
    border-radius: 0;
  }
  
  .nav-item i {
    margin-right: 0;
    font-size: 20px;
  }
  
  .user-info {
    justify-content: center;
    padding: 16px 0;
  }
  
  .user-avatar {
    margin-right: 0;
  }
}
</style>
