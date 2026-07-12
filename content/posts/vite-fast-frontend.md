---
title: 用 Vite 搭建极速前端项目
date: 2026-07-10
tags: [Vite, 前端工程化, React]
category: 前端工程化
summary: >
  Vite 凭借原生 ES 模块与按需编译，带来了近乎瞬时的冷启动体验。本文梳理它的工作原理，以及如何用它搭建一个现代前端项目。
cover: 🚀
---

## 为什么是 Vite

传统构建工具（如基于打包的 Webpack）在项目变大后会越来越慢，因为它们要把所有模块先打包成一个 bundle 才能启动开发服务器。Vite 则利用浏览器原生支持的 **ES Modules**：

- **冷启动极快**：开发服务器按需编译，只有被请求的文件才会被处理。
- **HMR 即时**：热更新只替换改动的模块，不刷新整页。
- **预构建优化**：用 esbuild 把 CJS/UMD 依赖转成 ESM，速度比打包工具快一个数量级。

## 快速开始

创建一个 React 项目只需要几条命令：

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

接着加上 TailwindCSS，就能开始写样式了。整个项目的目录结构通常长这样：

```
my-app/
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    └── components/
```

## 生产构建

Vite 的生产构建基于 **Rollup**，输出高度优化的静态资源，支持代码分割、懒加载与压缩。配合 `vite preview` 可以本地预览构建产物。

> 小贴士：用 `import.meta.glob` 可以批量导入模块，非常适合做博客这类「扫描目录加载文章」的场景。

至此，一个现代化的前端项目骨架就搭好了。下一步可以接入路由、状态管理与 Markdown 内容。
