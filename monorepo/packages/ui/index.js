// UI 组件库示例
export function Button({ text = 'Click me' }) {
  return `<button>${text}</button>`;
}

export function Card({ title, content }) {
  return `
    <div class="card">
      <h3>${title}</h3>
      <p>${content}</p>
    </div>
  `;
}
