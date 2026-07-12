---
title: Markdown 写作的最佳实践
date: 2026-06-20
tags: [Markdown, 写作]
category: 写作
summary: >
  Markdown 让写作者专注于内容本身。但要让文档既好看又好维护，仍有一些值得遵守的约定。
cover: ✍️
---

## 保持一致的层级

- 一篇文章只用一个 `#`（H1）做标题，正文从 `##` 开始。
- 层级不要跳跃，比如 `##` 后面直接跟 `####` 会显得突兀。

## 善用列表与引用

```markdown
- 用无序列表表达并列项
- 用有序列表表达步骤

> 引用块用来强调观点或摘录原文。
```

## 代码块要标语言

```js
const greeting = (name) => `Hello, ${name}!`;
console.log(greeting('World'));
```

标注语言能让语法高亮器正确上色，阅读体验好很多。

## frontmatter

在文件顶部用 YAML frontmatter 记录元数据：

```yaml
---
title: 文章标题
date: 2026-06-20
tags: [Markdown, 写作]
category: 写作
summary: 一句话摘要
---
```

这样静态站点生成器就能解析出标题、日期、标签，自动生成列表页和标签页。

## 结语

工具是为内容服务的。**先把内容写好，再谈样式**——这大概是 Markdown 写作最重要的一条原则。
