# PNPM Monorepo 使用示例

这是一个完整的 pnpm monorepo 项目示例，展示了如何在一个代码仓库中管理多个相互依赖的包。

## 📁 项目结构

```
monorepo/
├── pnpm-workspace.yaml      # workspace 配置文件
├── package.json              # 根目录配置
├── apps/                     # 应用目录
│   └── web/                  # Web 应用
│       ├── package.json
│       └── index.js
└── packages/                 # 共享包目录
    ├── ui/                   # UI 组件库
    │   ├── package.json
    │   └── index.js
    └── utils/                # 工具函数库
        ├── package.json
        └── index.js
```

## 🚀 快速开始

### 1. 安装依赖

在根目录执行：

```bash
pnpm install
```

pnpm 会自动：
- 安装所有子包的依赖
- 创建 workspace 软链接
- 处理包之间的依赖关系

> 💡 **提示**：安装成功后会显示 `Scope: all 4 workspace projects`，表示识别到了所有 workspace 包

### 2. 运行项目

```bash
# 运行 web 应用
pnpm dev

# 或者使用 filter 指定包
pnpm --filter @monorepo/web dev
```

### 3. 查看效果

运行后会看到 web 应用成功引用了 `@monorepo/ui` 和 `@monorepo/utils` 包的功能。

## 📦 包说明

### @monorepo/web
Web 应用，依赖于 UI 组件库和工具函数库。

### @monorepo/ui
UI 组件库，提供可复用的 UI 组件。

### @monorepo/utils
工具函数库，提供通用的工具函数。

## 🔧 常用命令

### 安装依赖

```bash
# 在根目录安装所有依赖
pnpm install

# 为特定包添加依赖
pnpm --filter @monorepo/web add lodash

# 为所有包添加开发依赖
pnpm -w add -D typescript
```

### 运行命令

```bash
# 运行特定包的脚本
pnpm --filter @monorepo/web dev

# 在所有包中运行相同命令
pnpm -r run build

# 使用 -C 指定目录运行
pnpm -C apps/web dev
```

### 清理

```bash
# 清理所有 node_modules
pnpm clean
```

## ✅ 核心要点

### 1. 必须有 pnpm-workspace.yaml

```yaml
packages:
  - "packages/*"
  - "apps/*"
```

这个文件告诉 pnpm 哪些目录是 workspace 的一部分。

### 2. 使用 workspace:* 引用本地包

在 `apps/web/package.json` 中：

```json
{
  "dependencies": {
    "@monorepo/ui": "workspace:*",
    "@monorepo/utils": "workspace:*"
  }
}
```

- ✅ 使用 `workspace:*` - pnpm 专用，推荐方式
- ❌ 不要使用 `file:../packages/ui` - 容易出问题

### 3. 统一在根目录管理依赖

- ✅ 在根目录运行 `pnpm install`
- ❌ 不要进入子包单独安装依赖

### 4. 使用 filter 进行精确操作

```bash
# 只运行某个包
pnpm --filter @monorepo/web dev

# 运行某个包及其依赖
pnpm --filter @monorepo/web... dev

# 运行所有包
pnpm -r run build
```

### 5. 包名建议使用 scope

使用 `@monorepo/ui` 而不是 `ui`，避免与 npm 上的包名冲突。

## 🎯 工作流程

### 添加新包

1. 在 `packages/` 或 `apps/` 下创建新目录
2. 创建 `package.json`，设置包名（如 `@monorepo/new-package`）
3. 在根目录运行 `pnpm install`

### 包之间互相引用

1. 在需要引用的包的 `package.json` 中添加依赖：
   ```json
   {
     "dependencies": {
       "@monorepo/ui": "workspace:*"
     }
   }
   ```

2. 运行 `pnpm install`

3. 在代码中直接 import：
   ```javascript
   import { Button } from '@monorepo/ui';
   ```

### 发布包

```bash
# 构建所有包
pnpm -r run build

# 发布（workspace:* 会自动转换为实际版本号）
pnpm -r publish
```

## 💡 优势

1. **依赖共享**：相同的依赖只安装一次，节省磁盘空间
2. **本地开发**：无需 npm link，修改立即生效
3. **统一管理**：一个命令管理所有包的依赖
4. **类型安全**：TypeScript 可以跨包进行类型检查
5. **原子提交**：多个包的改动可以在一个 commit 中完成

## 📚 更多资源

- [pnpm workspace 官方文档](https://pnpm.io/workspaces)
- [pnpm CLI 文档](https://pnpm.io/cli/add)
- [Monorepo 最佳实践](https://monorepo.tools/)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

ISC
