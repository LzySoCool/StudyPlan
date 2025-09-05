<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuth } from '@/context/AuthContext.jsx';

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

const route = useRoute();
const router = useRouter();
const { user, logout } = useAuth();
const notificationCount = ref(3);
const showDropdown = ref(false);

const handleLogout = () => {
  logout();
  router.push('/login');
};

// 点击其他地方关闭下拉菜单
const handleClickOutside = (event) => {
  const dropdown = document.querySelector('.user-dropdown');
  if (dropdown && !dropdown.contains(event.target)) {
    showDropdown.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  return () => {
    document.removeEventListener('click', handleClickOutside);
  };
});

const breadcrumbs = computed(() => {
  // 移除 'app' 路径部分
  const pathArray = route.path.split('/').filter(Boolean).filter(p => p !== 'app');
  return pathArray.map((path, index) => {
    // 将路径映射为更友好的名称
    let name = path;
    if (path === 'dashboard') name = '仪表盘';
    else if (path === 'plans') name = '学习计划';
    else name = path.charAt(0).toUpperCase() + path.slice(1);
    
    // 构建路径，确保以 /app 开头
    const fullPath = '/app/' + pathArray.slice(0, index + 1).join('/');
    return {
      name,
      path: fullPath
    };
  });
});
</script>

<template>
  <header class="topbar">
    <nav class="breadcrumb">
      <span class="breadcrumb-item">首页</span>
      <template v-for="(item, index) in breadcrumbs" :key="index">
        <span class="breadcrumb-separator">/</span>
        <span class="breadcrumb-item" :class="{ active: index === breadcrumbs.length - 1 }">
          {{ item.name }}
        </span>
      </template>
    </nav>
    
    <div class="topbar-actions">
      <div class="notification-icon">
        <font-awesome-icon :icon="['fas', 'bell']" />
        <span v-if="notificationCount > 0" class="notification-badge">
          {{ notificationCount > 9 ? '9+' : notificationCount }}
        </span>
      </div>
      <div class="user-dropdown" @click.stop="showDropdown = !showDropdown">
        <div class="user-avatar">{{ user?.name?.charAt(0) || 'U' }}</div>
        <span class="user-name">{{ user?.name || '用户' }}</span>
        <font-awesome-icon :icon="['fas', 'chevron-down']" class="dropdown-arrow" />
        
        <div v-if="showDropdown" class="dropdown-menu">
          <div class="dropdown-header">
            <div class="user-avatar large">{{ user?.name?.charAt(0) || 'U' }}</div>
            <div class="user-info">
              <div class="user-name">{{ user?.name || '用户' }}</div>
              <div class="user-email">{{ user?.email || user?.phone || '未设置邮箱/手机' }}</div>
            </div>
          </div>
          <div class="dropdown-divider"></div>
          <a href="#" class="dropdown-item">
            <font-awesome-icon :icon="['fas', 'user']" />
            个人中心
          </a>
          <a href="#" class="dropdown-item">
            <font-awesome-icon :icon="['fas', 'cog']" />
            账号设置
          </a>
          <div class="dropdown-divider"></div>
          <button class="dropdown-item logout" @click="handleLogout">
            <font-awesome-icon :icon="['fas', 'sign-out-alt']" />
            退出登录
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  height: var(--topbar-height);
  background-color: white;
  box-shadow: var(--card-shadow);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  z-index: 90;
  position: relative;
}

.breadcrumb {
  display: flex;
  align-items: center;
  font-size: 14px;
}

.breadcrumb-item {
  color: var(--text-secondary);
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s;
}

.breadcrumb-item:first-child {
  padding-left: 0;
}

.breadcrumb-item.active {
  color: var(--text-primary);
  font-weight: 500;
  background-color: var(--primary-color);
}

.breadcrumb-separator {
  color: var(--text-secondary);
  margin: 0 4px;
  user-select: none;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.notification-icon {
  position: relative;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: background-color 0.2s;
}

.notification-icon:hover {
  background-color: var(--primary-color);
}

.notification-badge {
  position: absolute;
  top: 2px;
  right: 2px;
  background-color: #ff4d4f;
  color: white;
  font-size: 10px;
  min-width: 16px;
  height: 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  font-weight: 500;
}

.user-dropdown {
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 20px;
  transition: all 0.2s;
  user-select: none;
}

.user-dropdown:hover {
  background-color: #f5f5f5;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #4a6cf7;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  margin-right: 8px;
  flex-shrink: 0;
}

.user-avatar.large {
  width: 40px;
  height: 40px;
  font-size: 18px;
}

.user-name {
  font-weight: 500;
  color: #333;
  font-size: 14px;
  margin-right: 6px;
}

.dropdown-arrow {
  font-size: 12px;
  color: #666;
  transition: transform 0.2s;
}

.user-dropdown:hover .dropdown-arrow {
  color: #333;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  width: 240px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  margin-top: 8px;
  overflow: hidden;
  z-index: 1000;
  opacity: 0;
  transform: translateY(10px);
  visibility: hidden;
  transition: all 0.2s ease;
}

.user-dropdown:hover .dropdown-menu {
  opacity: 1;
  transform: translateY(0);
  visibility: visible;
}

.dropdown-header {
  padding: 16px;
  display: flex;
  align-items: center;
  background: #f9f9f9;
  border-bottom: 1px solid #eee;
}

.user-info {
  margin-left: 12px;
}

.user-email {
  font-size: 12px;
  color: #666;
  margin-top: 2px;
}

.dropdown-divider {
  height: 1px;
  background-color: #eee;
  margin: 4px 0;
}

.dropdown-item {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  color: #333;
  text-decoration: none;
  font-size: 14px;
  transition: background-color 0.2s;
}

.dropdown-item svg {
  margin-right: 10px;
  width: 16px;
  text-align: center;
  color: #666;
}

.dropdown-item:hover {
  background-color: #f5f5f5;
  color: #4a6cf7;
}

.dropdown-item:hover svg {
  color: #4a6cf7;
}

.dropdown-item.logout {
  color: #ff4d4f;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
}

.dropdown-item.logout:hover {
  background-color: #fff1f0;
}

.dropdown-item.logout svg {
  color: #ff4d4f;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .topbar {
    padding: 0 16px;
  }
  
  .breadcrumb-item:not(.active) {
    display: none;
  }
  
  .breadcrumb-separator {
    display: none;
  }
  
  .user-name {
    display: none;
  }
  
  .user-dropdown {
    padding: 4px;
  }
}
</style>
