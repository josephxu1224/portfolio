# Joseph Xu Portfolio

Joseph Xu 的个人作品集网站，基于 React 与 Three.js 构建的 3D 交互式单页应用。

## 技术栈

- **React 19** + **Vite 7** — 前端框架与构建工具
- **TypeScript** — 类型配置已就绪（`allowJs` 模式，现有 JS/JSX 文件无缝共存，新代码可直接写 `.ts`/`.tsx`）
- **Three.js** + **@react-three/fiber 9** + **@react-three/drei 10** — 3D 场景渲染（首屏电脑模型、地球、技能球、星空粒子）
- **Tailwind CSS 4** — 样式（通过 `@tailwindcss/vite` 插件接入，主题配置在 `tailwind.config.cjs`）
- **Framer Motion 13** — 滚动与进场动画
- **react-parallax-tilt** — 卡片 3D 倾斜悬停效果

## 本地开发

**环境要求**：Node.js 与 npm

```bash
git clone <your-repo-url>/joseph-xu-resume.git
cd joseph-xu-resume
npm install
npm run dev
```

开发服务器默认运行在 [http://localhost:5173](http://localhost:5173)。

## 构建与预览

```bash
npm run build
npm run preview
```

## 联系方式

- 手机：+86 13371603724
- 邮箱：josephxu1224@gmail.com
- 微信：xujoseph1224
- 地址：上海市浦东新区板泉路 1201 弄之 1-102 号东方吉苑

## 项目结构

```
src/
├── components/        # 页面区块组件（Hero、About、Experience、Works、Contact 等）
│   └── canvas/        # 3D 场景组件（Computers、Earth、Ball、Stars）
├── constants/         # 文案与数据配置（改内容不用动组件）
├── hoc/               # SectionWrapper 高阶组件（统一滚动动画与锚点）
├── utils/             # Framer Motion 动画变体
└── styles.js          # 公共样式常量
public/
├── desktop_pc/        # 电脑 glTF 模型
└── planet/            # 地球 glTF 模型
```

## 致谢

基于 [JavaScript Mastery 的 3D Portfolio 教程项目](https://github.com/adrianhajdin/project_3D_developer_portfolio) 改造，3D 模型来自 Sketchfab（许可信息见 `public/*/license.txt`）。
