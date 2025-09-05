<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import QuestionModal from '@/components/common/StudyPlan/QuestionModal.vue';

const router = useRouter();
const showQuestionModal = ref(false);
const selectedTask = ref(null);
const selectedDate = ref('2025年9月4日');

const planTree = ref([
  {
    id: 1,
    name: '2025年学习计划',
    icon: 'calendar',
    children: [
      {
        id: 11,
        name: '1月计划',
        icon: 'calendar-alt',
        children: [
          { id: 111, name: '第1周 (1.1-1.7)', icon: 'calendar-week' },
          { id: 112, name: '第2周 (1.8-1.14)', icon: 'calendar-week' }
        ]
      },
      {
        id: 12,
        name: '2月计划',
        icon: 'calendar-alt'
      },
      {
        id: 13,
        name: '9月计划',
        icon: 'calendar-alt',
        children: [
          { id: 131, name: '第36周 (9.1-9.7)', icon: 'calendar-week' },
          { id: 132, name: '第37周 (9.8-9.14)', icon: 'calendar-week' },
          { id: 133, name: '第38周 (9.15-9.21)', icon: 'calendar-week' },
          { id: 134, name: '第39周 (9.22-9.28)', icon: 'calendar-week' }
        ]
      }
    ]
  },
  {
    id: 2,
    name: '2024年学习计划',
    icon: 'calendar'
  }
]);

const tasks = ref([
  {
    id: 1,
    title: '行测模拟练习',
    time: '09:00-10:30',
    content: '完成一套行测模拟题，包含言语理解、数量关系、判断推理和资料分析四个部分',
    progress: 60
  },
  {
    id: 2,
    title: '申论写作练习',
    time: '14:00-15:30',
    content: '根据给定材料，完成一篇800字左右的申论文章',
    progress: 30
  },
  {
    id: 3,
    title: '错题复习',
    time: '19:00-20:00',
    content: '复习本周错题本中的10道重点题目',
    progress: 20
  }
]);

const days = ref([
  null, null, 1, 2, 3, 4, 5,
  6, 7, 8, 9, 10, 11, 12,
  13, 14, 15, 16, 17, 18, 19,
  20, 21, 22, 23, 24, 25, 26,
  27, 28, 29, 30, null, null, null
]);

const dayHeaders = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

const openQuestionModal = (task) => {
  selectedTask.value = task;
  showQuestionModal.value = true;
};

const closeQuestionModal = () => {
  showQuestionModal.value = false;
  selectedTask.value = null;
};

const selectDate = (day) => {
  if (day) {
    selectedDate.value = `2025年9月${day}日`;
  }
};

const navigateToPlan = (planId) => {
  // 这里可以添加导航到具体计划的逻辑
  console.log('Navigate to plan:', planId);
};

// 模拟API调用
const fetchPlanData = async () => {
  try {
    // 这里可以添加实际的API调用
    // const response = await api.get('/study-plan');
    // planTree.value = response.data.planTree;
    // tasks.value = response.data.tasks;
  } catch (error) {
    console.error('获取学习计划数据失败:', error);
  }
};

onMounted(() => {
  fetchPlanData();
});
</script>

<template>
  <div class="study-plan-container">
    <div class="plan-left">
      <h3 class="section-title">我的学习计划</h3>
      <div class="plan-tree">
        <div 
          v-for="year in planTree" 
          :key="year.id" 
          class="plan-tree-item"
          :class="{ 'has-children': year.children }"
        >
          <div class="plan-tree-header" @click="navigateToPlan(year.id)">
            <i :class="year.icon"></i>
            <span>{{ year.name }}</span>
            <i v-if="year.children" class="fas fa-chevron-down"></i>
          </div>
          
          <div v-if="year.children" class="plan-tree-children">
            <div 
              v-for="month in year.children" 
              :key="month.id" 
              class="plan-tree-item"
              :class="{ 'has-children': month.children }"
            >
              <div class="plan-tree-header" @click="navigateToPlan(month.id)">
                <font-awesome-icon :icon="['fas', 'plus']" />
                <span>{{ month.name }}</span>
                <font-awesome-icon v-if="month.children" :icon="['fas', 'chevron-down']" />
              </div>
              
              <div v-if="month.children" class="plan-tree-children">
                <div 
                  v-for="week in month.children" 
                  :key="week.id" 
                  class="plan-tree-item"
                  @click="navigateToPlan(week.id)"
                >
                  <div class="plan-tree-header">
                    <font-awesome-icon :icon="['fas', week.icon]" />
                    <span>{{ week.name }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="plan-center">
      <div class="calendar-header">
        <h3 class="calendar-title">2025年9月</h3>
        <div class="calendar-actions">
          <button class="calendar-nav">
            <font-awesome-icon :icon="['fas', 'chevron-left']" />
          </button>
          <button class="calendar-today">今天</button>
          <button class="calendar-nav">
            <font-awesome-icon :icon="['fas', 'chevron-right']" />
          </button>
        </div>
      </div>
      
      <div class="calendar-grid">
        <div 
          v-for="(day, index) in dayHeaders" 
          :key="'header-' + index" 
          class="calendar-day-header"
        >
          {{ day }}
        </div>
        
        <div 
          v-for="(day, index) in days" 
          :key="'day-' + index"
          class="calendar-day"
          :class="{
            'empty': day === null,
            'current': day === 4,
            'has-tasks': day && [4, 10, 15, 22].includes(day)
          }"
          @click="selectDate(day)"
        >
          <div class="day-number">{{ day }}</div>
          <div v-if="day && [4, 10, 15, 22].includes(day)" class="task-indicator"></div>
        </div>
      </div>
    </div>
    
    <div class="plan-right">
      <h3 class="section-title">{{ selectedDate }} 任务</h3>
      <div class="task-list">
        <div v-for="task in tasks" :key="task.id" class="task-item">
          <div class="task-header">
            <h4 class="task-title">{{ task.title }}</h4>
            <span class="task-time">{{ task.time }}</span>
          </div>
          <p class="task-content">{{ task.content }}</p>
          <div class="task-progress">
            <div class="progress-bar" :style="{ width: `${task.progress}%` }"></div>
          </div>
          <div class="task-actions">
            <button class="complete-btn" @click="openQuestionModal(task)">
              完成任务
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 完成任务弹窗 -->
    <QuestionModal 
      v-if="showQuestionModal"
      :task="selectedTask"
      @close="closeQuestionModal"
    />
  </div>
