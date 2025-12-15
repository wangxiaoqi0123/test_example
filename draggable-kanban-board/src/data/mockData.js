// 看板模拟数据
export const defaultColumns = [
  {
    id: 'todo',
    title: '待办',
    items: [
      { id: '1', icon: '📝', title: '设计原型', description: '完成用户界面设计' },
      { id: '2', icon: '💻', title: '开发功能', description: '实现核心业务逻辑' },
      { id: '3', icon: '🔍', title: '需求分析', description: '分析用户需求' }
    ]
  },
  {
    id: 'doing',
    title: '进行中',
    items: [
      { id: '4', icon: '⚡', title: '性能优化', description: '提升系统性能' },
      { id: '5', icon: '🎨', title: 'UI美化', description: '优化用户体验' }
    ]
  },
  {
    id: 'done',
    title: '已完成',
    items: [
      { id: '6', icon: '✅', title: '项目初始化', description: '搭建项目框架' },
      { id: '7', icon: '📚', title: '技术调研', description: '选择技术栈' }
    ]
  }
]

// 可用图标列表
export const availableIcons = [
  '📝', '💻', '🔍', '⚡', '🎨', '✅', '📚', '🚀', 
  '🎯', '💡', '🔧', '📊', '🎪', '🌟', '🔥', '💎'
]

// 生成唯一ID的工具函数
export const generateId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9)
}