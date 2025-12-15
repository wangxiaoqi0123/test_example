<template>
  <div class="kanban-board" @click="handleBoardClick">
    <div class="toolbar">
      <h1>可拖拽元素容器</h1>
      <div class="toolbar-actions">
        <div class="grid-presets" v-if="selectedItemId">
          <span class="preset-label">网格跨度:</span>
          <button 
            v-for="span in [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]" 
            :key="span"
            class="preset-btn"
            :class="{ 'active': getSelectedItemGridSpan() === span }"
            @click="setItemGridSpan(span)"
          >
            {{ span }}/10
          </button>
        </div>
        <div class="height-presets" v-if="selectedItemId">
          <span class="preset-label">高度:</span>
          <button 
            v-for="height in [100, 150, 200, 250, 300, 350, 400]" 
            :key="height"
            class="preset-btn"
            :class="{ 'active': getSelectedItemHeight() === height }"
            @click="setItemHeight(height)"
          >
            {{ height }}px
          </button>
        </div>
        <button class="add-btn" @click="openAddModal">
          <span class="plus-icon">+</span>
          添加元素
        </button>
      </div>
    </div>
    
    <div 
      ref="containerRef"
      class="drag-container"
    >
      <ResizableItem
        v-for="item in items" 
        :key="item.id"
        :item="item"
        :selected-id="selectedItemId"
        :data-item-id="item.id"
        @delete="deleteItem"
        @select="selectItem"
        @resize="handleResize"
      />
    </div>
    
    <AddItemModal 
      :is-visible="showAddModal"
      @close="closeAddModal"
      @add-item="handleAddItem"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import Sortable from 'sortablejs'
import AddItemModal from './AddItemModal.vue'
import ResizableItem from './ResizableItem.vue'
import { generateId } from '../data/mockData.js'

// 可拖拽元素数据
const items = ref([
  {
    id: '1',
    icon: '📝',
    title: '设计原型',
    description: '完成用户界面设计',
    gridSpan: 10, // 占用2个网格列
    height: 150,
    color: '#e3f2fd'
  },
  {
    id: '2',
    icon: '💻',
    title: '开发功能',
    description: '实现核心业务逻辑',
    gridSpan: 3, // 占用3个网格列
    height: 250,
    color: '#f3e5f5'
  },
  {
    id: '3',
    icon: '🔍',
    title: '需求分析',
    description: '分析用户需求',
    gridSpan: 2, // 占用2个网格列
    height: 150,
    color: '#e8f5e8'
  },
  {
    id: '4',
    icon: '⚡',
    title: '性能优化',
    description: '提升系统性能',
    gridSpan: 3, // 占用3个网格列
    height: 200,
    color: '#fff3e0'
  }
])

// DOM引用和状态
const containerRef = ref(null)
const showAddModal = ref(false)
const selectedItemId = ref(null)

// 颜色选项
const colors = ['#e3f2fd', '#f3e5f5', '#e8f5e8', '#fff3e0', '#fce4ec', '#e0f2f1', '#f9fbe7', '#fff8e1']

// 处理看板点击 - 取消选中
const handleBoardClick = (event) => {
  // 如果点击的是容器本身或工具栏，取消选中
  if (event.target === event.currentTarget || 
      event.target.closest('.toolbar') || 
      event.target.closest('.drag-container') === event.target) {
    selectedItemId.value = null
  }
}

// 选中元素
const selectItem = (itemId) => {
  selectedItemId.value = itemId
}

// 打开添加元素模态框
const openAddModal = () => {
  showAddModal.value = true
}

// 关闭添加元素模态框
const closeAddModal = () => {
  showAddModal.value = false
}

// 处理添加元素
const handleAddItem = (itemData) => {
  const newItem = {
    id: generateId(),
    icon: itemData.icon,
    title: itemData.title,
    description: itemData.description,
    gridSpan: 2, // 默认占用2个网格列
    height: 150,
    color: colors[Math.floor(Math.random() * colors.length)]
  }
  items.value.push(newItem)
}

