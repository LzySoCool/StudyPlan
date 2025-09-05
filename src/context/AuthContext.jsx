import { ref, reactive, readonly, provide, inject, computed } from 'vue';
import { useRouter } from 'vue-router';

const AuthSymbol = Symbol('auth');

const createAuth = () => {
  const user = ref(null);
  const loading = ref(true);
  const router = useRouter();

  // 初始化时检查用户登录状态
  const init = () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      user.value = JSON.parse(storedUser);
    }
    loading.value = false;
  };

  const login = async (credentials) => {
    try {
      if (!credentials || !credentials.identity) {
        throw new Error('请输入用户名或邮箱');
      }
      
      // Mock login - 替换为实际的 API 调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 这里应该是实际的 API 调用:
      // const response = await api.post('/auth/login', credentials);
      // const userData = response.data;
      
      // Mock 响应
      const identity = credentials.identity.trim();
      const isEmail = identity.includes('@');
      const userData = {
        id: '123',
        name: isEmail ? identity.split('@')[0] : '用户' + Math.floor(Math.random() * 1000),
        email: isEmail ? identity : null,
        phone: !isEmail ? identity : null
      };
      
      localStorage.setItem('user', JSON.stringify(userData));
      user.value = userData;
      return { success: true };
    } catch (error) {
      console.error('登录错误:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || '登录失败，请稍后重试' 
      };
    }
  };

  const register = async (userData) => {
    try {
      // Mock 注册 - 替换为实际的 API 调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 这里应该是实际的 API 调用:
      // const response = await api.post('/auth/register', userData);
      // const newUser = response.data;
      
      // Mock 响应
      const newUser = {
        id: 'new-' + Math.floor(Math.random() * 10000),
        name: userData.username,
        email: userData.email || null,
        phone: userData.phone || null
      };
      
      localStorage.setItem('user', JSON.stringify(newUser));
      user.value = newUser;
      return { success: true };
    } catch (error) {
      console.error('注册错误:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || '注册失败，请稍后重试' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    user.value = null;
    router.push('/login');
  };

  // 初始化
  init();

  return {
    user: readonly(user),
    isAuthenticated: readonly(computed(() => !!user.value)),
    loading: readonly(loading),
    login,
    register,
    logout
  };
};

// 提供 auth 实例
export const provideAuth = () => {
  const auth = createAuth();
  provide(AuthSymbol, auth);
  return auth;
};

// 注入 auth 实例
export const useAuth = () => {
  const auth = inject(AuthSymbol);
  if (!auth) {
    throw new Error('useAuth() 必须在 setup() 内部使用，并且组件需要被 AuthProvider 包裹');
  }
  return auth;
};

// 提供 AuthProvider 组件
export const AuthProvider = {
  name: 'AuthProvider',
  setup(_, { slots }) {
    const auth = provideAuth();
    return () => slots.default ? slots.default() : null;
  }
};

export default useAuth;
