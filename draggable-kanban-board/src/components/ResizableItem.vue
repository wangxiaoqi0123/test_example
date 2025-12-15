<template>
  <div 
    ref="itemRef"
    class="resizable-item"
    :class="{ 'selected': isSelected, 'colliding': isColliding }"
    :style="{ 
      gridColumn: `span ${item.gridSpan}`,
      height: item.height + 'px',
      backgroundColor: item.color
    }"
    @click="handleClick"
    :data-item-id="item.id"
  >
    <div class="item-header drag-handle">
      <div class="item-icon">{{ item.icon }}</div>
      <button class="delete-btn" @click.stop="$emit('delete', item.id)">×</button>
    </div>
    
    <div class="item-content">
      <h4>{{ item.title }}</h4>
      <p>{{ item.description }}</p>
    </div>
    
    <!-- 调整大小的控制点 - 只在选中时显示 -->
    <div v-if="isSelected" class="resize-handles">
      <div class="resize-handle resize-nw" data-resize="nw"></div>
      <div class="resize-handle resize-n" data-resize="n"></div>
      <div class="resize-handle resize-ne" data-resize="ne"></div>
      <div class="resize-handle resize-w" data-resize="w"></div>
      <div class="resize-handle resize-e" data-resize="e"></div>
      <div class="resize-handle resize-sw" data-resize="sw"></div>
      <div class="resize-handle resize-s" data-resize="s"></div>
      <div class="resize-handle resize-se" data-resize="se"></div>
      
      <!-- 网格跨度提示 -->
      <div class="grid-indicator" :class="{ 'resizing': isResizing }">
        {{ isResizing ? tempGridSpan : item.gridSpan }}/10
        <span v-if="isResizing" class="step-hint">(网格列)</span>
      </div>
      
      <!-- 高度提示 -->
      <div class="height-indicator" :class="{ 'resizing': isResizing }">
        {{ isResizing ? tempHeight : item.height }}px
        <span v-if="isResizing" class="step-hint">(50px步进)</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import interact from 'interactjs'
// 移除百分比相关导入，改用网格计算

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  selectedId: {
    type: String,
    default: null
  }
})

const emit = defineEmits(['delete', 'select', 'resize'])

const itemRef = ref(null)
const isSelected = computed(() => props.selectedId === props.item.id)
const isColliding = ref(false)
const isResizing = ref(false)
const tempGridSpan = ref(0)
const tempHeight = ref(0)

// 处理点击选中
const handleClick = (event) => {
  event.stopPropagation()
  emit('select', props.item.id)
}

// 初始化 interact.js - 只处理调整大小
const initInteract = () => {
  if (!itemRef.value) return

  // 只启用调整大小功能
  interact(itemRef.value)
    .resizable({
      edges: {
        top: '.resize-n, .resize-nw, .resize-ne',
        left: '.resize-w, .resize-nw, .resize-sw',
        bottom: '.resize-s, .resize-sw, .resize-se',
        right: '.resize-e, .resize-ne, .resize-se'
      },
      listeners: {
        start(event) {
          emit('select', props.item.id)
          isResizing.value = true
          tempGridSpan.value = props.item.gridSpan
          tempHeight.value = props.item.height
        },
        move(event) {
          const { width, height } = event.rect
          
          // 获取父容器（网格容器）
          const container = itemRef.value.parentElement
          if (!container) return
          
          // 计算网格容器的可用宽度（减去padding和gap）
          const containerStyle = window.getComputedStyle(container)
          const containerWidth = container.clientWidth
          const paddingLeft = parseFloat(containerStyle.paddingLeft) || 0
          const paddingRight = parseFloat(containerStyle.paddingRight) || 0
          const gap = parseFloat(containerStyle.gap) || 20
          
          // 计算每个网格列的宽度
          const availableWidth = containerWidth - paddingLeft - paddingRight - (gap * 9) // 10列有9个gap
          const columnWidth = availableWidth / 10
          
          // 将像素宽度转换为网格跨度
          const rawGridSpan = Math.round((width + gap) / (columnWidth + gap))
          const gridSpan = Math.max(1, Math.min(10, rawGridSpan)) // 限制在1-10之间
          
          // 高度按50px步进对齐
          const rawHeight = Math.max(100, height) // 最小高度100px
          const heightStep = 50
          const newHeight = Math.round(rawHeight / heightStep) * heightStep
          
          // 更新临时网格跨度和高度用于显示
          tempGridSpan.value = gridSpan
          tempHeight.value = newHeight
          
          emit('resize', {
            id: props.item.id,
            gridSpan: gridSpan,
            height: newHeight
          })
        },
        end(event) {
          isResizing.value = false
        }
      },
      modifiers: [
        interact.modifiers.restrictSize({
          min: { width: 80, height: 100 } // 最小宽度对应1个网格列，最小高度100px
        }),
        // 网格对齐修饰符
        interact.modifiers.snapSize({
          targets: [
            (x, y) => {
              const container = itemRef.value?.parentElement
              if (!container) return { x, y }
              
              // 计算网格列宽（宽度对齐）
              const containerStyle = window.getComputedStyle(container)
              const containerWidth = container.clientWidth
              const paddingLeft = parseFloat(containerStyle.paddingLeft) || 0
              const paddingRight = parseFloat(containerStyle.paddingRight) || 0
              const gap = parseFloat(containerStyle.gap) || 20
              
              const availableWidth = containerWidth - paddingLeft - paddingRight - (gap * 9)
              const columnWidth = availableWidth / 10
              const stepWidth = columnWidth + gap
              
              // 高度按50px步进对齐
              const heightStep = 50
              
              return {
                x: Math.round(x / stepWidth) * stepWidth,
                y: Math.round(y / heightStep) * heightStep
              }
            }
          ]
        })
      ]
    })
}

