# jsxu-portfolio

Joseph Xu 的个人项目 monorepo，基于 pnpm workspaces 管理。

## 项目列表

| 项目 | 说明 | 技术栈 |
|---|---|---|
| [joseph-xu-resume](joseph-xu-resume/) | 3D 交互式个人简历 / 作品集网站 | React 19 · Vite · Three.js (R3F) · Tailwind CSS 4 · TypeScript |

## 环境要求

- Node.js >= 20
- pnpm >= 9

## 快速开始

在**仓库根目录**执行：

```bash
pnpm install
```

启动简历站点的开发服务器：

```bash
pnpm dev
```

构建与本地预览：

```bash
pnpm build
pnpm preview
```

构建所有工作区项目：

```bash
pnpm build:all
```

## 目录结构

```
jsxu-portfolio/
├── package.json          # 根配置：统一脚本
├── pnpm-workspace.yaml   # 工作区声明
├── joseph-xu-resume/     # 简历 / 作品集站点（工作区之一）
└── ...                   # 未来的新项目在此平级新增，并加入 pnpm-workspace.yaml
```

## 新增项目

1. 在根目录下创建新项目目录（含自己的 `package.json`）
2. 把目录名加入 `pnpm-workspace.yaml` 的 `packages` 列表
3. 根目录重新执行 `pnpm install`
