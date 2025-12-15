# 混合实现说明 - SortableJS + Interact.js

## 技术架构

### 双库协作
- **SortableJS**: 负责元素的拖拽排序功能
- **Interact.js**: 负责元素的调整大小功能
- **Vue 3**: 组件化管理和状态同步

## 功能分工

### 🚀 SortableJS - 拖拽排序
```javascript
new Sortable(container, {
  animation: 150,
  handle: '.drag-handle',  // 指定拖拽手柄
  onEnd: (evt) => {
    // 更新数组顺序
    const [movedItem] = items.splice(oldIndex, 1)
    items.splice(newIndex, 0, movedItem)
  }
})
```

**特点:**
- 自动处理元素重新排列
- 流畅的拖拽动画
- 支持 Flex 布局
- 智能的占位符显示

### 📏 Interact.js - 调整大小
```javascript
interact(element).resizable({
  edges: {
    top: '.resize-n, .resize-nw, .resize-ne',
    left: '.resize-w, .resize-nw, .resize-sw',
    bottom: '.resize-s, .resize-sw, .resize-se',
    right: '.resize-e, .resize-ne, .resize-se'
  },
  modifiers: [
    interact.modifiers.restrictSize({
      min: { width: 100, height: 80 }
    })
  ]
})
```

**特点:**
- 8个方向的调整控制点
- 最小尺寸限制
- 实时尺寸反馈
- 只在选中时显示控制点

## 组件设计

### KanbanBoard.vue (主容器)
- **布局**: 使用 Flex 布局排列元素
- **拖拽**: 初始化 SortableJS 实例
- **状态**: 管理选中状态和元素数据
- **事件**: 处理排序和调整大小事件

### ResizableItem.vue (可调整大小元素)
- **调整大小**: 初始化 Interact.js 调整大小功能
- **选中状态**: 控制调整控制点的显示/隐藏
- **拖拽手柄**: 提供 `.drag-handle` 类给 SortableJS

## 交互逻辑

### 操作优先级
1. **点击选中**: 点击元素显示调整控制点
2. **拖拽排序**: 点击并拖拽 `.drag-handle` 区域
3. **调整大小**: 拖拽调整控制点
4. **取消选中**: 点击空白区域或开始拖拽

### 冲突处理
- **拖拽开始时**: 自动取消选中状态，隐藏调整控制点
- **调整大小时**: 阻止 SortableJS 的拖拽行为
- **手柄区域**: 只有 `.drag-handle` 区域响应拖拽排序

## 优势分析

### 相比纯 SortableJS
| 功能 | SortableJS | 混合方案 |
|------|------------|----------|
| 拖拽排序 | ✅ 原生支持 | ✅ 原生支持 |
| 调整大小 | ❌ 不支持 | ✅ Interact.js |
| 布局方式 | ✅ Flex/Grid | ✅ Flex/Grid |
| 动画效果 | ✅ 流畅 | ✅ 流畅 |

### 相比纯 Interact.js
| 功能 | Interact.js | 混合方案 |
|------|-------------|----------|
| 自由拖拽 | ✅ 绝对定位 | ❌ 受限于布局 |
| 调整大小 | ✅ 原生支持 | ✅ 原生支持 |
| 自动排列 | ❌ 需手动实现 | ✅ SortableJS |
| 占位符 | ❌ 需手动实现 | ✅ SortableJS |

## 使用体验

### 操作流程
1. **浏览元素**: 元素按 Flex 布局自动排列
2. **选中元素**: 点击元素显示蓝色边框和8个调整控制点
3. **调整大小**: 拖拽任意控制点调整宽度和高度
4. **拖拽排序**: 点击元素头部拖拽到新位置，其他元素自动重排
5. **取消选中**: 点击空白区域或开始拖拽操作

### 视觉反馈
- **选中状态**: 蓝色边框 + 阴影效果
- **拖拽中**: 元素旋转 + 透明度变化
- **占位符**: SortableJS 自动显示插入位置
- **调整大小**: 实时更新元素尺寸

## 配置选项

### SortableJS 配置
```javascript
{
  animation: 150,           // 动画时长
  ghostClass: 'ghost',      // 拖拽时的样式类
  chosenClass: 'chosen',    // 选中时的样式类
  dragClass: 'drag',        // 拖拽中的样式类
  handle: '.drag-handle',   // 拖拽手柄选择器
  disabled: false           // 是否禁用拖拽
}
```

### Interact.js 配置
```javascript
{
  edges: {
    top: '.resize-n, .resize-nw, .resize-ne',
    left: '.resize-w, .resize-nw, .resize-sw',
    bottom: '.resize-s, .resize-sw, .resize-se',
    right: '.resize-e, .resize-ne, .resize-se'
  },
  modifiers: [
    interact.modifiers.restrictSize({
      min: { width: 100, height: 80 },
      max: { width: 500, height: 400 }
    })
  ]
}
```

## 扩展功能

### 可能的增强
1. **批量操作**: 支持多选元素同时调整大小
2. **网格对齐**: 添加网格对齐功能
3. **比例锁定**: 按住 Shift 键等比例调整大小
4. **键盘操作**: 支持方向键微调和 Delete 删除
5. **撤销重做**: 实现操作历史记录
6. **模板保存**: 保存和加载布局配置
7. **导出功能**: 导出为图片或配置文件

### 性能优化
- 使用 `requestAnimationFrame` 优化调整大小的性能
- 合理使用 `v-show` 和 `v-if` 控制调整控制点
- 在拖拽时暂停不必要的响应式更新

## 最佳实践

### 开发建议
1. **明确职责**: SortableJS 只管排序，Interact.js 只管调整大小
2. **事件隔离**: 避免两个库的事件冲突
3. **状态同步**: 及时同步 Vue 组件状态
4. **性能考虑**: 大量元素时考虑虚拟滚动
5. **用户体验**: 提供清晰的视觉反馈和操作提示