// 销毁 interact.js 实例
const destroyInteract = () => {
  if (itemRef.value) {
    interact(itemRef.value).unset()
  }
}

// 监听选中状态变化，重新初始化 interact
watch(isSelected, (newVal) => {
  if (itemRef.value) {
    destroyInteract()
    initInteract()
  }
})

onMounted(() => {
  initInteract()
})

onUnmounted(() => {
  destroyInteract()
})
</script>

<style scoped>
.resizable-item {
  position: relative;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  border: 2px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(5px);
  overflow: hidden;
  cursor: pointer;
  touch-action: none;
  box-sizing: border-box;
  z-index: 1;
}

.resizable-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.15);
}

.resizable-item.selected {
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.3), 0 8px 30px rgba(0,0,0,0.15);
}

.resizable-item.colliding {
  border-color: #ff4757 !important;
  box-shadow: 0 0 0 2px rgba(255, 71, 87, 0.5), 0 8px 30px rgba(255, 71, 87, 0.2) !important;
  animation: shake 0.3s ease-in-out;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-2px); }
  75% { transform: translateX(2px); }
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.2);
}

.drag-handle {
  cursor: grab;
}

.drag-handle:active {
  cursor: grabbing;
}

.item-icon {
  font-size: 1.5rem;
}

.delete-btn {
  background: #ff4757;
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  transition: all 0.2s ease;
}

.delete-btn:hover {
  background: #ff3742;
  opacity: 1;
  transform: scale(1.1);
}

.item-content {
  padding: 16px;
}

.item-content h4 {
  margin: 0 0 8px 0;
  color: #333;
  font-size: 1rem;
  font-weight: 600;
}

.item-content p {
  margin: 0;
  color: #666;
  font-size: 0.85rem;
  line-height: 1.4;
}

/* 调整大小控制点 */
.resize-handles {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.resize-handle {
  position: absolute;
  background: #667eea;
  border: 2px solid white;
  border-radius: 50%;
  width: 10px;
  height: 10px;
  pointer-events: all;
  z-index: 10;
}

.resize-handle:hover {
  background: #5a6fd8;
  transform: scale(1.3);
}

/* 8个方向的控制点 */
.resize-nw {
  top: -5px;
  left: -5px;
  cursor: nw-resize;
}

.resize-n {
  top: -5px;
  left: 50%;
  transform: translateX(-50%);
  cursor: n-resize;
}

.resize-ne {
  top: -5px;
  right: -5px;
  cursor: ne-resize;
}

.resize-w {
  left: -5px;
  top: 50%;
  transform: translateY(-50%);
  cursor: w-resize;
}

.resize-e {
  right: -5px;
  top: 50%;
  transform: translateY(-50%);
  cursor: e-resize;
}

.resize-sw {
  bottom: -5px;
  left: -5px;
  cursor: sw-resize;
}

.resize-s {
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  cursor: s-resize;
}

.resize-se {
  bottom: -5px;
  right: -5px;
  cursor: se-resize;
}

.resize-handle:hover.resize-n,
.resize-handle:hover.resize-s {
  transform: translateX(-50%) scale(1.3);
}

.resize-handle:hover.resize-w,
.resize-handle:hover.resize-e {
  transform: translateY(-50%) scale(1.3);
}

.grid-indicator {
  position: absolute;
  top: -30px;
  left: 50%;
  transform: translateX(-50%);
  background: #667eea;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  z-index: 20;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  transition: all 0.2s ease;
}

.grid-indicator.resizing {
  background: #ff6b6b;
  transform: translateX(-50%) scale(1.1);
  box-shadow: 0 4px 16px rgba(255, 107, 107, 0.4);
}

.step-hint {
  font-size: 10px;
  opacity: 0.8;
  margin-left: 4px;
}

.height-indicator {
  position: absolute;
  top: -30px;
  right: 0;
  background: #52c41a;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  z-index: 20;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  transition: all 0.2s ease;
}

.height-indicator.resizing {
  background: #ff9500;
  transform: scale(1.1);
  box-shadow: 0 4px 16px rgba(255, 149, 0, 0.4);
}
</style>