---
title: TailwindCSS 的工程化实践
date: 2026-06-28
tags: [Tailwind, CSS, 前端工程化]
category: CSS
summary: >
  TailwindCSS 的原子化思路让样式与组件紧密耦合，也带来了如何组织、复用样式的新问题。本文分享一些在真实项目里的工程化实践。
cover: 🎨
---

## 为什么选择 Tailwind

Tailwind 不是组件库，而是一套「**原子化 CSS**」工具集。它的好处在于：

- 不用起类名，不再纠结 BEM 命名。
- 样式与结构同处一处，改动不破坏其他页面。
- **按需生成**：最终产物只包含用到的类，体积小。

## 配置驱动的设计

通过 `tailwind.config.js` 集中定义主题：

```js
export default {
  darkMode: 'class',
  theme: {
    extend: {
      colors: { accent: '#3b82f6' },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
};
```

然后在任意地方用 `text-accent`、`font-sans` 就能引用。

## 暗色模式

Tailwind 的 `dark:` 前缀配合 `class` 策略，让暗色模式只需切换一个类名：

```html
<html class="dark">
  <div class="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    内容
  </div>
</html>
```

在 React 里，读取 `localStorage` 与系统偏好即可决定是否加 `dark` 类。

## 一些原则

- **避免过早抽象**：先重复几遍 utility，等模式清晰了再抽组件。
- **用 `@layer` 扩展**：自定义类用 `@layer components { ... }` 包裹，确保优先级正确。
- **关注可访问性**：`focus:`、`motion-safe:` 等前缀帮你写出更稳健的交互。

> Tailwind 不是「写更少的 CSS」，而是「**让样式随组件一起演进**」。把它当成设计系统的载体，会越用越顺手。