// 初始化 SortableJS
onMounted(() => {
  nextTick(() => {
    if (containerRef.value) {
      new Sortable(containerRef.value, {
        animation: 150,
        ghostClass: 'ghost',
        chosenClass: 'chosen',
        dragClass: 'drag',
        handle: '.drag-handle',
        onStart: () => {
          // 拖拽开始时取消选中状态
          selectedItemId.value = null
        },
        onEnd: (evt) => {
          const { oldIndex, newIndex } = evt
          if (oldIndex !== newIndex) {
            const [movedItem] = items.value.splice(oldIndex, 1)
            items.value.splice(newIndex, 0, movedItem)
          }
        }
      })
    }
  })
})

// 删除元素
const deleteItem = (itemId) => {
  const index = items.value.findIndex(item => item.id === itemId)
  if (index > -1) {
    items.value.splice(index, 1)
    // 如果删除的是当前选中的元素，取消选中
    if (selectedItemId.value === itemId) {
      selectedItemId.value = null
    }
  }
}

// 处理调整大小
const handleResize = (resizeData) => {
  const item = items.value.find(item => item.id === resizeData.id)
  if (item) {
    item.gridSpan = resizeData.gridSpan
    item.height = resizeData.height
  }
}

// 设置元素网格跨度
const setItemGridSpan = (gridSpan) => {
  if (selectedItemId.value) {
    const item = items.value.find(item => item.id === selectedItemId.value)
    if (item) {
      item.gridSpan = gridSpan
    }
  }
}

// 获取选中元素的网格跨度
const getSelectedItemGridSpan = () => {
  if (selectedItemId.value) {
    const item = items.value.find(item => item.id === selectedItemId.value)
    return item ? item.gridSpan : 0
  }
  return 0
}

// 设置元素高度
const setItemHeight = (height) => {
  if (selectedItemId.value) {
    const item = items.value.find(item => item.id === selectedItemId.value)
    if (item) {
      item.height = height
    }
  }
}

// 获取选中元素的高度
const getSelectedItemHeight = () => {
  if (selectedItemId.value) {
    const item = items.value.find(item => item.id === selectedItemId.value)
    return item ? item.height : 0
  }
  return 0
}
</script>

<style scoped>
.kanban-board {
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  flex-wrap: wrap;
  gap: 20px;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.grid-presets,
.height-presets {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  padding: 8px 12px;
  border-radius: 8px;
  backdrop-filter: blur(10px);
}

.preset-label {
  color: white;
  font-size: 14px;
  font-weight: 600;
  margin-right: 4px;
}

.preset-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.preset-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-1px);
}

.preset-btn.active {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.toolbar h1 {
  color: white;
  font-size: 2.5rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  margin: 0;
}

.add-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  backdrop-filter: blur(10px);
}

.add-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.plus-icon {
  font-size: 18px;
  font-weight: bold;
}

.drag-container {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 20px;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  min-height: 500px;
  box-sizing: border-box;
  position: relative;
}

/* 网格线显示（可选，用于调试） */
.drag-container::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 20px;
  right: 20px;
  bottom: 20px;
  background-image: 
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent calc(10% - 1px),
      rgba(255, 255, 255, 0.1) calc(10% - 1px),
      rgba(255, 255, 255, 0.1) 10%
    );
  pointer-events: none;
  z-index: 0;
}

/* SortableJS 拖拽样式 */
.drag-container :deep(.ghost) {
  opacity: 0.5;
  transform: rotate(5deg);
}

.drag-container :deep(.chosen) {
  transform: rotate(2deg) scale(1.05);
  box-shadow: 0 8px 30px rgba(0,0,0,0.2);
  z-index: 1000;
}

.drag-container :deep(.drag) {
  transform: rotate(5deg);
  opacity: 0.8;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .toolbar {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
  
  .toolbar h1 {
    font-size: 2rem;
  }
  
  .drag-container {
    padding: 15px;
    gap: 15px;
  }
}
</style>