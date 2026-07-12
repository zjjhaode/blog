import { parseFrontmatter } from './frontmatter';
import type { Post, CountedItem } from './types';

// 重新导出类型，让调用方从 posts 模块统一导入
export type { Post, CountedItem };

/**
 * 通过 Vite 的 import.meta.glob 批量读取 content/posts 下所有 markdown 原文。
 * eager: true  -> 在构建时把文件内容内联成字符串
 * query: '?raw' -> 拿到原始字符串而非模块
 */
const postFiles = import.meta.glob('/content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** 取一个可能是 unknown 的值，仅当为字符串时返回，否则 undefined */
function asString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

/** 取一个值，仅当为字符串数组时返回，否则空数组 */
function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === 'string');
}

/**
 * 把 "2026-07-10" 或 "2026-07-10T08:30:00" 解析成时间戳，失败返回 0
 */
function toTimestamp(date?: string): number {
  if (!date) return 0;
  // 补全到 ISO 时间，避免只传日期时被当成 UTC 解析导致日期偏移
  const iso = date.includes('T') ? date : `${date}T00:00:00`;
  const t = new Date(iso).getTime();
  return Number.isNaN(t) ? 0 : t;
}

/** 把带连字符的文件名转成 URL 友好的 slug：vite-fast-frontend.md -> vite-fast-frontend */
function toSlug(filePath: string): string {
  return filePath.split('/').pop()!.replace(/\.md$/, '');
}

function stripExcerpt(content: string): string {
  const plain = content
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*`_~\-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.slice(0, 80);
}

/** 把时间戳格式化成中文日期 2026-07-10 */
function formatDate(ts: number): string {
  if (!ts) return '';
  const d = new Date(ts);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function buildPost(filePath: string, raw: string): Post {
  const { data, content } = parseFrontmatter(raw);
  const slug = toSlug(filePath);
  const dateStr = asString(data.date);
  const ts = toTimestamp(dateStr);
  const summary = asString(data.summary)?.trim() || stripExcerpt(content);
  return {
    slug,
    title: asString(data.title) || slug,
    date: new Date(ts || Date.now()),
    dateLabel: formatDate(ts),
    timestamp: ts,
    tags: asStringArray(data.tags),
    category: asString(data.category) || '未分类',
    summary,
    cover: asString(data.cover) || '📝',
    content,
  };
}

// 构建并按日期倒序排列
const allPosts: Post[] = Object.entries(postFiles)
  .map(([path, raw]) => buildPost(path, raw))
  .sort((a, b) => b.timestamp - a.timestamp);

/** 全部文章（按日期倒序） */
export const posts: Post[] = allPosts;

/** 根据 slug 取单篇文章 */
export function getPostBySlug(slug?: string): Post | null {
  if (!slug) return null;
  return allPosts.find((p) => p.slug === slug) ?? null;
}

/** 所有标签及每个标签下的文章数 */
export const tags: CountedItem[] = allPosts
  .flatMap((p) => p.tags)
  .reduce<CountedItem[]>((acc, tag) => {
    const item = acc.find((t) => t.name === tag);
    if (item) item.count += 1;
    else acc.push({ name: tag, count: 1 });
    return acc;
  }, [])
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

/** 所有分类及每个分类下的文章数 */
export const categories: CountedItem[] = allPosts
  .reduce<CountedItem[]>((acc, post) => {
    const item = acc.find((c) => c.name === post.category);
    if (item) item.count += 1;
    else acc.push({ name: post.category, count: 1 });
    return acc;
  }, [])
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

/** 取某个标签下的文章 */
export function getPostsByTag(tag: string): Post[] {
  return allPosts.filter((p) => p.tags.includes(tag));
}

/** 取某个分类下的文章 */
export function getPostsByCategory(category: string): Post[] {
  return allPosts.filter((p) => p.category === category);
}

/** 把时间戳格式化成 ISO 字符串，供 RSS 用 */
export function toISODate(ts: number): string {
  if (!ts) return new Date().toISOString();
  return new Date(ts).toISOString();
}
