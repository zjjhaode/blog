// 博客核心数据类型

/** 一篇解析后的文章 */
export interface Post {
  /** URL slug，取自文件名 */
  slug: string;
  title: string;
  /** 文章日期对象 */
  date: Date;
  /** 格式化后的日期字符串，如 2026-07-10 */
  dateLabel: string;
  /** 日期时间戳，用于排序 */
  timestamp: number;
  tags: string[];
  category: string;
  summary: string;
  /** 列表卡片左侧的 emoji */
  cover: string;
  /** Markdown 正文（不含 frontmatter） */
  content: string;
}

/** 带计数的标签或分类 */
export interface CountedItem {
  name: string;
  count: number;
}
