<script setup>
import { ref } from 'vue';

const props = defineProps({
  task: {
    type: Object,
    default: () => ({
      id: null,
      title: '',
      questions: []
    })
  }
});

const emit = defineEmits(['close']);

const selectedOptions = ref({});

const questions = ref([
  {
    id: 1,
    title: '下列哪项不属于水果？',
    options: [
      { id: 'A', text: 'A. 香蕉' },
      { id: 'B', text: 'B. 橙子' },
      { id: 'C', text: 'C. 土豆' },
      { id: 'D', text: 'D. 葡萄' }
    ]
  },
  {
    id: 2,
    title: '某公司去年有员工830人，今年男员工人数比去年减少6%，女员工人数比去年增加5%，员工总数比去年增加3人。问今年男员工有多少人？',
    options: [
      { id: 'A', text: 'A. 329' },
      { id: 'B', text: 'B. 350' },
      { id: 'C', text: 'C. 371' },
      { id: 'D', text: 'D. 504' }
    ]
  }
]);

const selectOption = (questionId, optionId) => {
  selectedOptions.value = {
    ...selectedOptions.value,
    [questionId]: optionId
  };
};

const submitAnswers = () => {
  const allAnswered = questions.value.every(question => selectedOptions.value[question.id]);
  
  if (!allAnswered) {
    alert('请完成所有题目');
    return;
  }
  
  // 这里可以添加提交答案的逻辑
  console.log('提交的答案:', selectedOptions.value);
  
  // 关闭弹窗
  emit('close');
  
  // 显示提交成功提示
  alert('答案已提交！任务完成');
};

const closeModal = () => {
  emit('close');
};
</script>

<template>
  <div class="modal-overlay" @click.self="closeModal">
    <div class="modal-container">
      <div class="modal-header">
        <h3>完成任务：{{ task.title }}</h3>
        <button class="close-btn" @click="closeModal">&times;</button>
      </div>
      
      <div class="modal-content">
        <p class="task-description">请回答以下问题以完成任务：</p>
        
        <div v-for="question in questions" :key="question.id" class="question-container">
          <h4 class="question-title">{{ question.title }}</h4>
          <div class="options-list">
            <div 
              v-for="option in question.options" 
              :key="option.id"
              class="option-item"
              :class="{ 'selected': selectedOptions[question.id] === option.id }"
              @click="selectOption(question.id, option.id)"
            >
              {{ option.text }}
            </div>
          </div>
        </div>
      </div>
      
      <div class="modal-footer">
        <button class="btn btn-cancel" @click="closeModal">取消</button>
        <button class="btn btn-submit" @click="submitAnswers">提交答案</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-container {
  background: white;
  border-radius: 12px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  animation: modalFadeIn 0.3s ease-out;
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--text-secondary);
  line-height: 1;
  padding: 0;
  transition: color 0.2s;
}

.close-btn:hover {
  color: var(--text-primary);
}

.modal-content {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
}

.task-description {
  margin-top: 0;
  margin-bottom: 24px;
  color: var(--text-secondary);
  font-size: 15px;
}

.question-container {
  margin-bottom: 24px;
}

.question-title {
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 16px 0;
  color: var(--text-primary);
  line-height: 1.5;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-item {
  padding: 12px 16px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 15px;
  color: var(--text-primary);
  background-color: white;
}

.option-item:hover {
  background-color: var(--primary-color);
  border-color: var(--primary-dark);
}

.option-item.selected {
  background-color: var(--primary-color);
  border-color: var(--primary-dark);
  font-weight: 500;
  color: var(--text-primary);
  position: relative;
  padding-left: 40px;
}

.option-item.selected::before {
  content: '✓';
  position: absolute;
  left: 16px;
  font-weight: bold;
}

.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn {
  padding: 8px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid transparent;
}

.btn-cancel {
  background-color: #f5f5f5;
  color: var(--text-secondary);
  border-color: var(--border-color);
}

.btn-cancel:hover {
  background-color: #e0e0e0;
}

.btn-submit {
  background-color: var(--primary-dark);
  color: var(--text-primary);
}

.btn-submit:hover {
  background-color: #fbc02d;
  transform: translateY(-1px);
}

/* 响应式调整 */
@media (max-width: 576px) {
  .modal-container {
    max-height: 90vh;
    border-radius: 8px;
  }
  
  .modal-header, .modal-content, .modal-footer {
    padding: 16px;
  }
  
  .question-title {
    font-size: 15px;
    margin-bottom: 12px;
  }
  
  .option-item {
    padding: 10px 14px;
    font-size: 14px;
  }
  
  .option-item.selected {
    padding-left: 36px;
  }
  
  .btn {
    padding: 8px 16px;
    font-size: 13px;
  }
}
</style>
