# jsxu-portfolio

Joseph Xu 的个人项目 monorepo，基于 npm workspaces 管理。

## 项目列表

| 项目 | 说明 | 技术栈 |
|---|---|---|
| [joseph-xu-resume](joseph-xu-resume/) | 3D 交互式个人简历 / 作品集网站 | React 19 · Vite · Three.js (R3F) · Tailwind CSS 4 · TypeScript |

## 环境要求

- Node.js >= 20
- npm >= 10（自带 workspaces 支持）

## 快速开始

在**仓库根目录**执行（依赖统一安装、提升到根 `node_modules`）：

```bash
npm install
```

启动简历站点的开发服务器：

```bash
npm run dev
```

构建与本地预览：

```bash
npm run build
npm run preview
```

构建所有工作区项目：

```bash
npm run build:all
```

## 目录结构

```
jsxu-portfolio/
├── package.json          # 根配置：workspaces 与统一脚本
├── .npmrc                # legacy-peer-deps（个别旧依赖尚未声明 React 19 peer 支持）
├── joseph-xu-resume/     # 简历 / 作品集站点（工作区之一）
└── ...                   # 未来的新项目在此平级新增，并加入 workspaces
```

## 新增项目

1. 在根目录下创建新项目目录（含自己的 `package.json`）
2. 把目录名加入根 `package.json` 的 `workspaces` 数组
3. 根目录重新执行 `npm install`