</template>

<style scoped>
.study-plan-container {
  display: flex;
  gap: 24px;
  height: 100%;
  padding: 16px 0;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--text-primary);
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-color);
}

/* 左侧计划树样式 */
.plan-left {
  width: 280px;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: var(--card-shadow);
  overflow-y: auto;
}

.plan-tree {
  margin-top: 16px;
}

.plan-tree-item {
  margin-bottom: 4px;
}

.plan-tree-header {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--text-primary);
}

.plan-tree-header:hover {
  background-color: var(--primary-color);
}

.plan-tree-header i {
  margin-right: 8px;
  color: var(--text-secondary);
  font-size: 14px;
  width: 20px;
  text-align: center;
}

.plan-tree-header .fa-chevron-down {
  margin-left: auto;
  margin-right: 0;
  font-size: 12px;
  transition: transform 0.2s;
}

.plan-tree-children {
  margin-left: 24px;
  margin-top: 4px;
  border-left: 1px dashed var(--border-color);
  padding-left: 12px;
}

.plan-tree-children .plan-tree-header {
  padding: 6px 8px;
  font-size: 14px;
}

/* 中间日历样式 */
.plan-center {
  flex: 1;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: var(--card-shadow);
  display: flex;
  flex-direction: column;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.calendar-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.calendar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.calendar-nav, .calendar-today {
  background: none;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.calendar-nav {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.calendar-nav:hover, .calendar-today:hover {
  background-color: var(--primary-color);
  border-color: var(--primary-dark);
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
  flex: 1;
}

.calendar-day-header {
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  padding: 8px 0;
}

.calendar-day {
  aspect-ratio: 1;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  overflow: hidden;
}

.calendar-day.empty {
  background-color: #f9f9f9;
  border-color: #f0f0f0;
  cursor: default;
}

.calendar-day.current {
  background-color: var(--primary-color);
  border-color: var(--primary-dark);
}

.calendar-day.has-tasks::after {
  content: '';
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--primary-dark);
}

.day-number {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 4px;
}

/* 右侧任务列表样式 */
.plan-right {
  width: 320px;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: var(--card-shadow);
  overflow-y: auto;
}

.task-list {
  margin-top: 8px;
}

.task-item {
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 8px;
  background-color: #f9f9f9;
  border-left: 4px solid var(--primary-dark);
  transition: all 0.2s;
}

.task-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.task-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.task-time {
  font-size: 12px;
  color: var(--text-secondary);
  background-color: rgba(0, 0, 0, 0.05);
  padding: 2px 6px;
  border-radius: 4px;
}

.task-content {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0 0 12px 0;
  line-height: 1.5;
}

.task-progress {
  height: 6px;
  background-color: #e0e0e0;
  border-radius: 3px;
  margin-bottom: 12px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background-color: var(--primary-dark);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.task-actions {
  display: flex;
  justify-content: flex-end;
}

.complete-btn {
  background-color: var(--primary-dark);
  color: var(--text-primary);
  border: none;
  border-radius: 4px;
  padding: 6px 16px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.complete-btn:hover {
  background-color: #fbc02d;
  transform: translateY(-1px);
}

/* 响应式调整 */
@media (max-width: 1200px) {
  .study-plan-container {
    flex-direction: column;
    height: auto;
  }
  
  .plan-left, .plan-center, .plan-right {
    width: 100%;
  }
  
  .plan-left {
    max-height: 300px;
  }
  
  .plan-center {
    min-height: 500px;
  }
  
  .calendar-grid {
    min-height: 400px;
  }
}

@media (max-width: 768px) {
  .study-plan-container {
    padding: 0;
  }
  
  .plan-left, .plan-center, .plan-right {
    border-radius: 0;
    box-shadow: none;
    border-bottom: 1px solid var(--border-color);
  }
  
  .plan-left {
    max-height: 250px;
  }
  
  .plan-right {
    min-height: 300px;
  }
  
  .calendar-day {
    aspect-ratio: 1.2;
  }
}
</style>
