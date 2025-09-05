<template>
  <div class="auth-container">
    <div class="auth-card">
      <div class="auth-header">
        <h2>创建账号</h2>
        <p>加入我们，开始您的学习之旅</p>
      </div>
      
      <form @submit.prevent="handleSubmit" class="auth-form">
        <div class="form-group">
          <label>用户名</label>
          <input 
            v-model="registerForm.username"
            type="text" 
            placeholder="请输入用户名"
            required
          >
        </div>
        
        <div class="form-group">
          <label>手机号</label>
          <input 
            v-model="registerForm.phone"
            type="tel" 
            placeholder="请输入手机号"
            required
          >
        </div>
        
        <div class="form-group">
          <label>密码</label>
          <input 
            v-model="registerForm.password"
            type="password" 
            placeholder="请设置密码"
            required
          >
          <p class="hint">密码至少8位，包含字母和数字</p>
        </div>
        
        <div class="form-group">
          <label>确认密码</label>
          <input 
            v-model="registerForm.confirmPassword"
            type="password" 
            placeholder="请再次输入密码"
            required
          >
        </div>
        
        <!-- 错误信息提示 -->
        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>
        
        <div class="form-group">
          <label>验证码</label>
          <div class="verification-code">
            <input 
              v-model="registerForm.verificationCode"
              type="text" 
              placeholder="请输入验证码"
              required
            >
            <button 
              type="button" 
              class="btn-code"
              :disabled="countdown > 0"
              @click="sendVerificationCode"
            >
              {{ countdown > 0 ? `${countdown}秒后重试` : '获取验证码' }}
            </button>
          </div>
        </div>
        
        <div class="agreement">
          <input 
            id="agreement" 
            type="checkbox" 
            v-model="registerForm.agreed"
            required
          >
          <label for="agreement">
            我已阅读并同意<a href="#">《用户协议》</a>和<a href="#">《隐私政策》</a>
          </label>
        </div>
        
        <button type="submit" class="btn-primary" :disabled="loading">
          {{ loading ? '注册中...' : '立即注册' }}
        </button>
        
        <div class="auth-footer">
          已有账号？<router-link to="/login">立即登录</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '@/context/AuthContext.jsx';

const router = useRouter();
const { register } = useAuth();
const loading = ref(false);
const errorMessage = ref('');
const countdown = ref(0);
let countdownTimer = null;

const registerForm = ref({
  username: '',
  phone: '',
  password: '',
  confirmPassword: '',
  verificationCode: '',
  agreed: false
});

const validateForm = () => {
  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    throw new Error('两次输入的密码不一致');
  }
  
  if (registerForm.value.password.length < 8) {
    throw new Error('密码长度不能少于8位');
  }
  
  if (!/\d/.test(registerForm.value.password) || !/[a-zA-Z]/.test(registerForm.value.password)) {
    throw new Error('密码必须包含字母和数字');
  }
  
  if (!/^1[3-9]\d{9}$/.test(registerForm.value.phone)) {
    throw new Error('请输入有效的手机号');
  }
  
  if (!registerForm.value.agreed) {
    throw new Error('请阅读并同意用户协议和隐私政策');
  }
};

const sendVerificationCode = () => {
  // 这里添加发送验证码的逻辑
  console.log('发送验证码到:', registerForm.value.phone);
  
  // 开始倒计时
  countdown.value = 60;
  countdownTimer = setInterval(() => {
    countdown.value--;
    if (countdown.value <= 0) {
      clearInterval(countdownTimer);
    }
  }, 1000);
};

const handleSubmit = async () => {
  try {
    errorMessage.value = '';
    loading.value = true;
    
    if (registerForm.value.password !== registerForm.value.confirmPassword) {
      errorMessage.value = '两次输入的密码不一致';
      return;
    }

    if (!registerForm.value.agreed) {
      errorMessage.value = '请阅读并同意用户协议';
      return;
    }

    // 调用注册方法
    const result = await register({
      username: registerForm.value.username,
      phone: registerForm.value.phone,
      password: registerForm.value.password,
      verificationCode: registerForm.value.verificationCode
    });
    
    if (result && result.success) {
      // 注册成功后自动登录并跳转到首页
      router.push('/app/dashboard');
    } else {
      errorMessage.value = result?.message || '注册失败，请重试';
    }
  } catch (error) {
    console.error('Registration error:', error);
    errorMessage.value = '注册失败，请检查您的信息并重试';
  } finally {
    loading.value = false;
  }
};

onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer);
  }
});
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

.verification-code {
  display: flex;
  gap: 10px;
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

.btn-code {
  padding: 0 15px;
  background-color: #f0f2f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  color: #4a6cf7;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;
}

.btn-code:disabled {
  background-color: #f5f5f5;
  color: #999;
  cursor: not-allowed;
}

.hint {
  margin: 5px 0 0 0;
  font-size: 12px;
  color: #999;
}

.agreement {
  display: flex;
  align-items: flex-start;
  margin: 15px 0 25px;
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

.agreement input[type="checkbox"] {
  margin-right: 8px;
  margin-top: 3px;
}

.agreement a {
  color: #4a6cf7;
  text-decoration: none;
  margin: 0 2px;
}

.agreement a:hover {
  text-decoration: underline;
}
</style>
