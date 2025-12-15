<template>
  <div v-if="isVisible" class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>添加新元素</h3>
        <button class="close-btn" @click="closeModal">×</button>
      </div>
      <form @submit.prevent="addItem" class="modal-form">
        <div class="form-group">
          <label>图标</label>
          <div class="icon-selector">
            <button 
              v-for="icon in availableIcons" 
              :key="icon"
              type="button"
              class="icon-option"
              :class="{ active: selectedIcon === icon }"
              @click="selectedIcon = icon"
            >
              {{ icon }}
            </button>
          </div>
        </div>
        <div class="form-group">
          <label>标题</label>
          <input 
            v-model="title" 
            type="text" 
            placeholder="输入元素标题"
            required
          />
        </div>
        <div class="form-group">
          <label>描述</label>
          <textarea 
            v-model="description" 
            placeholder="输入元素描述"
            rows="3"
          ></textarea>
        </div>
        <div class="form-actions">
          <button type="button" class="btn-cancel" @click="closeModal">取消</button>
          <button type="submit" class="btn-submit">添加</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { availableIcons } from '../data/mockData.js'

const props = defineProps({
  isVisible: Boolean
})

const emit = defineEmits(['close', 'add-item'])
const selectedIcon = ref('📝')
const title = ref('')
const description = ref('')

const closeModal = () => {
  emit('close')
  resetForm()
}

const addItem = () => {
  if (title.value.trim()) {
    emit('add-item', {
      icon: selectedIcon.value,
      title: title.value.trim(),
      description: description.value.trim()
    })
    closeModal()
  }
}

const resetForm = () => {
  selectedIcon.value = '📝'
  title.value = ''
  description.value = ''
}

watch(() => props.isVisible, (newVal) => {
  if (newVal) {
    resetForm()
  }
})
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #eee;
}

.modal-header h3 {
  margin: 0;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s;
}

.close-btn:hover {
  background: #f5f5f5;
  color: #333;
}

.modal-form {
  padding: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
}

.icon-selector {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  margin-bottom: 10px;
}

.icon-option {
  background: #f8f9fa;
  border: 2px solid transparent;
  border-radius: 8px;
  padding: 12px;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.2s;
}

.icon-option:hover {
  background: #e9ecef;
}

.icon-option.active {
  border-color: #667eea;
  background: #667eea;
  color: white;
}

input, textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s;
}

input:focus, textarea:focus {
  outline: none;
  border-color: #667eea;
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 30px;
}

.btn-cancel, .btn-submit {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-cancel {
  background: #f8f9fa;
  color: #6c757d;
}

.btn-cancel:hover {
  background: #e9ecef;
}

.btn-submit {
  background: #667eea;
  color: white;
}

.btn-submit:hover {
  background: #5a6fd8;
}
</style>