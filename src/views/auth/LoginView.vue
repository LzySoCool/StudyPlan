<template>
  <div class="auth-container">
    <div class="auth-card">
      <div class="auth-header">
        <h2>欢迎回来</h2>
        <p>请登录您的账号</p>
      </div>
      
      <form @submit.prevent="handleSubmit" class="auth-form">
        <div class="form-group">
          <label>用户名或手机号</label>
          <input 
            v-model="loginForm.identity"
            type="text" 
            placeholder="请输入用户名或手机号"
            required
          >
        </div>
        
        <div class="form-group">
          <label>密码</label>
          <input 
            v-model="loginForm.password"
            type="password" 
            placeholder="请输入密码"
            required
          >
        </div>
        
        <div class="form-options">
          <label class="remember-me">
            <input type="checkbox" v-model="loginForm.remember">
            记住我
          </label>
          <router-link to="/forgot-password" class="forgot-password">
            忘记密码？
          </router-link>
        </div>
        
        <!-- 错误信息提示 -->
        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>
        
        <button type="submit" class="btn-primary" :disabled="loading">
          {{ loading ? '登录中...' : '登录' }}
        </button>
        
        <div class="auth-footer">
          还没有账号？<router-link to="/register">立即注册</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '@/context/AuthContext.jsx';

const router = useRouter();
const { login } = useAuth();
const loading = ref(false);

const loginForm = ref({
  identity: '',
  password: '',
  remember: false
});

const errorMessage = ref('');

const handleSubmit = async () => {
  try {
    errorMessage.value = '';
    loading.value = true;
    
    const result = await login({
      identity: loginForm.value.identity,
      password: loginForm.value.password
    });
    
    if (result && result.success) {
      // Redirect to dashboard or intended route
      router.push('/app/dashboard');
    } else {
      errorMessage.value = result?.message || '登录失败，请检查您的账号和密码';
    }
  } catch (error) {
    console.error('Login error:', error);
    // Show error message to user
    alert('登录失败，请检查您的用户名/手机号和密码');
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
/* 登录和注册页的通用样式 */
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f7fa;
  padding: 20px;
}

.auth-card {
  width: 100%;
  max-width: 400px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
}

.auth-header {
  text-align: center;
  margin-bottom: 30px;
}

.auth-header h2 {
  margin: 0 0 10px 0;
  color: #333;
  font-size: 24px;
}

.auth-header p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.auth-form .form-group {
  margin-bottom: 20px;
}

.auth-form label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.auth-form input[type="text"],
.auth-form input[type="password"],
.auth-form input[type="tel"],
.auth-form input[type="email"] {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.auth-form input:focus {
  outline: none;
  border-color: #4a6cf7;
  box-shadow: 0 0 0 2px rgba(74, 108, 247, 0.2);
}

.auth-form .form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 15px 0 20px;
  font-size: 13px;
}

.auth-form .remember-me {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #666;
  cursor: pointer;
}

.auth-form .forgot-password {
  color: #4a6cf7;
  text-decoration: none;
  transition: color 0.2s;
}

.auth-form .forgot-password:hover {
  color: #3a5bd9;
  text-decoration: underline;
}

.auth-form .error-message {
  color: #ff4d4f;
  margin: 10px 0;
  padding: 8px 12px;
  background-color: #fff2f0;
  border: 1px solid #ffccc7;
  border-radius: 4px;
  font-size: 14px;
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

.auth-form .btn-primary {
  width: 100%;
  padding: 12px;
  background-color: #4a6cf7;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.auth-form .btn-primary:hover {
  background-color: #3a5bd9;
}

.auth-form .btn-primary:disabled {
  background-color: #a0a0a0;
  cursor: not-allowed;
}

.auth-footer {
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
  color: #666;
}

.auth-footer a {
  color: #4a6cf7;
  text-decoration: none;
  margin-left: 5px;
  font-weight: 500;
}

.auth-footer a:hover {
  text-decoration: underline;
}
</style>
