---
title: React 18 并发渲染浅析
date: 2026-07-05
tags: [React, JavaScript]
category: React
summary: >
  React 18 引入的并发特性让 UI 渲染可以被打断、恢复甚至放弃。本文用通俗的方式聊聊 concurrent rendering 到底解决了什么问题。
cover: ⚛️
---

## 从同步到并发

在 React 17 及以前，渲染是一次性、同步的过程：一旦开始渲染一整棵树，中途就无法停下。如果这棵树很大，主线程就会被长时间占用，用户输入、动画都会卡顿。

React 18 的 **并发渲染（Concurrent Rendering）** 把这个过程变成「可中断」的：

- 渲染可以被**打断**，去处理更高优先级的任务（比如用户输入）。
- 同一个更新可以被**复用**，避免重复计算。
- 旧的渲染结果可以**丢弃**，不会阻塞屏幕。

## 三个关键 API

```jsx
// 1. startTransition：把状态更新标记为「非紧急」
import { startTransition } from 'react';

function handleSearch(value) {
  // 输入框立即更新（高优先级）
  setInputValue(value);
  // 列表过滤可延后（低优先级）
  startTransition(() => {
    setResults(filter(value));
  });
}
```

```jsx
// 2. useDeferredValue：延迟某个值的传递
const deferredQuery = useDeferredValue(query);
// 用 deferredQuery 渲染昂贵的列表
```

```jsx
// 3. Suspense：声明式地等待异步数据
<Suspense fallback={<Spinner />}>
  <Comments postId={id} />
</Suspense>
```

## 注意事项

并发模式下，渲染可能**多次**、**可被打断**，因此：

1. render 函数必须是**纯函数**，不能有副作用。
2. 调用顺序、依赖顺序不能假设成「一次完成」。
3. 用 `useEffect` 处理副作用，而不是在渲染中直接修改。

> 拥抱并发模式后，UI 在重负载场景下也能保持流畅。这对博客、后台管理这类「列表 + 筛选」的场景特别友好。
