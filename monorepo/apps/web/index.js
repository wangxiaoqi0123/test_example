// Web 应用示例 - 使用 monorepo 中的共享包
import { Button, Card } from '@monorepo/ui';
import { formatDate, debounce } from '@monorepo/utils';

console.log('🚀 Web 应用启动成功！\n');

// 使用 UI 组件
console.log('📦 使用 @monorepo/ui 包：');
console.log(Button({ text: '提交' }));
console.log(Card({ title: 'Monorepo 示例', content: '这是一个 pnpm workspace 示例项目' }));

// 使用工具函数
console.log('\n🛠️  使用 @monorepo/utils 包：');
console.log('当前日期：', formatDate(new Date()));

const debouncedLog = debounce(() => console.log('防抖函数执行'), 100);
debouncedLog();

console.log('\n✅ 所有包都正常工作！');
