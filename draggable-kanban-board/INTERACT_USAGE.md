# Interact.js 实现说明

## 技术架构

### 使用 Interact.js 替代 SortableJS
- **拖拽功能**: 使用 `interact().draggable()` 实现元素拖拽
- **调整大小**: 使用 `interact().resizable()` 实现8方向调整大小
- **绝对定位**: 元素使用绝对定位，可以自由放置在容器内任意位置

## 核心功能

### 🎯 拖拽移动
```javascript
interact(element).draggable({
  listeners: {
    move(event) {
      // 更新元素位置
      position.x += event.dx
      position.y += event.dy
    }
  },
  modifiers: [
    // 限制在父容器内
    interact.modifiers.restrictRect({
      restriction: 'parent'
    })
  ]
})
```

### 📏 调整大小
```javascript
interact(element).resizable({
  edges: {
    top: '.resize-n, .resize-nw, .resize-ne',
    left: '.resize-w, .resize-nw, .resize-sw',
    bottom: '.resize-s, .resize-sw, .resize-se',
    right: '.resize-e, .resize-ne, .resize-se'
  },
  modifiers: [
    // 设置最小尺寸
    interact.modifiers.restrictSize({
      min: { width: 100, height: 80 }
    })
  ]
})
```

## 组件设计

### ResizableItem.vue
- **绝对定位**: 使用 `position: absolute` 和 `transform` 定位
- **8个调整控制点**: 支持所有方向的调整大小
- **智能拖拽**: 只有点击拖拽手柄才能拖拽移动
- **选中状态**: 点击选中显示调整控制点

### KanbanBoard.vue
- **容器管理**: 提供固定大小的拖拽容器
- **位置计算**: 自动为新元素计算合适的初始位置
- **状态同步**: 实时同步元素的位置和尺寸数据

## 优势对比

### Interact.js vs SortableJS

| 特性 | Interact.js | SortableJS |
|------|-------------|------------|
| 拖拽方式 | 自由拖拽到任意位置 | 列表项排序 |
| 调整大小 | 原生支持8方向调整 | 不支持 |
| 定位方式 | 绝对定位 | 相对定位/Flex |
| 自由度 | 高 | 低 |
| 复杂度 | 中等 | 简单 |

## 使用体验

### 操作方式
1. **选中元素**: 点击元素显示蓝色边框和调整控制点
2. **拖拽移动**: 点击元素头部（图标区域）拖拽到新位置
3. **调整大小**: 拖拽8个控制点调整宽度和高度
4. **取消选中**: 点击空白区域取消选中状态

### 交互细节
- **拖拽手柄**: 只有点击 `.drag-handle` 区域才能拖拽
- **边界限制**: 元素不能拖拽到容器外部
- **最小尺寸**: 宽度最小100px，高度最小80px
- **实时反馈**: 拖拽和调整大小时实时更新视觉效果

## 自定义配置

### 修改拖拽限制
```javascript
modifiers: [
  interact.modifiers.restrictRect({
    restriction: 'parent', // 限制在父容器内
    elementRect: { top: 0, left: 0, bottom: 1, right: 1 }
  })
]
```

### 修改最小尺寸
```javascript
modifiers: [
  interact.modifiers.restrictSize({
    min: { width: 150, height: 100 }, // 自定义最小尺寸
    max: { width: 500, height: 400 }  // 可选：最大尺寸
  })
]
```

### 添加网格对齐
```javascript
modifiers: [
  interact.modifiers.snap({
    targets: [
      interact.snappers.grid({ x: 20, y: 20 }) // 20px网格对齐
    ],
    range: Infinity,
    relativePoints: [{ x: 0, y: 0 }]
  })
]
```

## 性能优化

### 事件处理
- 使用 `touch-action: none` 优化触摸设备体验
- 合理使用 `event.preventDefault()` 和 `event.stopPropagation()`
- 在组件销毁时正确清理 interact 实例

### 内存管理
```javascript
onUnmounted(() => {
  if (itemRef.value) {
    interact(itemRef.value).unset() // 清理实例
  }
})
```

## 扩展功能

### 可能的增强
1. **网格对齐**: 添加网格对齐功能
2. **多选操作**: 支持选中多个元素同时操作
3. **撤销重做**: 实现操作历史记录
4. **键盘快捷键**: 支持方向键微调位置
5. **自动布局**: 提供自动排列功能
6. **碰撞检测**: 防止元素重叠
7. **导出导入**: 保存和加载布局配置