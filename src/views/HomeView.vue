<template>
  <div class="home-container">
    <header class="hero">
      <div class="container">
        <h1>欢迎使用督学系统</h1>
        <p class="subtitle">高效学习，科学规划，助您实现学习目标</p>
        <div class="cta-buttons">
          <router-link to="/login" class="btn btn-primary">立即登录</router-link>
          <router-link to="/register" class="btn btn-outline">注册账号</router-link>
        </div>
      </div>
    </header>

    <section class="features">
      <div class="container">
        <h2>核心功能</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'calendar-alt']" />
            </div>
            <h3>学习计划</h3>
            <p>制定个性化学习计划，合理安排学习时间</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'tasks']" />
            </div>
            <h3>任务管理</h3>
            <p>跟踪学习进度，确保任务按时完成</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <h3>学习分析</h3>
            <p>可视化学习数据，了解学习情况</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'comments']" />
            </div>
            <h3>智能助手</h3>
            <p>随时解答学习疑问，提供学习建议</p>
          </div>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="container">
        <p>© 2025 督学系统 - 让学习更高效</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '@/context/AuthContext.jsx';

const router = useRouter();
const { isAuthenticated } = useAuth();

onMounted(() => {
  // 如果用户已登录，重定向到仪表盘
  if (isAuthenticated) {
    router.push('/dashboard');
  }
});
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.hero {
  background: linear-gradient(135deg, #4a6cf7 0%, #2541b2 100%);
  color: white;
  padding: 100px 20px;
  text-align: center;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.subtitle {
  font-size: 1.25rem;
  margin-bottom: 2.5rem;
  opacity: 0.9;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;
  font-size: 1rem;
  cursor: pointer;
}

.btn-primary {
  background-color: white;
  color: #4a6cf7;
  border: 2px solid white;
}

.btn-primary:hover {
  background-color: transparent;
  color: white;
}

.btn-outline {
  background-color: transparent;
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.5);
}

.btn-outline:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-color: white;
}

.features {
  padding: 80px 20px;
  background-color: #f9fafc;
}

.features h2 {
  text-align: center;
  margin-bottom: 3rem;
  color: #1a1a1a;
  font-size: 2rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.feature-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  width: 70px;
  height: 70px;
  background: rgba(74, 108, 247, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  color: #4a6cf7;
  font-size: 1.75rem;
}

.feature-card h3 {
  color: #1a1a1a;
  margin-bottom: 1rem;
  font-size: 1.25rem;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.footer {
  background-color: #1a1a1a;
  color: white;
  padding: 2rem 20px;
  text-align: center;
}

.footer p {
  margin: 0;
  opacity: 0.8;
}

/* 响应式调整 */
@media (max-width: 768px) {
  h1 {
    font-size: 2.25rem;
  }
  
  .subtitle {
    font-size: 1.1rem;
  }
  
  .features {
    padding: 60px 20px;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
    max-width: 400px;
  }
}
</style>
