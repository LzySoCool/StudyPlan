import { createApp, h } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { AuthProvider } from './context/AuthContext.jsx'
import App from './App.vue'
import './style.css'

// 添加 Font Awesome 图标库
library.add(fas)

// 创建 Pinia 实例
const pinia = createPinia()

// 创建路由
const routes = [
  // 公开路由 - 使用 AuthLayout
  {
    path: '/',
    component: () => import('@/layouts/AuthLayout.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/HomeView.vue'),
        meta: { requiresAuth: false, hideForAuth: true }
      },
      {
        path: 'login',
        name: 'Login',
        component: () => import('@/views/auth/LoginView.vue'),
        meta: { requiresAuth: false, hideForAuth: true }
      },
      {
        path: 'register',
        name: 'Register',
        component: () => import('@/views/auth/RegisterView.vue'),
        meta: { requiresAuth: false, hideForAuth: true }
      },
      // 404 页面 - 公开路由
      {
        path: ':pathMatch(.*)*',
        redirect: '/'
      }
    ]
  },
  
  // 受保护的路由 - 使用 MainLayout (在 App.vue 中实现)
  {
    path: '/app',
    component: { template: '<router-view />' },
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/DashboardView.vue'),
        meta: { title: '仪表盘' }
      },
      {
        path: 'plans',
        name: 'StudyPlan',
        component: () => import('@/views/plans/StudyPlanView.vue'),
        meta: { title: '学习计划' }
      },
      // 重定向 /app 到 /app/dashboard
      {
        path: '',
        redirect: '/app/dashboard'
      },
      // 404 页面 - 受保护路由
      {
        path: ':pathMatch(.*)*',
        redirect: '/app/dashboard'
      }
    ]
  },
  
  // 重定向旧路由到新路由
  {
    path: '/dashboard',
    redirect: '/app/dashboard'
  },
  {
    path: '/plans',
    redirect: '/app/plans'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

const app = createApp({
  render: () => h(AuthProvider, null, {
    default: () => h(App)
  })
})

// 全局注册 FontAwesome 图标组件
app.component('font-awesome-icon', FontAwesomeIcon)

// 添加路由守卫
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('user') !== null;
  const authRequired = to.matched.some(record => record.meta.requiresAuth);
  const hideForAuth = to.matched.some(record => record.meta.hideForAuth);
  
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} | 督学系统` : '督学系统';
  
  // 如果用户已登录但访问的是登录/注册页，重定向到仪表盘
  if (isAuthenticated && hideForAuth) {
    return next('/dashboard');
  }
  
  // 如果需要登录但用户未登录，重定向到登录页
  if (authRequired && !isAuthenticated) {
    return next('/login');
  }
  
  next();
})

app.use(pinia)
app.use(router)
app.mount('#app')
