# 个人博客

一个用 **Vite + React + TypeScript + TailwindCSS** 搭建的个人博客，文章以 Markdown 编写。

## 功能

- 📝 Markdown 写作，支持 GFM（表格、任务列表等）与代码高亮
- 🏠 首页文章列表 + 关键词搜索
- 🏷️ 标签 / 分类筛选
- 🌙 暗色模式切换（记忆偏好，首屏无闪烁）
- 📰 RSS 2.0 订阅源（构建时自动生成）
- ⚡ 文章详情页懒加载，首屏体积小
- 📱 响应式布局
- 🔒 全量 TypeScript，`tsc --noEmit` 类型检查

## 快速开始

```bash
npm install        # 安装依赖
npm run dev        # 启动开发服务器 http://localhost:5173
npm run build      # 类型检查 + 生成 RSS + 生产构建到 dist/
npm run preview    # 本地预览构建产物
npm run typecheck  # 仅运行类型检查
npm run rss        # 仅重新生成 RSS
```

## 写一篇文章

在 `content/posts/` 下新建一个 `.md` 文件，文件顶部使用 YAML frontmatter：

```markdown
---
title: 文章标题
date: 2026-07-12
tags: [标签1, 标签2]
category: 分类名
summary: 一句话摘要，会显示在列表页和 RSS 里
cover: 🚀            # 可选，列表卡片左侧的 emoji
---

正文从这里开始，使用标准 Markdown 语法。

## 二级标题

```js
console.log('代码块会自动高亮');
```
```

文件名即文章的 URL（`/post/文件名`），建议用英文短横线连接，如 `my-first-post.md`。
新增文件后无需任何额外操作，开发服务器会自动识别。

> frontmatter 解析器只支持一个 YAML 子集：简单标量、内联数组 `[a, b]`、
> 块数组（`- a`）、折叠标量 `>`。如果需要更复杂的字段，可改用
> `gray-matter`（已安装在依赖中，RSS 脚本即使用它）。

## 目录结构

```
blog/
├── content/posts/         # Markdown 文章源文件
├── public/
│   ├── favicon.svg
│   └── rss.xml            # 构建时生成
├── scripts/
│   ├── generate-rss.mjs   # RSS 生成脚本（Node 端，用 gray-matter）
│   └── build.mjs          # 构建脚本：先生成 RSS 再 vite build
├── src/
│   ├── components/        # Navbar / Footer / PostCard / TagCloud
│   ├── context/           # ThemeContext：全局主题状态（Provider + useTheme）
│   ├── lib/
│   │   ├── posts.ts       # 运行时加载并解析所有文章
│   │   ├── frontmatter.ts # 轻量 frontmatter 解析器
│   │   └── types.ts       # Post / CountedItem 等类型定义
│   ├── pages/             # Home / PostDetail / Tags / Category / About / NotFound
│   ├── App.tsx            # 路由（BrowserRouter）+ ThemeProvider 包裹
│   ├── main.tsx           # 入口
│   ├── index.css          # Tailwind + 文章排版样式
│   └── vite-env.d.ts      # Vite 客户端类型声明
├── site.config.ts         # 站点配置（标题、描述、URL、作者）
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## 定制

- **站点信息**：编辑 `site.config.ts`（标题、描述、作者、部署 URL）。
- **主题色**：编辑 `tailwind.config.js` 里的 `colors.accent`。
- **关于页**：编辑 `src/pages/About.tsx`。
- **字体**：修改 `tailwind.config.js` 的 `fontFamily`。

## 部署

本项目使用 **BrowserRouter（history 路由）**，URL 不带 `#`，更干净。
代价是：直接访问子路由（如 `/post/xxx`）或刷新页面时，需要服务器把
所有非静态资源请求 fallback 到 `index.html`，否则会 404。

- **Vercel**：自动识别 SPA，无需额外配置。构建命令 `npm run build`，输出目录 `dist`。
- **Netlify**：在 `public/` 下加一个 `_redirects` 文件，内容 `/*  /index.html  200`。
- **Nginx**：
  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```
- **GitHub Pages**：原生不支持 SPA fallback，需用 `404.html` trick——
  把 `index.html` 复制一份为 `404.html` 一并部署，GitHub Pages 在找不到
  路径时会返回它，前端再接管路由。部署到子路径（如 `user.github.io/blog`）
  时还需把 `vite.config.ts` 的 `base` 设为 `'/blog/'`，并用 `<BrowserRouter basename="/blog">`。

> 部署前记得把 `site.config.ts` 里的 `url` 改成实际域名，RSS 里的链接才会正确。

